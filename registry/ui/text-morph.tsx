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

export interface TextMorphProps extends Omit<PartProps<"span">, "children"> {
  readonly text: string;
  // One ref for all the places a text may move between, such as a row that turns into a button: its letters go on there.
  readonly sharedRef?: RefObject<SeenText | null>;
  // For a text in a room of its own that keeps its width: letters only go up and down, and none slides along the line.
  readonly inPlace?: boolean;
}

// A short text, a figure or a command that changes. The letters both have stay as they are; one that goes and the one
// that comes pass each other, so there is ink in the place at every moment.
export function TextMorph({
  text,
  sharedRef,
  inPlace,
  ...rest
}: TextMorphProps) {
  const props = {
    ...rest,
    children: <Letters text={text} sharedRef={sharedRef} inPlace={inPlace} />,
  };
  return usePart("span", "ui-text-morph", props);
}
