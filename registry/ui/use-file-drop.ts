"use client";

import { type DragEvent, useState } from "react";

// For the element files are dropped on: spread it there, and `data-dropping` says that some hang over it. Without a
// taker the browser does what it always does.
export function useFileDrop(
  onFiles: ((files: readonly File[]) => void) | undefined,
) {
  const [dropping, setDropping] = useState(false);
  return {
    "data-dropping": (dropping && onFiles !== undefined) || undefined,
    onDragOver: (event: DragEvent) => {
      if (onFiles === undefined || !event.dataTransfer.types.includes("Files"))
        return;
      event.preventDefault();
      setDropping(true);
    },
    onDragLeave: (event: DragEvent) => {
      const to = event.relatedTarget;
      if (!(to instanceof Node && event.currentTarget.contains(to)))
        setDropping(false);
    },
    onDrop: (event: DragEvent) => {
      setDropping(false);
      if (onFiles === undefined || event.dataTransfer.files.length === 0)
        return;
      event.preventDefault();
      onFiles([...event.dataTransfer.files]);
    },
  };
}
