"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { Progress } from "./progress";
import { doneOfText } from "./run-state";
import { type AgentStep, AgentStepList } from "./agent-steps";
import { useUiLocale, useUiText } from "./ui-text";
import "./plan.css";

export interface PlanProps extends Omit<
  ComponentProps<"section">,
  "children" | "title"
> {
  /** The heading over the steps, in place of the built-in one. */
  readonly title?: string;
  /** The steps in the order it will take them, as for `AgentSteps`. */
  readonly steps: readonly AgentStep[];
  /** Opens and closes it from outside. Change it in `onOpenChange`. */
  readonly open?: boolean;
  /** Lets it start open; from then on it opens and closes by itself. */
  readonly defaultOpen?: boolean;
  /** Called with the new state when it opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
}

// What the agent intends to do and how far it is, in one place that stays while the work goes on.
export function Plan({
  title,
  steps,
  open,
  defaultOpen = true,
  onOpenChange,
  className,
  ...rest
}: PlanProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: { title: "計画", progress: "完了した手順" },
      zh: { title: "计划", progress: "已完成的步骤" },
      "zh-Hant": { title: "執行計畫", progress: "已完成的步驟" },
      ko: { title: "작업 계획", progress: "완료된 단계" },
      fr: { title: "Plan", progress: "Étapes terminées" },
      en: { title: "Plan", progress: "Completed steps" },
    },
    { title },
  );
  const done = steps.filter((step) => step.state === "done").length;
  return (
    <section
      aria-label={text.title}
      {...rest}
      className={classes("ui-plan ui-lined", className)}
    >
      <Collapsible
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
      >
        <CollapsibleTrigger
          render={
            <button type="button" className={`ui-plan__head ${pressClass}`} />
          }
        >
          <span className="ui-plan__title">{text.title}</span>{" "}
          <span className="ui-plan__count ui-tabular">
            {doneOfText(done, steps.length, locale)}
          </span>
          <span className="ui-plan__chevron">
            <Icon icon={ChevronDown} />
          </span>
        </CollapsibleTrigger>
        <div className="ui-plan__bar">
          <Progress
            value={done}
            max={Math.max(steps.length, 1)}
            tone="accent"
            label={text.progress}
          />
        </div>
        <CollapsiblePanel>
          <AgentStepList steps={steps} />
        </CollapsiblePanel>
      </Collapsible>
    </section>
  );
}
