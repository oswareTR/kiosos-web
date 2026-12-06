import type { Locale } from './locales';
import type { RouteId } from './messages';

export type ImageId =
  | 'SITE-OG-01'
  | 'SITE-TEXTURE-01'
  | 'HOME-HERO-01'
  | 'HOME-CARD-CIRAKAI-01'
  | 'HOME-CARD-MISSION-01'
  | 'HOME-CARD-BENCHMARK-01'
  | 'ABOUT-BAND-COMPANY-01'
  | 'ABOUT-BAND-KIO-01'
  | 'MISSION-BAND-WHY-01'
  | 'MISSION-BAND-HOW-01'
  | 'CIRAKAI-HERO-01'
  | 'CIRAKAI-BAND-WHO-01'
  | 'CIRAKAI-BAND-TODAY-01'
  | 'BENCHMARK-CLOSING-01'
  | 'CONTACT-HERO-01'
  | 'CONTACT-BAND-NEXT-01';

type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

export const images: Record<ImageId, ImageAsset> = {
  'SITE-OG-01': {
    src: '/images/SITE-OG-01.webp',
    width: 2400,
    height: 1260,
    alt: {
      en: 'An older machinist and a younger apprentice working on a gearbox together',
      tr: 'Bir şanzıman üzerinde birlikte çalışan yaşlı bir usta ve genç bir çırak',
    },
  },
  'SITE-TEXTURE-01': {
    src: '/images/SITE-TEXTURE-01.webp',
    width: 3456,
    height: 1152,
    alt: { en: '', tr: '' },
  },
  'HOME-HERO-01': {
    src: '/images/HOME-HERO-01.webp',
    width: 2304,
    height: 1728,
    alt: {
      en: 'An auto repair shop with one mechanic at the tool wall and another at the bench',
      tr: 'Biri alet duvarında, diğeri tezgahta çalışan iki ustanın olduğu bir oto tamirhanesi',
    },
  },
  'HOME-CARD-CIRAKAI-01': {
    src: '/images/HOME-CARD-CIRAKAI-01.webp',
    width: 2048,
    height: 2048,
    alt: {
      en: 'A mechanic holding a phone next to an open motorcycle engine',
      tr: 'Açık bir motosiklet motorunun yanında telefon tutan bir usta',
    },
  },
  'HOME-CARD-MISSION-01': {
    src: '/images/HOME-CARD-MISSION-01.webp',
    width: 2048,
    height: 2048,
    alt: {
      en: 'An older machinist showing a younger apprentice how to work at the vise',
      tr: 'Yaşlı bir ustanın, genç çırağa mengenede çalışmayı göstermesi',
    },
  },
  'HOME-CARD-BENCHMARK-01': {
    src: '/images/HOME-CARD-BENCHMARK-01.webp',
    width: 2048,
    height: 2048,
    alt: {
      en: 'A checklist, caliper, pencil, and coffee on a worn wooden bench',
      tr: 'Yıpranmış ahşap tezgahta kontrol listesi, kumpas, kalem ve kahve',
    },
  },
  'ABOUT-BAND-COMPANY-01': {
    src: '/images/ABOUT-BAND-COMPANY-01.webp',
    width: 2496,
    height: 1664,
    alt: {
      en: 'A fabrication shop, with two people talking at the bench and others at work behind them',
      tr: 'Tezgahta konuşan iki kişi ve arkada çalışanların olduğu bir imalathane',
    },
  },
  'ABOUT-BAND-KIO-01': {
    src: '/images/ABOUT-BAND-KIO-01.webp',
    width: 2048,
    height: 2048,
    alt: {
      en: 'Kio, a wink and a smile drawn from a hose, a nut, a washer, and a wrench',
      tr: 'Kio: hortum, somun, pul ve anahtardan çizilmiş bir göz kırpış ve gülümseme',
    },
  },
  'MISSION-BAND-WHY-01': {
    src: '/images/MISSION-BAND-WHY-01.webp',
    width: 2560,
    height: 1600,
    alt: {
      en: 'A young mechanic alone at the bench, reaching for the vise',
      tr: 'Tezgahta yalnız duran, mengeneye uzanan genç bir usta',
    },
  },
  'MISSION-BAND-HOW-01': {
    src: '/images/MISSION-BAND-HOW-01.webp',
    width: 2560,
    height: 1600,
    alt: {
      en: 'A worker in an apron checking a phone beside parts laid out on the bench',
      tr: 'Tezgahta dizili parçaların yanında telefonuna bakan önlüklü bir çalışan',
    },
  },
  'CIRAKAI-HERO-01': {
    src: '/images/CIRAKAI-HERO-01.webp',
    width: 2304,
    height: 1728,
    alt: {
      en: 'A mechanic checking his phone beside a car raised on a lift',
      tr: 'Lifte kaldırılmış bir arabanın yanında telefonuna bakan bir usta',
    },
  },
  'CIRAKAI-BAND-WHO-01': {
    src: '/images/CIRAKAI-BAND-WHO-01.webp',
    width: 2986,
    height: 1280,
    alt: {
      en: 'Three workshops side by side: auto repair, a metal lathe, and electrical work',
      tr: 'Yan yana üç atölye: oto tamir, metal torna ve elektrik işi',
    },
  },
  'CIRAKAI-BAND-TODAY-01': {
    src: '/images/CIRAKAI-BAND-TODAY-01.webp',
    width: 2400,
    height: 1600,
    alt: {
      en: 'Two mechanics sharing tea and a conversation in the shop',
      tr: 'Atölyede çay içip sohbet eden iki usta',
    },
  },
  'BENCHMARK-CLOSING-01': {
    src: '/images/BENCHMARK-CLOSING-01.webp',
    width: 2304,
    height: 1728,
    alt: {
      en: 'A machinist measuring a metal part and writing the result on a clipboard',
      tr: 'Metal bir parçayı ölçüp sonucu panoya yazan bir usta',
    },
  },
  'CONTACT-HERO-01': {
    src: '/images/CONTACT-HERO-01.webp',
    width: 2000,
    height: 1334,
    alt: {
      en: 'A shop owner at his desk, with the workshop visible through the doorway',
      tr: 'Masasında oturan bir atölye sahibi; kapının ardında atölye görünüyor',
    },
  },
  'CONTACT-BAND-NEXT-01': {
    src: '/images/CONTACT-BAND-NEXT-01.webp',
    width: 1600,
    height: 1000,
    alt: {
      en: 'Two men shaking hands beside a workbench',
      tr: 'Tezgahın yanında tokalaşan iki adam',
    },
  },
};

export const siteOgImage = images['SITE-OG-01'].src;

export function altForImage(id: ImageId, locale: Locale): string {
  return images[id].alt[locale];
}

/** Hero photograph sitting with the page title. Benchmark has no hero image. */
export const pageHero: Partial<Record<Exclude<RouteId, 'home'>, ImageId>> = {
  cirakai: 'CIRAKAI-HERO-01',
  contact: 'CONTACT-HERO-01',
};

/** Section id → photograph. Same ids in English and Turkish. */
export const sectionImage: Partial<Record<Exclude<RouteId, 'home'>, Partial<Record<string, ImageId>>>> = {
  about: {
    company: 'ABOUT-BAND-COMPANY-01',
    kio: 'ABOUT-BAND-KIO-01',
  },
  mission: {
    why: 'MISSION-BAND-WHY-01',
    how: 'MISSION-BAND-HOW-01',
  },
  cirakai: {
    who: 'CIRAKAI-BAND-WHO-01',
    today: 'CIRAKAI-BAND-TODAY-01',
  },
  contact: {
    next: 'CONTACT-BAND-NEXT-01',
  },
};
