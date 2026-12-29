// What the parts of a test have told the page, in its order.
export const told: string[] = [];
export const tell = (what: string) => {
  told.push(what);
};
