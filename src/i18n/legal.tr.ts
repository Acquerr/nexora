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
  about: LegalPageText;
}

export const legalTr: LegalDict = {
  updatedLabel: 'Son güncelleme',
  updated: '20 Aralık 2026',
  privacy: {
    metaTitle: 'Gizlilik politikası – Nexora',
    metaDescription: 'Nexora hangi verileri işler, hangilerini işlemez? Hesaplayıcı girdileri, çerezler, barındırma ve ileride eklenebilecek reklam ve analiz araçları.',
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
  about: {
    metaTitle: 'Hakkında ve yayın ilkeleri – Nexora',
    metaDescription: 'Nexora’nın neyi amaçladığı, hesaplayıcıların ve rehberlerin nasıl hazırlandığı, kaynakların nasıl gösterildiği ve hataların nasıl düzeltildiği.',
    h1: 'Hakkında ve yayın ilkeleri',
    lead: 'Nexora, günlük teknik sorular için hesaplayıcılar ve kaynaklı rehberler sunar. Bu sayfa, içeriği nasıl hazırladığımızı ve neye söz verdiğimizi anlatır.',
    sections: [
      {
        h: 'Nexora nedir?',
        p: [
          'Birim çevirme, indirme süresi, elektrik maliyeti, ekran yoğunluğu gibi konularda sonucu hemen gösteren hesaplayıcılar ve bunların arkasındaki mantığı anlatan rehberler yayımlıyoruz. Site Türkçe ve İngilizce yayımlanır; her dilin metni ayrı yazılır, doğrudan çeviri varsayılmaz.',
        ],
      },
      {
        h: 'Hesaplayıcılar nasıl çalışır?',
        p: [
          'Her hesaplayıcı sayfasında kullanılan formül, çözümlü bir örnek ve kaynaklar yer alır. Hesap tarayıcınızda yapılır; girdiğiniz değerler gönderilmez.',
          'Sonuçlar girdiğiniz değerlerden hesaplanan kuramsal değerlerdir. Örneğin hız hesaplayıcı bağlantınızı ölçmez, indirme süresi hesaplayıcı en iyi durumu gösterir ve gerçek değerler farklı olabilir. Her aracın sınırlarını sayfasında belirtiriz.',
        ],
      },
      {
        h: 'Rehberler ve kaynaklar',
        p: [
          'Her rehber en az bir kaynak listeler; kaynak adresleri güvenli (https) bağlantılardır. Rehberlerde yayın ve güncelleme tarihi gösterilir.',
          'Rehberlerdeki sayısal örnekler, hesaplayıcıların kendi kodundan otomatik testle karşılaştırılır. Doğrulayamadığımız bir bilgiyi yazmayız ve kaynaklardan metin kopyalamayız; kaynakları dayanak olarak gösteririz.',
        ],
      },
      {
        h: 'Düzeltmeler',
        p: [
          'Bir hata fark ederseniz düzeltmek isteriz. İletişim bilgisi yayımlandığında bu sayfada yer alacaktır. İçerik düzeltildiğinde rehberin güncelleme tarihi de değişir.',
        ],
      },
      {
        h: 'Reklam ve bağımsızlık',
        p: [
          'Şu an sitede reklam yoktur. İleride reklam eklenirse sonuçlar ve içerik reklama göre değiştirilmez; reklamlar hesaplayıcı denetimlerinden ayrı yerleştirilir ve reklam olarak belirtilir.',
        ],
      },
      {
        h: 'Önemli not',
        p: [
          'Nexora’daki araçlar ve rehberler genel bilgi amaçlıdır; profesyonel tavsiye yerine geçmez. Elektrik tesisatı ya da pil güvenliği gibi konularda yetkili bir uzmana danışın.',
        ],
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
