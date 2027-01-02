import { Download } from "lucide-react";
import { use, type ReactNode } from "react";
import { brand, screenPath, setupCommand } from "../../tooling/brand";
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
import { screenPrompts, screenSteps, screenTexts } from "./screen-texts";

// The command on npm knows the screens from the next release on. Until then it brings the parts as they are on `main`, and
// the screen itself lies beside them on GitHub.
const isReleased = false;

interface WayProps {
  readonly title: string;
  readonly note: string;
  // The way most take, over the whole width.
  readonly leading?: boolean;
  readonly children: ReactNode;
}

const Way = ({ title, note, leading = false, children }: WayProps) => (
  <li className="pv-take__way" data-leading={leading || undefined}>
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
  const steps = useTexts(screenSteps);
  const { code } = use(ScreenContext);
  const manager = usePackageManager();
  const command = setupCommand(manager, screen.name);
  const partsCommand = () =>
    setupCommand(
      manager,
      ...new Set(code.current.match(/(?<=from "\.\/ui\/)[\w-]+/g)),
      ...(isReleased ? [] : ["--commit", "main"]),
    );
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
          {isReleased && (
            <Way title={t.byCommand} note={t.byCommandNote} leading>
              <CopyCommandWithChoice command={command} />
            </Way>
          )}
          <Way title={t.byAgent} note={t.byAgentNote}>
            <CopyButton
              tone="quiet"
              labelled
              label={t.copyPrompt}
              text={() => {
                const source = {
                  command: `\`${isReleased ? command : partsCommand()}\``,
                  file: `https://raw.githubusercontent.com/${brand.repository}/main/${screenPath(screen.name)}`,
                  name: screen.name,
                };
                return write({
                  title: textsIn(screen.title, language),
                  adding: isReleased
                    ? steps.byCommand(source)
                    : steps.fromGitHub(source),
                  address: `${brand.site}#/${screen.name}/alone`,
                });
              }}
            />
          </Way>
          <Way title={t.byHand} note={t.byHandNote}>
            <div className="pv-take__copies">
              <CopyButton
                tone="quiet"
                labelled
                label={t.copyPartsCommand}
                text={partsCommand}
              />
              <CopyButton
                tone="quiet"
                labelled
                label={t.copyCode}
                text={() => code.current}
              />
            </div>
          </Way>
        </ul>
      </PopoverContent>
    </Popover>
  );
}
