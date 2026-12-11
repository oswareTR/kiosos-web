import type { Locale } from './locales';

export type RouteId =
  | 'home'
  | 'about'
  | 'mission'
  | 'benchmark'
  | 'cirakai'
  | 'contact';

export const routePaths: Record<RouteId, string> = {
  home: '/',
  about: '/about',
  mission: '/mission',
  benchmark: '/benchmark',
  cirakai: '/cirakai',
  contact: '/contact',
};

type NotFoundCopy = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  cta: string;
};

type Messages = {
  site: { title: string; description: string };
  notFound: NotFoundCopy;
  nav: {
    site: string;
    otherMenu: string;
    productsMenu: string;
    home: string;
    about: string;
    mission: string;
    benchmark: string;
    cirakai: string;
    contact: string;
  };
  theme: { toggle: string; toLight: string; toDark: string };
  locale: { switch: string; en: string; tr: string };
  logo: { home: string };
};

export const messages: Record<Locale, Messages> = {
  en: {
    site: {
      title: 'Kiosos — AI research and frontier engineering',
      description:
        'Kiosos is an AI research and frontier deployed engineering company. ÇırakAI turns a phone camera into a spatial memory you can measure and question.',
    },
    nav: {
      site: 'Site',
      otherMenu: 'Other',
      productsMenu: 'Product',
      home: 'Home',
      about: 'About',
      mission: 'Mission',
      benchmark: 'Benchmark',
      cirakai: 'ÇırakAI',
      contact: 'Contact',
    },
    theme: {
      toggle: 'Toggle theme',
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
    },
    locale: {
      switch: 'Language',
      en: 'English',
      tr: 'Türkçe',
    },
    logo: { home: 'Kiosos — home' },
    notFound: {
      title: 'Page not found',
      description: 'The page you requested does not exist.',
      heading: '404',
      lead: 'This page doesn’t exist or was moved.',
      cta: 'Back to home',
    },
  },
  tr: {
    site: {
      title: 'Kiosos — yapay zekâ araştırması ve ileri mühendislik',
      description:
        'Kiosos, yapay zekâ araştırması ve sahada çalışan ileri mühendislik üzerine kurulu bir şirkettir. ÇırakAI, telefon kamerasını ölçülebilir bir mekânsal hafızaya çevirir.',
    },
    nav: {
      site: 'Site',
      otherMenu: 'Diğer',
      productsMenu: 'Ürün',
      home: 'Ana sayfa',
      about: 'Hakkımızda',
      mission: 'Misyon',
      benchmark: 'Benchmark',
      cirakai: 'ÇırakAI',
      contact: 'İletişim',
    },
    theme: {
      toggle: 'Tema değiştir',
      toLight: 'Açık temaya geç',
      toDark: 'Koyu temaya geç',
    },
    locale: {
      switch: 'Dil',
      en: 'English',
      tr: 'Türkçe',
    },
    logo: { home: 'Kiosos — ana sayfa' },
    notFound: {
      title: 'Sayfa bulunamadı',
      description: 'İstediğiniz sayfa mevcut değil.',
      heading: '404',
      lead: 'Bu sayfa yok veya taşınmış olabilir.',
      cta: 'Ana sayfaya dön',
    },
  },
};

export function getMessages(locale: Locale) {
  return messages[locale];
}
