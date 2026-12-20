export interface LegalPageText {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: readonly { h: string; p: readonly string[] }[];
}
export interface LegalDict {
  updatedLabel: string;
  updated: string;
  privacy: LegalPageText;
  cookies: LegalPageText;
}

export const legalTr: LegalDict = {
  updatedLabel: 'Son güncelleme',
  updated: '20 Aralık 2026',
  privacy: {
    metaTitle: 'Gizlilik politikası – Nexora',
    metaDescription: 'Nexora hangi verileri işler, hangilerini işlemez? Hesaplayıcılara girdiğiniz değerler, çerezler, barındırma ve ileride eklenebilecek reklam ve analiz araçları hakkında.',
    h1: 'Gizlilik politikası',
    lead: 'Nexora şu an sizden kişisel veri istemez, hesap açtırmaz ve ziyaretinizi izlemez. Bu sayfa bunun ne anlama geldiğini ve ne zaman değişebileceğini anlatır.',
    sections: [
      {
        h: 'Hesaplayıcılara girdiğiniz değerler',
        p: [
          'Hesaplayıcılara yazdığınız sayılar (güç, süre, boyut, fiyat gibi) yalnızca tarayıcınızda işlenir. Bu değerler Nexora’ya veya üçüncü bir tarafa gönderilmez ve saklanmaz. Sayfayı kapattığınızda ya da yenilediğinizde silinir.',
        ],
      },
      {
        h: 'Çerezler ve tarayıcı depolaması',
        p: [
          'Site şu an çerez, yerel depolama (localStorage) veya benzeri bir teknolojiyle bilgi saklamaz. Ayrıntı için çerez politikasına bakın.',
          'Ana adres (/) tarayıcınızın dil ayarını okuyarak sizi Türkçe ya da İngilizce sayfaya yönlendirir. Bu bilgi okunur ve kullanılır, kaydedilmez.',
        ],
      },
      {
        h: 'Barındırma ve sunucu kayıtları',
        p: [
          'Site Cloudflare altyapısında barındırılır. Her web sitesinde olduğu gibi, sayfa istediğinizde barındırma sağlayıcısı IP adresiniz ve tarayıcı bilgileriniz gibi teknik verileri işleyebilir. Bunun nasıl yapıldığı Cloudflare’in kendi gizlilik politikasında anlatılır: https://www.cloudflare.com/privacypolicy/',
        ],
      },
      {
        h: 'Reklam ve analiz',
        p: [
          'Şu an sitede reklam veya analiz aracı yoktur. İleride eklenirse bu sayfa ve çerez politikası önceden güncellenir; onay gerektiren araçlar yalnızca onayınızdan sonra çalıştırılır.',
        ],
      },
      {
        h: 'Haklarınız',
        p: [
          'Nexora sizinle ilgili kişisel veri toplamadığı için silinecek ya da düzeltilecek bir kayıt oluşmaz. Veri toplanmaya başlandığında, Türkiye’de 6698 sayılı KVKK ve Avrupa Birliği’nde GDPR kapsamındaki haklarınız bu sayfada açıkça belirtilecektir.',
        ],
      },
      {
        h: 'İletişim',
        p: ['İletişim bilgisi, yayımlandığında bu sayfada yer alacaktır.'],
      },
    ],
  },
  cookies: {
    metaTitle: 'Çerez politikası – Nexora',
    metaDescription: 'Nexora şu an çerez kullanmıyor. Çerez ve benzeri teknolojilerin ileride nasıl ele alınacağı hakkında.',
    h1: 'Çerez politikası',
    lead: 'Nexora şu an çerez kullanmıyor.',
    sections: [
      {
        h: 'Şu anki durum',
        p: [
          'Site hiçbir çerez oluşturmaz ve tarayıcınızın yerel depolamasına (localStorage, sessionStorage) bir şey yazmaz. Bu nedenle onay isteyen bir çerez bildirimi gösterilmez.',
        ],
      },
      {
        h: 'İleride değişirse',
        p: [
          'Reklam veya analiz gibi çerez ya da benzeri teknoloji kullanan bir araç eklenmeden önce bu sayfa güncellenir. Zorunlu olmayan hiçbir çerez, siz onay vermeden kurulmaz. Onayınızı istediğiniz zaman geri alabilmeniz için bir ayar bağlantısı sunulur.',
        ],
      },
      {
        h: 'Tarayıcı ayarları',
        p: [
          'Çerezleri kendi tarayıcınızın ayarlarından da engelleyebilir veya silebilirsiniz. Nexora şu an çerez kullanmadığı için bu ayarlar sitenin çalışmasını etkilemez.',
        ],
      },
    ],
  },
};
