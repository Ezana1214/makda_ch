import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatBuffetDate, useNextBuffet } from '../lib/buffet';

/**
 * Bandeau tout en haut du site, visible automatiquement la semaine du buffet
 * (du lundi au dimanche 17h). Rien à modifier d'un mois à l'autre.
 */
const BuffetAnnouncement = () => {
  const { lang, L, to } = useLanguage();
  const next = useNextBuffet();

  if (!next || next.daysLeft > 6) return null;

  const when =
    next.daysLeft === 0
      ? L("Aujourd'hui", 'Today')
      : next.daysLeft === 1
        ? L('Demain', 'Tomorrow')
        : L('Ce ', 'This ') + formatBuffetDate(next.date, lang);

  return (
    <Link
      to={to('buffet')}
      className="block text-center px-4 py-2.5 text-sm md:text-base transition-opacity hover:opacity-90"
      style={{ backgroundColor: '#E8833A', color: '#401400' }}
    >
      <span className="font-semibold">
        {when}{lang === 'fr' ? ' :' : ':'} {L('buffet éthiopien à volonté', 'all-you-can-eat Ethiopian buffet')}
      </span>
      <span className="hidden sm:inline"> · 12h–17h · {L('30 CHF / pers.', 'CHF 30 pp')}</span>
      <span className="inline-flex items-center gap-1 ml-2 underline underline-offset-2 font-semibold">
        {next.daysLeft === 0 ? L("Jusqu'à 17h", 'Until 5pm') : L('Réserver', 'Book')} <ArrowRight size={14} />
      </span>
    </Link>
  );
};

export default BuffetAnnouncement;
