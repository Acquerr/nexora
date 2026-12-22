import type { LegalDict } from './legal.tr';

export const legalEn: LegalDict = {
  updatedLabel: 'Last updated',
  updated: 'December 20, 2026',
  privacy: {
    metaTitle: 'Privacy policy – Nexora',
    metaDescription: 'What data Nexora does and does not process: calculator inputs, cookies, hosting, and any ad or analytics tools that may be added later.',
    h1: 'Privacy policy',
    lead: 'Nexora does not currently ask you for personal data, create accounts or track your visit. This page explains what that means and when it could change.',
    sections: [
      {
        h: 'Values you enter in calculators',
        p: [
          'The numbers you type into a calculator (power, time, size, price and so on) are processed only in your browser. They are not sent to Nexora or to any third party, and they are not stored. They disappear when you close or reload the page.',
        ],
      },
      {
        h: 'Cookies and browser storage',
        p: [
          'The site does not currently store information with cookies, localStorage or similar technologies. See the cookie policy for details.',
          'The root address (/) reads your browser’s language setting to send you to the Turkish or English page. That information is read and used, not recorded.',
        ],
      },
      {
        h: 'Hosting and server logs',
        p: [
          'The site is hosted on Cloudflare infrastructure. As with any website, when you request a page the hosting provider may process technical data such as your IP address and browser details. Cloudflare explains how in its own privacy policy: https://www.cloudflare.com/privacypolicy/',
        ],
      },
      {
        h: 'Advertising and analytics',
        p: [
          'The site currently has no advertising or analytics tools. If any are added, this page and the cookie policy will be updated first, and tools that need consent will run only after you give it.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'Because Nexora does not collect personal data about you, there is no record to delete or correct. If data collection starts, your rights under the GDPR in the European Union and under Law No. 6698 (KVKK) in Turkey will be stated clearly on this page.',
        ],
      },
      {
        h: 'Contact',
        p: ['Contact details will appear on this page once they are published.'],
      },
    ],
  },
  about: {
    metaTitle: 'About and editorial principles – Nexora',
    metaDescription: 'What Nexora is for, how its calculators and guides are prepared, how sources are shown and how mistakes are corrected.',
    h1: 'About and editorial principles',
    lead: 'Nexora offers calculators and sourced guides for everyday technical questions. This page explains how we prepare content and what we commit to.',
    sections: [
      {
        h: 'What is Nexora?',
        p: [
          'We publish calculators that show a result right away, for things like unit conversion, download time, electricity cost and screen density, along with guides that explain the logic behind them. The site is published in Turkish and English; each language is written separately, and a direct translation is not assumed to be enough.',
        ],
      },
      {
        h: 'How the calculators work',
        p: [
          'Every calculator page shows the formula used, a worked example and its sources. The calculation runs in your browser; the values you enter are not sent anywhere.',
          'Results are theoretical values calculated from what you enter. For example, the speed calculator does not measure your connection, the download-time calculator shows the best case, and real values can differ. We state each tool’s limits on its page.',
        ],
      },
      {
        h: 'Guides and sources',
        p: [
          'Every guide lists at least one source, and source addresses are secure (https) links. Guides show their publication and update dates.',
          'The numeric examples in guides are checked by automated tests against the calculators’ own code. We do not publish information we could not verify, and we do not copy text from sources; we cite them as the basis.',
        ],
      },
      {
        h: 'Corrections',
        p: [
          'If you spot a mistake, we want to fix it. Contact details will appear on this page once they are published. When content is corrected, the guide’s update date changes too.',
        ],
      },
      {
        h: 'Advertising and independence',
        p: [
          'The site currently has no advertising. If ads are added later, results and content will not be changed to suit advertisers; ads will be placed apart from calculator controls and marked as ads.',
        ],
      },
      {
        h: 'Important note',
        p: [
          'The tools and guides on Nexora are for general information and do not replace professional advice. For matters such as electrical installations or battery safety, consult a qualified professional.',
        ],
      },
    ],
  },
  cookies: {
    metaTitle: 'Cookie policy – Nexora',
    metaDescription: 'Nexora does not currently use cookies. How cookies and similar technologies will be handled if that changes.',
    h1: 'Cookie policy',
    lead: 'Nexora does not currently use cookies.',
    sections: [
      {
        h: 'Current status',
        p: [
          'The site sets no cookies and writes nothing to your browser’s local storage (localStorage, sessionStorage). For that reason it shows no cookie banner asking for consent.',
        ],
      },
      {
        h: 'If this changes',
        p: [
          'Before any tool that uses cookies or similar technology, such as advertising or analytics, is added, this page will be updated. No non-essential cookie will be set without your consent, and a settings link will let you withdraw consent at any time.',
        ],
      },
      {
        h: 'Browser settings',
        p: [
          'You can also block or delete cookies in your own browser settings. Because Nexora does not currently use cookies, those settings do not affect how the site works.',
        ],
      },
    ],
  },
};
