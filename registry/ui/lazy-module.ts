"use client";

import { useEffect, useState } from "react";
import { reportError } from "./error-reports";

export interface LazyModule<T> {
  // Starts loading once; later calls share the same download.
  readonly preload: () => Promise<void>;
  readonly loaded: () => T | undefined;
}

export function lazyModule<T>(load: () => Promise<T>): LazyModule<T> {
  let value: T | undefined;
  let loading: Promise<void> | undefined;
  const preload = () => {
    loading ??= load()
      .then((loadedValue) => {
        value = loadedValue;
        return undefined;
      })
      .catch((error: unknown) => {
        loading = undefined;
        console.error(error);
        reportError("background", error);
      });
    return loading;
  };
  return { preload, loaded: () => value };
}

// The code once it is here, or undefined while it loads so the caller draws the skeleton for it. Code that arrived
// earlier (a hover, an idle preload) is returned in the same render, without a placeholder in between.
export function useLazyModule<T>(code: LazyModule<T>): T | undefined {
  const [, arrived] = useState(0);
  const value = code.loaded();
  useEffect(() => {
    if (value !== undefined) return undefined;
    let current = true;
    void code.preload().then(() => {
      if (current) arrived((count) => count + 1);
      return undefined;
    });
    return () => {
      current = false;
    };
  }, [code, value]);
  return value;
}
