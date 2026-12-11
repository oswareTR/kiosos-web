import type { ImageMetadata } from 'astro';
import type { Locale } from './locales';
import type { RouteId } from './messages';
import aboutCompany from '../assets/photos/ABOUT-BAND-COMPANY-01.webp';
import benchmarkClosing from '../assets/photos/BENCHMARK-CLOSING-01.webp';
import cirakaiToday from '../assets/photos/CIRAKAI-BAND-TODAY-01.webp';
import cirakaiWho from '../assets/photos/CIRAKAI-BAND-WHO-01.webp';
import cirakaiHero from '../assets/photos/CIRAKAI-HERO-01.webp';
import contactNext from '../assets/photos/CONTACT-BAND-NEXT-01.webp';
import contactHero from '../assets/photos/CONTACT-HERO-01.webp';
import homeHero from '../assets/photos/HOME-HERO-01.webp';
import missionHow from '../assets/photos/MISSION-BAND-HOW-01.webp';
import missionWhy from '../assets/photos/MISSION-BAND-WHY-01.webp';
import siteOg from '../assets/photos/SITE-OG-01.webp';
import siteTexture from '../assets/photos/SITE-TEXTURE-01.webp';

export type ImageId =
  | 'SITE-OG-01'
  | 'SITE-TEXTURE-01'
  | 'HOME-HERO-01'
  | 'ABOUT-BAND-COMPANY-01'
  | 'MISSION-BAND-WHY-01'
  | 'MISSION-BAND-HOW-01'
  | 'CIRAKAI-HERO-01'
  | 'CIRAKAI-BAND-WHO-01'
  | 'CIRAKAI-BAND-TODAY-01'
  | 'BENCHMARK-CLOSING-01'
  | 'CONTACT-HERO-01'
  | 'CONTACT-BAND-NEXT-01';

type ImageAsset = {
  src: ImageMetadata;
  alt: Record<Locale, string>;
};

export const images: Record<ImageId, ImageAsset> = {
  'SITE-OG-01': {
    src: siteOg,
    alt: {
      en: 'An older machinist and a younger apprentice working on a gearbox together',
      tr: 'Bir şanzıman üzerinde birlikte çalışan yaşlı bir usta ve genç bir çırak',
    },
  },
  'SITE-TEXTURE-01': {
    src: siteTexture,
    alt: { en: '', tr: '' },
  },
  'HOME-HERO-01': {
    src: homeHero,
    alt: {
      en: 'An auto repair shop with one mechanic at the tool wall and another at the bench',
      tr: 'Biri alet duvarında, diğeri tezgahta çalışan iki ustanın olduğu bir oto tamirhanesi',
    },
  },
  'ABOUT-BAND-COMPANY-01': {
    src: aboutCompany,
    alt: {
      en: 'A fabrication shop, with two people talking at the bench and others at work behind them',
      tr: 'Tezgahta konuşan iki kişi ve arkada çalışanların olduğu bir imalathane',
    },
  },
  'MISSION-BAND-WHY-01': {
    src: missionWhy,
    alt: {
      en: 'A young mechanic alone at the bench, reaching for the vise',
      tr: 'Tezgahta yalnız duran, mengeneye uzanan genç bir usta',
    },
  },
  'MISSION-BAND-HOW-01': {
    src: missionHow,
    alt: {
      en: 'A worker in an apron checking a phone beside parts laid out on the bench',
      tr: 'Tezgahta dizili parçaların yanında telefonuna bakan önlüklü bir çalışan',
    },
  },
  'CIRAKAI-HERO-01': {
    src: cirakaiHero,
    alt: {
      en: 'A mechanic checking his phone beside a car raised on a lift',
      tr: 'Lifte kaldırılmış bir arabanın yanında telefonuna bakan bir usta',
    },
  },
  'CIRAKAI-BAND-WHO-01': {
    src: cirakaiWho,
    alt: {
      en: 'Three workshops side by side: auto repair, a metal lathe, and electrical work',
      tr: 'Yan yana üç atölye: oto tamir, metal torna ve elektrik işi',
    },
  },
  'CIRAKAI-BAND-TODAY-01': {
    src: cirakaiToday,
    alt: {
      en: 'Two mechanics sharing tea and a conversation in the shop',
      tr: 'Atölyede çay içip sohbet eden iki usta',
    },
  },
  'BENCHMARK-CLOSING-01': {
    src: benchmarkClosing,
    alt: {
      en: 'A machinist measuring a metal part and writing the result on a clipboard',
      tr: 'Metal bir parçayı ölçüp sonucu panoya yazan bir usta',
    },
  },
  'CONTACT-HERO-01': {
    src: contactHero,
    alt: {
      en: 'A shop owner at his desk, with the workshop visible through the doorway',
      tr: 'Masasında oturan bir atölye sahibi; kapının ardında atölye görünüyor',
    },
  },
  'CONTACT-BAND-NEXT-01': {
    src: contactNext,
    alt: {
      en: 'Two men shaking hands beside a workbench',
      tr: 'Tezgahın yanında tokalaşan iki adam',
    },
  },
};

export const siteOgAsset = images['SITE-OG-01'].src;
export const siteTextureAsset = images['SITE-TEXTURE-01'].src;

export function altForImage(id: ImageId, locale: Locale): string {
  return images[id].alt[locale];
}

/** Hero photograph sitting with the page title. Benchmark and ÇırakAI open on copy. */
export const pageHero: Partial<Record<Exclude<RouteId, 'home'>, ImageId>> = {
  contact: 'CONTACT-HERO-01',
};

/** Section id → photograph. Same ids in English and Turkish. */
export const sectionImage: Partial<Record<Exclude<RouteId, 'home'>, Partial<Record<string, ImageId>>>> = {
  about: {
    practice: 'ABOUT-BAND-COMPANY-01',
  },
  mission: {
    why: 'MISSION-BAND-WHY-01',
    how: 'MISSION-BAND-HOW-01',
  },
  cirakai: {
    idea: 'CIRAKAI-HERO-01',
    who: 'CIRAKAI-BAND-WHO-01',
    today: 'CIRAKAI-BAND-TODAY-01',
  },
  contact: {
    next: 'CONTACT-BAND-NEXT-01',
  },
};
