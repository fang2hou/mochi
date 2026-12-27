import { Check, PencilLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { Suggestion, SuggestionList } from "../../registry/ui/suggestion";
import { Textarea } from "../../registry/ui/textarea";
import type { WishId } from "./proposal-state";
import type { ProposalTexts } from "./proposal-texts";

const workingMs = 1500;

interface AdjustProps {
  readonly t: ProposalTexts;
  // The words that can be edited by hand; a section has none.
  readonly text?: string;
  // What the user has marked of them.
  readonly passage?: string | undefined;
  // Those that would still change something.
  readonly wishes: readonly WishId[];
  readonly onWish: (wish: WishId) => void;
  readonly onWrite?: (words: string) => void;
  readonly onConfirm?: (() => void) | undefined;
  readonly onAlign?: (() => void) | undefined;
}

// Below a sentence or a heading: say what should be different, or write it oneself.
export function Adjust({
  t,
  text,
  passage,
  wishes,
  onWish,
  onWrite,
  onConfirm,
  onAlign,
}: AdjustProps) {
  const [wish, setWish] = useState("");
  const [isUnknown, setUnknown] = useState(false);
  const [asked, setAsked] = useState<WishId>();
  const [words, setWords] = useState<string>();
  const field = useRef<HTMLTextAreaElement>(null);
  const send = useRef(onWish);
  useEffect(() => {
    send.current = onWish;
  });
  useEffect(() => {
    if (asked === undefined) return undefined;
    const timer = window.setTimeout(() => send.current(asked), workingMs);
    return () => window.clearTimeout(timer);
  }, [asked]);
  const isEditing = words !== undefined;
  useEffect(() => {
    if (isEditing) field.current?.focus();
  }, [isEditing]);

  if (asked !== undefined)
    return (
      <p className="pv-proposal__working" role="status">
        <ShimmerText>{t.working}</ShimmerText>
      </p>
    );
  if (words !== undefined && onWrite !== undefined) {
    const isEmpty = words.trim() === "";
    return (
      <div className="pv-proposal__own">
        <Textarea
          ref={field}
          aria-label={t.edit}
          minRows={2}
          value={words}
          onValueChange={setWords}
        />
        <div className="pv-proposal__buttons">
          <Button tone="quiet" size="small" onClick={() => setWords(undefined)}>
            {t.cancel}
          </Button>
          <Button
            tone="primary"
            size="small"
            disabled={isEmpty || words.trim() === text}
            onClick={() => onWrite(words.trim())}
          >
            {t.save}
          </Button>
        </div>
      </div>
    );
  }
  const ask = (said: string) => {
    const lower = said.toLowerCase();
    const found = wishes.find((id) =>
      [t.wishes[id].label, ...t.wishes[id].words].some((word) =>
        lower.includes(word.toLowerCase()),
      ),
    );
    setUnknown(found === undefined && said.trim() !== "");
    if (found !== undefined) setAsked(found);
  };
  return (
    <div className="pv-proposal__adjust">
      {(onConfirm ?? onAlign ?? onWrite) !== undefined && (
        <div className="pv-proposal__buttons">
          {onConfirm !== undefined && (
            <Button
              tone="primary"
              size="small"
              leading={<Icon icon={Check} />}
              onClick={onConfirm}
            >
              {t.confirm}
            </Button>
          )}
          {onAlign !== undefined && (
            <Button tone="primary" size="small" onClick={onAlign}>
              {t.align}
            </Button>
          )}
          {onWrite !== undefined && (
            <Button
              tone="secondary"
              size="small"
              leading={<Icon icon={PencilLine} />}
              onClick={() => setWords(text ?? "")}
            >
              {t.edit}
            </Button>
          )}
        </div>
      )}
      {wishes.length > 0 && (
        <>
          {passage !== undefined && (
            <p className="pv-proposal__passage">{passage}</p>
          )}
          <Input
            aria-label={t.wish}
            placeholder={t.wish}
            value={wish}
            onValueChange={(value) => {
              setWish(value);
              setUnknown(false);
            }}
            onEnter={ask}
          />
          {isUnknown && (
            <p role="status" className="pv-proposal__aside">
              {t.unknownWish}
            </p>
          )}
          <SuggestionList label={t.wish}>
            {wishes.map((id) => (
              <Suggestion key={id} onClick={() => setAsked(id)}>
                {t.wishes[id].label}
              </Suggestion>
            ))}
          </SuggestionList>
        </>
      )}
    </div>
  );
}
