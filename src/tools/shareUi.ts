import type { Lang } from '../i18n/utils';

export const SHARE_UI = {
  tr: {
    copyLink: 'Bağlantıyı kopyala',
    copyResult: 'Sonucu kopyala',
    share: 'Paylaş',
    reset: 'Sıfırla',
    copied: 'Kopyalandı.',
    failed: 'Kopyalanamadı. Metni elle seçip kopyalayın.',
    resetDone: 'Varsayılan değerlere dönüldü.',
    hint: 'Girdileriniz bağlantının # işaretinden sonraki kısmında tutulur; bu kısım tarayıcıdan sunucuya gönderilmez. Bağlantıyı açan kişi aynı değerleri görür.',
    groupLabel: 'Paylaş ve kopyala',
  },
  en: {
    copyLink: 'Copy link',
    copyResult: 'Copy result',
    share: 'Share',
    reset: 'Reset',
    copied: 'Copied.',
    failed: 'Could not copy. Select the text and copy it manually.',
    resetDone: 'Restored the default values.',
    hint: 'Your inputs are kept in the part of the link after the # sign; browsers do not send that part to the server. Anyone who opens the link sees the same values.',
    groupLabel: 'Share and copy',
  },
} as const satisfies Record<Lang, Record<string, string>>;
