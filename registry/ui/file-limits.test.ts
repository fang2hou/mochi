import { expect, test } from "bun:test";
import { namesOfKinds, sortFiles } from "./file-limits";

const file = (name: string, type: string, size = 10) => ({ name, type, size });

test("each file is taken or refused for its own reason", () => {
  const photo = file("a.JPG", "image/jpeg");
  const large = file("b.pdf", "application/pdf", 90);
  const sheet = file("c.xlsx", "");
  const second = file("d.pdf", "application/pdf");
  expect(
    sortFiles([photo, large, sheet, second], {
      accept: "image/*, .pdf",
      maxBytes: 50,
    }),
  ).toEqual({
    taken: [photo],
    refused: [
      { file: large, why: "tooLarge" },
      { file: sheet, why: "wrongKind" },
      { file: second, why: "onlyOne" },
    ],
  });
});

test("the kinds are said in words, each once", () => {
  const media = { image: "Images", audio: "Audio", video: "Video" };
  expect(
    namesOfKinds(
      "image/*,.pdf,application/pdf,application/vnd.ms-excel",
      media,
    ),
  ).toEqual(["Images", "PDF"]);
});
