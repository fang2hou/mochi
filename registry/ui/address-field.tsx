"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import { X } from "lucide-react";
import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type AddressPath as Path,
  type AddressPlace,
  arranged,
  matching,
  samePlace,
} from "./address";
import { AddressLines, FilledIn } from "./address-lines";
import {
  type AddressChoice,
  type AddressChoices,
  AddressPanel,
  nameBox,
  PanelFailure,
} from "./address-panel";
import { AddressPath } from "./address-path";
import { AnchoredPopover } from "./anchored-popover";
import { useAnnouncement } from "./announcement";
import { besideOf, type Direction } from "./beside";
import { Field, FieldLabel, FieldMessage } from "./field";
import { FieldBox, fieldIconSize } from "./field-box";
import { Icon } from "./icon";
import { isComposing } from "./is-composing";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { usePresence } from "./presence";
import { pressClass } from "./press";
import { ShimmerText } from "./shimmer-text";
import { Spinner } from "./spinner";
import { useUiLocale, useUiText } from "./ui-text";
import { type AddressOptions, useAddress } from "./use-address";
import "./address-field.css";

const texts = {
  ja: {
    label: "住所",
    placeholder: "郵便番号または地名",
    placeholderNames: "地名を入力",
    next: "次の地域を選択",
    clear: "住所をクリア",
    unknown: "郵便番号が見つからないため、地名から選んでください",
    failedCode: "郵便番号の照会に失敗したため、地名から選んでください",
    failed: "地名を読み込めませんでした",
    retry: "再試行",
    none: "一致する地名がありません",
    searching: "検索中…",
    elsewhere: "その他の地域",
    several: "該当する地域を選択",
    names: "地名の候補",
  },
  zh: {
    label: "地址",
    placeholder: "输入邮编或地名",
    placeholderNames: "输入地名",
    next: "选择下一级",
    clear: "清空地址",
    unknown: "未找到该邮编，请改按地名选择",
    failedCode: "邮编查询失败，请改按地名选择",
    failed: "无法加载地名列表",
    retry: "重试",
    none: "没有匹配的地名",
    searching: "正在搜索…",
    elsewhere: "其他地区",
    several: "选择对应地区",
    names: "地名列表",
  },
  "zh-Hant": {
    label: "地址",
    placeholder: "輸入郵遞區號或地名",
    placeholderNames: "輸入地名",
    next: "選擇下一層",
    clear: "清除地址",
    unknown: "找不到此郵遞區號，請改以地名選擇",
    failedCode: "郵遞區號查詢失敗，請改以地名選擇",
    failed: "無法載入地名清單",
    retry: "重試",
    none: "沒有符合的地名",
    searching: "搜尋中…",
    elsewhere: "其他地區",
    several: "選擇對應地區",
    names: "地名清單",
  },
  ko: {
    label: "주소",
    placeholder: "우편번호 또는 지역명",
    placeholderNames: "지역명 입력",
    next: "다음 지역 선택",
    clear: "주소 지우기",
    unknown: "우편번호를 찾을 수 없으니 지역명으로 선택해 주세요",
    failedCode: "우편번호를 조회하지 못했으니 지역명으로 선택해 주세요",
    failed: "지역명 목록을 불러오지 못했습니다",
    retry: "다시 시도",
    none: "일치하는 지역명이 없습니다",
    searching: "검색 중…",
    elsewhere: "다른 지역",
    several: "해당하는 지역 선택",
    names: "지역명 목록",
  },
  fr: {
    label: "Adresse",
    placeholder: "Code postal ou lieu",
    placeholderNames: "Nom de lieu",
    next: "Choisir la suite",
    clear: "Effacer l’adresse",
    unknown: "Code postal introuvable. Choisissez par nom de lieu.",
    failedCode: "Échec de la recherche du code. Choisissez un lieu.",
    failed: "Impossible de charger les lieux",
    retry: "Réessayer",
    none: "Aucun lieu correspondant",
    searching: "Recherche…",
    elsewhere: "Autres lieux",
    several: "Choisir un lieu correspondant",
    names: "Noms de lieux",
  },
  en: {
    label: "Address",
    placeholder: "Postal code or place",
    placeholderNames: "Place name",
    next: "Choose next level",
    clear: "Clear address",
    unknown: "Postal code not found. Choose by place name instead.",
    failedCode: "Could not look up postal code. Choose by place name instead.",
    failed: "Could not load places",
    retry: "Retry",
    none: "No matching places",
    searching: "Searching…",
    elsewhere: "Other places",
    several: "Choose a matching place",
    names: "Place names",
  },
};

const asTyped: ByLanguage<(text: string) => string> = {
  ja: (text) => `「${text}」をそのまま使う`,
  zh: (text) => `直接使用“${text}”`,
  "zh-Hant": (text) => `直接使用「${text}」`,
  ko: (text) => `“${text}” 그대로 사용`,
  fr: (text) => `Utiliser « ${text} » tel quel`,
  en: (text) => `Use “${text}” as typed`,
};

const counted: ByLanguage<(count: number) => string> = {
  ja: (count) => `${count}件の候補`,
  zh: (count) => `${count} 个候选地名`,
  "zh-Hant": (count) => `${count} 個候選地名`,
  ko: (count) => `후보 지역 ${count}개`,
  fr: (count) =>
    `${count} ${count < 2 ? "lieu disponible" : "lieux disponibles"}`,
  en: (count) => `${count} ${count === 1 ? "place" : "places"} available`,
};

type Texts = Readonly<Partial<Record<keyof typeof texts.ja, string>>>;

export interface AddressFieldProps
  extends
    AddressOptions,
    Omit<
      ComponentProps<"div">,
      "children" | "defaultValue" | "value" | "onChange"
    > {
  readonly label?: ReactNode;
  readonly description?: ReactNode;
  readonly error?: string;
  readonly size?: "large" | "regular";
  readonly disabled?: boolean;
  readonly required?: boolean;
  // What goes before the tokens for the browser, such as "shipping", or "off".
  readonly autoComplete?: string;
  readonly streetLabel?: string;
  readonly streetPlaceholder?: string;
  readonly buildingLabel?: string;
  readonly buildingPlaceholder?: string;
  readonly texts?: Texts;
}

const directions: Readonly<Record<string, Direction>> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
};

const withoutFoundHere = (
  paths: readonly Path[],
  base: Path,
  here: readonly AddressPlace[],
) =>
  paths.filter(
    (path) =>
      path.length !== base.length + 1 ||
      !base.every((place, index) => samePlace(place, path[index])) ||
      !here.some((place) => samePlace(place, path.at(-1))),
  );

// One field for a whole address: a postal code or names, one level at a time, and the street once the place is known.
export function AddressField({
  country,
  source,
  value,
  defaultValue,
  onValueChange,
  label,
  description,
  error,
  size = "regular",
  disabled = false,
  required,
  autoComplete = "",
  streetLabel,
  streetPlaceholder,
  buildingLabel,
  buildingPlaceholder,
  texts: replaced,
  className,
  ...rest
}: AddressFieldProps) {
  const text = useUiText(texts, replaced);
  const locale = useUiLocale();
  const { language } = country;
  const id = useId();
  const listId = `${id}-places`;
  const part = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const street = useRef<HTMLInputElement>(null);
  const pasted = useRef(false);
  const composing = useRef(false);
  const { region, announce } = useAnnouncement();
  const [active, setActive] = useState<number>();
  const state = useAddress({
    country,
    source,
    value,
    defaultValue,
    onValueChange,
  });
  const { address, query, typed, open, base, choices, places, found } = state;
  const { path, postalCode } = address;

  const groups = useMemo((): readonly AddressChoices[] => {
    const under = (place: AddressPlace): AddressChoice => ({
      path: [...base, place],
      shown: 1,
    });
    if (choices !== undefined) {
      const fitting = choices.filter(
        (each) =>
          typed === "" || matching(country, each.slice(-1), query).length > 0,
      );
      return [
        {
          heading: text.several,
          inRows: true,
          choices: fitting.map((each) => ({
            path: each,
            shown: each.length - base.length,
          })),
        },
      ];
    }
    const here = places ?? [];
    if (typed === "")
      return arranged(country, here).map(({ heading, places: members }) => ({
        heading,
        choices: members.map(under),
      }));
    const near = matching(country, here, query);
    const far = withoutFoundHere(found?.paths ?? [], base, near);
    return [
      ...(near.length > 0 ? [{ choices: near.map(under) }] : []),
      ...(far.length > 0
        ? [
            {
              heading: near.length > 0 ? text.elsewhere : undefined,
              inRows: true,
              choices: far.map((each) => ({ path: each, shown: each.length })),
            },
          ]
        : []),
    ];
  }, [base, choices, places, found, typed, query, country, text]);

  const isEmpty = typed !== "" && groups.every((each) => !each.choices.length);
  const shownGroups =
    isEmpty && !state.isSearching && choices === undefined
      ? [
          {
            inRows: true,
            choices: [
              {
                path: [...base, { name: query.trim(), isLast: true }],
                shown: 1,
                label: textIn(asTyped, locale)(query.trim()),
              },
            ],
          },
        ]
      : groups;
  const all = shownGroups.flatMap((each) => each.choices);
  // What is typed is answered by Enter with the first name; a hand-written one has to be meant.
  const first = typed !== "" && !isEmpty ? 0 : undefined;
  const marked = active !== undefined && active < all.length ? active : first;

  const written = path.map(({ name }) => name).join(" ");
  const said = useRef(written);
  useEffect(() => {
    if (written === said.current) return;
    said.current = written;
    announce(written);
  }, [written, announce]);
  useEffect(() => {
    if (open && all.length > 0) announce(textIn(counted, locale)(all.length));
  }, [open, all.length, announce, locale]);

  const { completed } = state;
  const lastCompleted = useRef(completed);
  const awaitsStreet = useRef(false);
  // The caret goes on to the street, unless the reader is elsewhere by now or has filled it in already.
  const goToStreet = useCallback(() => {
    if (!awaitsStreet.current || street.current === null) return;
    awaitsStreet.current = false;
    const { activeElement } = street.current.ownerDocument;
    if (activeElement === field.current && street.current.value === "")
      street.current.focus({ preventScroll: true });
  }, []);
  const holdStreet = useCallback(
    (element: HTMLInputElement | null) => {
      street.current = element;
      goToStreet();
    },
    [goToStreet],
  );
  useEffect(() => {
    if (completed === lastCompleted.current) return;
    lastCompleted.current = completed;
    awaitsStreet.current = true;
    goToStreet();
  }, [completed, goToStreet]);

  const choose = (choice: AddressChoice, pressed?: DOMRect) => {
    setActive(undefined);
    // An input method would write its unfinished word into the empty field.
    if (composing.current) {
      field.current?.blur();
      field.current?.focus({ preventScroll: true });
    }
    state.choose(choice.path, pressed);
  };

  const optionAt = (index: number) =>
    part.current?.ownerDocument.getElementById(`${listId}-${index}`);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event)) return;
    const direction = directions[event.key];
    const isSideways = direction === "left" || direction === "right";
    const atStart =
      event.currentTarget.selectionStart === 0 &&
      event.currentTarget.selectionEnd === 0;
    if (
      direction !== undefined &&
      (!isSideways || (query === "" && active !== undefined))
    ) {
      event.preventDefault();
      if (!open) {
        state.show();
        return;
      }
      const boxes = all.flatMap(
        (_, index) => optionAt(index)?.getBoundingClientRect() ?? [],
      );
      setActive(besideOf(boxes, marked, direction));
    } else if (event.key === "ArrowLeft" && atStart) {
      const pieces = box.current?.querySelectorAll<HTMLElement>(
        ".ui-address-path__piece",
      );
      if (!pieces?.length) return;
      event.preventDefault();
      pieces[pieces.length - 1]?.focus();
    } else if (event.key === "Enter") {
      const choice = marked === undefined || !open ? undefined : all[marked];
      const option = marked === undefined ? undefined : optionAt(marked);
      if (choice !== undefined)
        choose(choice, option ? nameBox(option) : undefined);
      else if (state.trouble !== undefined) state.retryCode();
      else if (typed !== "") void state.read(query);
      else return;
      event.preventDefault();
    } else if (event.key === "Backspace" && query === "" && !state.editsCode) {
      event.preventDefault();
      state.removeLast();
    } else if (event.key === "Escape" && (query !== "" || state.editsCode)) {
      event.preventDefault();
      event.stopPropagation();
      state.cancel();
    }
  };

  const waiting = usePresence(state.looking, "--duration-fade-out");
  const startsWithCode = source.lookUp !== undefined;
  const placeholder = state.editsCode
    ? undefined
    : path.length === 0
      ? startsWithCode && postalCode === ""
        ? text.placeholder
        : text.placeholderNames
      : open && state.base.length === path.length
        ? text.next
        : undefined;
  const trouble =
    state.trouble === "unknown"
      ? text.unknown
      : state.trouble === "failed"
        ? text.failedCode
        : undefined;
  const isFilled = path.length > 0 || postalCode !== "" || query !== "";
  const notice = state.hasFailed ? (
    <PanelFailure action={text.retry} onRetry={state.retry}>
      {text.failed}
    </PanelFailure>
  ) : isEmpty ? (
    <div className="ui-address-panel__notice">
      {state.isSearching ? (
        <ShimmerText>{text.searching}</ShimmerText>
      ) : (
        text.none
      )}
    </div>
  ) : undefined;

  return (
    <div
      {...rest}
      ref={part}
      role="group"
      aria-labelledby={`${id}-label`}
      className={classes("ui-address-field", className)}
    >
      <Field invalid={error !== undefined} disabled={disabled}>
        <FieldLabel id={`${id}-label`}>{label ?? text.label}</FieldLabel>
        <FieldBox
          ref={box}
          size={size}
          className="ui-address-field__box"
          data-popup-open={open || undefined}
          data-invalid={error !== undefined || undefined}
          data-disabled={disabled || undefined}
          onClick={({ target }) => {
            if (
              !disabled &&
              target instanceof Element &&
              target.closest("button") === null &&
              !state.editsCode
            )
              state.show();
          }}
          trailing={
            <span className="ui-address-field__end">
              {waiting.mounted && (
                <Spinner
                  className="ui-address-field__wait"
                  data-closing={waiting.closing || undefined}
                />
              )}
              <button
                type="button"
                className={`ui-address-field__clear ui-field-box__plate ui-hover-fade ${pressClass}`}
                aria-label={text.clear}
                tabIndex={-1}
                disabled={disabled}
                data-shown={
                  (isFilled && !disabled && !state.looking) || undefined
                }
                onClick={() => {
                  state.clear();
                  field.current?.focus();
                }}
              >
                <Icon icon={X} size={fieldIconSize[size]} />
              </button>
            </span>
          }
        >
          <span className="ui-address-field__row">
            <AddressPath
              path={path}
              postalCode={state.editsCode ? "" : postalCode}
              language={language}
              current={open ? base.length : undefined}
              arrival={state.arrival}
              disabled={disabled}
              onPiece={(index) => {
                setActive(undefined);
                state.revisit(index);
                field.current?.focus();
              }}
              onPostalCode={() => {
                state.editCode();
                requestAnimationFrame(() => field.current?.select());
                field.current?.focus();
              }}
              onLeave={() => field.current?.focus()}
            />
            <BaseInput
              ref={field}
              role="combobox"
              aria-expanded={open}
              aria-controls={open ? listId : undefined}
              aria-haspopup="listbox"
              aria-autocomplete="list"
              aria-activedescendant={
                open && marked !== undefined ? `${listId}-${marked}` : undefined
              }
              aria-required={required}
              aria-busy={state.looking || undefined}
              className="ui-field-box__control ui-address-field__input"
              data-code={state.editsCode || undefined}
              data-resting={
                (path.length > 0 &&
                  query === "" &&
                  placeholder === undefined &&
                  !state.editsCode) ||
                undefined
              }
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder={placeholder}
              value={query}
              onPaste={() => {
                pasted.current = true;
              }}
              onValueChange={(next) => {
                setActive(undefined);
                state.type(next, pasted.current);
                pasted.current = false;
              }}
              onCompositionStart={() => {
                composing.current = true;
              }}
              onCompositionEnd={() => {
                composing.current = false;
              }}
              onKeyDown={onKeyDown}
              onBlur={({ relatedTarget }) => {
                if (
                  relatedTarget instanceof Node &&
                  box.current?.contains(relatedTarget)
                )
                  return;
                // The keyboard of a phone was put away; the names stay to be pressed.
                if (relatedTarget === null && open) return;
                state.leave();
              }}
            />
          </span>
        </FieldBox>
        <FieldMessage error={error ?? trouble}>{description}</FieldMessage>
      </Field>
      <AddressLines
        labels={country.lineLabels}
        open={state.hasLines}
        value={address}
        onChange={state.change}
        size={size}
        disabled={disabled}
        autoComplete={autoComplete}
        streetRef={holdStreet}
        streetLabel={streetLabel}
        streetPlaceholder={streetPlaceholder}
        buildingLabel={buildingLabel}
        buildingPlaceholder={buildingPlaceholder}
      />
      <FilledIn
        autoComplete={disabled ? "off" : autoComplete}
        withLines={!state.hasLines}
        onFill={(filled) => void state.read(filled)}
      />
      <AnchoredPopover
        open={open}
        anchor={box}
        onClose={state.leave}
        role="presentation"
        returnFocus={false}
        lockSide
        className="ui-address-panel"
      >
        <AddressPanel
          id={listId}
          label={text.names}
          language={language}
          stage={
            choices === undefined
              ? `${base.length} ${base.map(({ name }) => name).join(" ")}`
              : "choices"
          }
          groups={shownGroups}
          active={marked}
          chosen={path[base.length]?.name}
          isLoading={
            choices === undefined && places === undefined && !state.hasFailed
          }
          notice={notice}
          onActive={setActive}
          onChoose={choose}
        />
      </AnchoredPopover>
      {region}
    </div>
  );
}
