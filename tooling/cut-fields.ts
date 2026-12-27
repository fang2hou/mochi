// Runs in the page: names the fields that keep a part of their text to themselves. The scroll area around a field can only
// bring into view what the field shows in full.
export const cutFields = (): string[] =>
  [...document.querySelectorAll<HTMLElement>(".ui-textarea__input")]
    .filter((field) => field.scrollHeight - field.clientHeight > 1)
    .map(
      (field) =>
        `${field.className}: ${field.scrollHeight} px of text in ${field.clientHeight} px, and nothing scrolls it`,
    );
