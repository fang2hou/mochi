import { Radio } from "@base-ui/react/radio";
import { ArrowRight } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import { RadioGroup } from "../../registry/ui/radio-group";
import { SelectionIndicator } from "../../registry/ui/selection-indicator";
import { Tooltip, TooltipProvider } from "../../registry/ui/tooltip";
import { VoiceAvatar } from "../../registry/ui/voice-avatar";
import { themeClass } from "../../skill/scripts/theme-colours";
import { presetNames } from "../../tooling/theme-presets";
import { useTexts } from "./language";
import { ownName, setTheme, useTheme } from "./theme";
import { themeTexts, themeWords } from "./theme-texts";
import "./flavours.css";

// The themes as sweets in a box. The one the site wears is awake.
export function Flavours() {
  const t = useTexts(themeTexts);
  const words = useTexts(themeWords);
  const chosen = useTheme();
  return (
    <div className="pv-flavours ui-holder">
      <TooltipProvider>
        <RadioGroup
          aria-label={t.flavours}
          className="pv-flavours__box"
          value={chosen}
          onValueChange={setTheme}
        >
          <SelectionIndicator />
          {presetNames.map((name) => (
            <Tooltip key={name} label={words[name].name}>
              <Radio.Root
                value={name}
                nativeButton
                render={<button type="button" />}
                aria-label={words[name].name}
                className={`pv-flavour ${pressClass}`}
              >
                <span className={`pv-flavour__mochi ${themeClass(name)}`}>
                  <VoiceAvatar state="speaking" paused />
                </span>
              </Radio.Root>
            </Tooltip>
          ))}
        </RadioGroup>
      </TooltipProvider>
      <a
        className={`ui-button ui-button--plain ui-button--compact pv-flavours__own ${pressClass}`}
        href="#/tokens"
        aria-current={chosen === ownName || undefined}
      >
        {t.make}
        <Icon icon={ArrowRight} size={14} />
      </a>
    </div>
  );
}
