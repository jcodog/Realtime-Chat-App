"use client";

import { RealtimeProvider as Provider } from "@upstash/realtime/client";

export const RealtimeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return <Provider>{children}</Provider>;
};
