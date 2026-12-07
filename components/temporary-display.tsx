"use client";

import {type ReactNode, useEffect, useState} from "react";
import moment from "moment";
import "moment/locale/pt-br";
import {appConfigs} from "@/resources/resources";

// Limite maximo seguro de 32 bits para setTimeout (~24,8 dias).
const MAX_TIMEOUT_MS = 2_147_483_647;

const ACCEPTED_DATETIME_FORMATS = [
  appConfigs["datetime-format"],
  "YYYY-MM-DDTHH:mm:ss",
];

type DisplayStatus = "before_start" | "visible" | "expired" | "invalid";

type TemporaryDisplayProps = {
  /** Data e hora limite de exibicao (YYYY-MM-DD HH:mm:ss ou YYYY-MM-DDTHH:mm:ss, fuso BRT / UTC-3). */
  expiresAt: string;
  /** Data e hora opcional de inicio de exibicao (YYYY-MM-DD HH:mm:ss ou YYYY-MM-DDTHH:mm:ss, fuso BRT / UTC-3). */
  startsAt?: string;
  children: ReactNode;
};

function parseDateTime(value: string) {
  moment.locale(appConfigs.locale.toLowerCase());
  return moment(value, ACCEPTED_DATETIME_FORMATS, true).utcOffset(
    appConfigs.UTC,
    true
  );
}

function getDisplayWindowState(expiresAt: string, startsAt?: string): {
  status: DisplayStatus;
  nextTransitionMs: number | null;
} {
  const expirationDate = parseDateTime(expiresAt);

  if (!expirationDate.isValid()) {
    return {status: "invalid", nextTransitionMs: null};
  }

  const startDate = startsAt ? parseDateTime(startsAt) : null;

  if (startDate && (!startDate.isValid() || startDate.isAfter(expirationDate))) {
    return {status: "invalid", nextTransitionMs: null};
  }

  const now = moment().utcOffset(appConfigs.UTC);

  if (startDate && now.isBefore(startDate)) {
    return {status: "before_start", nextTransitionMs: startDate.diff(now)};
  }

  if (now.isAfter(expirationDate)) {
    return {status: "expired", nextTransitionMs: null};
  }

  return {status: "visible", nextTransitionMs: expirationDate.diff(now)};
}

export function TemporaryDisplay({
  expiresAt,
  startsAt,
  children,
}: TemporaryDisplayProps) {
  const [, setTransitionCount] = useState(0);
  const {status} = getDisplayWindowState(expiresAt, startsAt);

  useEffect(() => {
    if (status !== "before_start" && status !== "visible") {
      return;
    }

    const {nextTransitionMs} = getDisplayWindowState(expiresAt, startsAt);

    if (nextTransitionMs === null || nextTransitionMs > MAX_TIMEOUT_MS) {
      return;
    }

    // Margem de 10ms garante que o relogio ja tenha ultrapassado o limite ao reavaliar.
    const delayMs = Math.max(nextTransitionMs, 0) + 10;
    const transitionTimer = setTimeout(() => {
      setTransitionCount((count) => count + 1);
    }, delayMs);

    return () => clearTimeout(transitionTimer);
  }, [expiresAt, startsAt, status]);

  if (status !== "visible") {
    return null;
  }

  return <>{children}</>;
}
