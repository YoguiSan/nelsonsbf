"use client";

import { useEffect } from "react";

export function EthylUiRegistry() {
  useEffect(() => {
    void import("ethyl-ui").catch((error: unknown) => {
      console.error("Failed to register ethyl-ui custom elements.", error);
    });
  }, []);

  return null;
}
