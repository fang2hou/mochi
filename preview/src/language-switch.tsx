import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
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

interface DrawnNameProps {
  readonly language: SiteLanguage;
  readonly isShown?: boolean;
}

function DrawnName({ language, isShown = true }: DrawnNameProps) {
  const { first, rest, width } = languageNames[language];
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
      <path className="pv-language-name__rest" d={rest} />
    </svg>
  );
}

interface NamesProps {
  readonly shown: SiteLanguage;
  // All that share the place, so that one fades over into the other.
  readonly sharing: readonly SiteLanguage[];
}

function Names({ shown, sharing }: NamesProps) {
  return sharing.map((language) => (
    <DrawnName
      key={language}
      language={language}
      isShown={language === shown}
    />
  ));
}

// The two forms of a name as the row of segments knows them: the rest comes and goes with `--name-open`.
function OpeningNames(props: NamesProps) {
  const { firstWidth, width } = languageNames[props.shown];
  return (
    <span className="ui-segmented__names">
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
  // The names stand there in full, for a finger cannot hover.
  readonly touch?: boolean;
}

export function LanguageSwitch({ label, touch = false }: LanguageSwitchProps) {
  const { more } = useTexts(switchTexts);
  const { chosen, row, choose } = useLanguageChoice();
  const [isOpen, setIsOpen] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  return (
    <Menu open={isOpen} onOpenChange={setIsOpen}>
      <RadioGroup<SiteLanguage>
        ref={track}
        className={segmentedClass({
          size: touch ? "large" : "compact",
          fill: touch,
          className: touch ? "pv-languages--touch" : "pv-languages--short",
        })}
        aria-label={label}
        value={chosen}
        onValueChange={choose}
      >
        <div
          className={touch ? "pv-languages" : segmentRowClass}
          data-shorten={touch ? undefined : "all"}
        >
          <SelectionIndicator />
          {row.map((language, place) => {
            const names = { shown: language, sharing: rowPlaces[place] ?? [] };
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
                {touch ? <Names {...names} /> : <OpeningNames {...names} />}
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
              <span className="pv-languages__arrow">
                <Icon icon={ChevronDown} size={touch ? 16 : 14} />
              </span>
            </MenuTrigger>
          </Tooltip>
        </div>
      </RadioGroup>
      <MenuContent label={more} anchor={track} className="pv-languages__menu">
        <MenuRadioGroup<SiteLanguage> value={chosen} onValueChange={choose}>
          {offered.map((language) => (
            <MenuRadioItem
              key={language}
              value={language}
              closeOnClick
              label={languageNames[language].name}
              aria-label={languageNames[language].name}
              lang={languageTags[language]}
            >
              <DrawnName language={language} />
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}
