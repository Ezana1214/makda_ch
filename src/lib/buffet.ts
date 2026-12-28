import { useEffect, useState } from 'react';

// Date du prochain buffet (1er dimanche du mois, 12h–17h, heure de Genève),
// avec les buffets exceptionnels déplacés à une autre date (voir « movedBuffets »).
// Calculé côté navigateur uniquement (le site est pré-rendu : une date figée au build serait vite fausse).

/**
 * Buffets déplacés : « replaces » est le 1er dimanche où il n'y a pas de buffet (ouvert à la carte).
 * Une fois les dates passées, le site revient tout seul au 1er dimanche du mois.
 */
const movedBuffets = [
  {
    date: '2026-12-31',
    replaces: '2027-01-03',
    closes: 22.5,
    hours: { fr: '18h–22h30', en: '6pm–10:30pm' },
    until: { fr: "Jusqu'à 22h30", en: 'Until 10:30pm' },
    name: { fr: 'réveillon, buffet éthiopien à volonté', en: "New Year's Eve, all-you-can-eat Ethiopian buffet" },
    title: { fr: 'Buffet à volonté du 31 décembre', en: "All-you-can-eat New Year's Eve buffet" },
    kicker: { fr: 'Spécial réveillon', en: "New Year's Eve special" },
    lead: {
      fr: "Pour le dernier soir de l'année, toute la cuisine de Makda en libre-service : de quoi tout goûter, à son rythme, en famille ou entre amis.",
      en: 'On the last evening of the year, all of Makda’s cooking laid out to help yourself: try everything, at your own pace, with family or friends.',
    },
    extra: {
      fr: 'Cérémonie du café éthiopienne pendant la soirée. Café et sirops à volonté inclus. Réservation conseillée.',
      en: 'Ethiopian coffee ceremony during the evening. Unlimited coffee and fruit syrups included. Booking recommended.',
    },
  },
];

type Bilingual = { fr: string; en: string };
const regular = {
  closes: 17,
  hours: { fr: '12h–17h', en: '12pm–5pm' } as Bilingual,
  until: { fr: "Jusqu'à 17h", en: 'Until 5pm' } as Bilingual,
  name: { fr: 'buffet éthiopien à volonté', en: 'all-you-can-eat Ethiopian buffet' } as Bilingual,
};

/** Heure de Genève "à plat" (année, mois, jour, heure) pour un instant donné */
function genevaParts(now: Date) {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Zurich',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });
  const p = Object.fromEntries(f.formatToParts(now).map((x) => [x.type, x.value]));
  return { y: Number(p.year), m: Number(p.month) - 1, d: Number(p.day), h: (Number(p.hour) % 24) + Number(p.minute) / 60 };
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
  hours: Bilingual;
  until: Bilingual;
  name: Bilingual;
  /** Présent seulement pour un buffet exceptionnel */
  special?: { title: Bilingual; extra: Bilingual; kicker: Bilingual; lead: Bilingual };
  /** 1er dimanche sans buffet encore à venir (à signaler aux clients) */
  cancelled?: Date;
};

const noon = (iso: string) => new Date(`${iso}T12:00:00Z`);

export function nextBuffet(now: Date = new Date()): NextBuffet {
  const g = genevaParts(now);
  const today = Date.UTC(g.y, g.m, g.d, 12);
  const upcoming = (date: Date, closes: number) =>
    date.getTime() > today || (date.getTime() === today && g.h < closes);

  const regulars = [0, 1, 2, 3]
    .map((i) => {
      const first = new Date(Date.UTC(g.y, g.m + i, 1));
      const y = first.getUTCFullYear();
      const m = first.getUTCMonth();
      return { ...regular, date: new Date(Date.UTC(y, m, firstSunday(y, m), 12)) };
    })
    .filter((r) => !movedBuffets.some((x) => noon(x.replaces).getTime() === r.date.getTime()));
  const specials = movedBuffets.map((x) => ({
    date: noon(x.date),
    closes: x.closes,
    hours: x.hours,
    until: x.until,
    name: x.name,
    special: { title: x.title, extra: x.extra, kicker: x.kicker, lead: x.lead },
  }));
  const next = [...specials, ...regulars]
    .filter((b) => upcoming(b.date, b.closes))
    .sort((a, b) => a.date.getTime() - b.date.getTime())[0];

  const moved = movedBuffets.find((x) => {
    const days = (noon(x.replaces).getTime() - today) / 86400000;
    return days <= 31 && upcoming(noon(x.replaces), regular.closes);
  });
  return {
    ...next,
    daysLeft: Math.round((next.date.getTime() - today) / 86400000),
    cancelled: moved && noon(moved.replaces),
  };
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
