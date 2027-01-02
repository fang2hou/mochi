import { Badge } from "../../registry/ui/badge";
import { useTexts } from "./language";
import { isReviewed } from "./reviewed";
import { screenTexts } from "./screen-texts";

export function ReviewedBadge({ screen }: { readonly screen: string }) {
  const t = useTexts(screenTexts);
  return isReviewed(screen) ? (
    <Badge tone="success" size="row" className="pv-reviewed">
      {t.reviewed}
    </Badge>
  ) : null;
}
