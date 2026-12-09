"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

/**
 * Ano atual. A página é estática (gerada no build), por isso o servidor envia o ano do build
 * e o navegador troca pelo ano real — o rodapé não fica "preso" no ano do último deploy.
 */
export default function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, getYear, () => buildYear);
}
