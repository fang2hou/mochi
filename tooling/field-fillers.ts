export const fillers = [
  "at once",
  "at once, without focus",
  "at once, change alone",
  "at once, by the setter of React",
  "between bare keys",
  "by character",
  "by character, without focus",
  "by character, with pauses",
  "by character, read back",
  "by character, inserted",
  "inserted at once",
  "twice",
  "until it holds",
  "the second half without an event",
] as const;

// As the extension of a password manager writes it: the whole text by the setter of the browser, between keys without
// a name.
function fillWhole(field: HTMLInputElement, text: string) {
  const keys = () => {
    field.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, cancelable: true }),
    );
    for (const type of ["keypress", "keyup"])
      field.dispatchEvent(new KeyboardEvent(type));
  };
  field.click();
  field.focus();
  keys();
  Reflect.set(HTMLInputElement.prototype, "value", text, field);
  keys();
  for (const type of ["input", "change"])
    field.dispatchEvent(
      new Event(type, { bubbles: true, cancelable: true, composed: true }),
    );
  field.blur();
}

// What it takes for one card: the fields of the form the focus is in or, outside of any, all that stand in none. Number
// fields that are alike among them are the parts of one number, each of the same length.
export async function shareOut(
  active: HTMLInputElement,
  number: string,
): Promise<void> {
  const formOf = (field: Element) =>
    document.getElementById(field.getAttribute("form") ?? "") ??
    field.closest("form");
  const parts = [
    ...document.querySelectorAll<HTMLInputElement>(
      `input[autocomplete$="cc-number"]`,
    ),
  ].filter(
    (field) =>
      formOf(field) === formOf(active) &&
      field.type === active.type &&
      field.maxLength === active.maxLength,
  );
  const size = Math.floor(number.length / parts.length);
  for (const [index, field] of parts.entries()) {
    fillWhole(field, number.slice(index * size, (index + 1) * size));
    await new Promise((done) => setTimeout(done));
  }
}

// How password managers, browsers and scripts put a text into a field. Says what stands there once
// the field is left.
export async function fillField(
  label: string,
  text: string,
  way: (typeof fillers)[number],
): Promise<string> {
  const field = [...document.querySelectorAll("input")].find(
    (each) =>
      each.getAttribute("aria-label") === label ||
      [...(each.labels ?? [])].some((of) => of.textContent === label),
  )!;
  const write = (value: string) =>
    Reflect.set(HTMLInputElement.prototype, "value", value, field);
  const say = (type: string) =>
    field.dispatchEvent(new Event(type, { bubbles: true }));
  const key = (type: string, name: string) =>
    field.dispatchEvent(new KeyboardEvent(type, { key: name, bubbles: true }));
  const pause = () => new Promise((done) => setTimeout(done, 2));
  const put = (value: string) => {
    write(value);
    say("input");
    say("change");
  };
  const byCharacter = async (next: (letter: string) => void, rest = false) => {
    for (const letter of text) {
      key("keydown", letter);
      next(letter);
      say("input");
      key("keyup", letter);
      if (rest) await pause();
    }
    say("change");
  };
  let own = "";
  const ownText = (letter: string) => write((own += letter));

  put("");
  if (!way.endsWith("without focus")) field.focus();
  switch (way) {
    case "at once":
    case "at once, without focus":
      put(text);
      break;
    case "at once, change alone":
      write(text);
      say("change");
      break;
    case "at once, by the setter of React":
      field.value = text;
      say("input");
      break;
    case "between bare keys":
      fillWhole(field, text);
      break;
    case "by character":
    case "by character, without focus":
      await byCharacter(ownText);
      break;
    case "by character, with pauses":
      await byCharacter(ownText, true);
      break;
    case "by character, read back":
      await byCharacter((letter) => write(field.value + letter));
      break;
    case "by character, inserted":
      for (const letter of text)
        document.execCommand("insertText", false, letter);
      break;
    case "inserted at once":
      document.execCommand("insertText", false, text);
      break;
    case "twice":
      put(text);
      put(text);
      break;
    case "until it holds":
      for (let turn = 0; turn < 3 && field.value !== text; turn++) {
        put(text);
        await pause();
      }
      break;
    case "the second half without an event":
      write(text.slice(0, text.length / 2));
      say("input");
      write(text);
  }
  field.blur();
  await pause();
  return field.value;
}
