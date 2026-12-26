// MEB TYMM 6. Sınıf Sosyal Bilgiler — Gerçek Senaryo Dağılımları ve Bol Pratik Havuzu
// 1. Dönem: 2026-2027 (sosyal2.xlsx), 2. Dönem: 2025-2026 (sos6.pdf)

export const SOSYAL_OUTCOME_BANK = {
  'SB.6.1.1': {
    code: 'SB.6.1.1',
    unit: 'Birlikte Yaşamak',
    topic: 'Gruplar ve Rollerimizin Değişimi',
    title: 'Dâhil olduğu grupların ve bu gruplardaki rollerinin zaman içerisinde değişebileceğine ilişkin çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Aynı gün içinde evde, okulda ve bir spor kulübünde yer alan bir 6. sınıf öğrencisinin sahip olduğu üç farklı rolü yazınız.',
        sampleAnswer: 'Evde çocuk/kardeş, okulda öğrenci (veya sınıf başkanı/kulüp üyesi), spor kulübünde ise sporcu/takım arkadaşı rolündedir.',
        keyPoints: ['3 farklı grup ve rolün doğru yazılması']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir grup içinde üzerimize düşen görev ve davranışlara _____ denir.',
        answer: 'rol',
        wordBank: ['rol', 'bütçe', 'iklim', 'harita'],
        explanation: 'Rollerimiz zaman içinde büyüdükçe değişebilir.'
      }
    ],
    matchingPairs: [
      { left: 'Aile', right: 'İlk dâhil olduğumuz sosyal grup' },
      { left: 'Rol', right: 'Grupta üstlenilen görev ve sorumluluk' },
      { left: 'Hak', right: 'Kişinin sahip olduğu yasal ve insani imkân' },
      { left: 'Sorumluluk', right: 'Davranışların sonucunu üstlenmek' }
    ]
  },

  'SB.6.1.2': {
    code: 'SB.6.1.2',
    unit: 'Birlikte Yaşamak',
    topic: 'Kültürel Bağlar ve Millî Değerler',
    title: 'Kültürel bağlarımızın ve millî değerlerimizin toplumsal birliğe etkisini yorumlayabilme',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Dil, tarih, bayramlar ve geleneklerimiz toplumsal birliğimizi nasıl güçlendirir?',
        sampleAnswer: 'Ortak dil, tarih ve bayramlar insanlarda aynı millete ait olma bilinci (aidiyet), dayanışma, saygı ve kardeşlik duygusunu geliştirir.',
        keyPoints: ['Aidiyet ve birlik bilinci', 'Dayanışma ve kardeşlik']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir toplumu millet yapan ortak dil, tarih, gelenek ve sanat değerlerinin bütününe _____ denir.',
        answer: 'kültür',
        wordBank: ['kültür', 'iklim', 'nüfus', 'sanayi'],
        explanation: 'Kültür nesilden nesile aktarılır.'
      }
    ],
    matchingPairs: [
      { left: 'Millî bayramlar', right: 'Ortak tarih ve bağımsızlık bilincini canlı tutar' },
      { left: 'Dil', right: 'İletişim ve kültür aktarım aracı' },
      { left: 'Dayanışma', right: 'Zor zamanlarda birbirine destek olmak' },
      { left: 'Gelenek', right: 'Kuşaktan kuşağa aktarılan ortak alışkanlık' }
    ]
  },

  'SB.6.1.3': {
    code: 'SB.6.1.3',
    unit: 'Birlikte Yaşamak',
    topic: 'Toplumsal Sorunlara Çözüm Önerileri',
    title: 'Toplumsal hayatta karşılaşılan sorunlara yönelik çözüm önerilerini müzakere edebilme',
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Mahallenizde yaşlıların ve engelli bireylerin kaldırımlarda rahat yürüyememesi sorununa karşı iki çözüm önerisi yazınız.',
        sampleAnswer: '1) Belediyeye başvurarak kaldırımlara rampa ve hissedilebilir yürüme şeridi yapılması istenebilir. 2) Kaldırıma araç park edilmemesi için komşularla farkındalık çalışması yapılabilir.',
        keyPoints: ['2 uygulanabilir ve saygılı çözüm önerisi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Farklı görüşteki kişilerin saygılı bir ortamda tartışarak ortak çözüm aramasına _____ denir.',
        answer: 'müzakere',
        wordBank: ['müzakere', 'göç', 'tarım', 'fetih'],
        explanation: 'Müzakere, demokratik ve barışçıl sorun çözme yöntemidir.'
      }
    ],
    matchingPairs: [
      { left: 'Ön yargı', right: 'Tanımadan peşin hüküm vermek' },
      { left: 'Empati', right: 'Kendini başkasının yerine koymak' },
      { left: 'Müzakere', right: 'Konuşarak ortak çözüm üretmek' },
      { left: 'Sivil toplum', right: 'Gönüllü dayanışma kuruluşları' }
    ]
  },

  'SB.6.2.1': {
    code: 'SB.6.2.1',
    unit: 'Evimiz Dünya',
    topic: 'Ülkemizin, Kıtaların ve Okyanusların Konumu',
    title: 'Ülkemizin, kıtaların ve okyanusların konum özelliklerini algılayabilme',
    openEnded: [
      {
        styleTag: 'Coğrafya Sorusu',
        prompt: 'Türkiye’nin mutlak (matematik) ve göreceli (özel) konum özelliklerinden birer örnek yazınız.',
        sampleAnswer: 'Mutlak konum: Türkiye 36°–42° kuzey paralelleri ve 26°–45° doğu meridyenleri arasındadır. Göreceli konum: Asya ve Avrupa kıtalarını birleştiren bir köprü olması ve üç tarafının denizlerle çevrili olmasıdır.',
        keyPoints: ['Paralel-meridyen (mutlak)', 'Kıtalar, denizler, boğazlar (göreceli)']
      }
    ],
    fillBlank: [
      {
        sentence: 'Türkiye, 36°–42° kuzey _____ ile 26°–45° doğu meridyenleri arasında yer alır.',
        answer: 'paralelleri',
        wordBank: ['paralelleri', 'ekvatoru', 'okyanusu', 'dağları'],
        explanation: 'Bu koordinatlar Türkiye’nin mutlak (matematik) konumunu verir.'
      }
    ],
    matchingPairs: [
      { left: 'Ekvator', right: 'Dünya’yı Kuzey ve Güney yarım küreye ayırır' },
      { left: 'Başlangıç meridyeni', right: 'İngiltere’nin Greenwich kasabasından geçer' },
      { left: 'Kıta sayısı', right: '7 kıta (Asya, Avrupa, Afrika...)' },
      { left: 'Türkiye’nin kıtaları', right: 'Asya ve Avrupa' }
    ]
  },

  'SB.6.2.2': {
    code: 'SB.6.2.2',
    unit: 'Evimiz Dünya',
    topic: 'Doğal ve Beşerî Çevre İlişkisi',
    title: 'Ülkemizin doğal ve beşerî çevre özellikleri arasındaki ilişkiyi çözümleyebilme',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Karadeniz Bölgesi’nde ahşap evlerin, Akdeniz ve İç Anadolu’da ise taş veya kerpiç evlerin yaygın olmasını doğal çevre özellikleriyle açıklayınız.',
        sampleAnswer: 'Karadeniz bol yağış aldığı için ormanlık alan geniştir (ahşap malzeme bol). Akdeniz’de kalker/taş, İç Anadolu’da ise kurak iklim ve toprak bol olduğu için kerpiç evler yaygındır.',
        keyPoints: ['İklim ve yerel malzemenin konut tipini etkilemesi']
      }
    ],
    fillBlank: [
      {
        sentence: 'İnsanların doğaya müdahale etmeden kendiliğinden oluşan unsurlara _____ çevre denir.',
        answer: 'doğal',
        wordBank: ['doğal', 'beşerî', 'yapay', 'kentsel'],
        explanation: 'Dağ, nehir, göl ve orman doğal unsurlardır.'
      }
    ],
    matchingPairs: [
      { left: 'Doğal unsur', right: 'Dağ, akarsu, göl, orman' },
      { left: 'Beşerî unsur', right: 'Köprü, baraj, yol, okul' },
      { left: 'Akdeniz iklimi', right: 'Yazları sıcak ve kurak, kışları ılık' },
      { left: 'Karadeniz iklimi', right: 'Her mevsim yağışlı' }
    ]
  },

  'SB.6.2.3': {
    code: 'SB.6.2.3',
    unit: 'Evimiz Dünya',
    topic: 'Türk Dünyasıyla Kültürel İş Birlikleri',
    title: 'Ülkemizin Türk dünyasıyla kültürel iş birliklerini yorumlayabilme',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Türkiye’nin Türk devletleri ve topluluklarıyla yaptığı kültürel iş birliklerine örnek veriniz. Bu iş birlikleri neden önemlidir?',
        sampleAnswer: 'TÜRKSOY, TİKA ve Türk Devletleri Teşkilatı gibi kurumlarla ortak dil, tarih, eğitim ve sanat projeleri yürütülür. Bu çalışmalar ortak kültürel mirası korur ve kardeşlik bağlarını güçlendirir.',
        keyPoints: ['TÜRKSOY / TİKA / TDT örnekleri', 'Kardeşlik ve ortak miras vurgusu']
      }
    ],
    fillBlank: [
      {
        sentence: 'Türk kültür ve sanatını tanıtmak için kurulan uluslararası kuruluş _____’dur.',
        answer: 'TÜRKSOY',
        wordBank: ['TÜRKSOY', 'FIFA', 'NASA', 'WHO'],
        explanation: 'TÜRKSOY, Uluslararası Türk Kültürü Teşkilatı’dır.'
      }
    ],
    matchingPairs: [
      { left: 'TÜRKSOY', right: 'Türk kültürü ve sanatı iş birliği' },
      { left: 'TİKA', right: 'Kalkınma ve kültürel miras destek kurumu' },
      { left: 'Türk Devletleri Teşkilatı', right: 'Siyasi, ekonomik ve kültürel birlik' },
      { left: 'Ortak değer', right: 'Nevruz, dil ve tarih bağı' }
    ]
  },

  'SB.6.3.1': {
    code: 'SB.6.3.1',
    unit: 'Ortak Mirasımız',
    topic: 'Türkistan’da Kurulan İlk Türk Devletleri',
    title: 'Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme',
    openEnded: [
      {
        styleTag: 'Tarih Sorusu',
        prompt: 'Orhun Yazıtları hangi Türk devletine aittir ve Türk tarihi açısından önemi nedir?',
        sampleAnswer: 'II. Kök Türk (Kutluk) Devleti’ne aittir. Türk adının geçtiği ilk Türkçe yazılı belgelerdir; devlet yönetimi ve toplumsal birlik hakkında önemli öğütler içerir.',
        keyPoints: ['II. Kök Türk Devleti', 'Türkçe ilk yazılı belgeler']
      }
    ],
    fillBlank: [
      {
        sentence: 'İlk Türk devletlerinde devlet işlerinin görüşüldüğü meclise _____ (toy) denirdi.',
        answer: 'Kurultay',
        wordBank: ['Kurultay', 'Divan', 'TBMM', 'Senato'],
        explanation: 'Kurultayda kağan, hatun ve boy beyleri bir araya gelirdi.'
      }
    ],
    matchingPairs: [
      { left: 'Asya Hun Devleti', right: 'Metehan ve onlu ordu sistemi' },
      { left: 'Kök Türk Devleti', right: 'Orhun Yazıtları (ilk Türkçe yazılı eser)' },
      { left: 'Uygurlar', right: 'Yerleşik hayat, matbaa ve kütüphane' },
      { left: 'İpek Yolu', right: 'Asya ile Avrupa’yı bağlayan ticaret yolu' }
    ]
  },

  'SB.6.3.2': {
    code: 'SB.6.3.2',
    unit: 'Ortak Mirasımız',
    topic: 'İslam Medeniyetinin Ortak Mirasa Katkıları',
    title: 'VII–XIII. yüzyıllar arasında İslam medeniyetinin insanlığa katkıları',
    openEnded: [
      {
        styleTag: 'Tarih Sorusu',
        prompt: 'İslam medeniyetinde bilim ve düşünce alanında öne çıkan iki bilim insanını ve çalışma alanını yazınız.',
        sampleAnswer: 'İbn-i Sina (tıp, el-Kanun fi’t-Tıb) ve Harezmi (matematik, cebir ve sıfır kavramı).',
        keyPoints: ['2 bilim insanı ve doğru alanları']
      }
    ],
    fillBlank: [
      {
        sentence: 'Abbasi döneminde Bağdat’ta kurulan ünlü bilim ve tercüme merkezine _____ denir.',
        answer: 'Beytü’l-Hikme',
        wordBank: ['Beytü’l-Hikme', 'Kurultay', 'Medine', 'Agor'],
        explanation: 'Beytü’l-Hikme "Bilgelik Evi" anlamına gelir.'
      }
    ],
    matchingPairs: [
      { left: 'İbn-i Sina', right: 'Tıp biliminin öncüsü (Kanun)' },
      { left: 'Harezmi', right: 'Cebir ve algoritma' },
      { left: 'Ali Kuşçu / Biruni', right: 'Astronomi ve matematik' },
      { left: 'Beytü’l-Hikme', right: 'Bağdat’taki bilim ve tercüme merkezi' }
    ]
  },

  'SB.6.3.3': {
    code: 'SB.6.3.3',
    unit: 'Ortak Mirasımız',
    topic: 'İslamiyet’in Kabulü ve Türklerde Değişim',
    title: 'İslamiyet’in kabulüyle Türklerin sosyal ve kültürel hayatlarında meydana gelen değişime tarihsel bağlam oluşturabilme',
    openEnded: [
      {
        styleTag: 'Tarihsel Bağlam',
        prompt: 'İslamiyet’in kabulüyle Türklerin sosyal, kültürel ve mimari hayatında meydana gelen iki önemli değişimi yazınız.',
        sampleAnswer: 'Türkler yerleşik hayata daha hızlı geçerek cami, medrese, kervansaray ve külliye gibi kalıcı mimari eserler inşa etmiş; bilim, edebiyat ve vakıf kültüründe büyük gelişme göstermişlerdir. Arap alfabesi kullanılmaya başlanmış ve İslami bayramlar ile gelenekler toplumsal yaşamda yer edinmiştir.',
        keyPoints: ['Cami, medrese ve kervansaray mimarisinin gelişmesi', 'Vakıf, yardımlaşma ve yerleşik yaşamın yaygınlaşması', 'Bilim ve edebiyatta İslam kültür çevresiyle etkileşim']
      }
    ],
    fillBlank: [
      {
        sentence: 'İslamiyet’in kabulünden sonra Türk şehirlerinde eğitim ve bilim faaliyetlerinin yürütüldüğü kurumlara _____ denir.',
        answer: 'medrese',
        wordBank: ['medrese', 'kervansaray', 'bedesten', 'hisar'],
        explanation: 'Medreseler, İslam dünyasında bilim ve eğitimin verildiği önemli kurumlardır.'
      },
      {
        sentence: 'Ticaret yolları üzerinde yolcuların ve tüccarların güvenle konaklaması için yapılan yapılara _____ adı verilir.',
        answer: 'kervansaray',
        wordBank: ['kervansaray', 'hamam', 'çeşme', 'köprü'],
        explanation: 'Kervansaraylar, ticaretin canlanması ve toplumsal dayanışma için inşa edilmiştir.'
      }
    ],
    matchingPairs: [
      { left: 'Medrese', right: 'Eğitim ve bilim çalışmalarının yapıldığı kurum' },
      { left: 'Kervansaray', right: 'Ticaret yollarındaki konaklama ve güvenlik yapısı' },
      { left: 'Vakıf', right: 'Toplumsal dayanışma ve hayır hizmetleri için kurulan yapı' },
      { left: 'Külliye', right: 'Cami çevresinde medrese, şifahane ve aşevi bulunan yapılar bütünü' }
    ]
  },

  'SB.6.3.4': {
    code: 'SB.6.3.4',
    unit: 'Ortak Mirasımız',
    topic: 'Anadolu’nun Türkleşmesi ve İslamlaşması',
    title: 'XI–XIII. yüzyıllarda Anadolu’nun Türkleşmesi ve İslamlaşması',
    openEnded: [
      {
        styleTag: 'Tarih Sorusu',
        prompt: '1071 Malazgirt Savaşı’nın Anadolu tarihi açısından en önemli sonucu nedir?',
        sampleAnswer: 'Büyük Selçuklu Sultanı Alparslan’ın kazandığı Malazgirt Zaferi ile Anadolu’nun kapıları Türklere açılmış ve Anadolu’da ilk Türk beylikleri kurulmaya başlamıştır.',
        keyPoints: ['Anadolu’nun kapılarının Türklere açılması', 'İlk Türk beyliklerinin kurulması']
      }
    ],
    fillBlank: [
      {
        sentence: '1071 Malazgirt Savaşı’nı kazanan Büyük Selçuklu hükümdarı Sultan _____’dır.',
        answer: 'Alparslan',
        wordBank: ['Alparslan', 'Metehan', 'Fatih', 'Yavuz'],
        explanation: 'Malazgirt Zaferi ile Anadolu’nun yurt edinilme süreci hızlanmıştır.'
      }
    ],
    matchingPairs: [
      { left: '1071 Malazgirt', right: 'Anadolu’nun kapılarını Türklere açan zafer' },
      { left: 'Kervansaray', right: 'Tüccarların güvenle konakladığı yapı' },
      { left: 'Miryokefalon', right: 'Anadolu’nun Türk yurdu olduğu kesinleşti' },
      { left: 'Mevlânâ / Yunus Emre', right: 'Sevgi ve hoşgörüyü yayan gönül erleri' }
    ]
  },

  'SB.6.4.1': {
    code: 'SB.6.4.1',
    unit: 'Yaşayan Demokrasimiz',
    topic: 'Yönetimin Karar Alma Süreci',
    title: 'Yönetimin karar alma sürecini etkileyen unsurları çözümleyebilme',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Demokratik bir ülkede karar alma sürecini etkileyen unsurlardan üç tanesini yazınız.',
        sampleAnswer: 'Kamuoyu, medya, sivil toplum kuruluşları (STK) ve siyasi partiler yönetimin karar alma sürecini etkileyebilir.',
        keyPoints: ['Kamuoyu / medya / STK / siyasi partiler']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir konuda halkın genel görüş ve düşüncesine _____ denir.',
        answer: 'kamuoyu',
        wordBank: ['kamuoyu', 'vergi', 'göç', 'tarım'],
        explanation: 'Demokrasilerde kamuoyu kararları etkiler.'
      }
    ],
    matchingPairs: [
      { left: 'Kamuoyu', right: 'Toplumun genel görüşü' },
      { left: 'STK', right: 'TEMA, Kızılay gibi gönüllü kuruluşlar' },
      { left: 'Siyasi partiler', right: 'Halkı yönetimde temsil eden oluşumlar' },
      { left: 'Dilekçe hakkı', right: 'Sorunları resmi makamlara iletmek' }
    ]
  },

  'SB.6.4.2': {
    code: 'SB.6.4.2',
    unit: 'Yaşayan Demokrasimiz',
    topic: 'Temel Hak ve Sorumluluklar',
    title: 'Toplumsal düzenin sürdürülmesinde temel hak ve sorumlulukların önemi',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Anayasamızda güvence altına alınan iki temel hakkımızı ve bunlara karşılık gelen iki sorumluluğumuzu yazınız.',
        sampleAnswer: 'Eğitim hakkı → derslere çalışıp okulu korumak. Sağlık/yaşam hakkı → temizliğe ve kurallara dikkat etmek.',
        keyPoints: ['2 temel hak + ilgili sorumluluk']
      }
    ],
    fillBlank: [
      {
        sentence: 'Özgürlüğümüzün sınırı başkalarının _____ başladığı yerdir.',
        answer: 'özgürlüğünün',
        wordBank: ['özgürlüğünün', 'yaşının', 'evinin', 'mesleğinin'],
        explanation: 'Haklarımızı kullanırken başkalarının haklarına saygı göstermeliyiz.'
      }
    ],
    matchingPairs: [
      { left: 'Eğitim hakkı', right: 'Herkesin okulda öğrenim görme hakkı' },
      { left: 'Özel hayatın gizliliği', right: 'Kişisel alan ve bilgilerin korunması' },
      { left: 'Vergi vermek', right: 'Temel vatandaşlık sorumluluğu' },
      { left: 'Kurallara uymak', right: 'Toplumsal düzeni korur' }
    ]
  },

  'SB.6.4.3': {
    code: 'SB.6.4.3',
    unit: 'Yaşayan Demokrasimiz',
    topic: 'Dijitalleşen Vatandaşlık',
    title: 'Vatandaşlık haklarının kullanımında dijitalleşme ve teknolojinin etkileri',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'e-Devlet uygulamasının vatandaşlara sağladığı iki kolaylığı ve dijital ortamda dikkat edilmesi gereken bir güvenlik kuralını yazınız.',
        sampleAnswer: 'Kolaylıklar: Zamandan tasarruf sağlar, resmi belgelere evden ulaşmayı kolaylaştırır. Güvenlik: Şifrelerimizi kimseyle paylaşmamalı, güçlü şifreler kullanmalıyız.',
        keyPoints: ['2 kolaylık', '1 güvenlik kuralı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Resmi hizmetlerin internet üzerinden hızlıca sunulduğu kapıya _____ denir.',
        answer: 'e-Devlet',
        wordBank: ['e-Devlet', 'e-Posta', 'Oyun', 'Forum'],
        explanation: 'e-Devlet vatandaşlık işlemlerini kolaylaştırır.'
      }
    ],
    matchingPairs: [
      { left: 'e-Devlet', right: 'Dijital kamu hizmetleri platformu' },
      { left: 'Güçlü şifre', right: 'Kişisel verileri korur' },
      { left: 'Dijital ayak izi', right: 'İnternette bıraktığımız veriler' },
      { left: 'Siber güvenlik', right: 'Çevrimiçi ortamda güvenli davranış' }
    ]
  },

  'SB.6.5.1': {
    code: 'SB.6.5.1',
    unit: 'Hayatımızdaki Ekonomi',
    topic: 'Ülkemizin Kaynakları ve Ekonomik Faaliyetler',
    title: 'Ülkemizin kaynakları ile ekonomik faaliyetler arasındaki ilişkiyi çözümleyebilme',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Bir bölgenin yer şekilleri, iklimi ve doğal kaynakları o bölgedeki ekonomik faaliyetleri nasıl etkiler? İki örnek veriniz.',
        sampleAnswer: 'Düz ve verimli ovalarda tarım (ör. Çukurova), deniz kıyısında sıcak iklim olan yerlerde turizm (ör. Antalya), maden yatakları olan yerlerde madencilik (ör. Zonguldak taş kömürü) gelişir.',
        keyPoints: ['2 bölge + doğal özellik + ekonomik faaliyet eşleşmesi']
      }
    ],
    fillBlank: [
      {
        sentence: 'Antalya ve Muğla çevresinde sıcak iklim ve deniz kıyısı sayesinde _____ faaliyeti gelişmiştir.',
        answer: 'turizm',
        wordBank: ['turizm', 'ormancılık', 'balıkçılık', 'kömür'],
        explanation: 'Doğal özellikler ekonomik faaliyetleri doğrudan şekillendirir.'
      }
    ],
    matchingPairs: [
      { left: 'Karadeniz kıyıları', right: 'Çay, fındık ve balıkçılık' },
      { left: 'Akdeniz kıyıları', right: 'Turizm ve seracılık' },
      { left: 'İç Anadolu', right: 'Tahıl tarımı ve küçükbaş hayvancılık' },
      { left: 'Doğu Anadolu', right: 'Büyükbaş hayvancılık' }
    ]
  },

  'SB.6.5.2': {
    code: 'SB.6.5.2',
    unit: 'Hayatımızdaki Ekonomi',
    topic: 'Ekonomik Faaliyetler ve Meslekler',
    title: 'Ekonomik faaliyetler ve meslekler arasındaki ilişki',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'Turizm ve tarım sektörlerinde çalışabilecek ikişer meslek yazınız.',
        sampleAnswer: 'Turizm: Rehber, otel müdürü (veya resepsiyon görevlisi). Tarım: Ziraat mühendisi, çiftçi (veya veteriner).',
        keyPoints: ['Turizm: 2 meslek', 'Tarım: 2 meslek']
      }
    ],
    fillBlank: [
      {
        sentence: 'Turistlere tarihî ve doğal yerleri tanıtan meslek turist _____’dir.',
        answer: 'rehberliği',
        wordBank: ['rehberliği', 'doktorluğu', 'mühendisliği', 'madenciliği'],
        explanation: 'Bölgedeki ekonomik faaliyetler o bölgedeki meslekleri şekillendirir.'
      }
    ],
    matchingPairs: [
      { left: 'Ziraat mühendisi', right: 'Tarım sektörü' },
      { left: 'Turist rehberi', right: 'Turizm sektörü' },
      { left: 'Yazılım mühendisi', right: 'Teknoloji ve hizmet sektörü' },
      { left: 'Tekstil işçisi', right: 'Sanayi sektörü' }
    ]
  },

  'SB.6.5.3': {
    code: 'SB.6.5.3',
    unit: 'Hayatımızdaki Ekonomi',
    topic: 'Yatırım ve Pazarlama Projesi',
    title: 'Tasarladığı bir ürün için yatırım ve pazarlama proje önerisi hazırlayabilme',
    openEnded: [
      {
        styleTag: 'Proje Sorusu',
        prompt: 'Okul veya mahalle için üreteceğiniz faydalı bir ürünü (ör. geri dönüşümlü defter) tanıtırken hangi 3 adımı planlarsınız?',
        sampleAnswer: '1) Maliyet ve sermaye hesabı (ham madde). 2) Hedef kitleyi belirleme (öğrenciler). 3) Tanıtım/pazarlama ve satış fiyatı belirleme.',
        keyPoints: ['Maliyet / üretim', 'Hedef kitle', 'Tanıtım ve pazarlama']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir ürünü kâr amacıyla piyasaya sürmeden önce maliyet ve _____ planlaması yapılır.',
        answer: 'pazarlama',
        wordBank: ['pazarlama', 'uyku', 'oyun', 'tatil'],
        explanation: 'İyi bir girişimci planlı ve araştırarak hareket eder.'
      }
    ],
    matchingPairs: [
      { left: 'Girişimci', right: 'Yeni ürün veya iş fikri üreten kişi' },
      { left: 'Hedef kitle', right: 'Ürünün satılacağı müşteri grubu' },
      { left: 'Sermaye', right: 'Üretim için gereken başlangıç bütçesi' },
      { left: 'Pazarlama', right: 'Ürünü tanıtma ve ulaştırma süreci' }
    ]
  },

  'SB.6.6.1': {
    code: 'SB.6.6.1',
    unit: 'Teknoloji ve Sosyal Bilimler',
    topic: 'Ulaşım, İletişim ve Kültürel Etkileşim',
    title: 'Ulaşım ve iletişim teknolojilerinin kültürel etkileşimdeki rolü',
    openEnded: [
      {
        styleTag: 'Açık Uçlu',
        prompt: 'İnternet ve ulaşım araçlarının gelişmesi kültürler arası etkileşimi nasıl artırmıştır? Bir olumlu ve bir olumsuz örnek yazınız.',
        sampleAnswer: 'Olumlu: Farklı kültürlerin sanatını, yemeklerini ve dillerini tanımamız kolaylaştı. Olumsuz: Kendi kültürümüze ait dil ve geleneklerin yerine yabancı sözcüklerin kullanılması artabilir.',
        keyPoints: ['1 olumlu etki', '1 olumsuz etki']
      }
    ],
    fillBlank: [
      {
        sentence: 'İletişim araçlarının gelişmesi uzak mesafelerdeki kültürler arasında _____ etkileşimi artırmıştır.',
        answer: 'kültürel',
        wordBank: ['kültürel', 'mevsimsel', 'coğrafi', 'sessiz'],
        explanation: 'Teknoloji dünyayı küresel bir köy hâline getirmiştir.'
      }
    ],
    matchingPairs: [
      { left: 'Hızlı tren / uçak', right: 'Ulaşım teknolojisi' },
      { left: 'İnternet / telefon', right: 'İletişim teknolojisi' },
      { left: 'Olumlu etkileşim', right: 'Bilgi ve sanat paylaşımı' },
      { left: 'Dikkat edilecek nokta', right: 'Kendi dilimizi ve kültürümüzü korumak' }
    ]
  }
};

export const SOSYAL_EXAM_PERIODS = [
  {
    id: 'sb-1d1y',
    title: '1. Dönem 1. Yazılı',
    shortTitle: '1.D · 1.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'sb-1d1y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 6, distribution: [{ code: 'SB.6.1.1', count: 2 }, { code: 'SB.6.1.2', count: 1 }, { code: 'SB.6.1.3', count: 2 }, { code: 'SB.6.2.1', count: 1 }] },
      { id: 'sb-1d1y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 8, distribution: [{ code: 'SB.6.1.1', count: 2 }, { code: 'SB.6.1.2', count: 2 }, { code: 'SB.6.1.3', count: 3 }, { code: 'SB.6.2.1', count: 1 }] },
      { id: 'sb-1d1y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 6, distribution: [{ code: 'SB.6.1.1', count: 2 }, { code: 'SB.6.1.2', count: 1 }, { code: 'SB.6.1.3', count: 1 }, { code: 'SB.6.2.1', count: 2 }] },
      { id: 'sb-1d1y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'SB.6.1.1', count: 1 }, { code: 'SB.6.1.2', count: 2 }, { code: 'SB.6.1.3', count: 2 }, { code: 'SB.6.2.1', count: 1 }] },
      { id: 'sb-1d1y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'SB.6.1.1', count: 2 }, { code: 'SB.6.1.2', count: 2 }, { code: 'SB.6.1.3', count: 3 }] }
    ]
  },
  {
    id: 'sb-1d2y',
    title: '1. Dönem 2. Yazılı',
    shortTitle: '1.D · 2.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'sb-1d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 6, distribution: [{ code: 'SB.6.2.1', count: 1 }, { code: 'SB.6.2.2', count: 1 }, { code: 'SB.6.2.3', count: 2 }, { code: 'SB.6.3.1', count: 1 }, { code: 'SB.6.3.2', count: 1 }] },
      { id: 'sb-1d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 7, distribution: [{ code: 'SB.6.1.3', count: 1 }, { code: 'SB.6.2.2', count: 1 }, { code: 'SB.6.2.3', count: 2 }, { code: 'SB.6.3.1', count: 2 }, { code: 'SB.6.3.2', count: 1 }] },
      { id: 'sb-1d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 8, distribution: [{ code: 'SB.6.1.2', count: 1 }, { code: 'SB.6.1.3', count: 1 }, { code: 'SB.6.2.2', count: 1 }, { code: 'SB.6.2.3', count: 2 }, { code: 'SB.6.3.1', count: 2 }, { code: 'SB.6.3.2', count: 1 }] },
      { id: 'sb-1d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'SB.6.2.1', count: 1 }, { code: 'SB.6.2.2', count: 2 }, { code: 'SB.6.2.3', count: 2 }, { code: 'SB.6.3.1', count: 1 }] },
      { id: 'sb-1d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'SB.6.1.3', count: 1 }, { code: 'SB.6.2.2', count: 2 }, { code: 'SB.6.2.3', count: 2 }, { code: 'SB.6.3.1', count: 2 }] },
      { id: 'sb-1d2y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 8, distribution: [{ code: 'SB.6.1.3', count: 1 }, { code: 'SB.6.2.1', count: 1 }, { code: 'SB.6.2.2', count: 2 }, { code: 'SB.6.2.3', count: 1 }, { code: 'SB.6.3.1', count: 2 }, { code: 'SB.6.3.2', count: 1 }] },
      { id: 'sb-1d2y-s7', number: 7, title: 'Senaryo 7', mebTotalQuestions: 8, distribution: [{ code: 'SB.6.1.1', count: 1 }, { code: 'SB.6.2.2', count: 2 }, { code: 'SB.6.2.3', count: 2 }, { code: 'SB.6.3.1', count: 2 }, { code: 'SB.6.3.2', count: 1 }] }
    ]
  },
  {
    id: 'sb-2d1y',
    title: '2. Dönem 1. Yazılı',
    shortTitle: '2.D · 1.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'sb-2d1y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 5, distribution: [{ code: 'SB.6.3.4', count: 2 }, { code: 'SB.6.4.1', count: 1 }, { code: 'SB.6.4.2', count: 2 }] },
      { id: 'sb-2d1y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 6, distribution: [{ code: 'SB.6.3.4', count: 2 }, { code: 'SB.6.4.1', count: 2 }, { code: 'SB.6.4.2', count: 2 }] },
      { id: 'sb-2d1y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 7, distribution: [{ code: 'SB.6.3.4', count: 2 }, { code: 'SB.6.4.1', count: 2 }, { code: 'SB.6.4.2', count: 2 }, { code: 'SB.6.4.3', count: 1 }] },
      { id: 'sb-2d1y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 8, distribution: [{ code: 'SB.6.3.4', count: 2 }, { code: 'SB.6.4.1', count: 2 }, { code: 'SB.6.4.2', count: 3 }, { code: 'SB.6.4.3', count: 1 }] },
      { id: 'sb-2d1y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 9, distribution: [{ code: 'SB.6.3.4', count: 3 }, { code: 'SB.6.4.1', count: 3 }, { code: 'SB.6.4.2', count: 3 }] },
      { id: 'sb-2d1y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 10, distribution: [{ code: 'SB.6.3.4', count: 3 }, { code: 'SB.6.4.1', count: 3 }, { code: 'SB.6.4.2', count: 3 }, { code: 'SB.6.4.3', count: 1 }] }
    ]
  },
  {
    id: 'sb-2d2y',
    title: '2. Dönem 2. Yazılı',
    shortTitle: '2.D · 2.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'sb-2d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 5, distribution: [{ code: 'SB.6.4.3', count: 1 }, { code: 'SB.6.5.1', count: 2 }, { code: 'SB.6.5.2', count: 1 }, { code: 'SB.6.5.3', count: 1 }] },
      { id: 'sb-2d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 6, distribution: [{ code: 'SB.6.4.2', count: 1 }, { code: 'SB.6.4.3', count: 1 }, { code: 'SB.6.5.1', count: 2 }, { code: 'SB.6.5.2', count: 1 }, { code: 'SB.6.5.3', count: 1 }] },
      { id: 'sb-2d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 7, distribution: [{ code: 'SB.6.4.2', count: 1 }, { code: 'SB.6.4.3', count: 1 }, { code: 'SB.6.5.1', count: 2 }, { code: 'SB.6.5.2', count: 2 }, { code: 'SB.6.5.3', count: 1 }] },
      { id: 'sb-2d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 8, distribution: [{ code: 'SB.6.4.1', count: 1 }, { code: 'SB.6.4.2', count: 1 }, { code: 'SB.6.4.3', count: 1 }, { code: 'SB.6.5.1', count: 2 }, { code: 'SB.6.5.2', count: 2 }, { code: 'SB.6.5.3', count: 1 }] },
      { id: 'sb-2d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 9, distribution: [{ code: 'SB.6.3.4', count: 1 }, { code: 'SB.6.4.1', count: 1 }, { code: 'SB.6.4.2', count: 1 }, { code: 'SB.6.4.3', count: 1 }, { code: 'SB.6.5.1', count: 2 }, { code: 'SB.6.5.2', count: 2 }, { code: 'SB.6.5.3', count: 1 }] },
      { id: 'sb-2d2y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 10, distribution: [{ code: 'SB.6.3.4', count: 1 }, { code: 'SB.6.4.1', count: 1 }, { code: 'SB.6.4.2', count: 1 }, { code: 'SB.6.4.3', count: 1 }, { code: 'SB.6.5.1', count: 2 }, { code: 'SB.6.5.2', count: 2 }, { code: 'SB.6.5.3', count: 1 }, { code: 'SB.6.6.1', count: 1 }] }
    ]
  }
];
