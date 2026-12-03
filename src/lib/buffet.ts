import { useEffect, useState } from 'react';

// Date du prochain buffet (1er dimanche du mois, 12h–17h, heure de Genève).
// Calculé côté navigateur uniquement (le site est pré-rendu : une date figée au build serait vite fausse).

/** Heure de Genève "à plat" (année, mois, jour, heure) pour un instant donné */
function genevaParts(now: Date) {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Zurich',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    hour12: false,
  });
  const p = Object.fromEntries(f.formatToParts(now).map((x) => [x.type, x.value]));
  return { y: Number(p.year), m: Number(p.month) - 1, d: Number(p.day), h: Number(p.hour) % 24 };
}

/** Jour du mois du 1er dimanche (UTC pour éviter les décalages) */
function firstSunday(y: number, m: number) {
  const dow = new Date(Date.UTC(y, m, 1)).getUTCDay(); // 0 = dimanche
  return 1 + ((7 - dow) % 7);
}

export type NextBuffet = {
  /** Date du buffet à midi UTC (sert seulement à l'affichage) */
  date: Date;
  /** Jours restants (0 = aujourd'hui) */
  daysLeft: number;
};

export function nextBuffet(now: Date = new Date()): NextBuffet {
  const g = genevaParts(now);
  let y = g.y;
  let m = g.m;
  let day = firstSunday(y, m);
  // Le buffet du mois est passé (après le jour J, ou le jour J après 17h) → mois suivant
  if (g.d > day || (g.d === day && g.h >= 17)) {
    m += 1;
    if (m > 11) {
      m = 0;
      y += 1;
    }
    day = firstSunday(y, m);
  }
  const date = new Date(Date.UTC(y, m, day, 12));
  const today = Date.UTC(g.y, g.m, g.d, 12);
  const daysLeft = Math.round((date.getTime() - today) / 86400000);
  return { date, daysLeft };
}

/** « dimanche 6 décembre » / « Sunday 6 December » */
export function formatBuffetDate(date: Date, lang: 'fr' | 'en') {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-CH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}

/** Prochain buffet, calculé après l'affichage (null pendant le pré-rendu) */
export function useNextBuffet() {
  const [next, setNext] = useState<NextBuffet | null>(null);
  useEffect(() => {
    setNext(nextBuffet());
  }, []);
  return next;
}
