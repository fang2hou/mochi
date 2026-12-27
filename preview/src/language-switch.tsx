import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { ChevronDown } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { classes } from "../../registry/ui/part";
import { segmentRowClass } from "../../registry/ui/segment-layout";
import { segmentClass, segmentedClass } from "../../registry/ui/segmented";
import { SelectionIndicator } from "../../registry/ui/selection-indicator";
import { defineTexts, languages, menuLanguages, useTexts } from "./language";
import { languageNames } from "./language-names";
import type { SiteLanguage } from "./languages";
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
  readonly firstAlone?: boolean;
  readonly className?: string;
}

function DrawnName({
  language,
  firstAlone = false,
  className,
}: DrawnNameProps) {
  const { first, rest, firstWidth, width } = languageNames[language];
  const shown = firstAlone ? firstWidth : width;
  return (
    <svg
      className={classes("pv-language-name", className)}
      viewBox={`0 0 ${shown} ${em}`}
      preserveAspectRatio="xMinYMid slice"
      style={{ width: `${shown / em}em` }}
      aria-hidden
    >
      <path d={first} />
      {firstAlone ? null : <path className="pv-language-name__rest" d={rest} />}
    </svg>
  );
}

// The two forms of a name as the row of segments knows them, drawn: the rest comes and goes with `--name-open`.
function OpeningName({ language }: { readonly language: SiteLanguage }) {
  const { firstWidth } = languageNames[language];
  return (
    <span className="ui-segmented__names">
      <DrawnName language={language} className="ui-segmented__name" />
      <span
        className="ui-segmented__short"
        style={{ width: `${firstWidth / em}em` }}
      />
      <span className="ui-segmented__passage" />
    </span>
  );
}

interface LanguageSwitchProps {
  readonly label: string;
  // The names stand there in full, for a finger cannot hover.
  readonly touch?: boolean;
  readonly chosen: SiteLanguage;
  readonly onChoose: (language: SiteLanguage) => void;
}

export function LanguageSwitch({
  label,
  touch = false,
  chosen,
  onChoose,
}: LanguageSwitchProps) {
  const { more } = useTexts(switchTexts);
  const inMenu = menuLanguages.find((language) => language === chosen);
  return (
    <Menu>
      <RadioGroup<SiteLanguage | null>
        className={segmentedClass({
          size: touch ? "large" : "compact",
          fill: touch,
          className: touch ? undefined : "pv-languages--short",
        })}
        aria-label={label}
        value={inMenu === undefined ? chosen : null}
        onValueChange={(next) => {
          if (next !== null) onChoose(next);
        }}
      >
        <div
          className={touch ? "pv-languages" : segmentRowClass}
          data-shorten={touch ? undefined : "all"}
        >
          <SelectionIndicator />
          {languages.map((language) => (
            <Radio.Root
              key={language}
              value={language}
              nativeButton
              render={<button type="button" />}
              aria-label={languageNames[language].name}
              lang={languageTags[language]}
              className={segmentClass()}
            >
              {touch ? (
                <DrawnName language={language} />
              ) : (
                <OpeningName language={language} />
              )}
            </Radio.Root>
          ))}
          {menuLanguages.length === 0 ? null : (
            <MenuTrigger
              className={segmentClass("pv-languages__more")}
              aria-label={
                inMenu === undefined
                  ? more
                  : `${more}: ${languageNames[inMenu].name}`
              }
              data-selected={inMenu === undefined ? undefined : ""}
              // The arrow keys of the row are not for the button of the menu.
              onKeyDown={(event) => event.stopPropagation()}
            >
              <span className="pv-languages__sign" data-shown={!inMenu}>
                <Icon icon={ChevronDown} size={touch ? 16 : 14} />
              </span>
              {menuLanguages.map((language) => (
                <span
                  key={language}
                  className="pv-languages__sign"
                  data-shown={language === inMenu}
                >
                  <DrawnName language={language} firstAlone />
                </span>
              ))}
            </MenuTrigger>
          )}
        </div>
      </RadioGroup>
      <MenuContent label={more} className="pv-languages__menu">
        <MenuRadioGroup<SiteLanguage> value={chosen} onValueChange={onChoose}>
          {menuLanguages.map((language) => (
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
