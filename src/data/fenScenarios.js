// MEB TYMM 6. Sınıf Fen Bilimleri — Gerçek Senaryo Dağılımları ve Bol Pratik Havuzu
// 1. Dönem: 2026-2027 (fen3_2.xlsx), 2. Dönem: 2025-2026 (fen6.pdf)

export const FEN_OUTCOME_BANK = {
  'FB.6.1.1': {
    code: 'FB.6.1.1',
    unit: 'Güneş Sistemi',
    topic: 'Gezegenlerin Sınıflandırılması',
    title: 'Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme',
    openEnded: [
      {
        styleTag: 'Karşılaştırma',
        prompt: 'Güneş sistemindeki iç (karasal) gezegenler ile dış (gazsal) gezegenlerin adlarını yazarak iki temel farkını belirtiniz.',
        sampleAnswer: 'İç (karasal) gezegenler: Merkür, Venüs, Dünya, Mars. Dış (gazsal) gezegenler: Jüpiter, Satürn, Uranüs, Neptün. İç gezegenler küçük, kayalık ve halkasızdır; dış gezegenler ise büyük, gaz yapılı ve halkalıdır.',
        keyPoints: ['İç 4 ve dış 4 gezegenin doğru adları', 'Karasal/gazsal, boyut veya halka farkı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Güneş sisteminin en büyük gezegeni _____’dir.',
        answer: 'Jüpiter',
        wordBank: ['Jüpiter', 'Satürn', 'Mars', 'Dünya'],
        explanation: 'Jüpiter dış (gazsal) gezegenlerin ve tüm sistemin en büyüğüdür.'
      }
    ],
    matchingPairs: [
      { left: 'Merkür', right: 'Güneş’e en yakın ve en küçük gezegen' },
      { left: 'Venüs', right: 'Dünya’nın ikizi, en sıcak gezegen' },
      { left: 'Mars', right: 'Kızıl Gezegen olarak bilinen iç gezegen' },
      { left: 'Satürn', right: 'Belirgin halkalarıyla tanınan gezegen' }
    ]
  },

  'FB.6.1.2': {
    code: 'FB.6.1.2',
    unit: 'Güneş Sistemi',
    topic: 'Güneş Sistemi Modeli',
    title: 'Güneş sistemi ile ilgili bilimsel model oluşturabilme',
    openEnded: [
      {
        styleTag: 'Model Tasarımı',
        prompt: 'Güneş sistemi modeli tasarlarken gezegenlerin büyüklükleri ve Güneş’e olan uzaklıkları neden ölçekli olarak düşünülmelidir? Açıklayınız.',
        sampleAnswer: 'Bilimsel modeller gerçeği doğru temsil etmelidir. Gezegenlerin çap oranları ve Güneş’e olan mesafeleri ölçeklendirilmezse, öğrenciler iç gezegenlerle gaz devleri arasındaki gerçek boyut ve uzaklık farkını yanlış kavrar.',
        keyPoints: ['Büyüklük oranlarını doğru göstermek', 'Güneş’e olan uzaklık farkını doğru yansıtmak', 'Bilimsel kanıtlarla modeli güncelleyebilmek']
      }
    ],
    fillBlank: [
      {
        sentence: 'Güneş sistemindeki bir olayı veya yapıyı gerçeğe uygun biçimde küçülterek gösteren temsile _____ denir.',
        answer: 'bilimsel model',
        wordBank: ['bilimsel model', 'gölge olayı', 'tutulma', 'yörünge düzlemi'],
        explanation: 'Bilimsel modeller gözlemlenemeyen veya çok büyük sistemleri anlaşılır kılar.'
      },
      {
        sentence: 'Güneş’e en yakın iç gezegen _____ iken en uzak dev gezegen Neptün’dür.',
        answer: 'Merkür',
        wordBank: ['Merkür', 'Venüs', 'Jüpiter', 'Mars'],
        explanation: 'Güneş’e yakınlık sırasıyla ilk gezegen Merkür’dür.'
      }
    ],
    matchingPairs: [
      { left: 'Bilimsel model', right: 'Gerçeği ölçekli ve anlaşılır biçimde temsil eden yapı' },
      { left: 'Ölçek', right: 'Gerçek boyut veya mesafenin modele oranlanma katsayısı' },
      { left: 'Yeni kanıt', right: 'Modelin güncellenmesini sağlayan bilimsel gözlem/veri' },
      { left: 'Yörünge sırası', right: 'Gezegenlerin Güneş’e yakınlıktan uzaklığa dizilimi' }
    ]
  },

  'FB.6.1.3': {
    code: 'FB.6.1.3',
    unit: 'Güneş Sistemi',
    topic: 'Güneş ve Ay Tutulmaları',
    title: 'Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Karşılaştırma',
        prompt: 'Güneş tutulması ile Ay tutulmasında Güneş, Dünya ve Ay’ın sıralanışını ve hangi evrede gerçekleştiğini yazınız.',
        sampleAnswer: 'Güneş tutulmasında sıralama Güneş – Ay – Dünya şeklindedir ve Yeni Ay evresinde gerçekleşir. Ay tutulmasında ise sıralama Güneş – Dünya – Ay şeklindedir ve Dolunay evresinde gerçekleşir.',
        keyPoints: ['Güneş tutulması: Ay ortada, Yeni Ay', 'Ay tutulması: Dünya ortada, Dolunay']
      }
    ],
    fillBlank: [
      {
        sentence: 'Ay tutulması Ay’ın _____ evresinde gerçekleşir.',
        answer: 'Dolunay',
        wordBank: ['Dolunay', 'Yeni Ay', 'İlk Dördün', 'Son Dördün'],
        explanation: 'Dünya’nın gölgesi Dolunay evresindeki Ay’ın üzerine düşer.'
      }
    ],
    matchingPairs: [
      { left: 'Güneş tutulması', right: 'Güneş – Ay – Dünya dizilimi (Yeni Ay)' },
      { left: 'Ay tutulması', right: 'Güneş – Dünya – Ay dizilimi (Dolunay)' },
      { left: 'Gündüz gözlenir', right: 'Güneş tutulması' },
      { left: 'Gece gözlenir', right: 'Ay tutulması' }
    ]
  },

  'FB.6.2.1': {
    code: 'FB.6.2.1',
    unit: 'Kuvvetin Etkisinde Hareket',
    topic: 'Bileşke Kuvvet',
    title: 'Aynı doğrultudaki kuvvetlerden bileşke kuvveti yapılandırabilme',
    openEnded: [
      {
        styleTag: 'Hesaplama',
        prompt: 'Bir kutuya doğu yönünde 12 N ve 8 N, batı yönünde ise 15 N kuvvet uygulanıyor. Bileşke kuvvetin büyüklüğü ve yönü nedir?',
        sampleAnswer: 'Doğu toplamı = 12 + 8 = 20 N. Batı = 15 N. Zıt yönlü olduklarından çıkarılır: R = 20 − 15 = 5 N, Doğu yönünde.',
        keyPoints: ['20 N − 15 N = 5 N', 'Yön: Doğu']
      }
    ],
    fillBlank: [
      {
        sentence: 'Aynı yönlü iki kuvvetin bileşkesi bulunurken kuvvetlerin büyüklükleri _____.',
        answer: 'toplanır',
        wordBank: ['toplanır', 'çıkarılır', 'çarpılır', 'bölünür'],
        explanation: 'Aynı yönlü kuvvetler birbirini destekler, bu nedenle toplanır.'
      }
    ],
    matchingPairs: [
      { left: 'Kuvvet birimi', right: 'Newton (N)' },
      { left: 'Ölçüm aracı', right: 'Dinamometre' },
      { left: 'Aynı yönlü kuvvetler', right: 'Toplanarak bileşke bulunur' },
      { left: 'Zıt yönlü kuvvetler', right: 'Büyükten küçük çıkarılır' }
    ]
  },

  'FB.6.2.2': {
    code: 'FB.6.2.2',
    unit: 'Kuvvetin Etkisinde Hareket',
    topic: 'Dengelenmiş ve Dengelenmemiş Kuvvetler',
    title: 'Dengelenmiş ve dengelenmemiş kuvvetler etkisindeki hareketi inceleme',
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Bir cisme etki eden bileşke kuvvet sıfır (R = 0) ise bu cisim hangi hareket durumlarında olabilir?',
        sampleAnswer: 'Cisim dengelenmiş kuvvetlerin etkisindedir; duruyorsa durmaya devam eder, hareket hâlindeyse sabit süratle aynı yönde hareketine devam eder.',
        keyPoints: ['Duruyorsa durmaya devam', 'Hareketliyse sabit süratle devam']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bileşke kuvvetin sıfırdan farklı olduğu durumlara _____ kuvvetler denir.',
        answer: 'dengelenmemiş',
        wordBank: ['dengelenmemiş', 'dengelenmiş', 'durgun', 'eşit'],
        explanation: 'Dengelenmemiş kuvvetler cismin hızlanmasına, yavaşlamasına veya yön değiştirmesine neden olur.'
      }
    ],
    matchingPairs: [
      { left: 'R = 0 N', right: 'Dengelenmiş kuvvetler' },
      { left: 'R ≠ 0 N', right: 'Dengelenmemiş kuvvetler' },
      { left: 'Sabit duran kitap', right: 'Dengelenmiş kuvvet örneği' },
      { left: 'Yavaşlayan araba', right: 'Dengelenmemiş kuvvet örneği' }
    ]
  },

  'FB.6.2.3': {
    code: 'FB.6.2.3',
    unit: 'Kuvvetin Etkisinde Hareket',
    topic: 'Sabit Süratli ve Sabit Hızlı Hareket',
    title: 'Sürat ve hız kavramlarını karşılaştırabilme',
    openEnded: [
      {
        styleTag: 'Hesaplama',
        prompt: 'Bir bisikletli 300 metrelik yolu 20 saniyede sabit süratle alıyor. Bisikletlinin sürati kaç m/s’dir?',
        sampleAnswer: 'Sürat = Alınan yol / Zaman = 300 m / 20 s = 15 m/s.',
        keyPoints: ['Formül: yol / zaman', 'Sonuç: 15 m/s']
      }
    ],
    fillBlank: [
      {
        sentence: 'Birim zamanda alınan yola _____ denir; yön bilgisi de eklenirse hız olur.',
        answer: 'sürat',
        wordBank: ['sürat', 'kuvvet', 'kütle', 'basınç'],
        explanation: 'Sürat skaler (yönsüz), hız ise yönlü bir büyüklüktür.'
      }
    ],
    matchingPairs: [
      { left: 'Sürat formülü', right: 'Alınan yol ÷ Zaman' },
      { left: 'Sürat birimi', right: 'm/s veya km/h' },
      { left: 'Hız', right: 'Yönü de olan sürat kavramı' },
      { left: 'Sabit süratli hareket', right: 'Eşit sürede eşit yol alma' }
    ]
  },

  'FB.6.3.1': {
    code: 'FB.6.3.1',
    unit: 'Canlılarda Sistemler',
    topic: 'Eşeyli ve Eşeysiz Üreme',
    title: 'Eşeyli ve eşeysiz üremeyi karşılaştırabilme',
    openEnded: [
      {
        styleTag: 'Karşılaştırma',
        prompt: 'Eşeyli ve eşeysiz üreme arasındaki iki temel farkı yazıp birer canlı örneği veriniz.',
        sampleAnswer: 'Eşeyli üremede dişi ve erkek üreme hücreleri birleşir ve kalıtsal çeşitlilik oluşur (ör. insan, çiçekli bitkiler). Eşeysiz üremede tek ata canlıdan yeni birey oluşur ve genetik yapı ana canlıyla aynıdır (ör. amip, hidra).',
        keyPoints: ['Üreme hücresi / döllenme farkı', 'Kalıtsal çeşitlilik farkı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Ana canlıdan kopan bir parçanın yeni bir canlı oluşturmasına _____ üreme denir.',
        answer: 'eşeysiz',
        wordBank: ['eşeysiz', 'eşeyli', 'döllenmeli', 'yumurtayla'],
        explanation: 'Eşeysiz üremede döllenme yoktur.'
      }
    ],
    matchingPairs: [
      { left: 'Eşeyli üreme', right: 'Döllenme var, kalıtsal çeşitlilik var' },
      { left: 'Eşeysiz üreme', right: 'Tek ata canlı, çeşitlilik yok' },
      { left: 'Bölünerek üreme', right: 'Bakteri, amip, öglena' },
      { left: 'Tomurcuklanma', right: 'Hidra ve bira mayası' }
    ]
  },

  'FB.6.3.2': {
    code: 'FB.6.3.2',
    unit: 'Canlılarda Sistemler',
    topic: 'Bitkilerde Üreme, Büyüme ve Gelişme',
    title: 'Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Kavram Açıklama',
        prompt: 'Çiçekli bitkilerde tozlaşma olayını tanımlayarak tozlaşmaya yardımcı olan etkenlerden ikisini yazınız.',
        sampleAnswer: 'Polenlerin erkek organ başçığından dişi organ tepeciğine taşınmasına tozlaşma denir. Rüzgâr, su, böcekler (arı, kelebek) ve kuşlar tozlaşmaya yardımcı olur.',
        keyPoints: ['Polenin başçıktan tepeciğe taşınması', 'Rüzgâr, su, arı/böcek vb.']
      }
    ],
    fillBlank: [
      {
        sentence: 'Çiçekli bitkide üreme hücresi olan polenler _____ organında üretilir.',
        answer: 'erkek',
        wordBank: ['erkek', 'dişi', 'taç', 'çanak'],
        explanation: 'Erkek organın başçığında polenler oluşur.'
      }
    ],
    matchingPairs: [
      { left: 'Taç yaprak', right: 'Renkli olup böcekleri çiçeğe çeker' },
      { left: 'Çanak yaprak', right: 'Çiçeği tomurcuk hâlindeyken korur' },
      { left: 'Tozlaşma', right: 'Polenin dişi organ tepeciğine ulaşması' },
      { left: 'Meyve', right: 'Döllenme sonrası yumurtalıktan oluşur' }
    ]
  },

  'FB.6.3.3': {
    code: 'FB.6.3.3',
    unit: 'Canlılarda Sistemler',
    topic: 'Tohumun Çimlenmesi',
    title: 'Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme',
    openEnded: [
      {
        styleTag: 'Deney / Hipotez',
        prompt: 'Bir tohumun çimlenmesi için kesinlikle gerekli olan üç temel şartı yazınız. Çimlenme sırasında ışık gerekli midir?',
        sampleAnswer: 'Su (nem), oksijen (hava) ve uygun sıcaklık gereklidir. Işık çimlenme için şart değildir; tohum toprak altında karanlıkta da çimlenebilir.',
        keyPoints: ['Su, oksijen, uygun sıcaklık', 'Işık çimlenme için gerekli değildir']
      }
    ],
    fillBlank: [
      {
        sentence: 'Tohumun çimlenebilmesi için su, oksijen ve uygun _____ gereklidir.',
        answer: 'sıcaklık',
        wordBank: ['sıcaklık', 'ışık', 'toprak', 'gübre'],
        explanation: 'Su, oksijen ve uygun sıcaklık çimlenmenin üç şartıdır.'
      }
    ],
    matchingPairs: [
      { left: 'Su (nem)', right: 'Tohumun şişip kabuğunu çatlatması için gerekli' },
      { left: 'Oksijen', right: 'Tohumun solunum yapıp enerji üretmesi için gerekli' },
      { left: 'Uygun sıcaklık', right: 'Çimlenme tepkimelerinin gerçekleşmesi için gerekli' },
      { left: 'Işık', right: 'Çimlenme için gerekli değil, büyüme için gerekli' }
    ]
  },

  'FB.6.3.4': {
    code: 'FB.6.3.4',
    unit: 'Canlılarda Sistemler',
    topic: 'Hayvanlarda Üreme, Büyüme ve Gelişme',
    title: 'Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Kavram Açıklama',
        prompt: 'Başkalaşım (metamorfoz) nedir? Başkalaşım geçiren iki canlı örneği veriniz.',
        sampleAnswer: 'Bazı canlıların yumurtadan çıktıktan sonra yapısal değişiklikler geçirerek ana canlıya benzemesi sürecine başkalaşım denir. Kurbağa ve kelebek (ipek böceği) başkalaşım geçiren canlılardır.',
        keyPoints: ['Yapısal değişim süreci', 'Kurbağa, kelebek vb. örnekler']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yavrularını sütle besleyen ve doğurarak çoğalan omurgalı sınıfı _____’dır.',
        answer: 'memeliler',
        wordBank: ['memeliler', 'kuşlar', 'balıklar', 'sürüngenler'],
        explanation: 'Memeliler yavru bakımı gösterir.'
      }
    ],
    matchingPairs: [
      { left: 'Başkalaşım', right: 'Kurbağa ve kelebekte görülür' },
      { left: 'Memeliler', right: 'Doğurur ve yavrularını sütle besler' },
      { left: 'Kuşlar', right: 'Yumurtayla çoğalır, kuluçkaya yatar' },
      { left: 'Balıklar', right: 'Yumurtayla çoğalır, yavru bakımı yoktur' }
    ]
  },

  'FB.6.3.5': {
    code: 'FB.6.3.5',
    unit: 'Canlılarda Sistemler',
    topic: 'İnsanda Üreme Yapı ve Organları',
    title: 'İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme',
    openEnded: [
      {
        styleTag: 'Sıralama',
        prompt: 'İnsanda üreme sürecinde sperm ve yumurtadan bebek oluşumuna kadar geçen temel aşamaları sırayla yazınız.',
        sampleAnswer: 'Sperm + Yumurta → Döllenme → Zigot → Embriyo → Fetüs → Bebek.',
        keyPoints: ['Zigot → Embriyo → Fetüs → Bebek sırası']
      }
    ],
    fillBlank: [
      {
        sentence: 'Sperm ve yumurtanın birleşmesi olayına _____ denir.',
        answer: 'döllenme',
        wordBank: ['döllenme', 'çimlenme', 'büzülme', 'tozlaşma'],
        explanation: 'Döllenme sonucunda ilk hücre olan zigot oluşur.'
      }
    ],
    matchingPairs: [
      { left: 'Zigot', right: 'Döllenme sonucu oluşan ilk hücre' },
      { left: 'Embriyo', right: 'Zigottan sonraki ilk gelişim evresi' },
      { left: 'Fetüs', right: '8. haftadan doğuma kadar olan evre' },
      { left: 'Döl yatağı (rahim)', right: 'Bebeğin gelişimini tamamladığı organ' }
    ]
  },

  'FB.6.3.6': {
    code: 'FB.6.3.6',
    unit: 'Canlılarda Sistemler',
    topic: 'Sinir Sistemi',
    title: 'Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme',
    openEnded: [
      {
        styleTag: 'Görev Eşleştirme',
        prompt: 'Merkezî sinir sistemini oluşturan beyin, beyincik, omurilik soğanı ve omuriliğin birer temel görevini yazınız.',
        sampleAnswer: 'Beyin: Öğrenme, düşünme ve hafıza merkezi. Beyincik: Denge ve kas koordinasyonu. Omurilik soğanı: Solunum, dolaşım gibi istemsiz hayati olaylar. Omurilik: Refleks ve uyartı iletim merkezi.',
        keyPoints: ['4 bölümün doğru görevleri']
      }
    ],
    fillBlank: [
      {
        sentence: 'Vücudun dengesini ve kasların uyumlu çalışmasını sağlayan organ _____’tir.',
        answer: 'beyincik',
        wordBank: ['beyincik', 'omurilik', 'karaciğer', 'kalp'],
        explanation: 'Beyincik denge ve hareket koordinasyonundan sorumludur.'
      }
    ],
    matchingPairs: [
      { left: 'Beyin', right: 'Düşünme, hafıza ve öğrenme merkezi' },
      { left: 'Beyincik', right: 'Vücudun denge merkezi' },
      { left: 'Omurilik soğanı', right: 'Solunum, sindirim ve dolaşımı yönetir' },
      { left: 'Omurilik', right: 'Refleks davranışlarının kontrol merkezi' }
    ]
  },

  'FB.6.3.7': {
    code: 'FB.6.3.7',
    unit: 'Canlılarda Sistemler',
    topic: 'İç Salgı Bezleri',
    title: 'İç salgı bezlerinin vücut için önemini yapılandırabilme',
    openEnded: [
      {
        styleTag: 'Kavram Açıklama',
        prompt: 'İç salgı bezleri salgılarını nasıl taşır? Hipofiz ve pankreas bezlerinin birer temel görevini yazınız.',
        sampleAnswer: 'İç salgı bezleri hormon adı verilen özel salgıları doğrudan kana verir. Hipofiz büyüme hormonunu salgılar ve diğer bezleri yönetir. Pankreas ise insülin ve glukagon hormonlarıyla kan şekerini düzenler.',
        keyPoints: ['Hormonların kana verilmesi', 'Hipofiz: büyüme, Pankreas: kan şekeri']
      }
    ],
    fillBlank: [
      {
        sentence: 'Korku veya heyecan anında _____ bezi adrenalin hormonu salgılar.',
        answer: 'böbrek üstü',
        wordBank: ['böbrek üstü', 'tiroit', 'hipofiz', 'pankreas'],
        explanation: 'Adrenalin kalp atışını ve solunumu hızlandırır.'
      }
    ],
    matchingPairs: [
      { left: 'Hipofiz', right: 'Büyüme ve diğer bezleri yönetme' },
      { left: 'Tiroit', right: 'Büyüme, gelişme ve metabolizma (tiroksin)' },
      { left: 'Pankreas', right: 'Kan şekerini ayarlar (insülin/glukagon)' },
      { left: 'Böbrek üstü bezi', right: 'Korku/heyecanda adrenalin salgılar' }
    ]
  },

  'FB.6.3.8': {
    code: 'FB.6.3.8',
    unit: 'Canlılarda Sistemler',
    topic: 'Ergenlikte Bedensel ve Ruhsal Değişimler',
    title: 'Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Ergenlik döneminde hem kızlarda hem erkeklerde ortak görülen iki bedensel ve iki ruhsal değişimi yazınız.',
        sampleAnswer: 'Ortak bedensel: Boy ve kilo artışı, ter salgısının artması, sivilce çıkması. Ortak ruhsal: Duygu dalgalanmaları, bağımsızlık isteği, arkadaş grubuna önem verme.',
        keyPoints: ['2 ortak bedensel değişim', '2 ortak ruhsal değişim']
      }
    ],
    fillBlank: [
      {
        sentence: 'Çocukluktan yetişkinliğe geçiş dönemine _____ dönemi denir.',
        answer: 'ergenlik',
        wordBank: ['ergenlik', 'yaşlılık', 'bebeklik', 'embriyo'],
        explanation: 'Ergenlik sağlıklı ve doğal bir büyüme sürecidir.'
      }
    ],
    matchingPairs: [
      { left: 'Boy ve kilo artışı', right: 'Ortak bedensel değişim' },
      { left: 'Duygu dalgalanmaları', right: 'Ortak ruhsal değişim' },
      { left: 'Sağlıklı iletişim', right: 'Aile ve rehber öğretmen desteği' },
      { left: 'Spor ve hobi', right: 'Ergenlikte stresi olumlu yönetir' }
    ]
  },

  'FB.6.4.1': {
    code: 'FB.6.4.1',
    unit: 'Işığın Yansıması ve Renkler',
    topic: 'Düzgün ve Dağınık Yansıma',
    title: 'Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Karşılaştırma',
        prompt: 'Düzgün yansıma ile dağınık yansıma arasındaki farkı birer yüzey örneği vererek açıklayınız.',
        sampleAnswer: 'Düzgün yansımada paralel gelen ışınlar paralel yansır ve net görüntü oluşur (ör. düz ayna, durgun su). Dağınık yansımada ışınlar farklı yönlere saçılır ve net görüntü oluşmaz (ör. buruşuk alüminyum folyo, dalgalı su).',
        keyPoints: ['Düzgün: pürüzsüz yüzey, net görüntü', 'Dağınık: pürüzlü yüzey, net görüntü yok']
      }
    ],
    fillBlank: [
      {
        sentence: 'Buruluşmuş kâğıt veya dalgalı su yüzeyinde _____ yansıma gerçekleşir.',
        answer: 'dağınık',
        wordBank: ['dağınık', 'düzgün', 'renkli', 'tam'],
        explanation: 'Pürüzlü yüzeylerde ışınlar her yöne dağılır.'
      }
    ],
    matchingPairs: [
      { left: 'Düz ayna', right: 'Düzgün yansıma yüzeyi' },
      { left: 'Dalgalı su', right: 'Dağınık yansıma yüzeyi' },
      { left: 'Durgun göl', right: 'Düzgün yansıma (net görüntü)' },
      { left: 'Buruşuk folyo', right: 'Dağınık yansıma (bulanık)' }
    ]
  },

  'FB.6.4.2': {
    code: 'FB.6.4.2',
    unit: 'Işığın Yansıması ve Renkler',
    topic: 'Yansıma Kanunları',
    title: 'Gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki',
    openEnded: [
      {
        styleTag: 'Hesaplama',
        prompt: 'Bir aynaya yüzeyin normali ile 35° açı yapacak şekilde gelen bir ışının yansıma açısı kaç derecedir? Gelen ışın ile ayna arasındaki açı kaç derecedir?',
        sampleAnswer: 'Yansıma kanununa göre gelme açısı = yansıma açısı = 35°. Normal ile yüzey 90° olduğu için ışın ile ayna arasındaki açı = 90° − 35° = 55°.',
        keyPoints: ['Yansıma açısı = 35°', 'Ayna ile yaptığı açı = 55°']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yansıma kanunlarına göre gelme açısı her zaman _____ açısına eşittir.',
        answer: 'yansıma',
        wordBank: ['yansıma', 'dik', 'düz', 'tam'],
        explanation: 'Gelen ışın, yansıyan ışın ve normal aynı düzlemdedir.'
      }
    ],
    matchingPairs: [
      { left: 'Yüzeyin normali', right: 'Yüzeye 90° dik çizilen hayali doğru' },
      { left: 'Gelme açısı', right: 'Gelen ışın ile normal arasındaki açı' },
      { left: 'Yansıma açısı', right: 'Yansıyan ışın ile normal arasındaki açı' },
      { left: '90° ile gelen ışın', right: 'Kendi üzerinden geri yansır' }
    ]
  },

  'FB.6.4.3': {
    code: 'FB.6.4.3',
    unit: 'Işığın Yansıması ve Renkler',
    topic: 'Ayna Çeşitleri',
    title: 'Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Kullanım Alanı',
        prompt: 'Düz, çukur ve tümsek aynanın günlük hayatta kullanıldığı birer yeri ve görüntü özelliğini yazınız.',
        sampleAnswer: 'Düz ayna: Banyo ve boy aynaları (aynı boy, simetrik). Çukur ayna: Dişçi aynası veya el feneri (büyük görüntü / ışığı odaklar). Tümsek ayna: Kavşak ve mağaza güvenlik aynaları (küçük görüntü, geniş görüş alanı).',
        keyPoints: ['3 ayna türü + 1 kullanım yeri']
      }
    ],
    fillBlank: [
      {
        sentence: 'Araçların yan aynalarında daha geniş görüş alanı sağlamak için _____ ayna kullanılır.',
        answer: 'tümsek',
        wordBank: ['tümsek', 'düz', 'çukur', 'cam'],
        explanation: 'Tümsek ayna görüntüyü küçülterek geniş bir alanı gösterir.'
      }
    ],
    matchingPairs: [
      { left: 'Düz ayna', right: 'Görüntü cisimle aynı boydadır' },
      { left: 'Çukur ayna', right: 'Dişçi aynası, makyaj aynası, el feneri' },
      { left: 'Tümsek ayna', right: 'Kavşak güvenlik ve yan araç aynaları' },
      { left: 'Geniş görüş alanı', right: 'Tümsek aynanın avantajı' }
    ]
  },

  'FB.6.4.3.3': {
    code: 'FB.6.4.3.3',
    unit: 'Işığın Yansıması ve Renkler',
    topic: 'Işığın Soğurulması ve Renkler',
    title: 'Cisimlerin siyah, beyaz ve renkli görünmesinin nedenini açıklayabilme',
    openEnded: [
      {
        styleTag: 'Kavram Açıklama',
        prompt: 'Yazın neden açık renkli, kışın ise koyu renkli kıyafetler tercih edilir? Işığın soğurulması açısından açıklayınız.',
        sampleAnswer: 'Koyu (özellikle siyah) yüzeyler ışığı fazla soğurup ısıya çevirir; kışın sıcak tutar. Açık (özellikle beyaz) yüzeyler ise ışığın büyük bölümünü yansıtır; yazın serin tutar.',
        keyPoints: ['Siyah ışığı soğurur', 'Beyaz ışığı yansıtır']
      }
    ],
    fillBlank: [
      {
        sentence: 'Üzerine düşen beyaz ışığın tüm renklerini yansıtan cisimler _____ görünür.',
        answer: 'beyaz',
        wordBank: ['beyaz', 'siyah', 'kırmızı', 'yeşil'],
        explanation: 'Tüm renkleri soğuran cisimler siyah görünür.'
      }
    ],
    matchingPairs: [
      { left: 'Beyaz cisim', right: 'Tüm ışığı yansıtır' },
      { left: 'Siyah cisim', right: 'Tüm ışığı soğurur' },
      { left: 'Kırmızı elma', right: 'Beyaz ışıktan kırmızıyı yansıtır' },
      { left: 'Işığın soğurulması', right: 'Işığın ısı enerjisine dönüşmesi' }
    ]
  },

  'FB.6.5.1.1': {
    code: 'FB.6.5.1.1',
    unit: 'Maddenin Ayırt Edici Özellikleri',
    topic: 'Genleşme ve Büzülme',
    title: 'Isı etkisiyle maddelerin genleşip büzüleceğine yönelik tahmin edebilme',
    openEnded: [
      {
        styleTag: 'Günlük Hayat',
        prompt: 'Elektrik tellerinin yazın sarkık, kışın gergin görünmesinin sebebi nedir?',
        sampleAnswer: 'Teller yazın ısı alarak genleşir (uzar ve sarkar); kışın ise ısı vererek büzülür (kısalır ve gerilir).',
        keyPoints: ['Yazın ısı alıp genleşme', 'Kışın ısı verip büzülme']
      }
    ],
    fillBlank: [
      {
        sentence: 'Isı alan maddelerin hacminin artmasına _____ denir.',
        answer: 'genleşme',
        wordBank: ['genleşme', 'büzülme', 'donma', 'yoğuşma'],
        explanation: 'Isı veren maddelerin hacmi küçülür (büzülme).'
      }
    ],
    matchingPairs: [
      { left: 'Genleşme', right: 'Isı alan maddenin hacminin artması' },
      { left: 'Büzülme', right: 'Isı veren maddenin hacminin azalması' },
      { left: 'Sıkışan kavanoz kapağı', right: 'Sıcak suda genleşip kolay açılır' },
      { left: 'Tren rayları boşluğu', right: 'Yazın genleşme için bırakılır' }
    ]
  },

  'FB.6.5.2.1': {
    code: 'FB.6.5.2.1',
    unit: 'Maddenin Ayırt Edici Özellikleri',
    topic: 'Hâl Değişim Noktaları',
    title: 'Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme',
    openEnded: [
      {
        styleTag: 'Kavram Açıklama',
        prompt: 'Erime ve donma noktaları saf maddeler için ayırt edici bir özellik midir? Suyun normal basınçta erime ve kaynama noktalarını yazınız.',
        sampleAnswer: 'Evet, ayırt edici özelliktir. Saf bir maddenin erime ve donma noktası birbirine eşittir. Suyun erime/donma noktası 0 °C, kaynama noktası 100 °C’dir.',
        keyPoints: ['Ayırt edici olması', '0 °C ve 100 °C']
      }
    ],
    fillBlank: [
      {
        sentence: 'Saf suyun deniz seviyesinde kaynama noktası _____ °C’dir.',
        answer: '100',
        wordBank: ['100', '0', '50', '78'],
        explanation: 'Erime/donma noktası 0 °C, kaynama noktası 100 °C’dir.'
      }
    ],
    matchingPairs: [
      { left: 'Erime noktası', right: 'Katıdan sıvıya geçiş sıcaklığı' },
      { left: 'Donma noktası', right: 'Erime noktasına eşittir' },
      { left: 'Kaynama noktası', right: 'Sıvının fokurdayarak buharlaştığı sıcaklık' },
      { left: 'Suyun donma noktası', right: '0 °C' }
    ]
  },

  'FB.6.5.3.1': {
    code: 'FB.6.5.3.1',
    unit: 'Maddenin Ayırt Edici Özellikleri',
    topic: 'Yoğunluk Hesaplamaları',
    title: 'Yoğunluğa ilişkin hesaplamalar yaparak tahmin edebilme',
    openEnded: [
      {
        styleTag: 'Hesaplama',
        prompt: 'Kütlesi 120 g ve hacmi 40 cm³ olan bir cismin yoğunluğu kaç g/cm³’tür?',
        sampleAnswer: 'Yoğunluk (d) = Kütle (m) / Hacim (V) = 120 / 40 = 3 g/cm³.',
        keyPoints: ['Formül: d = m / V', 'Sonuç: 3 g/cm³']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yoğunluk formülü Kütle bölü _____ şeklindedir.',
        answer: 'Hacim',
        wordBank: ['Hacim', 'Sürat', 'Sıcaklık', 'Zaman'],
        explanation: 'd = m / V formülü ile hesaplanır.'
      }
    ],
    matchingPairs: [
      { left: 'd = m / V', right: 'Yoğunluk hesaplama formülü' },
      { left: 'Kütle birimi', right: 'gram (g) veya kg' },
      { left: 'Hacim birimi', right: 'cm³ veya mL' },
      { left: 'Suyun yoğunluğu', right: '1 g/cm³' }
    ]
  },

  'FB.6.5.3.2': {
    code: 'FB.6.5.3.2',
    unit: 'Maddenin Ayırt Edici Özellikleri',
    topic: 'Yüzme ve Batma (Yoğunluk Karşılaştırma)',
    title: 'Çeşitli maddelerin yoğunluklarına ilişkin akıl yürütebilme',
    openEnded: [
      {
        styleTag: 'Karşılaştırma',
        prompt: 'Birbiriyle karışmayan K, L ve M sıvıları bir kapta üstten alta doğru K – L – M sırasıyla duruyor. Yoğunluklarını büyükten küçüğe sıralayınız.',
        sampleAnswer: 'Yoğunluğu en büyük olan en altta durur. Sıralama: M > L > K.',
        keyPoints: ['M > L > K']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yoğunluğu sıvının yoğunluğundan küçük olan bir cisim sıvıda _____.',
        answer: 'yüzer',
        wordBank: ['yüzer', 'batar', 'erir', 'buharlaşır'],
        explanation: 'Yoğunluğu büyük olan cisim batar, küçük olan yüzer.'
      }
    ],
    matchingPairs: [
      { left: 'd(cisim) < d(sıvı)', right: 'Cisim sıvıda yüzer' },
      { left: 'd(cisim) = d(sıvı)', right: 'Cisim sıvıda askıda kalır' },
      { left: 'd(cisim) > d(sıvı)', right: 'Cisim sıvıda batar' },
      { left: 'Zeytinyağı ve su', right: 'Zeytinyağı üstte kalır (yoğunluğu az)' }
    ]
  },

  'FB.6.5.3.3': {
    code: 'FB.6.5.3.3',
    unit: 'Maddenin Ayırt Edici Özellikleri',
    topic: 'Suyun Katı ve Sıvı Yoğunluğu',
    title: 'Suyun katı ve sıvı yoğunluklarının canlılar için önemi',
    openEnded: [
      {
        styleTag: 'Çıkarım Sorusu',
        prompt: 'Göller ve denizler kışın neden tabandan değil yüzeyden donmaya başlar? Bu durum su canlılarını nasıl korur?',
        sampleAnswer: 'Buzun yoğunluğu sıvı sudan küçüktür; bu yüzden buz suyun yüzeyinde yüzer ve bir yalıtım tabakası oluşturur. Alt kısımdaki su sıvı kaldığı için balıklar ve diğer su canlıları donmadan yaşayabilir.',
        keyPoints: ['Buzun yoğunluğunun sudan küçük olması', 'Canlıların alt tabakada yaşayabilmesi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Buzun yoğunluğu sıvı suyunkinden _____ olduğu için buz suda yüzer.',
        answer: 'küçük',
        wordBank: ['küçük', 'büyük', 'eşit', 'sıfır'],
        explanation: 'Su donarken hacmi artar, yoğunluğu azalır.'
      }
    ],
    matchingPairs: [
      { left: 'Buz (katı su)', right: 'Yoğunluğu sıvı sudan küçüktür' },
      { left: 'Yüzeyden donma', right: 'Alttaki canlıları soğuktan korur' },
      { left: 'Su donarken', right: 'Hacmi artar' },
      { left: 'Yoğunluk farkı', right: 'Buzdağlarının yüzme sebebi' }
    ]
  },

  'FB.6.5.3.4': {
    code: 'FB.6.5.3.4',
    unit: 'Maddenin Ayırt Edici Özellikleri',
    topic: 'Yoğunluk Modeli',
    title: 'Yoğunluk ile ilgili bilimsel model oluşturabilme',
    openEnded: [
      {
        styleTag: 'Model Sorusu',
        prompt: 'Aynı hacme sahip iki kutudan birinde 10 bilye, diğerinde 25 bilye vardır. Hangisinin yoğunluğu daha fazladır? Tanecik modeli açısından açıklayınız.',
        sampleAnswer: '25 bilye olan kutunun yoğunluğu daha fazladır. Çünkü aynı hacimde daha fazla madde (kütle) bulunduğunda yoğunluk artar.',
        keyPoints: ['25 bilyeli kutu daha yoğun', 'Aynı hacimde daha fazla kütle']
      }
    ],
    fillBlank: [
      {
        sentence: 'Aynı maddenin kütlesi iki katına çıktığında yoğunluğu _____.',
        answer: 'değişmez',
        wordBank: ['değişmez', 'iki katına çıkar', 'yarıya iner', 'sıfır olur'],
        explanation: 'Yoğunluk madde miktarına bağlı değil, ayırt edici özelliktir.'
      }
    ],
    matchingPairs: [
      { left: 'Sık tanecikler', right: 'Yüksek yoğunluk modeli' },
      { left: 'Seyrek tanecikler', right: 'Düşük yoğunluk modeli' },
      { left: 'Aynı madde, farklı kütle', right: 'Yoğunlukları aynıdır' },
      { left: 'Yoğunluk', right: 'Birim hacimdeki madde miktarı' }
    ]
  },

  'FB.6.6.1.1': {
    code: 'FB.6.6.1.1',
    unit: 'Elektriğin İletimi ve Direnç',
    topic: 'İletken ve Yalıtkan Maddeler',
    title: 'Maddelerin elektriği iletme durumlarını gösteren deney yapabilme',
    openEnded: [
      {
        styleTag: 'Sınıflandırma',
        prompt: 'İletken ve yalıtkan maddelere üçer günlük hayat örneği yazınız. Elektrik kablolarının dışı neden plastikle kaplanır?',
        sampleAnswer: 'İletkenler: Bakır, demir, altın (ve tuzlu su). Yalıtkanlar: Plastik, cam, tahta (ve kauçuk). Kabloların dışı elektrik çarpmasını önlemek için yalıtkan plastikle kaplanır.',
        keyPoints: ['3 iletken, 3 yalıtkan', 'Güvenlik gerekçesi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Elektrik enerjisini iyi ileten maddelere _____ maddeler denir.',
        answer: 'iletken',
        wordBank: ['iletken', 'yalıtkan', 'saydam', 'opak'],
        explanation: 'Bakır ve alüminyum kablolarda kullanılan iyi iletkenlerdir.'
      }
    ],
    matchingPairs: [
      { left: 'Bakır tel', right: 'İletken katı madde' },
      { left: 'Plastik kılıf', right: 'Kablo dışını kaplayan yalıtkan madde' },
      { left: 'Kuru tahta', right: 'Doğal yalıtkan katı madde' },
      { left: 'Tuzlu su', right: 'İletken sıvı çözelti' }
    ]
  },

  'FB.6.6.2.1': {
    code: 'FB.6.6.2.1',
    unit: 'Elektriğin İletimi ve Direnç',
    topic: 'Direnç ve Bağlı Olduğu Faktörler',
    title: 'Ampul parlaklığının bağlı olduğu değişkenleri belirleme',
    openEnded: [
      {
        styleTag: 'Kavram Açıklama',
        prompt: 'Bir iletkenin elektriksel direnci hangi üç özelliğe bağlıdır? Direnç artarsa ampul parlaklığı nasıl değişir?',
        sampleAnswer: 'İletkenin uzunluğuna, kesit alanına (kalınlığına) ve cinsine bağlıdır. Uzunluk arttıkça direnç artar; kalınlık arttıkça direnç azalır. Direnç artarsa ampul parlaklığı azalır.',
        keyPoints: ['Uzunluk, kesit alanı, cins', 'Direnç ↑ → parlaklık ↓']
      }
    ],
    fillBlank: [
      {
        sentence: 'Aynı maddeden yapılmış iki telden daha _____ olanın direnci daha büyüktür.',
        answer: 'uzun',
        wordBank: ['uzun', 'kısa', 'kalın', 'geniş'],
        explanation: 'Tel uzadıkça direnç artar, tel kalınlaştıkça direnç azalır.'
      }
    ],
    matchingPairs: [
      { left: 'Uzun ve ince tel', right: 'Yüksek direnç, az parlaklık' },
      { left: 'Kısa ve kalın tel', right: 'Düşük direnç, çok parlaklık' },
      { left: 'Direnç birimi', right: 'Ohm (Ω)' },
      { left: 'Direnç', right: 'Elektrik akımına karşı gösterilen zorluk' }
    ]
  },

  'FB.6.6.2.2': {
    code: 'FB.6.6.2.2',
    unit: 'Elektriğin İletimi ve Direnç',
    topic: 'Ayarlanabilir Direnç (Reosta)',
    title: 'Ayarlanabilir direncin ampul parlaklığına etkileri',
    openEnded: [
      {
        styleTag: 'Günlük Hayat',
        prompt: 'Reosta nedir? Günlük hayatta ayarlanabilir dirence benzeyen iki araç örneği yazınız.',
        sampleAnswer: 'Reosta, elektrik devresinde direncin değerini değiştirerek akımı ve ampul parlaklığını ayarlamaya yarayan araçtır. Ayarlı masa lambası (dimmer) ve müzik setinin ses ayar düğmesi örnek verilebilir.',
        keyPoints: ['Direnci değiştirerek parlaklık/akım ayarı', '2 günlük hayat örneği']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir elektrik devresinde direnci ayarlamaya yarayan araca _____ denir.',
        answer: 'reosta',
        wordBank: ['reosta', 'dinamometre', 'termometre', 'barometre'],
        explanation: 'Reosta sürgüsü kaydırılarak tel uzunluğu ve direnç değiştirilir.'
      }
    ],
    matchingPairs: [
      { left: 'Reosta', right: 'Ayarlanabilir direnç aracı' },
      { left: 'Akım artarsa', right: 'Ampul daha parlak yanar' },
      { left: 'Direnç artarsa', right: 'Devredeki akım azalır' },
      { left: 'Ses kısma düğmesi', right: 'Günlük hayat örneği' }
    ]
  },

  'FB.6.7.1.1': {
    code: 'FB.6.7.1.1',
    unit: 'Sürdürülebilir Yaşam',
    topic: 'Biyoçeşitliliğin Önemi',
    title: 'Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Biyoçeşitlilik nedir? Doğal yaşam ve insanlar için iki önemini yazınız.',
        sampleAnswer: 'Biyoçeşitlilik bir bölgedeki bitki, hayvan ve diğer canlı türlerinin çeşitliliği ve sayısıdır. Ekosistem dengesini korur; besin, ilaç, giyim ve temiz hava kaynağı sağlar.',
        keyPoints: ['Tür çeşitliliği tanımı', 'Ekosistem dengesi ve insan yaşamına katkısı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir bölgede yaşayan farklı canlı türlerinin zenginliğine _____ denir.',
        answer: 'biyoçeşitlilik',
        wordBank: ['biyoçeşitlilik', 'büzülme', 'tutulma', 'yansıma'],
        explanation: 'Türkiye zengin bir biyoçeşitliliğe sahiptir.'
      }
    ],
    matchingPairs: [
      { left: 'Biyoçeşitlilik', right: 'Canlı türlerinin sayı ve çeşit zenginliği' },
      { left: 'Endemik tür', right: 'Sadece belirli bir bölgede yaşayan tür' },
      { left: 'Ekosistem dengesi', right: 'Canlıların birbirine bağlı yaşam ağı' },
      { left: 'Milli parklar', right: 'Doğayı ve türleri koruma alanları' }
    ]
  },

  'FB.6.7.1.2': {
    code: 'FB.6.7.1.2',
    unit: 'Sürdürülebilir Yaşam',
    topic: 'Biyoçeşitliliği Tehdit Eden Faktörler',
    title: 'Biyoçeşitliliği tehdit eden faktörleri tahmin edebilme',
    openEnded: [
      {
        styleTag: 'Çözüm Önerisi',
        prompt: 'Biyoçeşitliliği tehdit eden insan kaynaklı üç faktörü yazıp bir koruma önerisi sununuz.',
        sampleAnswer: 'Aşırı ve bilinçsiz avlanma, orman yangınları/ağaç kesimi, çevre ve su kirliliği tehdit eder. Koruma için doğal yaşam alanları korunmalı, ağaçlandırma ve geri dönüşüm artırılmalıdır.',
        keyPoints: ['3 tehdit faktörü', '1 koruma önerisi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Canlıların doğal yaşam alanlarının yok olması biyoçeşitliliği _____ eder.',
        answer: 'tehdit',
        wordBank: ['tehdit', 'artırır', 'korur', 'dengeler'],
        explanation: 'Kirlilik, aşırı avlanma ve betonlaşma en büyük tehditlerdir.'
      }
    ],
    matchingPairs: [
      { left: 'Aşırı avlanma', right: 'Türlerin neslini tehlikeye atar' },
      { left: 'Orman tahribi', right: 'Yaşam alanlarını yok eder' },
      { left: 'Geri dönüşüm', right: 'Doğal kaynakları korur' },
      { left: 'Ağaçlandırma', right: 'Biyoçeşitliliği destekler' }
    ]
  }
};

export const FEN_EXAM_PERIODS = [
  {
    id: 'fb-1d1y',
    title: '1. Dönem 1. Yazılı',
    shortTitle: '1.D · 1.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'fb-1d1y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 8, distribution: [{ code: 'FB.6.1.1', count: 2 }, { code: 'FB.6.1.3', count: 1 }, { code: 'FB.6.2.1', count: 2 }, { code: 'FB.6.2.2', count: 1 }, { code: 'FB.6.2.3', count: 1 }, { code: 'FB.6.3.1', count: 1 }] },
      { id: 'fb-1d1y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 8, distribution: [{ code: 'FB.6.1.1', count: 2 }, { code: 'FB.6.1.3', count: 2 }, { code: 'FB.6.2.1', count: 1 }, { code: 'FB.6.2.3', count: 2 }, { code: 'FB.6.3.1', count: 1 }] },
      { id: 'fb-1d1y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 7, distribution: [{ code: 'FB.6.1.1', count: 2 }, { code: 'FB.6.1.3', count: 1 }, { code: 'FB.6.2.1', count: 2 }, { code: 'FB.6.2.3', count: 2 }] },
      { id: 'fb-1d1y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'FB.6.1.1', count: 1 }, { code: 'FB.6.1.3', count: 1 }, { code: 'FB.6.2.1', count: 1 }, { code: 'FB.6.2.2', count: 1 }, { code: 'FB.6.2.3', count: 2 }] },
      { id: 'fb-1d1y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'FB.6.1.1', count: 1 }, { code: 'FB.6.1.3', count: 2 }, { code: 'FB.6.2.1', count: 2 }, { code: 'FB.6.2.2', count: 2 }] },
      { id: 'fb-1d1y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 9, distribution: [{ code: 'FB.6.1.1', count: 2 }, { code: 'FB.6.1.3', count: 2 }, { code: 'FB.6.2.1', count: 2 }, { code: 'FB.6.2.2', count: 2 }, { code: 'FB.6.2.3', count: 1 }] }
    ]
  },
  {
    id: 'fb-1d2y',
    title: '1. Dönem 2. Yazılı',
    shortTitle: '1.D · 2.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'fb-1d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 9, distribution: [{ code: 'FB.6.1.1', count: 1 }, { code: 'FB.6.2.3', count: 1 }, { code: 'FB.6.3.2', count: 1 }, { code: 'FB.6.3.5', count: 1 }, { code: 'FB.6.3.6', count: 1 }, { code: 'FB.6.3.7', count: 1 }, { code: 'FB.6.4.1', count: 1 }, { code: 'FB.6.4.2', count: 1 }, { code: 'FB.6.4.3', count: 1 }] },
      { id: 'fb-1d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 9, distribution: [{ code: 'FB.6.1.3', count: 1 }, { code: 'FB.6.3.3', count: 1 }, { code: 'FB.6.3.4', count: 1 }, { code: 'FB.6.3.6', count: 2 }, { code: 'FB.6.3.8', count: 1 }, { code: 'FB.6.4.2', count: 1 }, { code: 'FB.6.4.3', count: 2 }] },
      { id: 'fb-1d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 8, distribution: [{ code: 'FB.6.2.3', count: 1 }, { code: 'FB.6.3.1', count: 1 }, { code: 'FB.6.3.2', count: 1 }, { code: 'FB.6.3.3', count: 1 }, { code: 'FB.6.3.5', count: 1 }, { code: 'FB.6.3.6', count: 1 }, { code: 'FB.6.3.7', count: 1 }, { code: 'FB.6.4.2', count: 1 }] },
      { id: 'fb-1d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 8, distribution: [{ code: 'FB.6.2.1', count: 1 }, { code: 'FB.6.3.1', count: 1 }, { code: 'FB.6.3.2', count: 1 }, { code: 'FB.6.3.3', count: 1 }, { code: 'FB.6.3.4', count: 1 }, { code: 'FB.6.3.6', count: 1 }, { code: 'FB.6.3.8', count: 1 }, { code: 'FB.6.4.1', count: 1 }] },
      { id: 'fb-1d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'FB.6.2.3', count: 1 }, { code: 'FB.6.3.1', count: 1 }, { code: 'FB.6.3.3', count: 1 }, { code: 'FB.6.3.5', count: 1 }, { code: 'FB.6.3.7', count: 1 }, { code: 'FB.6.4.1', count: 1 }, { code: 'FB.6.4.2', count: 1 }] }
    ]
  },
  {
    id: 'fb-2d1y',
    title: '2. Dönem 1. Yazılı',
    shortTitle: '2.D · 1.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'fb-2d1y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 6, distribution: [{ code: 'FB.6.4.3.3', count: 1 }, { code: 'FB.6.5.1.1', count: 1 }, { code: 'FB.6.5.2.1', count: 1 }, { code: 'FB.6.5.3.1', count: 1 }, { code: 'FB.6.5.3.2', count: 1 }, { code: 'FB.6.5.3.3', count: 1 }] },
      { id: 'fb-2d1y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 6, distribution: [{ code: 'FB.6.4.3.3', count: 1 }, { code: 'FB.6.5.1.1', count: 1 }, { code: 'FB.6.5.2.1', count: 1 }, { code: 'FB.6.5.3.2', count: 1 }, { code: 'FB.6.5.3.4', count: 1 }, { code: 'FB.6.6.1.1', count: 1 }] },
      { id: 'fb-2d1y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 5, distribution: [{ code: 'FB.6.4.3.3', count: 2 }, { code: 'FB.6.5.1.1', count: 2 }, { code: 'FB.6.5.2.1', count: 1 }] },
      { id: 'fb-2d1y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'FB.6.4.3.3', count: 1 }, { code: 'FB.6.5.1.1', count: 2 }, { code: 'FB.6.5.2.1', count: 2 }, { code: 'FB.6.5.3.1', count: 1 }] },
      { id: 'fb-2d1y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'FB.6.5.1.1', count: 2 }, { code: 'FB.6.5.2.1', count: 2 }, { code: 'FB.6.5.3.1', count: 2 }, { code: 'FB.6.5.3.2', count: 1 }] },
      { id: 'fb-2d1y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 6, distribution: [{ code: 'FB.6.5.1.1', count: 1 }, { code: 'FB.6.5.2.1', count: 1 }, { code: 'FB.6.5.3.1', count: 1 }, { code: 'FB.6.5.3.2', count: 1 }, { code: 'FB.6.5.3.3', count: 1 }, { code: 'FB.6.5.3.4', count: 1 }] },
      { id: 'fb-2d1y-s7', number: 7, title: 'Senaryo 7', mebTotalQuestions: 8, distribution: [{ code: 'FB.6.5.1.1', count: 2 }, { code: 'FB.6.5.2.1', count: 2 }, { code: 'FB.6.5.3.1', count: 1 }, { code: 'FB.6.5.3.2', count: 1 }, { code: 'FB.6.5.3.3', count: 1 }, { code: 'FB.6.6.1.1', count: 1 }] }
    ]
  },
  {
    id: 'fb-2d2y',
    title: '2. Dönem 2. Yazılı',
    shortTitle: '2.D · 2.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'fb-2d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 6, distribution: [{ code: 'FB.6.5.3.3', count: 1 }, { code: 'FB.6.5.3.4', count: 1 }, { code: 'FB.6.6.1.1', count: 1 }, { code: 'FB.6.6.2.1', count: 1 }, { code: 'FB.6.6.2.2', count: 1 }, { code: 'FB.6.7.1.2', count: 1 }] },
      { id: 'fb-2d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 7, distribution: [{ code: 'FB.6.5.3.4', count: 1 }, { code: 'FB.6.6.2.1', count: 2 }, { code: 'FB.6.6.2.2', count: 2 }, { code: 'FB.6.7.1.1', count: 1 }, { code: 'FB.6.7.1.2', count: 1 }] },
      { id: 'fb-2d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 5, distribution: [{ code: 'FB.6.5.3.4', count: 1 }, { code: 'FB.6.6.1.1', count: 1 }, { code: 'FB.6.6.2.1', count: 2 }, { code: 'FB.6.6.2.2', count: 1 }] },
      { id: 'fb-2d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'FB.6.5.3.3', count: 1 }, { code: 'FB.6.6.1.1', count: 1 }, { code: 'FB.6.6.2.1', count: 2 }, { code: 'FB.6.6.2.2', count: 1 }, { code: 'FB.6.7.1.1', count: 1 }] },
      { id: 'fb-2d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'FB.6.5.3.3', count: 1 }, { code: 'FB.6.5.3.4', count: 1 }, { code: 'FB.6.6.1.1', count: 2 }, { code: 'FB.6.6.2.1', count: 2 }, { code: 'FB.6.6.2.2', count: 1 }] },
      { id: 'fb-2d2y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 5, distribution: [{ code: 'FB.6.5.3.4', count: 1 }, { code: 'FB.6.6.2.1', count: 2 }, { code: 'FB.6.6.2.2', count: 1 }, { code: 'FB.6.7.1.1', count: 1 }] },
      { id: 'fb-2d2y-s7', number: 7, title: 'Senaryo 7', mebTotalQuestions: 7, distribution: [{ code: 'FB.6.5.3.3', count: 1 }, { code: 'FB.6.5.3.4', count: 1 }, { code: 'FB.6.6.1.1', count: 1 }, { code: 'FB.6.6.2.1', count: 1 }, { code: 'FB.6.6.2.2', count: 1 }, { code: 'FB.6.7.1.1', count: 1 }, { code: 'FB.6.7.1.2', count: 1 }] }
    ]
  }
];
