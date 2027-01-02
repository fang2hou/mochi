import { Download } from "lucide-react";
import { use, type ReactNode } from "react";
import { brand, setupCommand } from "../../tooling/brand";
import { Button } from "../../registry/ui/button";
import { CopyButton } from "../../registry/ui/copy-button";
import { Icon } from "../../registry/ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { CopyCommandWithChoice } from "./copy-command";
import type { Demo } from "./demos";
import { textsIn, useLanguage, useTexts } from "./language";
import { usePackageManager } from "./package-manager";
import { ScreenContext } from "./screen-context";
import { screenPrompts, screenTexts } from "./screen-texts";

interface WayProps {
  readonly title: string;
  readonly note: string;
  readonly children: ReactNode;
}

const Way = ({ title, note, children }: WayProps) => (
  <li className="pv-take__way">
    <div>
      <h3>{title}</h3>
      <p>{note}</p>
    </div>
    {children}
  </li>
);

// The one main button of a page of a screen, with all ways to get it.
export function UseScreen({ screen }: { readonly screen: Demo }) {
  const t = useTexts(screenTexts);
  const language = useLanguage();
  const write = useTexts(screenPrompts);
  const { code } = use(ScreenContext);
  const command = setupCommand(usePackageManager(), screen.name);
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            tone="primary"
            className="pv-use-button"
            leading={<Icon icon={Download} size={16} />}
          />
        }
      >
        {t.use}
      </PopoverTrigger>
      <PopoverContent padded align="end" className="pv-take">
        <PopoverTitle>{t.use}</PopoverTitle>
        <ul>
          <Way title={t.byCommand} note={t.byCommandNote}>
            <CopyCommandWithChoice command={command} />
          </Way>
          <Way title={t.byAgent} note={t.byAgentNote}>
            <CopyButton
              tone="quiet"
              labelled
              label={t.copyPrompt}
              text={() =>
                write({
                  title: textsIn(screen.title, language),
                  command: `\`${command}\``,
                  address: `${brand.site}#/${screen.name}/alone`,
                })
              }
            />
          </Way>
          <Way title={t.byHand} note={t.byHandNote}>
            <CopyButton
              tone="quiet"
              labelled
              label={t.copyCode}
              text={() => code.current}
            />
          </Way>
        </ul>
      </PopoverContent>
    </Popover>
  );
}
