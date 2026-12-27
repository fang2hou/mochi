import { useEffect, useState, useSyncExternalStore } from "react";
import { still } from "../../registry/ui/glide";
import type { Answers } from "../../registry/ui/questionnaire-state";
import { chatScenes } from "./chat-scenes";
import {
  type Figures,
  questionsAfter,
  type Script,
  type SentFile,
  withFigures,
} from "./chat-script";
import {
  type ChatTexts,
  chatTexts,
  type SavedChat,
  type SavedTurn,
} from "./chat-texts";
import {
  afterwards,
  type AgentTurn,
  isRunning,
  isWaiting,
  newAnswer,
  oldAnswer,
  reworded,
  stoppedAt,
  type Turn,
  type Versions,
  versionShown,
  waitOf,
} from "./chat-turns";
import { type SiteLanguage, textsIn, useLanguage } from "./language";

export interface Chat {
  readonly id: string;
  readonly title: string;
  readonly when: SavedChat["when"] | "scenes";
  // What the works in it have come to.
  readonly figures?: Figures;
  readonly turns: readonly Turn[];
  // Working days that are not loaded yet.
  readonly earlierDays: number;
  readonly loading: boolean;
  // Written while an answer was on its way, to be sent after it.
  readonly queue: readonly Queued[];
}

export interface Queued {
  readonly id: string;
  readonly text: string;
  readonly files: readonly SentFile[];
}

const dailyId = "daily";
const dailyDays = 120;
const daysAtOnce = 10;
const loadingMs = 900;
// Long enough to see that the answer is over.
const beforeNextMs = 600;

// The samples speak of this week, a Thursday before the holidays.
const today = new Date(2026, 11, 24, 8, 30);

// As many letters as each script needs to read at the same pace.
const lettersPerTick = (language: SiteLanguage) =>
  /^(?:ja|zh|ko)/.test(language) ? 2 : 5;

const workdays: readonly number[] = (() => {
  const days: number[] = [];
  const day = new Date(today);
  while (days.length < dailyDays) {
    if (day.getDay() % 6 !== 0) days.push(day.getTime());
    day.setDate(day.getDate() - 1);
  }
  return days.toReversed();
})();

const ordersOn = (day: number) => 118 + ((day * 17) % 41) + ((day * 5) % 7);

function dailyTurns(t: ChatTexts, from: number, to: number): readonly Turn[] {
  const { questions, remarks, report } = t.daily;
  return workdays.slice(from, to).flatMap((at, index): readonly Turn[] => {
    const day = from + index;
    const orders = ordersOn(day);
    const text = `${report(orders, orders - ordersOn(day - 1))}\n\n${remarks[(day * 3) % remarks.length] ?? ""}`;
    return [
      { id: `daily-${day}-date`, from: "date", at },
      {
        id: `daily-${day}-question`,
        from: "user",
        text: questions[(day * 2) % questions.length] ?? "",
        files: [],
      },
      oldAnswer(`daily-${day}-answer`, { text }),
    ];
  });
}

function versionsOf(id: string, turn: SavedTurn): Versions | undefined {
  if (turn.before === undefined) return undefined;
  const { question, answer } = turn.before;
  const old = { text: question, after: [oldAnswer(`${id}-old`, answer)] };
  return { at: 1, all: [old, { text: turn.question, after: [] }] };
}

const savedTurns = (chat: SavedChat): readonly Turn[] =>
  chat.turns.flatMap((turn, index): readonly Turn[] => {
    const id = `${chat.id}-${index}`;
    return [
      {
        id: `${id}-question`,
        from: "user",
        text: turn.question,
        files: turn.files ?? [],
        versions: versionsOf(id, turn),
      },
      oldAnswer(`${id}-answer`, turn.answer),
      ...(turn.checkpoint === undefined
        ? []
        : [
            {
              id: `${id}-point`,
              from: "checkpoint",
              name: turn.checkpoint,
            } as const,
          ]),
    ];
  });

function savedChats(t: ChatTexts): readonly Chat[] {
  const [first, ...others] = t.saved.map((chat): Chat => ({
    id: chat.id,
    title: chat.title,
    when: chat.when,
    turns: savedTurns(chat),
    earlierDays: 0,
    loading: false,
    queue: [],
  }));
  const daily: Chat = {
    id: dailyId,
    title: t.daily.title,
    when: "today",
    turns: dailyTurns(t, dailyDays - daysAtOnce, dailyDays),
    earlierDays: dailyDays - daysAtOnce,
    loading: false,
    queue: [],
  };
  return first === undefined ? [daily] : [first, daily, ...others];
}

// Each scene waits as a conversation in which nothing has been said yet.
const sceneChats = (language: SiteLanguage): readonly Chat[] =>
  chatScenes(language).map(({ id, title }) => ({
    id,
    title,
    when: "scenes",
    turns: [],
    earlierDays: 0,
    loading: false,
    queue: [],
  }));

export const newId = () => crypto.randomUUID();

export interface ChatAgent {
  readonly chats: () => readonly Chat[];
  readonly subscribe: (listener: () => void) => () => void;
  // Begins the conversation when there is none with this id.
  readonly send: (
    id: string,
    text: string,
    files?: readonly SentFile[],
  ) => void;
  readonly stop: (id: string) => void;
  // After the answer that is on its way. It waits longer where that one asks something, or was stopped.
  readonly queue: (
    id: string,
    text: string,
    files?: readonly SentFile[],
  ) => void;
  readonly changeQueued: (id: string, message: string, text: string) => void;
  readonly removeQueued: (id: string, message: string) => void;
  readonly sendQueued: (id: string, message: string) => void;
  // A question of the user's in other words.
  readonly reword: (id: string, turn: string, text: string) => void;
  readonly showVersion: (id: string, turn: string, version: number) => void;
  // What was said aloud: the question as soon as it is over, and the answer as far as it was heard.
  readonly hear: (id: string, text: string) => void;
  readonly said: (id: string, text: string) => void;
  // The last answer once more.
  readonly retry: (id: string) => void;
  readonly decide: (
    id: string,
    decision: "allowed" | "refused",
    words?: string,
  ) => void;
  readonly answer: (id: string, answers: Answers) => void;
  // What the part of a work wants to find again when it comes back into view.
  readonly keep: (id: string, turn: string, kept: unknown) => void;
  // The work is handed over, and the agent goes on with the script of this name.
  readonly deliver: (
    id: string,
    turn: string,
    script: string,
    figures: Figures,
  ) => void;
  // The conversation from its beginning.
  readonly restart: (id: string) => void;
  readonly loadEarlier: (id: string) => void;
  // Leaves out what came after the turn; the function brings it back.
  readonly returnTo: (id: string, turn: string) => () => void;
  readonly close: () => void;
}

interface Answer {
  readonly script: Script;
  readonly scene?: string;
}

// Nobody can ask for a script that only a work goes on with.
const answersOfScenes = (language: SiteLanguage): ReadonlyMap<string, Answer> =>
  new Map(
    chatScenes(language).flatMap(({ id, ask, scripts }) =>
      [ask, ...Object.values(scripts).flatMap(questionsAfter)].flatMap(
        (question) => {
          const script = scripts[question];
          return script === undefined
            ? []
            : [[question, { script, scene: id }] as const];
        },
      ),
    ),
  );

// Plays prepared answers the way an agent sends real ones, in as many conversations at once as one likes.
function createChatAgent(language: SiteLanguage): ChatAgent {
  const t = textsIn(chatTexts, language);
  const letters = lettersPerTick(language);
  const scenes = chatScenes(language);
  const answers = new Map<string, Answer>([
    ...Object.entries(t.scripts).map(
      ([question, script]) => [question, { script }] as const,
    ),
    ...answersOfScenes(language),
  ]);
  let chats = [...sceneChats(language), ...savedChats(t)];
  const listeners = new Set<() => void>();
  const timers = new Map<string, number>();

  const change = (id: string, next: (chat: Chat) => Chat) => {
    chats = chats.map((chat) => (chat.id === id ? next(chat) : chat));
    for (const listener of listeners) listener();
  };
  const changeLast = (id: string, next: (turn: AgentTurn) => AgentTurn) =>
    change(id, (chat) => {
      const last = chat.turns.at(-1);
      return last?.from === "agent"
        ? { ...chat, turns: [...chat.turns.slice(0, -1), next(last)] }
        : chat;
    });
  const lastOf = (id: string) =>
    chats.find((chat) => chat.id === id)?.turns.at(-1);

  const run = (id: string) => {
    window.clearTimeout(timers.get(id));
    timers.delete(id);
    const last = lastOf(id);
    if (!isRunning(last)) return;
    const next = () => {
      changeLast(id, (turn) =>
        afterwards(turn, still() ? Infinity : letters, Date.now()),
      );
      if (isRunning(lastOf(id))) run(id);
      else sendNext(id);
    };
    timers.set(id, window.setTimeout(next, waitOf(last)));
  };
  const answerWith = (id: string, { script, scene }: Answer) => {
    change(id, (chat) => ({
      ...chat,
      turns: [
        ...chat.turns,
        newAnswer(
          newId(),
          withFigures(script, chat.figures ?? {}) ?? t.unknown,
          Date.now(),
          scene,
        ),
      ],
    }));
    run(id);
  };

  const begin = (id: string, title: string) => {
    if (chats.some((chat) => chat.id === id)) return;
    chats = [
      {
        id,
        title,
        when: "today",
        turns: [],
        earlierDays: 0,
        loading: false,
        queue: [],
      },
      ...chats,
    ];
  };
  // Whoever says something else has not agreed to what was asked, and a question is answered by it.
  const ask = (
    id: string,
    text: string,
    files: readonly SentFile[],
  ): boolean => {
    begin(id, text === "" ? (files[0]?.name ?? "") : text);
    const isReply = isWaiting(lastOf(id));
    if (isReply)
      changeLast(id, (turn) => {
        if (turn.script.work !== undefined) return turn;
        return turn.script.approval === undefined
          ? { ...turn, answers: {} }
          : { ...turn, decision: "refused", decidedAt: Date.now() };
      });
    const question: Turn = { id: newId(), from: "user", text, files };
    change(id, (chat) => ({ ...chat, turns: [...chat.turns, question] }));
    return isReply;
  };
  const answerTo = (
    text: string,
    files: readonly SentFile[],
    isReply = false,
  ): Answer =>
    answers.get(text) ?? {
      script: files.length > 0 ? t.withFiles : isReply ? t.heeded : t.unknown,
    };
  const send = (id: string, text: string, given: readonly SentFile[]) => {
    const files =
      given.length > 0 ? given : (answers.get(text)?.script.sends ?? []);
    answerWith(id, answerTo(text, files, ask(id, text, files)));
  };
  const changeTurn = (id: string, turn: string, next: Partial<AgentTurn>) =>
    change(id, (chat) => ({
      ...chat,
      turns: chat.turns.map((each) =>
        each.id === turn && each.from === "agent" ? { ...each, ...next } : each,
      ),
    }));
  const removeQueued = (id: string, message: string) =>
    change(id, (chat) => ({
      ...chat,
      queue: chat.queue.filter((each) => each.id !== message),
    }));
  const queued = (id: string, message?: string) =>
    chats
      .find((chat) => chat.id === id)
      ?.queue.find((each) => message === undefined || each.id === message);
  const sendQueued = (id: string, message?: string) => {
    const next = queued(id, message);
    if (next === undefined) return;
    if (isRunning(lastOf(id)))
      changeLast(id, (turn) => stoppedAt(turn, Date.now()));
    removeQueued(id, next.id);
    send(id, next.text, next.files);
  };
  function sendNext(id: string) {
    if (isWaiting(lastOf(id)) || queued(id) === undefined) return;
    timers.set(
      id,
      window.setTimeout(() => sendQueued(id), beforeNextMs),
    );
  }

  return {
    chats: () => chats,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    send: (id, text, files = []) => send(id, text, files),
    queue: (id, text, files = []) =>
      change(id, (chat) => ({
        ...chat,
        queue: [...chat.queue, { id: newId(), text, files }],
      })),
    changeQueued: (id, message, text) =>
      change(id, (chat) => ({
        ...chat,
        queue: chat.queue.map((each) =>
          each.id === message ? { ...each, text } : each,
        ),
      })),
    removeQueued,
    sendQueued,
    reword: (id, turn, text) => {
      const asked = chats
        .find((chat) => chat.id === id)
        ?.turns.find((each) => each.id === turn);
      if (asked?.from !== "user") return;
      change(id, (chat) => ({
        ...chat,
        turns: reworded(chat.turns, turn, text, newId()),
      }));
      answerWith(id, answerTo(text, asked.files));
    },
    showVersion: (id, turn, version) => {
      change(id, (chat) => ({
        ...chat,
        turns: versionShown(chat.turns, turn, version),
      }));
      run(id);
    },
    hear: (id, text) => void ask(id, text, []),
    said: (id, text) =>
      change(id, (chat) => ({
        ...chat,
        turns: [...chat.turns, oldAnswer(newId(), { text })],
      })),
    stop: (id) => {
      if (!isRunning(lastOf(id))) return;
      changeLast(id, (turn) => stoppedAt(turn, Date.now()));
      run(id);
    },
    retry: (id) => {
      changeLast(id, (turn) =>
        newAnswer(turn.id, turn.script, Date.now(), turn.scene),
      );
      run(id);
    },
    decide: (id, decision, words) => {
      const last = lastOf(id);
      if (last?.from !== "agent" || last.script.approval === undefined) return;
      const { then, instead } = last.script.approval;
      changeLast(id, (turn) => ({
        ...turn,
        decision,
        words,
        decidedAt: Date.now(),
      }));
      answerWith(id, {
        script:
          decision === "allowed"
            ? then
            : words === undefined
              ? instead
              : t.heeded,
        scene: last.scene,
      });
    },
    answer: (id, given) => {
      const last = lastOf(id);
      if (last?.from !== "agent" || last.script.inquiry === undefined) return;
      const { questions, then } = last.script.inquiry;
      changeLast(id, (turn) => ({ ...turn, answers: given }));
      // One in the user's own words, or none, is as if nothing had been chosen.
      const chosen = questions.map(
        (question) =>
          [question.id, given[question.id]?.chosen[0] ?? ""] as const,
      );
      change(id, (chat) => ({
        ...chat,
        figures: { ...chat.figures, ...Object.fromEntries(chosen) },
      }));
      answerWith(id, { script: then, scene: last.scene });
    },
    keep: (id, turn, kept) => changeTurn(id, turn, { kept }),
    deliver: (id, turn, name, figures) => {
      const from = chats
        .find((chat) => chat.id === id)
        ?.turns.find((each) => each.id === turn);
      if (from?.from !== "agent") return;
      const { scene } = from;
      const script = scenes.find((each) => each.id === scene)?.scripts[name];
      if (script === undefined) return;
      if (isRunning(lastOf(id)))
        changeLast(id, (last) => stoppedAt(last, Date.now()));
      changeTurn(id, turn, { delivered: true });
      change(id, (chat) => ({
        ...chat,
        figures: { ...chat.figures, ...figures },
      }));
      answerWith(id, { script, scene });
    },
    restart: (id) => {
      window.clearTimeout(timers.get(id));
      timers.delete(id);
      change(id, (chat) => ({ ...chat, turns: [], queue: [], figures: {} }));
    },
    loadEarlier: (id) => {
      const chat = chats.find((each) => each.id === id);
      if (chat === undefined || chat.loading || chat.earlierDays === 0) return;
      change(id, (each) => ({ ...each, loading: true }));
      const key = `${id} earlier`;
      const load = () => {
        timers.delete(key);
        change(id, (each) => {
          const from = Math.max(0, each.earlierDays - daysAtOnce);
          return {
            ...each,
            turns: [...dailyTurns(t, from, each.earlierDays), ...each.turns],
            earlierDays: from,
            loading: false,
          };
        });
      };
      timers.set(key, window.setTimeout(load, loadingMs));
    },
    returnTo: (id, turn) => {
      const before = chats.find((chat) => chat.id === id)?.turns ?? [];
      const at = before.findIndex((each) => each.id === turn);
      const kept = before.slice(0, at + 1);
      change(id, (chat) => ({ ...chat, turns: kept }));
      run(id);
      // What was said since then would be lost.
      return () => {
        change(id, (chat) =>
          chat.turns === kept ? { ...chat, turns: before } : chat,
        );
        run(id);
      };
    },
    close: () => {
      for (const timer of timers.values()) window.clearTimeout(timer);
      timers.clear();
    },
  };
}

export function useChatAgent(): readonly [
  chats: readonly Chat[],
  agent: ChatAgent,
] {
  const language = useLanguage();
  const [agent] = useState(() => createChatAgent(language));
  useEffect(() => agent.close, [agent]);
  return [useSyncExternalStore(agent.subscribe, agent.chats), agent];
}
