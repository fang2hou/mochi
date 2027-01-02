// The example that says most about a screen in a picture, where that is not the first one.
const moments: Readonly<Record<string, string>> = {
  "document-making": "reviewing",
  "mcp-servers": "one-server",
  "writing-with-agent": "reviewing",
};

export const momentOf = (screen: string): string | undefined => moments[screen];
