import type { Locale } from './locales';
import type { RouteId } from './messages';

export const slogan: Record<Locale, string> = {
  en: 'Kiosos — master know-how meets the details that run your shop.',
  tr: 'Kiosos — ustanın bilgisi, işinizin önemli detaylarıyla buluşur.',
};

export type Point = {
  title: string;
  text: string;
};

export type ContentSection = {
  id: string;
  kicker: string;
  statement: string;
  statementHref?: string;
  body?: string;
  points?: Point[];
};

export type PageCta = {
  label: string;
  route: RouteId;
};

export type ContactLink = {
  label: string;
  href: string;
};

export type RichPageCopy = {
  title: string;
  description: string;
  heading: string;
  tagline: string;
  sections: ContentSection[];
  ctas?: PageCta[];
  contactLinks?: ContactLink[];
};

export type HomeCopy = {
  description: string;
  headlineBefore: string;
  headlineAccent: string;
  headlineAfter: string;
  intro: string;
  exploreLabel: string;
  cards: { route: RouteId; kicker: string; title: string; blurb: string }[];
  missionLinkLabel: string;
};

const contactLinks: ContactLink[] = [
  { label: 'contact@osware.org', href: 'mailto:contact@osware.org' },
  { label: 'contact@kiosos.com', href: 'mailto:contact@kiosos.com' },
  { label: 'osware.org', href: 'https://osware.org' },
  { label: '+90 551 469 5665', href: 'tel:+905514695665' },
];

const enPages: Record<Exclude<RouteId, 'home'>, RichPageCopy> = {
  about: {
    title: 'About',
    description:
      'Kiosos builds AI for workshops and trades — where master know-how and the details of the job matter.',
    heading: 'About',
    tagline: 'Help where the work is hard.',
    sections: [
      {
        id: 'name',
        kicker: 'The name',
        statement: 'Kio and SOS — help in the spelling.',
        body: 'Kiosos is built to show up when the job is tough: on the bench, not in a slide deck.',
      },
      {
        id: 'company',
        kicker: 'What we do',
        statement: 'AI that fits the shop.',
        body: 'We connect what your best people know with what everyone on the floor needs — starting with ÇırakAI for workshops and repair trades.',
      },
      {
        id: 'kio',
        kicker: 'The mark',
        statement: 'Meet Kio.',
        body: 'A wink and a smile — practical help, not a chat toy.',
      },
    ],
    ctas: [
      { label: 'Our mission', route: 'mission' },
      { label: 'Contact', route: 'contact' },
    ],
  },
  mission: {
    title: 'Mission',
    description:
      'Kiosos keeps craft knowledge in the workshop — so expertise stays when people move on.',
    heading: 'Mission',
    tagline: 'The know-how stays on the floor.',
    sections: [
      {
        id: 'why',
        kicker: 'The problem',
        statement: 'When the usta leaves, the answers go too.',
        body: 'In small shops, the hardest fixes live in memory — who fixed it last time, where the tool is, what changed on the bench. We build so that knowledge is still there tomorrow.',
      },
      {
        id: 'how',
        kicker: 'Our answer',
        statement: 'Ask the workshop, not the manual.',
        body: 'ÇırakAI turns what the camera sees into memory you can question in plain language — built for trades, starting with your phone.',
      },
      {
        id: 'promise',
        kicker: 'Our promise',
        statement: 'Serious AI. Real benches.',
        body: 'We test our work before we ask you to trust it. Details on the Benchmark page; the product story on ÇırakAI.',
      },
    ],
    ctas: [
      { label: 'ÇırakAI', route: 'cirakai' },
      { label: 'Contact', route: 'contact' },
    ],
  },
  benchmark: {
    title: 'Benchmark',
    description:
      'Kiosos spatial benchmark — first results on how leading AI handles real spatial questions.',
    heading: 'Benchmark',
    tagline: 'Tested before we ask you to rely on it.',
    sections: [
      {
        id: 'why',
        kicker: 'For you',
        statement: 'You deserve AI that understands space.',
        body: 'We run our own spatial tests in the open — so what we build for your workshop stands on facts you can see below.',
      },
    ],
    ctas: [
      { label: 'ÇırakAI', route: 'cirakai' },
      { label: 'Contact', route: 'contact' },
    ],
  },
  cirakai: {
    title: 'ÇırakAI',
    description:
      'ÇırakAI — workshop memory from your phone. Ask where things are, how a job was done, and what changed on the bench.',
    heading: 'ÇırakAI',
    tagline: 'The bench remembers what matters.',
    sections: [
      {
        id: 'idea',
        kicker: 'What you get',
        statement: 'Point the phone. Ask in your words.',
        body: 'ÇırakAI builds a spatial memory from live video — so anyone on the team can find answers the usta used to carry in their head.',
      },
      {
        id: 'who',
        kicker: 'Who it is for',
        statement: 'Repair shops. Fabrication. Small teams.',
        body: 'Built for industrial SMEs where expertise is scarce and every minute on the bench counts.',
        points: [
          { title: 'Start on the phone', text: 'No heavy setup on day one — use what you already carry.' },
          { title: 'Workshop language', text: 'Tools, bays, jobs — not office small talk.' },
          { title: 'Team memory', text: 'Onboard faster; fewer repeat mistakes.' },
        ],
      },
      {
        id: 'today',
        kicker: 'Today',
        statement: 'Early access is opening soon.',
        body: 'We are preparing the first demos with real workshops. Write to us if you want to be among the first to try it.',
      },
    ],
    ctas: [
      { label: 'Contact', route: 'contact' },
      { label: 'Our mission', route: 'mission' },
    ],
  },
  contact: {
    title: 'Contact',
    description: 'Talk to Kiosos about ÇırakAI, a pilot in your workshop, or a simple question.',
    heading: 'Contact',
    tagline: 'One message is enough.',
    sections: [
      {
        id: 'reach',
        kicker: 'Who should write',
        statement: 'Shop owners, foremen, curious teams.',
        body: 'Tell us what you make or fix and what you wish the bench could remember. We read every note.',
      },
      {
        id: 'next',
        kicker: 'What happens next',
        statement: 'We reply. We listen.',
        body: 'If ÇırakAI fits your work, we will talk about a pilot — no pressure, no jargon.',
      },
    ],
    ctas: [{ label: 'ÇırakAI', route: 'cirakai' }],
    contactLinks,
  },
};

const trPages: Record<Exclude<RouteId, 'home'>, RichPageCopy> = {
  about: {
    title: 'Hakkımızda',
    description:
      'Kiosos, atölye ve teknik işler için yapay zekâ geliştirir — usta bilgisi ve işin detayı burada.',
    heading: 'Hakkımızda',
    tagline: 'İş zorlaşınca yanınızda.',
    sections: [
      {
        id: 'name',
        kicker: 'İsim',
        statement: 'Kio ve SOS — yardım yazımın içinde.',
        body: 'Kiosos, iş zorlaştığında devreye girer: tezgâhın başında, sunumda değil.',
      },
      {
        id: 'company',
        kicker: 'Ne yapıyoruz',
        statement: 'Atölyeye uyan yapay zekâ.',
        body: 'En iyi çalışanlarınızın bildiğini, sahada herkesin ihtiyaç duyduğu detaylarla buluşturuyoruz — onarım ve imalat atölyeleri için ÇırakAI ile.',
      },
      {
        id: 'kio',
        kicker: 'İşaret',
        statement: 'Kio ile tanışın.',
        body: 'Bir kırpış, bir gülümseme — pratik yardım, sohbet oyuncağı değil.',
      },
    ],
    ctas: [
      { label: 'Misyonumuz', route: 'mission' },
      { label: 'İletişim', route: 'contact' },
    ],
  },
  mission: {
    title: 'Misyon',
    description:
      'Kiosos, ustalık bilgisini atölyede tutar — insan değişse de cevaplar kaybolmasın.',
    heading: 'Misyon',
    tagline: 'Bilgi tezgâhta kalsın.',
    sections: [
      {
        id: 'why',
        kicker: 'Sorun',
        statement: 'Usta gider, cevaplar da gider.',
        body: 'Küçük atölyelerde en zor işler hafızada yaşar — geçen sefer nasıl yapıldı, alet nerede, tezgâhta ne değişti. Biz, yarın da orada olsun diye kuruyoruz.',
      },
      {
        id: 'how',
        kicker: 'Cevabımız',
        statement: 'Kılavuza değil, atölyeye sorun.',
        body: 'ÇırakAI, kameranın gördüğünü sizin dilinizle sorabileceğiniz bir hafızaya dönüştürür — teknik işler için, telefonla başlar.',
      },
      {
        id: 'promise',
        kicker: 'Sözümüz',
        statement: 'Ciddi yapay zekâ. Gerçek tezgâh.',
        body: 'Güvenmenizi istemeden önce işimizi test ederiz. Ölçümler Benchmark sayfasında; ürün hikâyesi ÇırakAI’de.',
      },
    ],
    ctas: [
      { label: 'ÇırakAI', route: 'cirakai' },
      { label: 'İletişim', route: 'contact' },
    ],
  },
  benchmark: {
    title: 'Benchmark',
    description:
      'Kiosos mekânsal benchmark’ı — öncü yapay zekânın gerçek mekânsal sorulardaki ilk sonuçları.',
    heading: 'Benchmark',
    tagline: 'Güvenmeden önce test.',
    sections: [
      {
        id: 'why',
        kicker: 'Sizin için',
        statement: 'Mekânı anlayan yapay zekâ hak ediyorsunuz.',
        body: 'Mekânsal testlerimizi açık yapıyoruz — atölyeniz için kurduğumuz iş, aşağıda gördüğünüz sonuçlara dayansın.',
      },
    ],
    ctas: [
      { label: 'ÇırakAI', route: 'cirakai' },
      { label: 'İletişim', route: 'contact' },
    ],
  },
  cirakai: {
    title: 'ÇırakAI',
    description:
      'ÇırakAI — telefonunuzdan atölye hafızası. Alet nerede, iş nasıl yapıldı, ne değişti; kendi cümlelerinizle sorun.',
    heading: 'ÇırakAI',
    tagline: 'Tezgâh, önemli olanı hatırlar.',
    sections: [
      {
        id: 'idea',
        kicker: 'Ne kazanırsınız',
        statement: 'Telefonu çevirin. Kendi dilinizle sorun.',
        body: 'ÇırakAI canlı görüntüden mekânsal bir hafıza kurar — ekibin herkesi, ustanın kafasında taşıdığı cevaplara ulaşsın.',
      },
      {
        id: 'who',
        kicker: 'Kimler için',
        statement: 'Onarım. İmalat. Küçük ekipler.',
        body: 'Usta az, dakika kıymetli olan sanayi KOBİ’leri için.',
        points: [
          { title: 'Telefonla başlayın', text: 'İlk gün ağır kurulum yok — elinizdekiyle.' },
          { title: 'Atölye dili', text: 'Alet, bölme, iş — ofis sohbeti değil.' },
          { title: 'Ekip hafızası', text: 'Yeni gelen hızlı kapar; hata tekrar etmez.' },
        ],
      },
      {
        id: 'today',
        kicker: 'Bugün',
        statement: 'Erken erişim yakında.',
        body: 'Gerçek atölyelerle ilk demoları hazırlıyoruz. İlk denemek isteyenler bize yazsın.',
      },
    ],
    ctas: [
      { label: 'İletişim', route: 'contact' },
      { label: 'Misyonumuz', route: 'mission' },
    ],
  },
  contact: {
    title: 'İletişim',
    description: 'ÇırakAI, atölyenizde pilot veya kısa bir soru için Kiosos’a yazın.',
    heading: 'İletişim',
    tagline: 'Kısa bir mesaj yeter.',
    sections: [
      {
        id: 'reach',
        kicker: 'Kim yazmalı',
        statement: 'Atölye sahipleri, ustalar, meraklı ekipler.',
        body: 'Ne ürettiğinizi veya tamir ettiğinizi, tezgâhın neyi hatırlamasını istediğinizi yazın. Her mesajı okuyoruz.',
      },
      {
        id: 'next',
        kicker: 'Sonra ne olur',
        statement: 'Döneriz. Dinleriz.',
        body: 'ÇırakAI işinize uyuyorsa pilot konuşuruz — baskı yok, jargon yok.',
      },
    ],
    ctas: [{ label: 'ÇırakAI', route: 'cirakai' }],
    contactLinks,
  },
};

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    description:
      'Kiosos brings master know-how and the details that run your shop together with AI — starting with ÇırakAI.',
    headlineBefore: 'Your bench, ',
    headlineAccent: 'remembered',
    headlineAfter: '.',
    intro:
      'We bring master know-how and what matters in your shop together with AI.',
    exploreLabel: 'Explore',
    cards: [
      {
        route: 'cirakai',
        kicker: 'Product',
        title: 'ÇırakAI',
        blurb: 'Workshop memory on your phone — ask the bench, not the usta’s head.',
      },
      {
        route: 'mission',
        kicker: 'Why',
        title: 'Mission',
        blurb: 'Keep craft knowledge on the floor when people move on.',
      },
      {
        route: 'benchmark',
        kicker: 'Trust',
        title: 'Benchmark',
        blurb: 'First open results — about eight in ten, then harder scenes bite.',
      },
    ],
    missionLinkLabel: 'Our mission',
  },
  tr: {
    description:
      'Kiosos, ustanın bilgisi ve işinizin önemli detaylarını yapay zeka ile buluşturur — ÇırakAI ile.',
    headlineBefore: 'Tezgâhınız ',
    headlineAccent: 'hatırlansın',
    headlineAfter: '.',
    intro:
      'Ustanın bilgisi ve işinizin önemli detaylarını yapay zeka ile buluşturuyoruz.',
    exploreLabel: 'Keşfet',
    cards: [
      {
        route: 'cirakai',
        kicker: 'Ürün',
        title: 'ÇırakAI',
        blurb: 'Telefondan atölye hafızası — cevabı ustadan değil, tezgâhtan alın.',
      },
      {
        route: 'mission',
        kicker: 'Neden',
        title: 'Misyon',
        blurb: 'Usta bilgisi, insan değişince kaybolmasın.',
      },
      {
        route: 'benchmark',
        kicker: 'Güven',
        title: 'Benchmark',
        blurb: 'İlk açık sonuçlar — on bire yakın, zor sahnede düşüyor.',
      },
    ],
    missionLinkLabel: 'Misyonumuz',
  },
};

export function getRichPageCopy(locale: Locale, route: Exclude<RouteId, 'home'>): RichPageCopy {
  return locale === 'tr' ? trPages[route] : enPages[route];
}

export function getHomeCopy(locale: Locale): HomeCopy {
  return homeCopy[locale];
}