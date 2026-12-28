import { Avatar } from "../../../registry/ui/avatar";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardMeta,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "../../../registry/ui/preview-card";
import { describePart } from "../description";

export default describePart({
  component: "PreviewCardContent",
  code: "<PreviewCardContent><PreviewCardHeader mark={…}><PreviewCardTitle>{title}</PreviewCardTitle></PreviewCardHeader><PreviewCardText>{text}</PreviewCardText></PreviewCardContent>",
  root: ".ui-preview-card",
  variants: {},
  render: (_, cell) => (
    <PreviewCard open>
      <PreviewCardTrigger href="#">Maya Reed</PreviewCardTrigger>
      <PreviewCardContent container={cell}>
        <PreviewCardHeader mark={<Avatar name="Maya Reed" />}>
          <PreviewCardTitle>Maya Reed</PreviewCardTitle>
          <PreviewCardMeta items={["Finance", "Harbor office"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          Looks after the leases and signs what is over ten thousand.
        </PreviewCardText>
      </PreviewCardContent>
    </PreviewCard>
  ),
  layers: {
    ".ui-preview-card": { width: "fixed" },
    ".ui-preview-card__title": { text: "title" },
    // Smaller here than on its own.
    ".ui-inline-meta": { inPlace: true, shown: "facts" },
    ".ui-preview-card__text": { text: "text", shown: "text" },
    ".ui-preview-card__head > .ui-avatar": { shown: "mark" },
  },
});
