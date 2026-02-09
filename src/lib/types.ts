export interface Dictionary {
  metadata: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    features: string;
    lockbox: string;
    resources: string;
    community: string;
    getPlucky: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    downloadBtn: string;
    learnMoreBtn: string;
    availableOn: string;
    windows: string;
    macos: string;
    linux: string;
    android: string;
  };
  about: {
    label: string;
    title: string;
    subtitle: string;
    card1Title: string;
    card1Text: string;
    card2Title: string;
    card2Text: string;
    card3Title: string;
    card3Text: string;
    quote: string;
    whyTitle: string;
    whyText1: string;
    whyText2: string;
    learnMoreBtn: string;
    statCountries: string;
    statPrice: string;
    statTrial: string;
  };
  features: {
    label: string;
    title: string;
    subtitle: string;
    items: Array<{ title: string; text: string }>;
  };
  lockbox: {
    label: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    infoText1BeforeLink: string;
    infoText1LinkText: string;
    infoText1AfterLink: string;
    infoText2: string;
    viewOnGithub: string;
    download: string;
    features: Array<{ title: string; text: string }>;
    comparisonTitle: string;
    comparisonHeaders: string[];
    comparisonRows: Array<Array<string | boolean>>;
  };
  resources: {
    label: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      text: string;
      link: string;
      url: string;
      icon: string;
    }>;
  };
  community: {
    label: string;
    title: string;
    subtitle: string;
    gettingStartedTitle: string;
    steps: Array<{ title: string; text: string }>;
    helpTitle: string;
    helpText: string;
    visitForum: string;
    trustedTitle: string;
    trustedOrgs: string[];
    pricingTitle: string;
    pricingText: string;
    viewPricing: string;
  };
  testimonials: {
    label: string;
    title: string;
    items: Array<{ quote: string; author: string }>;
  };
  cta: {
    title: string;
    subtitle: string;
    getPlucky: string;
    getLockbox: string;
  };
  footer: {
    brandText: string;
    plucky: string;
    pluckyLinks: {
      officialSite: string;
      download: string;
      documentation: string;
      forum: string;
    };
    lockboxLocal: string;
    lockboxLinks: {
      github: string;
      releases: string;
      issues: string;
    };
    resourcesTitle: string;
    resourcesLinks: {
      configGuide: string;
      howToVideos: string;
      troubleshooting: string;
      faq: string;
    };
    copyright: string;
    authorName: string;
  };
}
