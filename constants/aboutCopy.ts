import { REPO_URL } from '../components/settings/StarTicket';

export const DEVELOPER_NAME = 'Solez-ai';
export const GITHUB_PROFILE_URL = 'https://github.com/Solez-ai';
export const PORTFOLIO_URL = 'https://solez.me';
export const LICENCE_URL = `${REPO_URL}/blob/main/LICENSE`;

// Legacy exports kept blank so any unreferenced import compiles cleanly
export const SPONSORS_URL = GITHUB_PROFILE_URL;
export const KOFI_URL = PORTFOLIO_URL;
export const REDDIT_URL = GITHUB_PROFILE_URL;
export const UPI_ID = '';

export const aboutExtrasCopy = {
  tagline: 'Download videos, reels, shorts, photos, and audio from YouTube, Instagram, Facebook, TikTok, X, and more.',
  licence: { title: 'Open-source license', value: 'MIT', hint: 'Opens the license page' },
  website: { title: 'Portfolio', subtitle: 'solez.me', hint: 'Opens solez.me in your browser' },
  privacy: { title: 'Portfolio', subtitle: 'solez.me', hint: 'Opens solez.me in your browser' },
  reddit: { title: 'GitHub Profile', subtitle: 'github.com/Solez-ai', hint: 'Opens Solez-ai on GitHub' },
  sections: { help: 'Help', community: 'Developer', legal: 'Legal' },
  help: {
    title: 'Source code',
    subtitle: 'github.com/Solez-ai/iwannainstalltsbutonlinelaternativesdontwork',
    hint: 'Opens the GitHub repository in your browser',
  },
  releaseNotes: 'Release notes',
  openFailed: "Couldn't open that link. Try again in a browser.",
  releaseNotesFor: (version: string) => `Release notes for ${version}`,
  licences: {
    title: 'Licenses',
    intro: 'iwannainstalltsbutonlinealternativesdontwork is free and open-source software released under the MIT License by Solez-ai.',
    read: 'Read the MIT license',
    readHint: 'Opens the license text on GitHub',
    builtWith: 'Built with',
    rowHint: 'Opens the project page',
  },
  debugLog: {
    title: 'Export debug log',
    subtitle: 'For bug reports',
    dialogTitle: 'Share debug log?',
    dialogBody: 'The log can include file names and website addresses. Send it only to someone you trust.',
    share: 'Share',
    cancel: 'Cancel',
    failed: "Couldn't make the debug log.",
  },
  notes: {
    title: "What's new",
    noneTitle: 'No release notes',
    none: 'There are no notes for this version.',
  },
  support: {
    row: { title: 'Portfolio', subtitle: 'solez.me', hint: 'Opens solez.me' },
    sheetTitle: 'Solez-ai',
    intro: 'Sole developer: Solez-ai. Check out more projects at solez.me or on GitHub.',
    sponsors: {
      title: 'GitHub',
      subtitle: 'github.com/Solez-ai',
      hint: 'Opens GitHub profile',
      linkCopied: "Couldn't open the link. Link copied.",
      linkFailed: (url: string) => `Couldn't open the link. ${url}`,
    },
    kofi: {
      title: 'Portfolio',
      subtitle: 'solez.me',
      hint: 'Opens solez.me',
      linkCopied: "Couldn't open the link. Link copied.",
      linkFailed: (url: string) => `Couldn't open the link. ${url}`,
    },
    upi: {
      title: '',
      subtitle: '',
      hint: '',
      back: 'Back',
      backHint: 'Returns',
      copied: 'Copied',
      copyFailed: '',
      qrLabel: '',
      copy: 'Copy',
      note: '',
    },
    ticket: {
      top: 'FREE · NO ADS · MIT LICENSE',
      title: 'Built by Solez-ai',
      body: 'Visit solez.me or github.com/Solez-ai.',
      stub: 'DEV',
      label: 'Built by Solez-ai',
      hint: 'Opens GitHub profile',
    },
  },
  carousel: {
    region: 'Links',
    slide: (n: number, total: number, name: string) => `${n} of ${total}: ${name}`,
    starName: 'Star on GitHub',
    supportName: 'Visit solez.me',
    show: (n: number, total: number, name: string) => `${n} of ${total}: ${name}`,
  },
} as const;
