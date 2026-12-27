import { Star } from "lucide-react";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { repositoryAddress } from "./agent-prompt";
import { GitHubMark } from "./github-mark";
import { useTexts } from "./language";
import { frameTexts } from "./texts";
import "./repository-link.css";

const link = {
  nativeButton: false,
  role: "link",
  render: <a href={repositoryAddress} target="_blank" rel="noopener" />,
} as const;

export function RepositoryButton() {
  const { repository } = useTexts(frameTexts);
  return (
    <IconButton
      {...link}
      className="pv-head__repository"
      label={repository}
      size="small"
      tooltipAlign="end"
    >
      <Icon icon={GitHubMark} />
    </IconButton>
  );
}

interface StarLinkProps {
  // An outline that turns gold as a whole under the pointer, with the focus and under a finger.
  readonly withStar?: boolean;
}

export function StarLink({ withStar = false }: StarLinkProps) {
  const { star, starName } = useTexts(frameTexts);
  return (
    <Button
      {...link}
      tone="secondary"
      aria-label={starName}
      className="pv-star-link"
      leading={<Icon icon={GitHubMark} />}
      trailing={
        withStar ? (
          <Icon icon={Star} color="theme" className="pv-star-link__star" />
        ) : null
      }
    >
      {star}
    </Button>
  );
}
