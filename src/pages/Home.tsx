import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { restaurantJsonLd, restaurantJsonLdEn } from '../data/restaurant';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import GoogleReviewBadge from '../components/GoogleReviewBadge';
import TheForkWidget from '../components/TheForkWidget';
import { useLanguage } from '../context/LanguageContext';
import BuffetBanner from '../components/BuffetBanner';
import FeaturedDishes from '../components/FeaturedDishes';
import InfoAccess from '../components/InfoAccess';
import BookingCTA from '../components/BookingCTA';
import { LatestArticles } from './Journal';
import GiftBanner from '../components/GiftBanner';

const Home = () => {
  const { language, L, to } = useLanguage();

  return (
    <>
      <Seo
        path={to('home')}
        title={L(
          'Makda – Restaurant éthiopien et érythréen à Bernex, Genève',
          'Makda – Ethiopian & Eritrean restaurant in Bernex, Geneva'
        )}
        description={L(
          'Restaurant éthiopien et érythréen à Bernex (Genève) : injera sans gluten, plats mijotés, options vegan, buffet à volonté le 1er dimanche du mois. Parking gratuit.',
          'Ethiopian and Eritrean restaurant in Bernex, Geneva: gluten-free injera, slow-cooked stews, vegan options and an all-you-can-eat buffet on the first Sunday of the month. Free parking.'
        )}
        jsonLd={language === 'en' ? restaurantJsonLdEn : restaurantJsonLd}
      />

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/source/salle-makda-1920.webp"
            srcSet="/source/salle-makda-960.webp 960w, /source/salle-makda-1920.webp 1920w"
            sizes="100vw"
            fetchPriority="high"
            alt={language === 'fr' ? 'Salle du restaurant Makda à Bernex' : 'Dining room of Makda restaurant in Bernex'}
            className="w-full h-full object-cover bg-cover bg-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"></div>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, oklab(34.9897% .0594851 .0405992/.15), transparent)' }}></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto"
        >
          <h1 className="text-sm md:text-base mb-4 uppercase tracking-widest text-accent">
            {language === 'fr' ? 'Restaurant éthiopien & érythréen à Bernex, Genève' : 'Ethiopian & Eritrean restaurant in Bernex, Geneva'}
          </h1>
          <p className="text-5xl md:text-7xl font-serif mb-6 leading-tight text-white" style={{ fontWeight: 400 }}>
            {language === 'fr' ? (
              <>Un voyage culinaire<br />au cœur de l'Afrique</>
            ) : (
              <>A culinary journey<br />to the heart of Africa</>
            )}
          </p>
          <p className="text-lg md:text-xl mb-10 text-text max-w-3xl mx-auto" style={{ fontWeight: 400 }}>
            {language === 'fr'
              ? 'Une expérience authentique à Bernex, où chaque plat raconte une histoire millénaire de partage et de saveurs.'
              : 'An authentic experience in Bernex, where every dish tells an age-old story of sharing and flavour.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link
              to={to('menu')}
              className="text-brown-dark px-8 py-4 rounded-full hover:opacity-90 transition-opacity text-base inline-flex items-center justify-center gap-2"
              style={{ backgroundColor: '#D3B695', fontWeight: 300 }}
            >
              {language === 'fr' ? 'Découvrir le Menu' : 'Discover the Menu'}
            </Link>
            <TheForkWidget />
          </div>
          <div className="flex items-center justify-center">
            <GoogleReviewBadge />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      <BuffetBanner />

      <section className="py-24 px-4" style={{ backgroundColor: '#EBCDAD' }}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/source/salle-makda-tables-800.webp"
                  loading="lazy"
                  alt={L('Salle du restaurant Makda à Bernex, tables dressées', 'Laid tables in the dining room at Makda, Bernex')}
                  className="w-full h-80 object-cover rounded-2xl shadow-xl"
                />
                <img
                  src="/source/salle-makda-clients-800.webp"
                  loading="lazy"
                  alt={L('Clients attablés dans la salle de Makda', 'Guests dining at Makda')}
                  className="w-full h-80 object-cover rounded-2xl shadow-xl mt-12"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-6" style={{ color: '#5A2B20', fontWeight: 400 }}>
                {language === 'fr' ? 'Votre restaurant au cœur de Bernex' : 'Your restaurant in the heart of Bernex'}
              </h2>
              <p className="text-lg leading-relaxed mb-6" style={{ color: '#7A5852', fontWeight: 400 }}>
                {language === 'fr'
                  ? 'Makda est un restaurant familial installé rue de Bernex, au centre du village, à l\'ouest de Genève. On y vient de Bernex, de Lully et de Sézenove, mais aussi de Confignon, d\'Onex, d\'Aire-la-Ville ou du centre-ville : le tram 14 s\'arrête à Bernex et le parking est gratuit. Pour un déjeuner, un dîner en famille ou une soirée entre amis, Makda est l\'endroit idéal.'
                  : 'Makda is a family-run restaurant on Rue de Bernex, in the centre of the village, west of Geneva. Guests come from Bernex, Lully and Sézenove, as well as Confignon, Onex, Aire-la-Ville and the city centre: tram 14 runs to Bernex and parking is free. For lunch, a family dinner or an evening with friends, Makda is the ideal place.'}
              </p>
              <p className="text-lg leading-relaxed mb-8" style={{ color: '#7A5852', fontWeight: 400 }}>
                {language === 'fr'
                  ? 'Laissez-vous transporter par une atmosphère conviviale et des saveurs raffinées qui éveilleront vos sens. Profitez d\'un moment de détente et de partage autour de la richesse culinaire de la Corne de l\'Afrique.'
                  : 'Let yourself be transported by a friendly atmosphere and refined flavors that will awaken your senses. Enjoy a moment of relaxation and sharing around the culinary richness of the Horn of Africa.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-x-8 gap-y-3">
                <Link
                  to={to('history')}
                  className="inline-flex items-center gap-2 text-lg hover:gap-4 transition-all underline"
                  style={{ color: '#5A2B20', fontWeight: 400 }}
                >
                  {language === 'fr' ? 'Notre histoire et traditions' : 'Our story and traditions'}
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to={to('access')}
                  className="inline-flex items-center gap-2 text-lg hover:gap-4 transition-all underline"
                  style={{ color: '#5A2B20', fontWeight: 400 }}
                >
                  {language === 'fr' ? 'Venir à Bernex' : 'Getting to Bernex'}
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <FeaturedDishes />

      <section className="py-24 px-4 text-white" style={{ backgroundColor: '#401400' }}>
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-4"
          >
            <p className="text-sm uppercase tracking-widest mb-3" style={{ color: '#E5C7A4' }}>
              {language === 'fr' ? 'Traiteur & Événements' : 'Catering & Events'}
            </p>
            <h2 className="text-4xl md:text-5xl font-serif mb-6" style={{ color: '#FFFFFF', fontWeight: 400 }}>
              {language === 'fr' ? 'Nos Services sur Mesure' : 'Our Custom Services'}
            </h2>
            <p className="text-lg max-w-3xl mx-auto mb-16" style={{ color: '#D9D1CC' }}>
              {language === 'fr'
                ? 'Au-delà de notre restaurant, nous apportons l\'excellence de Makda à vos événements les plus précieux.'
                : 'Beyond our restaurant, we bring the excellence of Makda to your most precious events.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12" style={{ backgroundColor: '#5A2B20' }}>
            {[
              {
                title: language === 'fr' ? 'Mariages' : 'Weddings',
                description: language === 'fr'
                  ? 'Faites de votre jour spécial un véritable festin pour vos proches avec nos menus élégants.'
                  : 'Make your special day a true feast for your loved ones with our elegant menus.',
                image: '/source/buffet-poulet-makda-800.webp',
                alt: L('Plats de fête préparés par Makda pour un événement', 'Festive dishes prepared by Makda for an event'),
                link: to('weddings'),
              },
              {
                title: language === 'fr' ? 'Événements d\'entreprise' : 'Corporate Events',
                description: language === 'fr'
                  ? 'Séminaires, cocktails ou dîners de gala : une touche d\'excellence pour vos équipes et vos clients.'
                  : 'Seminars, cocktails or gala dinners: a touch of excellence for your team and clients.',
                image: '/source/buffet-salle-makda-800.webp',
                alt: L('Buffet traiteur Makda installé pour un événement', 'Makda catering buffet set up for an event'),
                link: to('corporate'),
              },
              {
                title: language === 'fr' ? 'Fêtes privées' : 'Private Parties',
                description: language === 'fr'
                  ? 'Anniversaires ou soirées entre amis, nous prenons soin de tout pour vous.'
                  : 'Birthdays or evenings with friends, we take care of everything for you.',
                image: '/source/convives-makda-800.webp',
                alt: L('Famille et amis réunis pour un repas chez Makda', 'Family and friends sharing a meal at Makda'),
                link: to('parties'),
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-cream text-brown-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-serif mb-3" style={{ fontWeight: 300 }}>{service.title}</h3>
                  <p className="text-brown-dark/80 leading-relaxed mb-4" style={{ fontWeight: 400 }}>{service.description}</p>
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 text-gold-muted hover:gap-4 transition-all text-sm"
                    style={{ fontWeight: 300 }}
                  >
                    {language === 'fr' ? 'EN SAVOIR PLUS' : 'LEARN MORE'}
                    <span className="sr-only"> : {service.title}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to={to('catering')}
              className="inline-block border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-brown-dark transition-colors text-base"
              style={{ fontWeight: 300 }}
            >
              {language === 'fr' ? 'Voir toutes nos offres traiteur' : 'View all our catering offers'}
            </Link>
          </div>
        </div>
      </section>

      <GiftBanner />
      <LatestArticles />
      <InfoAccess />

      <BookingCTA dark />
    </>
  );
};

export default Home;
