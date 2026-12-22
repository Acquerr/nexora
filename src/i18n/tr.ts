export const tr = {
  lang: 'tr',
  siteName: 'Nexora',
  meta: {
    homeTitle: 'Nexora – Kaynaklı hesaplayıcılar ve rehberler',
    homeDescription:
      'Elektrik maliyeti, indirme süresi, depolama ve daha fazlası için formülü açık, kaynağı belirtilen hesaplayıcılar ve sade rehberler.',
    notFoundTitle: 'Sayfa bulunamadı – Nexora',
  },
  nav: { home: 'Ana sayfa', tools: 'Araçlar', about: 'Nexora nedir', principles: 'İlkelerimiz', switchLang: 'English', switchLangLabel: 'Switch to English', skip: 'İçeriğe geç', mainNav: 'Ana gezinme' },
  hero: {
    title: 'Ölç, hesapla, kendin doğrula.',
    lead: 'Nexora; elektrik faturasından indirme süresine kadar günlük soruları, formülünü ve kaynağını gösteren araçlarla yanıtlayan iki dilli bir platformdur.',
    note: 'İlk hesaplayıcılar yayında. Yenileri hazır oldukça araçlar sayfasına eklenecek.',
    cta: 'Araçlara göz at',
  },
  about: {
    title: 'Nexora nedir',
    body: [
      'Nexora, günlük hayatta karşımıza çıkan sayısal soruları anlaşılır araçlarla ve kısa rehberlerle yanıtlamak için kuruluyor.',
      'Türkçe ve İngilizce yayın yapacak. Her dilde içerik, o dili konuşan okur için yazılacak; çeviri makinesi çıktısı olarak bırakılmayacak.',
    ],
  },
  principles: {
    title: 'İlkelerimiz',
    items: [
      { t: 'Formül görünür', d: 'Her hesaplayıcı, sonucu nasıl bulduğunu sayfada açıkça gösterecek.' },
      { t: 'Kaynak belirtilir', d: 'Olgusal her bilgi, doğrulanabilir bir kaynağa bağlanacak.' },
      { t: 'Gerçek işlev', d: 'Çalışmayan araç, uydurma veri ya da yanıltıcı içerik yayımlamıyoruz.' },
      { t: 'Reklam kullanıcının önüne geçmez', d: 'Reklam eklenirse içeriği bölmeyecek ve açıkça belirtilecek.' },
    ],
  },
  footer: {
    tagline: 'Kaynaklı hesaplayıcılar ve sade rehberler.',
    languages: 'Diller',
    rights: 'Tüm hakları saklıdır.',
    legalNote: 'Bu site şu an çerez, analiz veya reklam kullanmıyor.',
    legal: 'Site',
    about: 'Hakkında ve yayın ilkeleri',
    privacy: 'Gizlilik politikası',
    cookies: 'Çerez politikası',
  },
  notFound: { title: 'Aradığın sayfa yok', body: 'Adres yanlış yazılmış ya da sayfa kaldırılmış olabilir.', cta: 'Ana sayfaya dön' },
} as const;
