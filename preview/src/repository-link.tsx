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

// An outline that turns gold as a whole under the pointer, with the focus and under a finger of the `pv-gilding` around it.
const star = <Icon icon={Star} color="theme" className="pv-gilding__star" />;

export function StarButton() {
  const { starName, starWink } = useTexts(frameTexts);
  return (
    <IconButton
      {...link}
      className="pv-gilding pv-head__star"
      label={starWink}
      aria-label={starName}
      tone="plain"
    >
      {star}
    </IconButton>
  );
}

interface StarLinkProps {
  readonly withStar?: boolean;
}

export function StarLink({ withStar = false }: StarLinkProps) {
  const { star: name, starName } = useTexts(frameTexts);
  return (
    <Button
      {...link}
      tone="secondary"
      aria-label={starName}
      className="pv-gilding"
      leading={<Icon icon={GitHubMark} />}
      trailing={withStar ? star : null}
    >
      {name}
    </Button>
  );
}
