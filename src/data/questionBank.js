import nubuvvetRisalet from './questions/nubuvvet-risalet.js';
import vahiyTeblig from './questions/vahiy-teblig.js';
import ilahiKitaplar from './questions/ilahi-kitaplar.js';
import felakSuresi from './questions/felak-suresi.js';
import ramazanOruc from './questions/ramazan-oruc.js';
import sahurImsakIftar from './questions/sahur-imsak-iftar.js';
import mukabeleTeravihKadir from './questions/mukabele-teravih-kadir.js';
import fitreIftarDuasi from './questions/fitre-iftar-duasi.js';
import durustluk from './questions/durustluk.js';
import merhamet from './questions/merhamet.js';
import adapNezaket from './questions/adap-nezaket.js';
import vatanSehitGazi from './questions/vatan-sehit-gazi.js';
import cahiliyeKabe from './questions/cahiliye-kabe.js';
import ailesiCocuklugu from './questions/ailesi-cocuklugu.js';
import eminHilfulfudul from './questions/emin-hilfulfudul.js';
import filSuresi from './questions/fil-suresi.js';
import kulturGelenek from './questions/kultur-gelenek.js';
import ezanSalavatMahya from './questions/ezan-salavat-mahya.js';
import mevlitEdebiyat from './questions/mevlit-edebiyat.js';
import ilahiMusiki from './questions/ilahi-musiki.js';
import { EXTRA_QUESTIONS_BY_CONCEPT } from './questions/extra-tymm-questions.js';

const BASE_QUESTIONS_BY_CONCEPT = {
  'nubuvvet-risalet': nubuvvetRisalet,
  'vahiy-teblig': vahiyTeblig,
  'ilahi-kitaplar': ilahiKitaplar,
  'felak-suresi': felakSuresi,
  'ramazan-oruc': ramazanOruc,
  'sahur-imsak-iftar': sahurImsakIftar,
  'mukabele-teravih-kadir': mukabeleTeravihKadir,
  'fitre-iftar-duasi': fitreIftarDuasi,
  durustluk,
  merhamet,
  'adap-nezaket': adapNezaket,
  'vatan-sehit-gazi': vatanSehitGazi,
  'cahiliye-kabe': cahiliyeKabe,
  'ailesi-cocuklugu': ailesiCocuklugu,
  'emin-hilfulfudul': eminHilfulfudul,
  'fil-suresi': filSuresi,
  'kultur-gelenek': kulturGelenek,
  'ezan-salavat-mahya': ezanSalavatMahya,
  'mevlit-edebiyat': mevlitEdebiyat,
  'ilahi-musiki': ilahiMusiki
};

export const QUESTIONS_BY_CONCEPT = Object.fromEntries(
  Object.entries(BASE_QUESTIONS_BY_CONCEPT).map(([conceptId, list]) => [
    conceptId,
    [...list, ...(EXTRA_QUESTIONS_BY_CONCEPT[conceptId] || [])]
  ])
);

export const ALL_QUESTIONS = Object.values(QUESTIONS_BY_CONCEPT).flat();
