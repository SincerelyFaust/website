"use client";

import type { ReactNode } from "react";

import { QueryClientProvider } from "@tanstack/react-query";

import { getQueryClient } from "@/lib/api/query-client";

type QueryProviderProps = Readonly<{ children: ReactNode }>;

export function QueryProvider({ children }: QueryProviderProps) {
  const queryClient = getQueryClient();
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
