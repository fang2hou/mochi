"use client";

import { Component, createRef, type RefObject } from "react";
import {
  type LetterTransition,
  letterTransition,
  type SeenText,
} from "./letter-transition";
import { type PartProps, usePart } from "./part";
import "./text-morph.css";

interface LettersProps {
  readonly text: string;
  readonly sharedRef?: RefObject<SeenText | null> | undefined;
  readonly inPlace?: boolean | undefined;
}

// A class, for only `getSnapshotBeforeUpdate` sees the letters where they are before React writes the new ones.
class Letters extends Component<LettersProps> {
  readonly #text = createRef<HTMLSpanElement>();
  readonly #stage = createRef<HTMLSpanElement>();
  #passage: LetterTransition | undefined;

  override componentDidMount() {
    const text = this.#text.current;
    const stage = this.#stage.current;
    const root = text?.parentElement;
    if (text && stage && root)
      this.#passage = letterTransition(root, text, stage);
    const { sharedRef } = this.props;
    if (!sharedRef?.current) return;
    this.#passage?.arrive(sharedRef.current);
    sharedRef.current = null;
  }

  override getSnapshotBeforeUpdate(before: LettersProps): SeenText | null {
    if (before.text === this.props.text) return null;
    return this.#passage?.seen() ?? null;
  }

  override componentDidUpdate(
    before: LettersProps,
    _: unknown,
    seen: SeenText | null,
  ) {
    if (before.text === this.props.text) return;
    if (seen === null) this.#passage?.end();
    else this.#passage?.pass(seen, this.props.inPlace);
  }

  override componentWillUnmount() {
    const { sharedRef } = this.props;
    if (sharedRef) sharedRef.current = this.#passage?.seen() ?? null;
    this.#passage?.end();
  }

  override render() {
    return (
      <>
        <span ref={this.#text}>{this.props.text}</span>
        <span className="ui-beside-words" aria-hidden>
          <span
            ref={this.#stage}
            className="ui-text-morph__passage ui-chrome"
          />
        </span>
      </>
    );
  }
}

interface TextMorphOwnProps extends Omit<PartProps<"span">, "children"> {
  /** The displayed string; on change, shared characters stay in place while differing ones crossfade. */
  readonly text: string;
  /**
   * A shared ref across mounted locations (such as a row morphing into a button) so characters animate between them.
   */
  readonly sharedRef?: RefObject<SeenText | null>;
  /** Animates characters vertically only. Use it inside fixed-width containers. */
  readonly inPlace?: boolean;
}

interface FreeText {
  readonly variants?: undefined;
  readonly align?: undefined;
}

interface TextWithRoom {
  /** All candidate strings that may appear here, reserving the widest width so surrounding content never shifts. */
  readonly variants: readonly string[];
  /** Horizontal alignment of shorter strings within the width reserved by `variants`. */
  readonly align?: "start" | "center" | "end";
}

export type TextMorphProps = TextMorphOwnProps & (FreeText | TextWithRoom);

// A short text, a figure or a command that changes. The letters both have stay as they are; one that goes and the one
// that comes pass each other, so there is ink in the place at every moment.
export function TextMorph({
  text,
  sharedRef,
  inPlace,
  variants,
  align = "start",
  ...rest
}: TextMorphProps) {
  const letters = (
    <Letters
      text={text}
      sharedRef={sharedRef}
      inPlace={inPlace ?? variants !== undefined}
    />
  );
  const isFree = variants === undefined;
  const props = {
    ...rest,
    "data-align": isFree ? undefined : align,
    children: isFree ? (
      letters
    ) : (
      <>
        <span className="ui-text-morph">{letters}</span>
        {[...new Set(variants)].map((each) => (
          <span key={each} className="ui-text-morph-room__text" aria-hidden>
            {each}
          </span>
        ))}
      </>
    ),
  };
  return usePart(
    "span",
    isFree ? "ui-text-morph" : "ui-text-morph-room",
    props,
  );
}
