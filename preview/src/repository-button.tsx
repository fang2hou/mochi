import { Star } from "lucide-react";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { Icon } from "../../registry/ui/icon";
import { classes } from "../../registry/ui/part";
import { pressClass } from "../../registry/ui/press";
import { repositoryAddress } from "./agent-prompt";
import { GitHubMark } from "./github-mark";
import { useTexts } from "./language";
import { kneadRepository } from "./repository-dough";
import { frameTexts } from "./texts";
import "./repository-link.css";
import "./repository-button.css";

const hovers = matchMedia("(hover: hover)");

const useHover = () =>
  useSyncExternalStore(
    (onChange) => {
      hovers.addEventListener("change", onChange);
      return () => hovers.removeEventListener("change", onChange);
    },
    () => hovers.matches,
  );

const link = {
  href: repositoryAddress,
  target: "_blank",
  rel: "noopener",
} as const;

const star = <Icon icon={Star} color="theme" className="pv-gilding__star" />;

interface FormProps {
  readonly divides: boolean;
}

function Form({ divides }: FormProps) {
  const t = useTexts(frameTexts);
  const paint = useId();
  const root = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLSpanElement>(null);
  const plain = useRef<HTMLAnchorElement>(null);
  const plainPath = useRef<SVGPathElement>(null);
  const gradient = useRef<SVGLinearGradientElement>(null);
  const goldStop = useRef<SVGStopElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const gold = useRef<HTMLAnchorElement>(null);
  const goldPath = useRef<SVGPathElement>(null);
  const goldContent = useRef<HTMLSpanElement>(null);
  const sign = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (
      root.current === null ||
      area.current === null ||
      plain.current === null ||
      plainPath.current === null ||
      gradient.current === null ||
      goldStop.current === null
    )
      return undefined;
    return kneadRepository({
      root: root.current,
      area: area.current,
      plain: plain.current,
      plainPath: plainPath.current,
      gradient: gradient.current,
      goldStop: goldStop.current,
      word: word.current,
      gold: gold.current,
      goldPath: goldPath.current,
      goldContent: goldContent.current,
      sign: sign.current,
    });
  }, []);

  return (
    <div
      ref={root}
      className="pv-dough"
      data-form={divides ? "divides" : "whole"}
    >
      <span ref={area} className="pv-dough__area" />
      <a
        {...link}
        ref={plain}
        className={classes(
          pressClass,
          "pv-dough__piece pv-dough__plain",
          !divides && "pv-gilding",
        )}
        aria-label={divides ? t.repository : t.starName}
      >
        <svg aria-hidden className="pv-dough__plate">
          <linearGradient
            ref={gradient}
            id={paint}
            gradientUnits="userSpaceOnUse"
            y1="0"
            y2="0"
          >
            <stop className="pv-dough__side--plain" />
            <stop ref={goldStop} offset="1" className="pv-dough__side--gold" />
          </linearGradient>
          <path
            ref={plainPath}
            transform="translate(0 18)"
            fill={`url("#${paint}")`}
          />
        </svg>
        <span className="pv-dough__content">
          <Icon icon={GitHubMark} />
          {divides ? (
            <span ref={word} className="pv-dough__word">
              GitHub
            </span>
          ) : (
            <span ref={sign}>{star}</span>
          )}
        </span>
      </a>
      {divides ? (
        <a
          {...link}
          ref={gold}
          className={classes(
            pressClass,
            "pv-gilding pv-dough__piece pv-dough__gold",
          )}
          aria-label={t.starName}
        >
          <svg aria-hidden className="pv-dough__plate">
            <path ref={goldPath} fill={`url("#${paint}")`} />
          </svg>
          <span ref={goldContent} className="pv-dough__content">
            {star}
            {t.star}
          </span>
        </a>
      ) : null}
    </div>
  );
}

// One link for the mark at rest. Under a pointer or with the focus it divides in two; a finger, which cannot ask for
// that, finds mark and star in the one piece.
export function RepositoryButton() {
  const divides = useHover();
  return <Form key={String(divides)} divides={divides} />;
}
