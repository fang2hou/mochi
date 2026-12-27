// The bars and gaps of each symbol of Code 128, in modules.
const symbols =
  "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112".split(
    " ",
  );

const [toDigits, toLetters, startLetters, startDigits, stop] = [
  99, 100, 104, 105, 106,
];

const digitsAt = (text: string, at: number) =>
  /^\d*/.exec(text.slice(at))?.[0].length ?? 0;

// Two digits share one symbol, which pays off from four in a row, or where nothing else is written.
export function symbolsOf(text: string): readonly number[] {
  if (!/^[\x20-\x7e]+$/.test(text))
    throw new RangeError("A bar code holds plain Latin letters and digits.");
  const isPacked = (at: number) => {
    const run = digitsAt(text, at);
    return run >= 4 || (run === 2 && text.length === 2);
  };
  let inDigits = isPacked(0);
  const values = [inDigits ? startDigits : startLetters];
  for (let at = 0; at < text.length;) {
    if (inDigits && digitsAt(text, at) < 2) {
      inDigits = false;
      values.push(toLetters);
    } else if (!inDigits && digitsAt(text, at) % 2 === 0 && isPacked(at)) {
      inDigits = true;
      values.push(toDigits);
    }
    values.push(
      inDigits ? Number(text.slice(at, at + 2)) : text.charCodeAt(at) - 32,
    );
    at += inDigits ? 2 : 1;
  }
  const sum = values.reduce(
    (total, value, place) => total + value * Math.max(1, place),
    0,
  );
  return [...values, sum % 103, stop];
}

export interface BarCode {
  // In modules, without the quiet zone of ten at either side.
  readonly width: number;
  // Fills a box one unit high.
  readonly path: string;
}

export function barCode(text: string): BarCode {
  let width = 0;
  let path = "";
  for (const symbol of symbolsOf(text))
    [...(symbols[symbol] ?? "")].forEach((size, place) => {
      if (place % 2 === 0) path += `M${width} 0h${size}v1h-${size}z`;
      width += Number(size);
    });
  return { width, path };
}
