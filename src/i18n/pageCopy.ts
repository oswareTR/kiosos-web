import type { Locale } from './locales';
import type { RouteId } from './messages';

export const slogan: Record<Locale, string> = {
  en: 'AI research. Frontier deployed engineering.',
  tr: 'Yapay zekâ araştırması. Sahada çalışan ileri mühendislik.',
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

export type PanelTag = {
  id: string;
  xyz?: string;
  quiet?: boolean;
};

export type PanelTick = {
  label: string;
  active?: boolean;
};

export type PanelCopy = {
  exampleLabel: string;
  clock: string;
  query: string;
  answer: string;
  meta: string;
  tags: PanelTag[];
  ticks: PanelTick[];
};

export type ScrubObjectId = 'vise' | 'wrench' | 'can' | 'caliper';

export type ScrubCopy = {
  kicker: string;
  statement: string;
  body: string;
  exampleLabel: string;
  early: string;
  late: string;
  sliderLabel: string;
  moved: string;
  appeared: string;
  removed: string;
  still: string;
  readoutEarly: string;
  readoutLate: string;
  objects: Record<ScrubObjectId, string>;
};

export type HomeCopy = {
  description: string;
  kicker: string;
  headline: string;
  subhead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  panel: PanelCopy;
  pipelineKicker: string;
  pipeline: string[];
  buildKicker: string;
  buildStatement: string;
  buildBody: string;
  researchTitle: string;
  researchText: string;
  researchLink: string;
  productTitle: string;
  productText: string;
  productLink: string;
  stepsKicker: string;
  stepsStatement: string;
  steps: { title: string; text: string }[];
  scrub: ScrubCopy;
  credibilityKicker: string;
  credibilityStatement: string;
  credibilityBody: string;
  credibilityLink: string;
  missionLinkLabel: string;
};

const contactLinks: ContactLink[] = [
  { label: 'contact@kiosos.com', href: 'mailto:contact@kiosos.com' },
  { label: '+90 551 469 5665', href: 'tel:+905514695665' },
];

const enPages: Record<Exclude<RouteId, 'home'>, RichPageCopy> = {
  about: {
    title: 'About',
    description:
      'Kiosos is an AI research and frontier deployed engineering company. We measure spatial understanding, then ship it in ÇırakAI.',
    heading: 'About',
    tagline: 'Research, then a product that runs.',
    sections: [
      {
        id: 'stance',
        kicker: 'Who we are',
        statement: 'An AI research company.',
        body: 'We practice frontier deployed engineering: research that has to work on a workshop floor. Spatial memory is the problem we have taken on — where a thing is, what changed, and how far apart things are.',
      },
      {
        id: 'practice',
        kicker: 'How we work',
        statement: 'Measure it. Then build it.',
        body: 'We test spatial AI understanding with our own spatial benchmark, and we publish what we find. ÇırakAI is the product that research feeds. A phone stream becomes a metric 3D scene, then a memory of objects, positions, and change.',
      },
      {
        id: 'floor',
        kicker: 'Where it lands',
        statement: 'Built for the bench.',
        body: 'We are building for repair shops, fabrication floors, and small teams — places where the answer has to name an object, a place, and a time. ÇırakAI is that product.',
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
      'ÇırakAI — workshop memory from your phone. Ask where things are, what changed, and how far apart they are.',
    heading: 'ÇırakAI',
    tagline: 'Pan your phone. Ask your workshop.',
    sections: [
      {
        id: 'idea',
        kicker: 'The problem',
        statement: 'When the usta leaves, the answers go too.',
        body: 'ÇırakAI builds a spatial memory from live video — so everyone on the team can reach the answers the usta used to carry in their head.',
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
        body: 'We are preparing the first demos. Write to us if you want to try it.',
      },
    ],
    ctas: [
      { label: 'Contact', route: 'contact' },
      { label: 'Our mission', route: 'mission' },
    ],
  },
  contact: {
    title: 'Contact',
    description: 'Write to Kiosos about ÇırakAI, or with a question.',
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
        body: 'If ÇırakAI fits your work, we will write back — no pressure, no jargon.',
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
      'Kiosos, yapay zekâ araştırması ve sahada çalışan ileri mühendislik şirketidir. Mekânsal anlayışı ölçer, ÇırakAI’de ürüne çeviririz.',
    heading: 'Hakkımızda',
    tagline: 'Önce araştırma, sonra çalışan ürün.',
    sections: [
      {
        id: 'stance',
        kicker: 'Kimiz',
        statement: 'Bir yapay zekâ araştırma şirketi.',
        body: 'Sahada çalışan ileri mühendislik yapıyoruz: atölye zemininde işlemesi gereken araştırma. Üstlendiğimiz problem mekânsal hafıza — bir şey nerede, ne değişti, nesneler birbirinden ne kadar uzakta.',
      },
      {
        id: 'practice',
        kicker: 'Nasıl çalışırız',
        statement: 'Ölçeriz. Sonra kurarız.',
        body: 'Mekânsal yapay zekâ anlayışını kendi mekânsal benchmark’ımızla test eder, bulduğumuzu yayınlarız. ÇırakAI, bu araştırmanın beslediği üründür. Telefon akışı metrik bir 3B sahneye, oradan nesnelerin, konumların ve değişimin hafızasına dönüşür.',
      },
      {
        id: 'floor',
        kicker: 'Nereye oturur',
        statement: 'Tezgâh için.',
        body: 'Onarım atölyeleri, imalathaneler ve küçük ekipler için kuruyoruz — cevabın bir nesneyi, bir yeri ve bir zamanı adlandırması gereken yerler. ÇırakAI bu ürün.',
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
      'ÇırakAI — telefonunuzdan atölye hafızası. Alet nerede, ne değişti, ne kadar uzakta; kendi cümlelerinizle sorun.',
    heading: 'ÇırakAI',
    tagline: 'Telefonu çevirin. Atölyenize sorun.',
    sections: [
      {
        id: 'idea',
        kicker: 'Sorun',
        statement: 'Usta gider, cevaplar da gider.',
        body: 'ÇırakAI canlı görüntüden mekânsal bir hafıza kurar — ekipteki herkes, ustanın kafasında taşıdığı cevaplara ulaşsın.',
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
        body: 'İlk demoları hazırlıyoruz. Denemek isteyenler bize yazsın.',
      },
    ],
    ctas: [
      { label: 'İletişim', route: 'contact' },
      { label: 'Misyonumuz', route: 'mission' },
    ],
  },
  contact: {
    title: 'İletişim',
    description: 'ÇırakAI veya kısa bir soru için Kiosos’a yazın.',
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
        body: 'ÇırakAI işinize uyuyorsa size döneriz — baskı yok, jargon yok.',
      },
    ],
    ctas: [{ label: 'ÇırakAI', route: 'cirakai' }],
    contactLinks,
  },
};

const panelTicks: PanelTick[] = [
  { label: '09:02' },
  { label: '11:18' },
  { label: '14:32', active: true },
  { label: '16:40' },
  { label: '18:05' },
];

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    description:
      'Kiosos is an AI research and frontier deployed engineering company. ÇırakAI turns a phone camera into a spatial memory you can measure and question.',
    kicker: 'AI research',
    headline: 'Film it with your phone. Your workshop becomes a memory you can measure and question.',
    subhead:
      'Kiosos is an AI research and frontier deployed engineering company. Our product, ÇırakAI, turns a phone camera stream into a metric 3D scene, builds a spatial memory that tracks change over time, and answers questions like where a tool is, what changed and how far apart things are, from that memory.',
    ctaPrimary: 'Explore ÇırakAI',
    ctaSecondary: 'Benchmark results',
    panel: {
      exampleLabel: 'Example',
      clock: 't = 14:32:08',
      query: '“Where is the torque wrench?”',
      answer: 'On the tool wall, beside the bench.',
      meta: 'Example · frame 214 · t = 14:32:08',
      tags: [
        { id: 'obj_id 03', quiet: true },
        { id: 'obj_id 07', xyz: 'x 1.42\ny 0.86\nz 1.10 (m)' },
        { id: 'obj_id 12', quiet: true },
      ],
      ticks: panelTicks,
    },
    pipelineKicker: 'Architecture',
    pipeline: [
      'Phone stream',
      'Metric 3D reconstruction',
      'Time-indexed spatial memory',
      'On-demand relation layer',
      'LLM query',
    ],
    buildKicker: 'What we build',
    buildStatement: 'We do the research. Then we turn it into a product that runs.',
    buildBody:
      'We measure spatial AI understanding with our own spatial benchmark. ÇırakAI is the product that research feeds.',
    researchTitle: 'Spatial benchmark',
    researchText:
      'Our benchmark measures whether a model actually understands space. We publish the results.',
    researchLink: 'Read the benchmark',
    productTitle: 'ÇırakAI',
    productText:
      'It stores objects, positions, and change over time. Where something is, what moved, and how far apart — those relations are computed on demand from the stored records.',
    productLink: 'Explore ÇırakAI',
    stepsKicker: 'How it works',
    stepsStatement: 'One question, four steps.',
    steps: [
      {
        title: 'Capture',
        text: 'Film the workshop with a phone. That stream is the raw record.',
      },
      {
        title: 'Metric 3D',
        text: 'We reconstruct the scene in metric 3D. A single reference measurement locks the scale.',
      },
      {
        title: 'Time memory',
        text: 'The memory tracks what moved, what was added, and what was removed, and keeps the timestamp.',
      },
      {
        title: 'Question',
        text: 'Ask in plain language. The answer is read from stored records and cites the timestamp and frame.',
      },
    ],
    scrub: {
      kicker: 'Time',
      statement: 'Same bench. Two times.',
      body: 'An illustration of a memory marking what moved, what appeared, and what was removed between two timestamps.',
      exampleLabel: 'Example',
      early: '09:10',
      late: '15:40',
      sliderLabel: 'Example time',
      moved: 'Moved',
      appeared: 'Appeared',
      removed: 'Removed',
      still: 'Still',
      readoutEarly: '09:10 · wrench on the left of the bench, oil can in place.',
      readoutLate: '15:40 · wrench has moved, caliper appeared, oil can removed.',
      objects: {
        vise: 'Vise',
        wrench: 'Torque wrench',
        can: 'Oil can',
        caliper: 'Caliper',
      },
    },
    credibilityKicker: 'Engineering goal',
    credibilityStatement: 'Answers that don’t invent measurements.',
    credibilityBody:
      'We aim to ground geometric and temporal answers in stored coordinates and timestamps. A distance, a change, or a time should trace back to a record. The Benchmark page shows how we measure spatial understanding.',
    credibilityLink: 'Benchmark results',
    missionLinkLabel: 'Our mission',
  },
  tr: {
    description:
      'Kiosos, yapay zekâ araştırması ve sahada çalışan ileri mühendislik üzerine kurulu bir şirkettir. ÇırakAI, telefon kamerasını ölçülebilir bir mekânsal hafızaya çevirir.',
    kicker: 'Yapay zekâ araştırması',
    headline: 'Telefonla çekin. Atölyeniz ölçülebilir, sorgulanabilir bir hafızaya dönüşsün.',
    subhead:
      'Kiosos, yapay zekâ araştırması ve sahada çalışan ileri mühendislik üzerine kurulu bir şirket. Geliştirdiğimiz ÇırakAI, telefon kamerasından gelen görüntüyü metrik 3B sahneye çevirir, zaman içinde değişen bir mekânsal hafıza kurar ve ‘alet nerede, ne değişti, ne kadar uzakta’ sorularını bu hafızadan cevaplar.',
    ctaPrimary: 'ÇırakAI’yi keşfet',
    ctaSecondary: 'Benchmark sonuçları',
    panel: {
      exampleLabel: 'Örnek',
      clock: 't = 14:32:08',
      query: '“Tork anahtarı nerede?”',
      answer: 'Alet duvarında, tezgâhın yanında.',
      meta: 'Örnek · kare 214 · t = 14:32:08',
      tags: [
        { id: 'obj_id 03', quiet: true },
        { id: 'obj_id 07', xyz: 'x 1.42\ny 0.86\nz 1.10 (m)' },
        { id: 'obj_id 12', quiet: true },
      ],
      ticks: panelTicks,
    },
    pipelineKicker: 'Mimari',
    pipeline: [
      'Telefon akışı',
      'Metrik 3B rekonstrüksiyon',
      'Zaman-indeksli mekânsal hafıza',
      'İstek üzerine ilişki katmanı',
      'LLM sorgusu',
    ],
    buildKicker: 'Ne kuruyoruz',
    buildStatement: 'Araştırma yapıyoruz. Sonra onu çalışan bir ürüne dönüştürüyoruz.',
    buildBody:
      'Mekânsal yapay zekâ anlayışını kendi mekânsal benchmark’ımızla ölçüyoruz. ÇırakAI, bu araştırmanın beslediği ürün.',
    researchTitle: 'Mekânsal benchmark',
    researchText:
      'Benchmark’ımız, bir modelin mekânı gerçekten anlayıp anlamadığını ölçer. Sonuçları yayınlarız.',
    researchLink: 'Benchmark’ı oku',
    productTitle: 'ÇırakAI',
    productText:
      'Nesneleri, konumları ve zaman içindeki değişimi saklar. Nerede, ne taşındı, ne kadar uzakta — bu ilişkiler saklanan kayıtlardan, sorulunca hesaplanır.',
    productLink: 'ÇırakAI’yi keşfet',
    stepsKicker: 'Nasıl çalışır',
    stepsStatement: 'Bir soru, dört adım.',
    steps: [
      {
        title: 'Çekim',
        text: 'Atölyeyi telefonla çekin. Bu akış, ham kayıttır.',
      },
      {
        title: 'Metrik 3B',
        text: 'Sahneyi metrik 3B olarak yeniden kurarız. Tek bir referans ölçümü ölçeği kilitler.',
      },
      {
        title: 'Zaman hafızası',
        text: 'Hafıza, taşınan, eklenen ve kalkan nesneleri izler; zaman damgasını tutar.',
      },
      {
        title: 'Soru',
        text: 'Sade dille sorun. Cevap saklanan kayıtlardan okunur ve zaman damgası ile kareyi belirtir.',
      },
    ],
    scrub: {
      kicker: 'Zaman',
      statement: 'Aynı tezgâh. İki saat.',
      body: 'İki zaman damgası arasında neyin taşındığını, neyin belirdiğini ve neyin kalktığını işaretleyen bir hafıza çizimi.',
      exampleLabel: 'Örnek',
      early: '09:10',
      late: '15:40',
      sliderLabel: 'Örnek zaman',
      moved: 'Taşındı',
      appeared: 'Belirdi',
      removed: 'Kalktı',
      still: 'Duruyor',
      readoutEarly: '09:10 · tork anahtarı tezgâhın solunda, yağdanlık yerinde.',
      readoutLate: '15:40 · tork anahtarı taşındı, kumpas belirdi, yağdanlık kalktı.',
      objects: {
        vise: 'Mengene',
        wrench: 'Tork anahtarı',
        can: 'Yağdanlık',
        caliper: 'Kumpas',
      },
    },
    credibilityKicker: 'Mühendislik hedefi',
    credibilityStatement: 'Ölçüyü uydurmayan cevaplar.',
    credibilityBody:
      'Geometrik ve zamansal cevapları, saklanan koordinatlara ve zaman damgalarına dayandırmayı hedefliyoruz. Bir mesafe, bir değişim veya bir an, bir kayda bağlanmalı. Mekânsal anlayışı nasıl ölçtüğümüz Benchmark sayfasında.',
    credibilityLink: 'Benchmark sonuçları',
    missionLinkLabel: 'Misyonumuz',
  },
};

export function getRichPageCopy(locale: Locale, route: Exclude<RouteId, 'home'>): RichPageCopy {
  return locale === 'tr' ? trPages[route] : enPages[route];
}

export function getHomeCopy(locale: Locale): HomeCopy {
  return homeCopy[locale];
}
