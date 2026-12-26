// MEB TYMM 6. Sınıf Türkçe — Gerçek Senaryo Dağılımları ve Bol Pratik Havuzu
// 1. Dönem: 2026-2027 (turkce2.xlsx), 2. Dönem 1.Y: 2025-2026 Ülke Geneli Ortak Sınav, 2. Dönem 2.Y: 2025-2026 (turk6.pdf)

export const TURKCE_OUTCOME_BANK = {
  'T.O.6.5': {
    code: 'T.O.6.5',
    unit: 'Okuma',
    topic: 'Söz Varlığının Anlamını Tahmin',
    title: 'Metinde geçen anlamını bilmediği söz varlığı unsurlarının anlamını tahmin edebilme',
    openEnded: [
      {
        styleTag: 'Metin Anlamı',
        prompt: '"Güneş dağların ardından usulca süzülürken köydeki evlerin bacalarından ince dumanlar tütüyordu." cümlesindeki "usulca" kelimesinin anlamını bağlamdan tahmin edip kendi cümlelerinizle açıklayınız.',
        sampleAnswer: '"Usulca" kelimesi bu cümlede "yavaşça, sessizce, acele etmeden" anlamında kullanılmıştır. Güneşin doğuşunun sakin ve yumuşak gerçekleştiğini anlatır.',
        keyPoints: ['Yavaşça / sessizce / sakin bir şekilde anlamı']
      },
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Okuduğunuz bir metinde bilmediğiniz bir deyimle karşılaştınız. Sözlüğe bakmadan önce anlamını tahmin etmek için hangi ipuçlarından yararlanırsınız?',
        sampleAnswer: 'Deyimin geçtiği cümledeki diğer kelimelere, bir önceki ve sonraki cümlelerin genel anlamına, metnin konusuna ve kelimelerin gerçek anlamlarıyla kurulan benzetme bağına bakarak tahmin yürütürüm.',
        keyPoints: ['Önceki ve sonraki cümleler (bağlam)', 'Metnin konusu ve benzetme ilişkisi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir kelimenin metindeki kullanımına bakarak anlamını tahmin ederken metnin _____ yararlanırız.',
        answer: 'bağlamından',
        wordBank: ['bağlamından', 'sayfasından', 'kapağından', 'yazı tipinden'],
        explanation: 'Bağlam, kelimenin içinde bulunduğu cümle ve paragraf bütünlüğüdür.'
      },
      {
        sentence: '"Gözden düşmek" deyimi cümlede _____ anlamda kullanılır.',
        answer: 'mecaz',
        wordBank: ['mecaz', 'gerçek', 'terim', 'eş'],
        explanation: 'Deyimler genellikle kelimelerin gerçek anlamı dışında mecaz anlam taşır.'
      }
    ],
    matchingPairs: [
      { left: 'Gerçek anlam', right: 'Kelimenin akla gelen ilk sözlük anlamı' },
      { left: 'Mecaz anlam', right: 'Gerçek anlamdan tamamen uzaklaşan anlam' },
      { left: 'Terim anlam', right: 'Bilim, sanat veya spor dalına özgü anlam' },
      { left: 'Bağlam', right: 'Sözcüğün cümle ve metin içindeki çevresi' }
    ]
  },

  'T.O.6.6': {
    code: 'T.O.6.6',
    unit: 'Okuma',
    topic: 'Metnin Yüzey Anlamı (Ana Fikir / Yardımcı Fikir)',
    title: 'Metnin yüzey anlamını belirleyebilme',
    openEnded: [
      {
        styleTag: 'Metin Anlamı',
        prompt: '"Kitap okumak sadece bilgi edinmek değildir. Farklı hayatları tanımamızı, başka insanların duygularını anlamamızı ve hayal dünyamızı zenginleştirmemizi sağlar." Bu parçada vurgulanan temel düşünce nedir?',
        sampleAnswer: 'Kitap okumanın yalnızca bilgi vermediği; empati yeteneğini geliştirdiği ve hayal dünyasını zenginleştirdiği vurgulanmaktadır.',
        keyPoints: ['Bilgi edinmenin ötesinde katkı', 'Empati ve hayal gücünü geliştirmesi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir metinde okuyucuya verilmek istenen asıl mesaja _____ denir.',
        answer: 'ana fikir',
        wordBank: ['ana fikir', 'başlık', 'kahraman', 'zaman'],
        explanation: 'Ana fikir, metnin "Bize ne öğretmek istiyor?" sorusunun cevabıdır.'
      },
      {
        sentence: 'Paragrafta üzerinde en çok durulan kavrama metnin _____ denir.',
        answer: 'konusu',
        wordBank: ['konusu', 'sonucu', 'olayı', 'mekânı'],
        explanation: 'Konu, "Metin neyden söz ediyor?" sorusuna yanıt verir.'
      }
    ],
    matchingPairs: [
      { left: 'Konu', right: 'Metinde üzerinde durulan olay ya da durum' },
      { left: 'Ana fikir', right: 'Metnin okura vermek istediği asıl mesaj' },
      { left: 'Başlık', right: 'Konu ve ana fikri özetleyen kısa ad' },
      { left: 'Yardımcı fikir', right: 'Ana fikri destekleyen yan düşünceler' }
    ]
  },

  'T.O.6.7': {
    code: 'T.O.6.7',
    unit: 'Okuma',
    topic: 'Görselle İletilen Anlam',
    title: 'Görselle iletilen anlamı belirleyebilme',
    openEnded: [
      {
        styleTag: 'Görsel Yorumlama',
        prompt: 'Bir afişte çatlamış kuru toprak ortasında tek bir yeşil filiz ve altında "Bir Damla, Bir Hayat" yazısı yer alıyor. Bu görselin iletmek istediği mesajı yazınız.',
        sampleAnswer: 'Su kaynaklarının korunmasının ve tasarrufun önemini anlatır. Küçük bir önlemin (bir damla suyun) bile doğayı ve yaşamı yeniden canlandırabileceğini vurgular.',
        keyPoints: ['Su tasarrufu ve çevre bilinci', 'Küçük adımların büyük etkisi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Sayısal verileri ve bilgileri görsel olarak özetleyen çizimlere _____ denir.',
        answer: 'grafik',
        wordBank: ['grafik', 'şiir', 'masal', 'roman'],
        explanation: 'Grafikler verilerin hızlı ve kolay karşılaştırılmasını sağlar.'
      },
      {
        sentence: 'Konuyla ilgili bilgiyi resim, simge ve kısa metinle sunan tasarıma _____ denir.',
        answer: 'infografik',
        wordBank: ['infografik', 'fabl', 'anı', 'günlük'],
        explanation: 'İnfografikler (bilgi görseli) karmaşık bilgileri sadeleştirir.'
      }
    ],
    matchingPairs: [
      { left: 'İnfografik', right: 'Bilgiyi görsel ve kısa metinle özetleyen tasarım' },
      { left: 'Afiş', right: 'Bir mesajı kitlelere duyuran görsel duyuru' },
      { left: 'Karikatür', right: 'Düşündürücü ve mizahi çizim' },
      { left: 'Grafik', right: 'Sayısal verilerin şekille gösterimi' }
    ]
  },

  'T.O.6.8': {
    code: 'T.O.6.8',
    unit: 'Okuma',
    topic: 'Derin Anlam / Basit Çıkarım',
    title: 'Metnin derin anlamını belirlemeye yönelik basit çıkarımlar yapabilme',
    openEnded: [
      {
        styleTag: 'Çıkarım Sorusu',
        prompt: '"Mert sınav kâğıdını teslim ettikten sonra derin bir nefes aldı ve gülümseyerek dışarı çıktı." cümlesinden Mert’in duygusuyla ilgili hangi çıkarım yapılabilir?',
        sampleAnswer: 'Mert’in sınavının iyi geçtiği, rahatladığı ve kendinden emin/mutlu olduğu çıkarılabilir.',
        keyPoints: ['Rahatlama / sınavın iyi geçmiş olması', 'Mutluluk ve güven duygusu']
      }
    ],
    fillBlank: [
      {
        sentence: 'Metinde doğrudan yazılmayan bir bilgiye ipuçlarından ulaşmaya _____ denir.',
        answer: 'çıkarım',
        wordBank: ['çıkarım', 'yazım', 'kafiye', 'hece'],
        explanation: 'Çıkarım, satır aralarındaki anlamı bulmaktır.'
      }
    ],
    matchingPairs: [
      { left: 'Açık anlam', right: 'Metinde doğrudan söylenen bilgi' },
      { left: 'Örtük anlam', right: 'İpuçlarından çıkarılan gizli mesaj' },
      { left: 'Neden-sonuç', right: 'Bir olayın gerekçesiyle verilmesi' },
      { left: 'Amaç-sonuç', right: 'Bir eylemin hedefiyle verilmesi' }
    ]
  },

  'T.O.6.9': {
    code: 'T.O.6.9',
    unit: 'Okuma',
    topic: 'Derin Anlam / Üst Düzey Çıkarım',
    title: 'Metnin derin anlamını belirlemeye yönelik üst düzey çıkarımlar yapabilme',
    openEnded: [
      {
        styleTag: 'Çıkarım Sorusu',
        prompt: '"Sadece başkalarının hatalarını arayan kişi, kendi eksiklerini görecek zaman bulamaz." özdeyişinden çıkarılabilecek en kapsamlı yargı nedir?',
        sampleAnswer: 'Kişi sürekli başkalarını eleştirmek yerine öz eleştiri yapmalı ve kendi gelişimine odaklanmalıdır; aksi hâlde kendini geliştiremez.',
        keyPoints: ['Öz eleştiri yapmanın önemi', 'Başkalarını yargılamak yerine kendini geliştirmek']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir olayın "niçin" yapıldığını değil "hangi hedefle" yapıldığını bildiren cümleler _____ cümleleridir.',
        answer: 'amaç-sonuç',
        wordBank: ['amaç-sonuç', 'karşılaştırma', 'tanımlama', 'örnekleme'],
        explanation: 'Amaç-sonuç cümlelerinde hedef henüz gerçekleşmemiş olabilir.'
      }
    ],
    matchingPairs: [
      { left: 'Koşul-sonuç', right: 'Bir durumun gerçekleşmesinin şarta bağlanması' },
      { left: 'Öznel yargı', right: 'Kişisel görüş ve duygu içeren cümle' },
      { left: 'Nesnel yargı', right: 'Kanıtlanabilir, herkes için aynı olan bilgi' },
      { left: 'Varsayım', right: 'Gerçekleşmemiş bir durumu olmuş gibi kabul etme' }
    ]
  },

  'T.O.6.10': {
    code: 'T.O.6.10',
    unit: 'Okuma',
    topic: 'Metin İçi Karşılaştırma',
    title: 'Metin içi karşılaştırma yapabilme',
    openEnded: [
      {
        styleTag: 'Karşılaştırma',
        prompt: '"Ayşe erken uyanıp planlı çalışırken, kardeşi Kerem işlerini son güne bırakır." cümlesine göre iki karakter arasındaki temel fark nedir?',
        sampleAnswer: 'Ayşe düzenli, disiplinli ve planlı bir çalışma alışkanlığına sahipken; Kerem erteleyen ve plansız davranan bir yapıdadır.',
        keyPoints: ['Planlı / düzenli ↔ plansız / erteleyen karşıtlığı']
      }
    ],
    fillBlank: [
      {
        sentence: 'İki varlığın benzer veya farklı yönlerini ortaya koymaya _____ denir.',
        answer: 'karşılaştırma',
        wordBank: ['karşılaştırma', 'tanımlama', 'benzetme', 'abartma'],
        explanation: 'Karşılaştırmada "daha, en, göre, ise, oysa" gibi ifadeler sık kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'Benzerlik', right: 'İki unsurun ortak olan yönü' },
      { left: 'Farklılık', right: 'İki unsurun birbirinden ayrılan yönü' },
      { left: 'Karşılaştırma sözcüğü', right: 'Oysa, göre, daha, ise' },
      { left: 'Aynı metinde kıyaslama', right: 'Metin içi karşılaştırma' }
    ]
  },

  'T.O.6.11': {
    code: 'T.O.6.11',
    unit: 'Okuma',
    topic: 'Metinler Arası Karşılaştırma',
    title: 'Metinler arası karşılaştırma yapabilme',
    openEnded: [
      {
        styleTag: 'Karşılaştırma',
        prompt: 'Aynı konuyu (örneğin çevre kirliliği) anlatan bir haber yazısı ile bir hikâye metni hangi yönlerden farklılaşır?',
        sampleAnswer: 'Haber yazısı bilgilendirici ve nesneldir; olayın verilerini ve gerçeklerini aktarır. Hikâye ise öyküleyici ve sanatsaldır; kurgusal karakterler ve olaylarla okura duygu ve mesaj verir.',
        keyPoints: ['Haber: bilgilendirici, nesnel', 'Hikâye: öyküleyici, kurgusal, duygu ağırlıklı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bilgi vermek amacıyla yazılan metinlere _____ metin denir.',
        answer: 'bilgilendirici',
        wordBank: ['bilgilendirici', 'öyküleyici', 'şiirsel', 'masalsı'],
        explanation: 'Makale, haber ve deneme bilgilendirici metin örnekleridir.'
      }
    ],
    matchingPairs: [
      { left: 'Bilgilendirici metin', right: 'Okura bilgi ve açıklama sunar' },
      { left: 'Öyküleyici metin', right: 'Olay, kişi, yer ve zamana dayanır' },
      { left: 'Metinler arası karşılaştırma', right: 'İki farklı metnin ortak/farklı yönlerini bulmak' },
      { left: 'Şiir', right: 'Duygu ve imgeleri dizelerle anlatır' }
    ]
  },

  'T.O.6.12': {
    code: 'T.O.6.12',
    unit: 'Okuma',
    topic: 'Metindeki Unsurları Sınıflandırma',
    title: 'Metindeki unsurları sınıflandırabilme',
    openEnded: [
      {
        styleTag: 'Sınıflandırma',
        prompt: '"Kışın günler kısalır, havalar soğur. Yazın ise güneş uzun süre parlar ve deniz sezonu açılır." cümlesindeki bilgileri hangi ölçütlere göre sınıflandırabilirsiniz?',
        sampleAnswer: 'Mevsimlere göre sınıflandırabiliriz: Kış mevsimi özellikleri (günlerin kısalması, soğuk hava) ve Yaz mevsimi özellikleri (uzun güneşli günler, deniz sezonu).',
        keyPoints: ['Kış ve yaz başlıkları altında gruplandırma']
      }
    ],
    fillBlank: [
      {
        sentence: 'Benzer özellik gösteren bilgileri ortak başlıklar altında toplamaya _____ denir.',
        answer: 'sınıflandırma',
        wordBank: ['sınıflandırma', 'abartma', 'eleştirme', 'kişileştirme'],
        explanation: 'Sınıflandırma bilgilerin düzenli ve anlaşılır olmasını sağlar.'
      }
    ],
    matchingPairs: [
      { left: 'Sınıflandırma ölçütü', right: 'Bilgileri ayırmada kullanılan ortak özellik' },
      { left: 'Tablo', right: 'Sınıflandırılmış verilerin satır-sütun gösterimi' },
      { left: 'Kategori', right: 'Aynı grupta yer alan öğeler bütünü' },
      { left: 'Alt başlık', right: 'Bölümü özetleyen kısa grup adı' }
    ]
  },

  'T.O.6.13': {
    code: 'T.O.6.13',
    unit: 'Okuma',
    topic: 'Metni Yorumlama',
    title: 'Metni yorumlayabilme',
    openEnded: [
      {
        styleTag: 'Metin Yorumlama',
        prompt: '"Bir ağaç dikmek, geleceğe bırakılmış en sessiz ama en güçlü mektuptur." cümlesini kendi düşüncelerinizle yorumlayınız.',
        sampleAnswer: 'Ağaç dikmek bugünden çok sonraki nesiller için temiz hava, gölge ve doğa bırakmaktır; sessiz bir iyilik olmasına rağmen etkisi yıllarca sürer.',
        keyPoints: ['Gelecek nesillere katkı', 'Uzun süreli ve kalıcı iyilik']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir metni kendi bilgi ve düşüncelerimizle açıklayıp değerlendirmeye _____ denir.',
        answer: 'yorumlama',
        wordBank: ['yorumlama', 'kopyalama', 'heceleme', 'ezberleme'],
        explanation: 'Yorumlama, metni yüzeyin ötesinde anlamayı gerektirir.'
      }
    ],
    matchingPairs: [
      { left: 'Yorum', right: 'Okurun metinden hareketle oluşturduğu anlam' },
      { left: 'İmge', right: 'Sözle oluşturulan çağrışımsal hayal' },
      { left: 'Ana duygu', right: 'Şiirde hâkim olan temel duygu' },
      { left: 'Mesaj', right: 'Metnin okura aktardığı öğüt veya düşünce' }
    ]
  },

  'T.O.6.14': {
    code: 'T.O.6.14',
    unit: 'Okuma',
    topic: 'Hikâye Unsurları',
    title: 'Öyküleyici metinlerdeki hikâye unsurlarını belirlemeye yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'Metin Çözümleme',
        prompt: 'Öyküleyici bir metnin dört temel hikâye unsurunu yazarak her birini kısaca açıklayınız.',
        sampleAnswer: '1) Olay: Metinde yaşanan durum. 2) Kişi (Varlık Kadrosu): Olayı yaşayan karakterler. 3) Yer (Mekân): Olayın geçtiği çevre. 4) Zaman: Olayın gerçekleştiği dönem veya an.',
        keyPoints: ['Olay', 'Kişi / varlık kadrosu', 'Yer / mekân', 'Zaman']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir hikâyede olayın yaşandığı çevreye _____ unsuru denir.',
        answer: 'yer',
        wordBank: ['yer', 'zaman', 'anlatıcı', 'ana fikir'],
        explanation: 'Yer (mekân) olayın geçtiği alanı gösterir.'
      }
    ],
    matchingPairs: [
      { left: 'Olay', right: 'Hikâyede yaşanan temel gelişme' },
      { left: 'Kişi', right: 'Olayı yaşayan kahramanlar' },
      { left: 'Mekân', right: 'Olayın geçtiği yer' },
      { left: 'Zaman', right: 'Olayın gerçekleştiği vakit' }
    ]
  },

  'T.O.6.15': {
    code: 'T.O.6.15',
    unit: 'Okuma',
    topic: 'Bilgilendirici Metin Yapıları',
    title: 'Bilgilendirici metinlerde metin yapılarından hareketle önemli bilgileri belirlemeye yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'Metin Yapısı',
        prompt: 'Bilgilendirici bir metinde "Giriş, Gelişme ve Sonuç" bölümlerinin görevleri nelerdir?',
        sampleAnswer: 'Giriş bölümünde konu tanıtılır. Gelişme bölümünde konu örnekler ve açıklamalarla detaylandırılır. Sonuç bölümünde ise anlatılanlar özetlenip ana yargıya bağlanır.',
        keyPoints: ['Giriş: tanıtım', 'Gelişme: açıklama ve örnek', 'Sonuç: özet ve yargı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir sorunun ortaya konulup ardından öneriler sunulduğu metin yapısına _____ denir.',
        answer: 'sorun-çözüm',
        wordBank: ['sorun-çözüm', 'karşılaştırma', 'betimleme', 'masal'],
        explanation: 'Sorun-çözüm yapısı bilgilendirici metinlerde sıkça kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'Giriş', right: 'Konunun okura tanıtıldığı bölüm' },
      { left: 'Gelişme', right: 'Örnek ve açıklamaların yer aldığı bölüm' },
      { left: 'Sonuç', right: 'Metnin özetlenip yargıya bağlandığı bölüm' },
      { left: 'Kronolojik sıralama', right: 'Olayların oluş sırasına göre anlatılması' }
    ]
  },

  'T.O.6.16': {
    code: 'T.O.6.16',
    unit: 'Okuma',
    topic: 'Anahtar Kelimeleri Belirleme',
    title: 'Bilgilendirici metinde anahtar kelimeleri belirlemeye yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'Metin Çözümleme',
        prompt: '"Geri dönüşüm; cam, kâğıt ve plastik gibi atıkların yeniden işlenerek ekonomiye kazandırılmasıdır. Hem doğayı korur hem de enerji tasarrufu sağlar." Bu metnin 3 anahtar kelimesini yazınız.',
        sampleAnswer: 'Anahtar kelimeler: "geri dönüşüm", "atık", "tasarruf" (veya "doğa").',
        keyPoints: ['Konuyu doğrudan temsil eden en az 2–3 anahtar kelime']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir metnin konusunu en iyi yansıtan temel sözcüklere _____ kelimeler denir.',
        answer: 'anahtar',
        wordBank: ['anahtar', 'bağlaç', 'mecaz', 'süs'],
        explanation: 'Anahtar kelimeler metin içinde sıkça tekrarlanır veya anlamın merkezindedir.'
      }
    ],
    matchingPairs: [
      { left: 'Anahtar kelime', right: 'Metnin konusunu en kısa yoldan veren sözcük' },
      { left: 'Özet', right: 'Metnin temel bilgilerini kısa biçimde aktarmak' },
      { left: 'Başlık', right: 'Genellikle anahtar kelimelerden oluşan ad' },
      { left: 'Destekleyici detay', right: 'Ana düşünceyi güçlendiren bilgi' }
    ]
  },

  'T.O.6.18': {
    code: 'T.O.6.18',
    unit: 'Okuma',
    topic: 'Şiirin Biçim Özellikleri',
    title: 'Şiirin biçim özelliklerini belirlemeye yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'Şiir Çözümleme',
        prompt: 'Şiirin biçim özelliklerinden dize, dörtlük, uyak (kafiye) ve redifi kısaca açıklayınız.',
        sampleAnswer: 'Dize şiirin her bir satırıdır. Dörtlük dört dizeden oluşan bölümdür. Uyak (kafiye) dize sonlarındaki anlam ve görevleri farklı ses benzerlikleridir; redif ise aynı görev ve anlamdaki ek veya kelime tekrarıdır.',
        keyPoints: ['Dize', 'Dörtlük', 'Uyak (kafiye)', 'Redif']
      }
    ],
    fillBlank: [
      {
        sentence: 'Şiirin her bir satırına _____ (mısra) denir.',
        answer: 'dize',
        wordBank: ['dize', 'paragraf', 'cümle', 'roman'],
        explanation: 'Dört dizenin bir araya gelmesiyle dörtlük oluşur.'
      }
    ],
    matchingPairs: [
      { left: 'Dize (mısra)', right: 'Şiirin tek bir satırı' },
      { left: 'Dörtlük (kıta)', right: 'Dört dizeden oluşan şiir bölümü' },
      { left: 'Kafiye (uyak)', right: 'Dize sonlarındaki ses benzerliği' },
      { left: 'Redif', right: 'Dize sonlarında aynı görevli ek/kelime tekrarı' }
    ]
  },

  'T.O.6.19': {
    code: 'T.O.6.19',
    unit: 'Okuma',
    topic: 'Düşünceyi Geliştirme Yolları',
    title: 'Bilgilendirici metinde düşünceyi geliştirme yollarını belirlemeye yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'Metin Çözümleme',
        prompt: 'Tanımlama, örnekleme, karşılaştırma ve sayısal verilerden yararlanma yöntemlerinin her birine kısa bir örnek yazınız.',
        sampleAnswer: 'Tanımlama: "Su, yaşamın temel kaynağı olan bir maddedir." Örnekleme: "Yenilenebilir enerjiye güneş ve rüzgâr örnektir." Karşılaştırma: "Tren, otobüsten daha hızlıdır." Sayısal veri: "Türkiye’nin yüzölçümünün yaklaşık %29’u ormandır."',
        keyPoints: ['En az 3 düşünceyi geliştirme yoluna doğru örnek']
      }
    ],
    fillBlank: [
      {
        sentence: 'Düşünceyi inandırıcı kılmak için araştırma sonuçlarını ve yüzdeleri kullanmaya _____ denir.',
        answer: 'sayısal verilerden yararlanma',
        wordBank: ['sayısal verilerden yararlanma', 'kişileştirme', 'benzetme', 'tanımlama'],
        explanation: 'Sayısal veriler bilgiyi somut ve güvenilir kılar.'
      }
    ],
    matchingPairs: [
      { left: 'Tanımlama', right: '"Bu nedir?" sorusuna cevap verir' },
      { left: 'Örnekleme', right: 'Düşünceyi somut örneklerle açıklar' },
      { left: 'Tanık gösterme', right: 'Ünlü birinin sözünü alıntılar' },
      { left: 'Benzetme', right: 'İki varlık arasında ilgi kurar' }
    ]
  },

  'T.O.6.20': {
    code: 'T.O.6.20',
    unit: 'Okuma',
    topic: 'Söz Sanatları',
    title: 'Metindeki söz sanatlarını belirlemeye yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: '"Rüzgâr yaprakların kulağına sır fısıldıyordu." cümlesindeki söz sanatını belirleyip nedenini açıklayınız.',
        sampleAnswer: 'Burada "kişileştirme" (teşhis) sanatı vardır. Çünkü insana özgü olan "kulağına sır fısıldamak" özelliği insan dışındaki rüzgâra verilmiştir.',
        keyPoints: ['Kişileştirme (teşhis)', 'İnsan dışındaki varlığa insana özgü özellik verilmesi']
      }
    ],
    fillBlank: [
      {
        sentence: '"Dünyalar kadar ödevim var." cümlesinde _____ (mübalağa) sanatı kullanılmıştır.',
        answer: 'abartma',
        wordBank: ['abartma', 'konuşturma', 'benzetme', 'karşıtlık'],
        explanation: 'Bir durumu olduğundan çok büyük veya çok küçük göstermeye abartma denir.'
      }
    ],
    matchingPairs: [
      { left: 'Benzetme (Teşbih)', right: 'Zayıf olanı güçlü olana benzetmek' },
      { left: 'Kişileştirme (Teşhis)', right: 'İnsan özelliklerini başka varlığa vermek' },
      { left: 'Konuşturma (İntak)', right: 'İnsan dışı varlıkları konuşturmak' },
      { left: 'Abartma (Mübalağa)', right: 'Bir şeyi olduğundan çok büyütmek/küçültmek' }
    ]
  },

  'T.O.6.21': {
    code: 'T.O.6.21',
    unit: 'Okuma',
    topic: 'Söz Varlığını Geliştirme (Eş/Zıt/Sesteş, Deyim, Atasözü)',
    title: 'Metinden hareketle söz varlığını geliştirmeye yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'İpucu / Bulmaca',
        prompt: 'Deyim ve atasözü arasındaki temel farkı birer örnekle açıklayınız.',
        sampleAnswer: 'Atasözleri genel bir öğüt ve yargı bildiren kalıplaşmış cümlelerdir (ör. "Damlaya damlaya göl olur."). Deyimler ise bir durumu veya duyguyu etkileyici anlatan, genellikle öğüt vermeyen söz öbekleridir (ör. "Göz kulak olmak.").',
        keyPoints: ['Atasözü: öğüt ve genel yargı', 'Deyim: durumu/duyguyu etkili anlatma']
      }
    ],
    fillBlank: [
      {
        sentence: '"Hızlı - çabuk" sözcükleri _____ anlamlı sözcüklerdir.',
        answer: 'eş',
        wordBank: ['eş', 'zıt', 'sesteş', 'mecaz'],
        explanation: 'Yazılışları farklı, anlamları aynı olan sözcükler eş anlamlıdır.'
      },
      {
        sentence: 'Yazılışları ve okunuşları aynı, anlamları farklı olan (yüz, gül gibi) sözcüklere _____ denir.',
        answer: 'sesteş',
        wordBank: ['sesteş', 'eş anlamlı', 'zıt anlamlı', 'terim'],
        explanation: 'Sesteş sözcükler farklı anlamlarla aynı şekilde yazılır.'
      }
    ],
    matchingPairs: [
      { left: 'Eş anlamlı', right: 'Örnek: okul - mektep, cevap - yanıt' },
      { left: 'Zıt anlamlı', right: 'Örnek: uzun - kısa, sıcak - soğuk' },
      { left: 'Sesteş (Eş sesli)', right: 'Örnek: yüz (sayı / çehre / eylem)' },
      { left: 'Atasözü', right: 'Öğüt ve genel yargı bildiren söz' }
    ]
  },

  'T.O.6.22': {
    code: 'T.O.6.22',
    unit: 'Okuma',
    topic: 'Çoklu Ortam Ögeleri',
    title: 'Çoklu ortam ögelerine yönelik çözümleme yapabilme',
    openEnded: [
      {
        styleTag: 'Görsel Yorumlama',
        prompt: 'Bir sunumda sadece uzun metin yerine görsel, ses ve kısa başlıkların birlikte kullanılmasının dinleyiciye sağladığı iki faydayı yazınız.',
        sampleAnswer: '1) Anlaşılırlığı ve dikkati artırır. 2) Bilgilerin daha kolay hatırlanmasını sağlar.',
        keyPoints: ['Dikkat çekmesi', 'Anlaşılırlık ve akılda kalıcılık']
      }
    ],
    fillBlank: [
      {
        sentence: 'Metin, görsel, ses ve videonun bir arada kullanılmasına _____ ortam denir.',
        answer: 'çoklu',
        wordBank: ['çoklu', 'sessiz', 'sade', 'kısa'],
        explanation: 'Çoklu ortam öğrenmeyi daha etkili hâle getirir.'
      }
    ],
    matchingPairs: [
      { left: 'Video', right: 'Hareketli görüntü ve ses birleşimi' },
      { left: 'Altyazı', right: 'Videodaki konuşmanın yazılı hâli' },
      { left: 'İnfografik', right: 'Görsel + veri özeti' },
      { left: 'Seslendirme', right: 'Metnin sözlü aktarımı' }
    ]
  },

  'T.O.6.24': {
    code: 'T.O.6.24',
    unit: 'Okuma',
    topic: 'Okuduğunu Değerlendirme',
    title: 'Okuduğunu değerlendirebilme',
    openEnded: [
      {
        styleTag: 'Değerlendirme',
        prompt: 'Okuduğunuz bir kitabın başarılı olup olmadığını değerlendirirken hangi iki ölçüte bakarsınız? Kısaca açıklayınız.',
        sampleAnswer: 'Dilinin anlaşılır ve akıcı olup olmadığına, karakterlerin ve olayların inandırıcılığına, ayrıca verdiği mesajın yaş grubuna uygunluğuna bakarım.',
        keyPoints: ['Anlatım dili ve akıcılık', 'İçerik / mesaj uygunluğu']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir eserin olumlu ve geliştirilebilir yönlerini ölçütlere göre incelemeye _____ denir.',
        answer: 'değerlendirme',
        wordBank: ['değerlendirme', 'kopyalama', 'heceleme', 'sıralama'],
        explanation: 'Değerlendirme gerekçeli olmalıdır.'
      }
    ],
    matchingPairs: [
      { left: 'Akıcılık', right: 'Metnin rahat ve sıkılmadan okunması' },
      { left: 'Tutarlılık', right: 'Olay ve düşüncelerin çelişmemesi' },
      { left: 'İnandırıcılık', right: 'Olayların mantığa uygun görünmesi' },
      { left: 'Özgünlük', right: 'Taklit olmayan, yeni ve kendine has olma' }
    ]
  },

  'T.O.6.25': {
    code: 'T.O.6.25',
    unit: 'Okuma',
    topic: 'Metni Eleştirme',
    title: 'Metni eleştirebilme',
    openEnded: [
      {
        styleTag: 'Eleştiri',
        prompt: 'Yapıcı bir eleştiri ile kırıcı bir eleştiri arasındaki fark nedir? Bir örnekle açıklayınız.',
        sampleAnswer: 'Yapıcı eleştiri, metnin eksiğini gerekçeyle gösterir ve çözüm önerir (ör. "Giriş çok güzel ama sonuç daha net özetlenebilir."). Kırıcı eleştiri ise sadece olumsuz yargı içerir ve yol göstermez.',
        keyPoints: ['Yapıcı eleştiri: gerekçeli ve çözüm öneren', 'Kırıcı eleştiri: yargılayıcı ve yol göstermeyen']
      }
    ],
    fillBlank: [
      {
        sentence: 'Çözüm öneren, saygılı ve gerekçeli eleştiriye _____ eleştiri denir.',
        answer: 'yapıcı',
        wordBank: ['yapıcı', 'kırıcı', 'özensiz', 'aceleci'],
        explanation: 'Yapıcı eleştiri gelişime katkı sağlar.'
      }
    ],
    matchingPairs: [
      { left: 'Yapıcı eleştiri', right: 'Eksikle birlikte çözüm önerisi de sunar' },
      { left: 'Gerekçe', right: 'Bir görüşün dayandığı sebep' },
      { left: 'Tarafsızlık', right: 'Ön yargısız yaklaşmak' },
      { left: 'Kanıt', right: 'İddiayı destekleyen metin örneği' }
    ]
  },

  'T.O.6.26': {
    code: 'T.O.6.26',
    unit: 'Okuma',
    topic: 'Metindeki Probleme Çözüm Üretme',
    title: 'Metindeki probleme çözüm üretebilme',
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Bir mahalle parkında çöp kutuları yetersiz olduğu için yerlere çöp atılıyor. Bu soruna yönelik iki uygulanabilir çözüm önerisi yazınız.',
        sampleAnswer: '1) Parka daha fazla ve geri dönüşüm ayrımlı çöp kutuları konulabilir. 2) Çocuklar ve aileler için farkındalık afişleri hazırlanıp temizlik etkinliği düzenlenebilir.',
        keyPoints: ['Uygulanabilir ve mantıklı en az iki çözüm önerisi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir sorunu çözerken ilk adım problemi net olarak _____ etmektir.',
        answer: 'tespit',
        wordBank: ['tespit', 'gizlemek', 'büyütmek', 'unutmak'],
        explanation: 'Sorunun kaynağını doğru anlamak çözümün ilk adımıdır.'
      }
    ],
    matchingPairs: [
      { left: 'Problem', right: 'Çözüm bekleyen olumsuz durum' },
      { left: 'Çözüm önerisi', right: 'Sorunu ortadan kaldıran fikir' },
      { left: 'Neden analizi', right: 'Sorunun kaynağını bulma' },
      { left: 'Uygulanabilirlik', right: 'Önerinin gerçekte yapılabilmesi' }
    ]
  },

  'T.Y.6.3': {
    code: 'T.Y.6.3',
    unit: 'Yazma',
    topic: 'Yazıda İçerik ve Yapı Seçimi',
    title: 'Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme',
    openEnded: [
      {
        styleTag: 'Yazma Planı',
        prompt: '"Okulumuzda Kitap Okuma Saati" konulu bir yazı yazmadan önce nasıl bir plan oluşturursunuz? Giriş, gelişme ve sonuçta nelerden bahsedersiniz?',
        sampleAnswer: 'Giriş: Okuma saatinin ne zaman ve neden yapıldığını tanıtırım. Gelişme: Öğrencilerin katkısını, sevilen kitapları ve sınıf ortamını anlatırım. Sonuç: Bu alışkanlığın önemini özetleyip öneri sunarım.',
        keyPoints: ['Giriş, gelişme ve sonuç akışı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yazmaya başlamadan önce fikirleri sıraya koymaya _____ yapmak denir.',
        answer: 'plan',
        wordBank: ['plan', 'acele', 'kopya', 'düzeltme'],
        explanation: 'İyi bir plan yazının akıcı ve düzenli olmasını sağlar.'
      }
    ],
    matchingPairs: [
      { left: 'Başlık', right: 'Yazıyı tanıtan kısa ifade' },
      { left: 'Paragraf', right: 'Tek bir alt düşünceyi işleyen bölüm' },
      { left: 'Taslak', right: 'Yazının düzenlenmemiş ilk hâli' },
      { left: 'Amaç', right: 'Yazının bilgi verme veya ikna hedefi' }
    ]
  },

  'T.Y.6.7': {
    code: 'T.Y.6.7',
    unit: 'Yazma',
    topic: 'Yaratıcı Yazı Yazma',
    title: 'Yaratıcı yazı yazabilme',
    openEnded: [
      {
        styleTag: 'Yaratıcı Yazma',
        prompt: '"Bir sabah uyandığında pencerenin önünde konuşan küçük bir kuş vardı..." cümlesiyle başlayan en az 4 cümlelik kısa bir hikâye girişi yazınız.',
        sampleAnswer: 'Bir sabah uyandığında pencerenin önünde konuşan küçük bir kuş vardı. "Bugün okul bahçesindeki yaşlı çınar sana bir sır verecek!" dedi neşeyle. Hızla hazırlanıp bahçeye indim ve çınarın dalları arasında parlayan küçük bir kutu buldum. Kutunun içindeki harita, bütün sınıfımızı unutulmaz bir maceraya çıkaracaktı.',
        keyPoints: ['Verilen cümleyle uyumlu devam', 'Hayal gücü ve akıcı anlatım', 'Yazım-noktalama özeni']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yaratıcı yazıda okurun ilgisini canlı tutan unsur _____ gücüdür.',
        answer: 'hayal',
        wordBank: ['hayal', 'ezber', 'tekrar', 'uzunluk'],
        explanation: 'Hayal gücü ve özgün ifadeler yazıyı ilgi çekici kılar.'
      }
    ],
    matchingPairs: [
      { left: 'Özgünlük', right: 'Başkasına benzemeyen fikir üretmek' },
      { left: 'Serim', right: 'Hikâyenin başlangıç bölümü' },
      { left: 'Düğüm', right: 'Olayın heyecanının arttığı bölüm' },
      { left: 'Çözüm', right: 'Olayın sonuca bağlandığı bölüm' }
    ]
  },

  'T.Y.6.9': {
    code: 'T.Y.6.9',
    unit: 'Yazma',
    topic: 'Yazıda Karşılaştırma',
    title: 'Yazısında karşılaştırma yapabilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: 'Köy yaşamı ile şehir yaşamını en az bir benzerlik ve bir farklılık belirterek 3 cümlede karşılaştırınız.',
        sampleAnswer: 'Hem köyde hem şehirde insanlar çalışır ve komşuluk ilişkileri kurar. Ancak köy yaşamı daha sakin ve doğayla iç içedir. Şehir yaşamında ise okul, hastane ve kültürel imkânlar daha fazladır.',
        keyPoints: ['En az bir benzerlik ve bir farklılık', 'Karşılaştırma bağlaçları kullanımı']
      }
    ],
    fillBlank: [
      {
        sentence: '"Kışın havalar soğuktur, _____ yazın oldukça sıcaktır." boşluğuna uygun geçiş ifadesi _____.',
        answer: 'oysa',
        wordBank: ['oysa', 'çünkü', 'ayrıca', 'mesela'],
        explanation: '"Oysa" farklılık belirten bir karşılaştırma ifadesidir.'
      }
    ],
    matchingPairs: [
      { left: 'Tıpkı ... gibi', right: 'Benzerlik kuran ifade' },
      { left: 'Oysa / Halbuki', right: 'Farklılık kuran ifade' },
      { left: 'Buna karşılık', right: 'Karşıt yönü bildiren ifade' },
      { left: 'Benzer biçimde', right: 'Ortak noktaya bağlayan ifade' }
    ]
  },

  'T.Y.6.10': {
    code: 'T.Y.6.10',
    unit: 'Yazma',
    topic: 'Yazıda Sınıflandırma',
    title: 'Yazısında sınıflandırma yapabilme',
    openEnded: [
      {
        styleTag: 'Sınıflandırma',
        prompt: 'Okul çantasında bulunan eşyaları iki mantıklı başlık altında sınıflandırarak kısa bir paragraf yazınız.',
        sampleAnswer: 'Okul çantamdaki eşyaları "ders araçları" ve "kişisel ihtiyaçlar" olarak ikiye ayırabilirim. Ders araçları bölümünde kitaplarım, defterlerim, kalemliğim ve cetvelim yer alır. Kişisel ihtiyaçlar bölümünde ise su mataram, mendilim ve beslenme çantam bulunur.',
        keyPoints: ['Mantıklı en az iki kategori', 'Doğru gruplandırma']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yazıda bilgileri başlıklar hâlinde ayırmak metnin _____ artırır.',
        answer: 'okunabilirliğini',
        wordBank: ['okunabilirliğini', 'karmaşasını', 'uzunluğunu', 'hatasını'],
        explanation: 'Düzenli sınıflandırma metni kolay anlaşılır kılar.'
      }
    ],
    matchingPairs: [
      { left: 'Madde işareti', right: 'Örnekleri düzenli listelemeye yarar' },
      { left: 'Kategori başlığı', right: 'Grubun ortak adını gösterir' },
      { left: 'Alt grup', right: 'Ana grubun içindeki küçük bölüm' },
      { left: 'Düzen', right: 'Bilginin mantıklı sırayla verilmesi' }
    ]
  },

  'T.Y.6.11': {
    code: 'T.Y.6.11',
    unit: 'Yazma',
    topic: 'Yorumunu Yazılı İfade Etme',
    title: 'Yorumunu yazılı olarak ifade edebilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: '"Teknoloji doğru kullanıldığında faydalıdır." sözüne katılıp katılmadığınızı bir örnekle gerekçelendirerek yazınız.',
        sampleAnswer: 'Bu söze katılıyorum. Örneğin tablet veya bilgisayarı araştırma yapmak ve ders videosu izlemek için kullanırsak bilgimizi artırır. Ancak saatlerce kontrolsüz kullanırsak sağlığımızı ve ders başarımızı olumsuz etkiler.',
        keyPoints: ['Açık görüş belirtme', 'Somut örnek ve gerekçe']
      }
    ],
    fillBlank: [
      {
        sentence: 'Kişisel düşüncemizi bildirirken "bence, bana göre" gibi _____ ifadeler kullanırız.',
        answer: 'öznel',
        wordBank: ['öznel', 'nesnel', 'sayısal', 'bilimsel'],
        explanation: 'Yorum ve görüş cümleleri özneldir.'
      }
    ],
    matchingPairs: [
      { left: 'Bana göre', right: 'Kişisel görüş bildirme ifadesi' },
      { left: 'Çünkü', right: 'Gerekçe sunma bağlacı' },
      { left: 'Örneğin', right: 'Görüşü örnekle destekleme' },
      { left: 'Sonuç olarak', right: 'Yargıyı özetleme ifadesi' }
    ]
  },

  'T.Y.6.13': {
    code: 'T.Y.6.13',
    unit: 'Yazma',
    topic: 'Değerlendirmesini Yazılı İfade Etme',
    title: 'Değerlendirmesini yazılı olarak ifade edebilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: 'Sevdiğiniz bir filmi veya kitabı iki olumlu yönüyle tanıtarak arkadaşlarınıza tavsiye eden 3 cümle yazınız.',
        sampleAnswer: 'Son okuduğum kitap hem çok sürükleyici bir dile hem de dostluk üzerine güzel bir mesaja sahip. Karakterlerin yaşadığı olaylar çok gerçekçi anlatıldığı için insan bir solukta okuyor. Macera ve dostluk hikâyelerini seven herkese tavsiye ederim.',
        keyPoints: ['İki olumlu ölçüt', 'Gerekçeli tavsiye']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir eseri tavsiye ederken sadece "güzel" demek yerine _____ belirtmek daha etkilidir.',
        answer: 'gerekçe',
        wordBank: ['gerekçe', 'tarih', 'sayfa sayısı', 'fiyat'],
        explanation: 'Gerekçeli değerlendirme okura güven verir.'
      }
    ],
    matchingPairs: [
      { left: 'Tavsiye', right: 'Bir eseri gerekçesiyle önermek' },
      { left: 'Ölçüt', right: 'Değerlendirme yaparken kullanılan temel' },
      { left: 'Olumlu yön', right: 'Eserin güçlü ve başarılı tarafı' },
      { left: 'Geliştirilebilir yön', right: 'Daha iyi yapılabilecek tarafı' }
    ]
  },

  'T.Y.6.15': {
    code: 'T.Y.6.15',
    unit: 'Yazma',
    topic: 'Eleştirisini Yazılı İfade Etme',
    title: 'Eleştirisini yazılı olarak ifade edebilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: 'Yazım hatalarıyla dolu ama fikri çok güzel olan bir arkadaşınızın öyküsüne yapıcı bir eleştiri cümlesi yazınız.',
        sampleAnswer: 'Öykünün fikri ve olay örgüsü çok yaratıcı olmuş, okurken çok meraklandım. Birkaç yazım ve noktalama hatasını düzeltirsen çok daha akıcı ve başarılı bir çalışma olur.',
        keyPoints: ['Önce olumlu yönü takdir', 'Saygılı ve yol gösterici öneri']
      }
    ],
    fillBlank: [
      {
        sentence: 'Eleştiri yazarken nezaket dilini korumak iletişimi _____ hâle getirir.',
        answer: 'olumlu',
        wordBank: ['olumlu', 'gergin', 'kaba', 'zor'],
        explanation: 'Nazik ve yapıcı dil karşımızdakinin öneriyi kabul etmesini kolaylaştırır.'
      }
    ],
    matchingPairs: [
      { left: 'Takdir + öneri', right: 'Yapıcı eleştiri formülü' },
      { left: 'Nesnel kanıt', right: 'Metinden örnek göstermek' },
      { left: 'Nazik üslup', right: 'Kırmadan ifade etme biçimi' },
      { left: 'Gelişim odaklılık', right: 'Daha iyiyi hedeflemek' }
    ]
  },

  'T.Y.6.16': {
    code: 'T.Y.6.16',
    unit: 'Yazma',
    topic: 'Problem Çözümüne Yönelik Yazma',
    title: 'Problem çözümüne yönelik yazabilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: 'Okul koridorlarında gürültünün artması sorununa yönelik kısa bir çözüm paragrafı yazınız.',
        sampleAnswer: 'Teneffüslerde koridorlardaki gürültü dinlenmeyi ve iletişimi zorlaştırıyor. Bunu azaltmak için her sınıftan nöbetçi elçiler seçilebilir ve bahçede hareketli oyunlar için ayrı alanlar belirlenebilir. Böylece hem öğrenciler eğlenir hem de koridorlar daha sakin olur.',
        keyPoints: ['Sorunu belirtme', 'Somut çözüm önerisi', 'Beklenen sonucu yazma']
      }
    ],
    fillBlank: [
      {
        sentence: 'Çözüm yazısında öneriden sonra "böylece" diyerek beklenen _____ açıklanır.',
        answer: 'sonuç',
        wordBank: ['sonuç', 'hata', 'başlık', 'soru'],
        explanation: 'Önerinin faydasını göstermek yazıyı güçlü kılar.'
      }
    ],
    matchingPairs: [
      { left: 'Durum tespiti', right: 'Problemin ne olduğunu anlatmak' },
      { left: 'Öneri cümlesi', right: 'Çözüm için yapılabilecek adım' },
      { left: 'Sonuç beklentisi', right: 'Çözümün sağlayacağı fayda' },
      { left: 'Sorumluluk', right: 'Çözümü kimlerin uygulayacağı' }
    ]
  },

  'T.Y.6.17': {
    code: 'T.Y.6.17',
    unit: 'Yazma',
    topic: 'Yazıda Düşünceyi Geliştirme Yollarını Kullanma',
    title: 'Yazısında düşünceyi geliştirme yollarını kullanabilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: '"Sağlıklı beslenme" hakkında içinde hem bir tanım hem de iki örnek bulunan 2 cümle yazınız.',
        sampleAnswer: 'Sağlıklı beslenme, vücudun ihtiyaç duyduğu besinleri dengeli biçimde almaktır. Örneğin mevsiminde tüketilen meyve, sebze ve süt ürünleri bağışıklığımızı güçlendirir.',
        keyPoints: ['Tanım cümlesi', 'En az iki somut örnek']
      }
    ],
    fillBlank: [
      {
        sentence: '"_____" ifadesi yazıda örnekleme yapacağımızı gösterir.',
        answer: 'Örneğin',
        wordBank: ['Örneğin', 'Ama', 'Fakat', 'Acaba'],
        explanation: 'Örneğin, mesela ve söz gelimi örnekleme ifadeleridir.'
      }
    ],
    matchingPairs: [
      { left: 'Örnekleme', right: 'Söz gelimi / örneğin / mesela' },
      { left: 'Tanımlama', right: '... nedir? sorusunun yanıtı' },
      { left: 'Karşılaştırma', right: '... daha ... / ... göre ...' },
      { left: 'Sayısal veri', right: 'Yüzde, oran ve istatistikler' }
    ]
  },

  'T.Y.6.18': {
    code: 'T.Y.6.18',
    unit: 'Yazma',
    topic: 'Söz Varlığını Yazıda Kullanma',
    title: 'Yazısını zenginleştirecek biçimde söz varlığını kullanabilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: '"Elinden geleni yapmak" deyimini anlamını koruyarak güzel bir cümle içinde kullanınız.',
        sampleAnswer: 'Takımımız final maçını kazanmak için son dakikaya kadar elinden geleni yaptı.',
        keyPoints: ['Deyimin doğru anlamda kullanılması']
      }
    ],
    fillBlank: [
      {
        sentence: 'Aynı kelimeyi art arda tekrar etmek yerine _____ anlamlısını kullanmak anlatımı zenginleştirir.',
        answer: 'eş',
        wordBank: ['eş', 'uzun', 'yanlış', 'eksik'],
        explanation: 'Söz varlığı çeşitliliği yazının kalitesini artırır.'
      }
    ],
    matchingPairs: [
      { left: 'Deyim kullanımı', right: 'Anlatıma canlılık ve etki katar' },
      { left: 'Atasözü', right: 'Öğüt veren kalıplaşmış ifade' },
      { left: 'İkileme', right: 'Örnek: yavaş yavaş, iri iri' },
      { left: 'Sözcük çeşitliliği', right: 'Aynı kelimeyi tekrarlamaktan kaçınmak' }
    ]
  },

  'T.Y.6.19': {
    code: 'T.Y.6.19',
    unit: 'Yazma',
    topic: 'Açık ve Örtük İfadeler',
    title: 'Yazısında açık ve örtük ifade etmeye yönelik yapıları kullanabilme',
    openEnded: [
      {
        styleTag: 'Metin Dönüşümü',
        prompt: '"Bugün hava çok soğuk, pencereyi kapat." (açık ifade) isteğini daha dolaylı ve örtük bir cümleyle yazınız.',
        sampleAnswer: '"İçerisi biraz serinledi sanki, üşüyoruz." (Pencerenin kapatılması istendiği doğrudan değil ima edilerek anlatılmıştır.)',
        keyPoints: ['Doğrudan emir yerine ima/dolaylı anlatım']
      }
    ],
    fillBlank: [
      {
        sentence: 'Duygu veya isteğin doğrudan değil ima yoluyla anlatılmasına _____ ifade denir.',
        answer: 'örtük',
        wordBank: ['örtük', 'açık', 'nesnel', 'kısa'],
        explanation: 'Örtük anlam, okurun ipuçlarından çıkardığı anlamdır.'
      }
    ],
    matchingPairs: [
      { left: 'Açık ifade', right: 'Söylenmek istenen doğrudan yazılır' },
      { left: 'Örtük ifade', right: 'Anlam dolaylı veya imalı verilir' },
      { left: 'Örnek açık', right: '"Bu kitabı ilk kez okuyorum."' },
      { left: 'Örnek örtük', right: '"Bu kitabı yine mi ödünç aldın?"' }
    ]
  },

  'T.Y.6.20': {
    code: 'T.Y.6.20',
    unit: 'Yazma',
    topic: 'Geçiş ve Bağlantı İfadeleri',
    title: 'Uygun geçiş ve bağlantı ifadelerini kullanabilme',
    openEnded: [
      {
        styleTag: 'Yazma Pratiği',
        prompt: '"Dışarı çıkmak istiyordum _____ yağmur çok şiddetli yağıyordu." cümlesindeki boşluğa hangi geçiş ifadesi gelmelidir? Nedenini açıklayınız.',
        sampleAnswer: '"Ancak", "fakat" veya "ama" gelmelidir. Çünkü iki düşünce arasında karşıtlık (olumlu istek ↔ engel) vardır.',
        keyPoints: ['Ama / fakat / ancak / lâkin seçimi', 'Yön değiştirici (karşıtlık) ilişki']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir yazıyı bitirip özetlerken "_____, planlı çalışmak başarı getirir." diyebiliriz.',
        answer: 'Kısacası',
        wordBank: ['Kısacası', 'Fakat', 'Çünkü', 'Acaba'],
        explanation: '"Kısacası, sonuç olarak, özetle" sonuç bildiren geçiş ifadeleridir.'
      }
    ],
    matchingPairs: [
      { left: 'Ama / Fakat / Ancak', right: 'Düşüncenin yönünü değiştiren ifadeler' },
      { left: 'Ayrıca / Üstelik', right: 'Destekleyici ve ekleme yapan ifadeler' },
      { left: 'Kısacası / Özetle', right: 'Özetleyen ve sonuca bağlayan ifadeler' },
      { left: 'Örneğin / Mesela', right: 'Örneklendiren geçiş ifadeleri' }
    ]
  },

  'T.Y.6.21': {
    code: 'T.Y.6.21',
    unit: 'Yazma',
    topic: 'Yazım Kuralları ve Noktalama İşaretleri',
    title: 'Yazım kuralları ve noktalama işaretlerini uygulayabilme',
    openEnded: [
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Aşağıdaki cümledeki yazım ve noktalama hatalarını düzeltiniz: "yarın ankaradan ablam gelecek sende gelecek misin"',
        sampleAnswer: 'Yarın Ankara’dan ablam gelecek, sen de gelecek misin? (Cümle başı büyük harf, özel ad büyük ve kesme işaretiyle, "de" bağlacı ayrı, soru işareti konur.)',
        keyPoints: ['Yarın / Ankara’dan', 'sen de (ayrı)', 'Soru işareti (?)']
      },
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Kısa çizgi (-) ve iki nokta (:) işaretlerinin birer kullanım amacını örnek vererek yazınız.',
        sampleAnswer: 'İki nokta kendisinden sonra açıklama veya örnek verilecek cümlenin sonuna konur (ör. "Çantamda şunlar var: kalem, silgi."). Kısa çizgi satıra sığmayan kelimeleri bölerken veya ara sözlerde kullanılır.',
        keyPoints: ['İki noktanın açıklamadan/örnekten önce kullanılması', 'Kısa çizginin doğru görevi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Özel isimlere getirilen çekim eklerini ayırmak için _____ işareti kullanılır.',
        answer: 'kesme',
        wordBank: ['kesme', 'soru', 'ünlem', 'üç nokta'],
        explanation: 'Örnek: Türkiye’nin, İstanbul’da, Ahmet’e.'
      },
      {
        sentence: 'Soru anlamı taşıyan cümlelerin sonuna _____ işareti konur.',
        answer: 'soru',
        wordBank: ['soru', 'virgül', 'nokta', 'tırnak'],
        explanation: 'Örnek: Bu kitabı bitirdin mi?'
      }
    ],
    matchingPairs: [
      { left: 'Nokta (.)', right: 'Tamamlanmış cümlenin sonuna konur' },
      { left: 'Virgül (,)', right: 'Eş görevli sözcükleri ayırır' },
      { left: 'Kesme işareti (’)', right: 'Özel adlara gelen çekim ekini ayırır' },
      { left: 'İki nokta (:)', right: 'Açıklama ve örnekten önce konur' }
    ]
  }
};

export const TURKCE_EXAM_PERIODS = [
  {
    id: 'tr-1d1y',
    title: '1. Dönem 1. Yazılı',
    shortTitle: '1.D · 1.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'tr-1d1y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 6, distribution: [{ code: 'T.O.6.5', count: 1 }, { code: 'T.O.6.6', count: 2 }, { code: 'T.O.6.21', count: 1 }, { code: 'T.Y.6.18', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d1y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 6, distribution: [{ code: 'T.O.6.6', count: 2 }, { code: 'T.O.6.16', count: 1 }, { code: 'T.O.6.21', count: 1 }, { code: 'T.Y.6.3', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d1y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 6, distribution: [{ code: 'T.O.6.5', count: 1 }, { code: 'T.O.6.6', count: 1 }, { code: 'T.O.6.16', count: 1 }, { code: 'T.O.6.21', count: 1 }, { code: 'T.Y.6.18', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d1y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'T.O.6.6', count: 2 }, { code: 'T.O.6.21', count: 2 }, { code: 'T.Y.6.3', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d1y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'T.O.6.6', count: 2 }, { code: 'T.O.6.16', count: 1 }, { code: 'T.O.6.21', count: 2 }, { code: 'T.Y.6.3', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d1y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 7, distribution: [{ code: 'T.O.6.5', count: 1 }, { code: 'T.O.6.6', count: 2 }, { code: 'T.O.6.16', count: 1 }, { code: 'T.O.6.21', count: 1 }, { code: 'T.Y.6.18', count: 1 }, { code: 'T.Y.6.21', count: 1 }] }
    ]
  },
  {
    id: 'tr-1d2y',
    title: '1. Dönem 2. Yazılı',
    shortTitle: '1.D · 2.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'tr-1d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 6, distribution: [{ code: 'T.O.6.5', count: 1 }, { code: 'T.O.6.6', count: 1 }, { code: 'T.O.6.10', count: 1 }, { code: 'T.O.6.16', count: 1 }, { code: 'T.Y.6.7', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 7, distribution: [{ code: 'T.O.6.5', count: 1 }, { code: 'T.O.6.7', count: 1 }, { code: 'T.O.6.8', count: 1 }, { code: 'T.O.6.11', count: 1 }, { code: 'T.O.6.18', count: 1 }, { code: 'T.Y.6.9', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 7, distribution: [{ code: 'T.O.6.6', count: 1 }, { code: 'T.O.6.8', count: 1 }, { code: 'T.O.6.10', count: 1 }, { code: 'T.O.6.12', count: 1 }, { code: 'T.O.6.21', count: 1 }, { code: 'T.Y.6.7', count: 1 }, { code: 'T.Y.6.11', count: 1 }] },
      { id: 'tr-1d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 7, distribution: [{ code: 'T.O.6.5', count: 1 }, { code: 'T.O.6.7', count: 1 }, { code: 'T.O.6.9', count: 1 }, { code: 'T.O.6.16', count: 1 }, { code: 'T.O.6.18', count: 1 }, { code: 'T.Y.6.9', count: 1 }, { code: 'T.Y.6.10', count: 1 }] },
      { id: 'tr-1d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 8, distribution: [{ code: 'T.O.6.6', count: 1 }, { code: 'T.O.6.7', count: 1 }, { code: 'T.O.6.9', count: 1 }, { code: 'T.O.6.11', count: 1 }, { code: 'T.O.6.18', count: 1 }, { code: 'T.O.6.19', count: 1 }, { code: 'T.Y.6.7', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-1d2y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 8, distribution: [{ code: 'T.O.6.6', count: 1 }, { code: 'T.O.6.7', count: 1 }, { code: 'T.O.6.9', count: 1 }, { code: 'T.O.6.12', count: 1 }, { code: 'T.O.6.18', count: 1 }, { code: 'T.O.6.21', count: 1 }, { code: 'T.Y.6.11', count: 1 }, { code: 'T.Y.6.17', count: 1 }] },
      { id: 'tr-1d2y-s7', number: 7, title: 'Senaryo 7', mebTotalQuestions: 9, distribution: [{ code: 'T.O.6.5', count: 1 }, { code: 'T.O.6.6', count: 1 }, { code: 'T.O.6.9', count: 1 }, { code: 'T.O.6.10', count: 1 }, { code: 'T.O.6.12', count: 1 }, { code: 'T.O.6.18', count: 1 }, { code: 'T.O.6.19', count: 1 }, { code: 'T.Y.6.17', count: 1 }, { code: 'T.Y.6.21', count: 1 }] }
    ]
  },
  {
    id: 'tr-2d1y',
    title: '2. Dönem 1. Yazılı',
    shortTitle: '2.D · 1.Y',
    yearLabel: '2025-2026 (Ülke Geneli Ortak Sınav)',
    sourceNote: 'MEB Ülke Geneli Ortak Yazılı Sınav Kılavuzu (Ek-1)',
    scenarios: [
      {
        id: 'tr-2d1y-ortak',
        number: 1,
        title: 'Ülke Geneli Ortak Sınav',
        mebTotalQuestions: 8,
        distribution: [
          { code: 'T.O.6.5', count: 1 },
          { code: 'T.O.6.7', count: 1 },
          { code: 'T.O.6.9', count: 1 },
          { code: 'T.O.6.10', count: 1 },
          { code: 'T.O.6.12', count: 1 },
          { code: 'T.O.6.19', count: 1 },
          { code: 'T.Y.6.21', count: 1 },
          { code: 'T.Y.6.7', count: 1 }
        ]
      }
    ]
  },
  {
    id: 'tr-2d2y',
    title: '2. Dönem 2. Yazılı',
    shortTitle: '2.D · 2.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'tr-2d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 5, distribution: [{ code: 'T.O.6.14', count: 1 }, { code: 'T.O.6.20', count: 1 }, { code: 'T.O.6.24', count: 1 }, { code: 'T.O.6.25', count: 1 }, { code: 'T.Y.6.20', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-2d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 5, distribution: [{ code: 'T.O.6.14', count: 1 }, { code: 'T.O.6.24', count: 1 }, { code: 'T.O.6.26', count: 1 }, { code: 'T.Y.6.16', count: 1 }, { code: 'T.Y.6.19', count: 1 }] },
      { id: 'tr-2d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 6, distribution: [{ code: 'T.O.6.20', count: 1 }, { code: 'T.O.6.25', count: 1 }, { code: 'T.O.6.26', count: 1 }, { code: 'T.Y.6.13', count: 1 }, { code: 'T.Y.6.15', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-2d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'T.O.6.20', count: 1 }, { code: 'T.O.6.24', count: 2 }, { code: 'T.O.6.25', count: 1 }, { code: 'T.Y.6.13', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-2d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'T.O.6.13', count: 1 }, { code: 'T.O.6.15', count: 1 }, { code: 'T.O.6.20', count: 1 }, { code: 'T.O.6.22', count: 1 }, { code: 'T.O.6.24', count: 1 }, { code: 'T.O.6.26', count: 1 }, { code: 'T.Y.6.20', count: 1 }, { code: 'T.Y.6.21', count: 1 }] },
      { id: 'tr-2d2y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 7, distribution: [{ code: 'T.O.6.13', count: 1 }, { code: 'T.O.6.14', count: 1 }, { code: 'T.O.6.24', count: 1 }, { code: 'T.O.6.25', count: 1 }, { code: 'T.O.6.26', count: 1 }, { code: 'T.Y.6.15', count: 1 }, { code: 'T.Y.6.16', count: 1 }] }
    ]
  }
];
