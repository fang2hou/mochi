import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Globe } from "lucide-react";
import { type CSSProperties, useRef, useState } from "react";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { segmentRowClass } from "../../registry/ui/segment-layout";
import { segmentClass, segmentedClass } from "../../registry/ui/segmented";
import { SelectionIndicator } from "../../registry/ui/selection-indicator";
import { Tooltip } from "../../registry/ui/tooltip";
import { defineTexts, offered, useLanguageChoice, useTexts } from "./language";
import { languageNames } from "./language-names";
import { rowPlaces, type SiteLanguage } from "./languages";
import "./language-switch.css";

export const switchTexts = defineTexts({
  ja: { more: "その他の言語" },
  zh: { more: "其他语言" },
  en: { more: "More languages" },
});

const languageTags: Readonly<Record<SiteLanguage, string>> = {
  ja: "ja",
  zh: "zh-Hans",
  en: "en",
  ko: "ko",
  "zh-Hant": "zh-Hant",
  fr: "fr",
};

const em = 1000;

const nameInMenu = (language: SiteLanguage) =>
  languageNames[language === "zh" ? "zh-Hans" : language];

interface DrawnNameProps {
  readonly name: (typeof languageNames)[keyof typeof languageNames];
  readonly isShown?: boolean;
  readonly isShort?: boolean;
}

function DrawnName({ name, isShown = true, isShort = false }: DrawnNameProps) {
  const { first, rest } = name;
  const width = isShort ? name.firstWidth : name.width;
  return (
    <svg
      className="pv-language-name"
      viewBox={`0 0 ${width} ${em}`}
      preserveAspectRatio="xMinYMid slice"
      style={{ width: `${width / em}em` }}
      data-shown={isShown}
      aria-hidden
    >
      <path d={first} />
      {!isShort && <path className="pv-language-name__rest" d={rest} />}
    </svg>
  );
}

// The first letter of the name, for a language is no country and has no flag.
function Sign({ language }: { readonly language: SiteLanguage }) {
  const { first, firstWidth } = languageNames[language];
  return (
    <span className="pv-language-sign" aria-hidden>
      <svg
        viewBox={`0 0 ${firstWidth} ${em}`}
        style={{ width: `${firstWidth / em}em` }}
      >
        <path d={first} />
      </svg>
    </span>
  );
}

interface NamesProps {
  readonly shown: SiteLanguage;
  // All that share the place, so that one fades over into the other.
  readonly sharing: readonly SiteLanguage[];
  readonly isShort?: boolean;
}

function Names({ shown, sharing, isShort }: NamesProps) {
  return sharing.map((language) => (
    <DrawnName
      key={language}
      name={languageNames[language]}
      isShown={language === shown}
      isShort={isShort}
    />
  ));
}

interface PlacedNamesProps extends NamesProps {
  readonly place: number;
}

function ShortNames({ place, ...props }: PlacedNamesProps) {
  return (
    <span
      className="pv-languages__names"
      style={{ "--place": place } as CSSProperties}
    >
      <Names {...props} isShort />
    </span>
  );
}

// The two forms of a name as the row of segments knows them: the rest comes and goes with `--name-open`.
function OpeningNames({ place, ...props }: PlacedNamesProps) {
  const { firstWidth, width } = languageNames[props.shown];
  return (
    <span
      className="ui-segmented__names pv-languages__names"
      style={{ "--place": place } as CSSProperties}
    >
      <span
        key={props.shown}
        className="ui-segmented__name"
        style={{ width: `${width / em}em` }}
      />
      <span
        className="ui-segmented__short"
        style={{ width: `${firstWidth / em}em` }}
      />
      <span className="ui-segmented__passage" />
      <Names {...props} />
    </span>
  );
}

interface LanguageSwitchProps {
  readonly label: string;
  // As wide as its room, in the settings of a phone.
  readonly touch?: boolean;
}

export function LanguageSwitch({ label, touch = false }: LanguageSwitchProps) {
  const { more } = useTexts(switchTexts);
  const { chosen, row, choose } = useLanguageChoice();
  const [isOpen, setIsOpen] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  // Until a key or the pointer moves on, what the menu gives the focus to hands it on to the chosen language.
  const isFresh = useRef(false);
  const moveOn = () => {
    isFresh.current = false;
  };
  return (
    <Menu
      open={isOpen}
      onOpenChange={(open) => {
        isFresh.current = open;
        setIsOpen(open);
      }}
    >
      <RadioGroup<SiteLanguage>
        ref={track}
        className={segmentedClass({
          size: touch ? "large" : "compact",
          fill: touch,
          className: `pv-languages__track ${touch ? "pv-languages--touch" : "pv-languages--short"}`,
        })}
        aria-label={label}
        value={chosen}
        onValueChange={choose}
        data-folded={isOpen || undefined}
        style={{ "--place": row.indexOf(chosen) } as CSSProperties}
      >
        <span className="pv-languages__ground" aria-hidden />
        <div
          className={touch ? "pv-languages" : segmentRowClass}
          data-shorten={touch ? undefined : "all"}
        >
          <SelectionIndicator />
          {row.map((language, place) => {
            const names = {
              place,
              shown: language,
              sharing: rowPlaces[place] ?? [],
            };
            return (
              <Radio.Root
                key={place}
                value={language}
                nativeButton
                render={<button type="button" />}
                aria-label={languageNames[language].name}
                lang={languageTags[language]}
                className={segmentClass()}
              >
                {touch ? (
                  <ShortNames {...names} />
                ) : (
                  <OpeningNames {...names} />
                )}
              </Radio.Root>
            );
          })}
          <Tooltip label={more} align="end" disabled={isOpen}>
            <MenuTrigger
              className={segmentClass("pv-languages__more")}
              aria-label={more}
              // The arrow keys of the row are not for the button of the menu.
              onKeyDown={(event) => event.stopPropagation()}
            >
              <Icon icon={Globe} size={touch ? 16 : 14} />
            </MenuTrigger>
          </Tooltip>
        </div>
      </RadioGroup>
      <MenuContent
        label={more}
        anchor={track}
        className="pv-languages__menu"
        onKeyDownCapture={moveOn}
        onPointerMoveCapture={moveOn}
        onFocus={({ currentTarget }) => {
          if (isFresh.current)
            currentTarget
              .querySelector<HTMLElement>("[data-checked]")
              ?.focus({ preventScroll: true });
        }}
      >
        <MenuRadioGroup<SiteLanguage> value={chosen} onValueChange={choose}>
          {offered.map((language) => {
            const name = nameInMenu(language);
            return (
              <MenuRadioItem
                key={language}
                value={language}
                closeOnClick
                label={name.name}
                aria-label={name.name}
                lang={languageTags[language]}
              >
                <Sign language={language} />
                <DrawnName name={name} />
              </MenuRadioItem>
            );
          })}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}
