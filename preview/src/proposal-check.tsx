import { Check } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { DrawnCheck } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { DescriptionList } from "../../registry/ui/metadata";
import type { PointId } from "./proposal-state";
import type { ProposalTexts } from "./proposal-texts";

interface ProposalCheckProps {
  readonly t: ProposalTexts;
  readonly sum: string;
  readonly launch: string;
  readonly points: readonly PointId[];
  readonly textOf: (point: PointId) => string;
  readonly onConfirm: ((point: PointId) => void) | undefined;
}

// The last look before it goes out: what, to whom, and what nobody has confirmed.
export function ProposalCheck({
  t,
  sum,
  launch,
  points,
  textOf,
  onConfirm,
}: ProposalCheckProps) {
  return (
    <div className="pv-proposal__check">
      <DescriptionList
        items={[
          [t.to, t.contact],
          [t.file, t.scripts["sent"]?.file?.name ?? ""],
          [t.total, sum],
          [t.phases.launch, launch],
        ]}
      />
      {points.length === 0 ? (
        <p className="pv-proposal__settled">
          <DrawnCheck size={16} />
          {t.allSettled}
        </p>
      ) : (
        <div className="pv-proposal__points">
          <h4>{t.pointsLeft}</h4>
          <ul>
            {points.map((point) => (
              <li key={point}>
                <span>{textOf(point)}</span>
                {onConfirm !== undefined && (
                  <Button
                    tone="secondary"
                    size="compact"
                    leading={<Icon icon={Check} size={14} />}
                    aria-label={`${t.confirm} ${textOf(point)}`}
                    onClick={() => onConfirm(point)}
                  >
                    {t.confirm}
                  </Button>
                )}
              </li>
            ))}
          </ul>
          <p className="pv-proposal__aside">{t.pointsNote}</p>
        </div>
      )}
    </div>
  );
}
