// MEB TYMM 6. Sınıf Din Kültürü ve Ahlak Bilgisi (DKAB)
// Öğrenme çıktıları bazlı bol pratik havuzu:
// Her öğrenme çıktısı için açık uçlu, boşluk doldurma ve eşleştirme içerikleri.

export const DKAB_OUTCOME_BANK = {
  '6.1.1': {
    code: 'DKAB.6.1.1',
    unit: 'Peygamber ve İlahi Kitap İnancı',
    topic: 'İnsanlara Rehber: Peygamber',
    title: 'Peygamberlerin insanlara rehber olarak gönderilmesi hakkında bilgi toplayabilme',
    openEnded: [
      {
        prompt: 'Allah (c.c.) insanlara neden peygamberler göndermiştir? Kendi cümlelerinizle en az iki gerekçe yazınız.',
        sampleAnswer: 'Allah (c.c.) insanlara doğru yolu göstermek, kendisini tanıtmak, ibadetlerin nasıl yapılacağını öğretmek ve dünya ile ahiret mutluluğuna ulaşmalarına rehberlik etmek için peygamberler göndermiştir. İnsanlar akıllarıyla birçok şeyi bulabilse de ilahi emirleri ve ahiret hayatını ancak peygamberlerin getirdiği vahiy sayesinde öğrenebilir.',
        keyPoints: [
          'Doğru yolu göstermek ve rehberlik etmek',
          'Allah’ı tanıtmak ve tevhidi öğretmek',
          'İbadetleri ve güzel ahlakı örnek olarak göstermek',
          'İnsanların akıllarıyla tek başına bilemeyeceği konuları (ahiret vb.) açıklamak'
        ]
      },
      {
        prompt: 'Peygamberlerin sahip olduğu beş temel sıfatı (sıdk, emanet, fetanet, ismet, tebliğ) kısaca açıklayınız.',
        sampleAnswer: 'Sıdk doğru sözlü olmak, emanet güvenilir olmak, fetanet akıllı ve zeki olmak, ismet günah işlemekten korunmuş olmak, tebliğ ise Allah’tan aldığı vahyi insanlara eksiksiz olarak ulaştırmak anlamına gelir.',
        keyPoints: [
          'Sıdk: Doğru olmak',
          'Emanet: Güvenilir olmak',
          'Fetanet: Akıllı ve zeki olmak',
          'İsmet: Günahlardan korunmuş olmak',
          'Tebliğ: Vahyi eksiksiz iletmek'
        ]
      },
      {
        prompt: 'Kur’an-ı Kerim’de peygamberlerin de birer insan olduğunun vurgulanmasının sebebi ne olabilir? Açıklayınız.',
        sampleAnswer: 'Peygamberler de bizim gibi yer içer, çalışır, üzülür ve sevinirler. Böylece insanlar "O insan değil, ben onun gibi yapamam" diyemezler. Peygamberlerin örnekliği (üsve-i hasene) bizim günlük hayatımızda uygulayabileceğimiz gerçekçi bir rehber olur.',
        keyPoints: [
          'İnsanlara ulaşılabilir bir örnek (üsve-i hasene) olmaları',
          'İnsanların "biz onların yaptığını yapamayız" mazeretinin olmaması',
          'Günlük yaşamda karşılaşılan zorluklarda sabrı ve doğru davranışı göstermeleri'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Peygamberlerin doğru sözlü ve dürüst olması sıfatına _____ denir.',
        answer: 'sıdk',
        wordBank: ['sıdk', 'emanet', 'fetanet', 'ismet'],
        explanation: 'Sıdk doğruluk demektir; peygamberler asla yalan söylemez.'
      },
      {
        sentence: 'Allah’tan aldığı emir ve yasakları eksiksiz biçimde insanlara duyurmaya _____ denir.',
        answer: 'tebliğ',
        wordBank: ['tebliğ', 'sıdk', 'fetanet', 'emanet'],
        explanation: 'Tebliğ, vahyi hiçbir ekleme ya da eksiltme yapmadan ulaştırmaktır.'
      },
      {
        sentence: 'Peygamberlerin akıllı, zeki ve ileri görüşlü olmalarını ifade eden sıfat _____ sıfatıdır.',
        answer: 'fetanet',
        wordBank: ['fetanet', 'ismet', 'sıdk', 'tebliğ'],
        explanation: 'Fetanet, peygamberlerin üstün akıl ve kavrayış gücüne sahip olmalarını anlatır.'
      },
      {
        sentence: 'Kendisine yeni bir ilahi kitap verilen peygambere _____ de denir.',
        answer: 'resul',
        wordBank: ['resul', 'sahabe', 'mümin', 'melek'],
        explanation: 'Nebi peygamber anlamındadır; yeni kitap ve şeriat getiren elçilere resul denir.'
      }
    ],
    matchingPairs: [
      { left: 'Sıdk', right: 'Doğru sözlü ve dürüst olmak' },
      { left: 'Emanet', right: 'Güvenilir olmak' },
      { left: 'İsmet', right: 'Günah işlemekten korunmuş olmak' },
      { left: 'Fetanet', right: 'Akıllı ve zeki olmak' }
    ]
  },

  '6.1.2': {
    code: 'DKAB.6.1.2',
    unit: 'Peygamber ve İlahi Kitap İnancı',
    topic: 'Peygamberlerin İlettiği Mesaj: Vahiy',
    title: 'Vahyin gönderiliş amacını idrak edebilme',
    openEnded: [
      {
        prompt: 'Vahiy kavramını tanımlayarak vahyi peygamberlere ulaştırmakla görevli meleğin adını yazınız.',
        sampleAnswer: 'Vahiy, Allah’ın (c.c.) emir, yasak, öğüt ve bilgilerini peygamberlerine bildirmesidir. Vahyi Allah’tan alıp peygamberlere ulaştırmakla görevli melek Cebrail (a.s.)’dır.',
        keyPoints: [
          'Allah’ın emir, yasak ve öğütlerini peygamberlere bildirmesi',
          'Vahiy meleğinin Cebrail (a.s.) olması'
        ]
      },
      {
        prompt: 'Tüm peygamberlerin insanlara ilettiği ortak mesajlardan üç tanesini yazınız.',
        sampleAnswer: 'Tüm peygamberler insanları Allah’ın birliğine (tevhid) inanmaya davet etmiştir. Ayrıca yalnızca Allah’a kulluk etmeyi, güzel ahlaklı olmayı, haksızlıktan ve zulümden uzak durmayı, ahiret gününe inanmayı öğütlemişlerdir.',
        keyPoints: [
          'Tevhid inancı (Allah’ın birliği)',
          'Adaletli, dürüst ve merhametli olmak',
          'Ahiret gününe ve hesap bilincine inanmak',
          'Yalnızca Allah’a ibadet etmek'
        ]
      },
      {
        prompt: 'Vahiy gönderilmeseydi insanların hayatında ne gibi eksiklikler veya sorunlar yaşanırdı? Açıklayınız.',
        sampleAnswer: 'İnsanlar Allah’ı doğru biçimde tanımakta ve O’na nasıl ibadet edeceklerini bilmekte zorlanırdı. Ahiret, cennet, cehennem gibi gaybi konularda kesin bilgiye ulaşamaz; iyi ile kötünün ölçüsünde görüş ayrılıklarına ve haksızlıklara düşebilirlerdi.',
        keyPoints: [
          'İbadetlerin nasıl yapılacağının bilinememesi',
          'Ahiret gibi görünmeyen (gaybi) konularda bilgi eksikliği',
          'Doğru ile yanlış konusunda ortak ölçü bulunamaması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Allah’ın emir ve öğütlerini peygamberlere bildirmesine _____ denir.',
        answer: 'vahiy',
        wordBank: ['vahiy', 'kıssa', 'tefsir', 'icma'],
        explanation: 'Vahiy, ilahi bilginin Cebrail (a.s.) aracılığıyla peygamberlere iletilmesidir.'
      },
      {
        sentence: 'Vahyi peygamberlere ulaştırmakla görevli melek _____ (a.s.)’dır.',
        answer: 'Cebrail',
        wordBank: ['Cebrail', 'Mikâil', 'İsrâfil', 'Azrâil'],
        explanation: 'Dört büyük melekten Cebrail (a.s.) vahiy getirmekle görevlidir.'
      },
      {
        sentence: 'Allah’ın tek olduğunu, eşi ve benzeri bulunmadığını kabul etmeye _____ inancı denir.',
        answer: 'tevhid',
        wordBank: ['tevhid', 'tebliğ', 'tevekkül', 'takva'],
        explanation: 'Bütün peygamberlerin temel çağrısı tevhid (Allah’ın birliği) inancıdır.'
      },
      {
        sentence: 'İlahi mesajlarda Allah’ın varlığı ve birliği, ibadetler ve _____ ilkeleri birlikte ele alınır.',
        answer: 'ahlak',
        wordBank: ['ahlak', 'ticaret', 'siyaset', 'sanat'],
        explanation: 'Vahiy insanlara inanç, ibadet ve güzel ahlak konularında rehberlik eder.'
      }
    ],
    matchingPairs: [
      { left: 'Vahiy', right: 'Allah’ın mesajlarını peygamberlere bildirmesi' },
      { left: 'Cebrail (a.s.)', right: 'Vahiy getirmekle görevli büyük melek' },
      { left: 'Tevhid', right: 'Allah’ın bir ve tek olduğuna inanmak' },
      { left: 'Tebliğ', right: 'Alınan vahyi insanlara eksiksiz duyurmak' }
    ]
  },

  '6.1.3': {
    code: 'DKAB.6.1.3',
    unit: 'Peygamber ve İlahi Kitap İnancı',
    topic: 'İlahi Kitaplar',
    title: 'İlahi kitaplarla ilgili bilgileri çözümleyebilme',
    openEnded: [
      {
        prompt: 'Dört büyük ilahi kitabı ve hangi peygamberlere indirildiklerini eşleştirerek yazınız.',
        sampleAnswer: 'Tevrat Hz. Musa’ya (a.s.), Zebur Hz. Davud’a (a.s.), İncil Hz. İsa’ya (a.s.) ve Kur’an-ı Kerim Hz. Muhammed’e (s.a.v.) indirilmiştir.',
        keyPoints: [
          'Tevrat → Hz. Musa',
          'Zebur → Hz. Davud',
          'İncil → Hz. İsa',
          'Kur’an-ı Kerim → Hz. Muhammed'
        ]
      },
      {
        prompt: 'Suhuf nedir? Hangi peygamberlere kaçar sayfa suhuf gönderilmiştir?',
        sampleAnswer: 'Suhuf, Allah’ın (c.c.) dört büyük kitaptan önce bazı peygamberlere gönderdiği daha az sayıdaki vahiyleri içeren sayfalardır. Hz. Âdem’e 10, Hz. Şit’e 50, Hz. İdris’e 30 ve Hz. İbrahim’e 10 sayfa gönderilmiştir.',
        keyPoints: [
          'Az sayıda vahiy içeren ilahi sayfalar olması',
          'Hz. Âdem (10), Hz. Şit (50), Hz. İdris (30), Hz. İbrahim (10)'
        ]
      },
      {
        prompt: 'Kur’an-ı Kerim’i diğer ilahi kitaplardan ayıran en önemli özellikleri yazınız.',
        sampleAnswer: 'Kur’an-ı Kerim son ilahi kitaptır, yalnızca bir topluma değil tüm insanlığa hitap eder, hükmü kıyamete kadar geçerlidir ve Allah’ın koruması altında indirildiği günden bugüne hiçbir değişikliğe uğramadan ulaşmıştır.',
        keyPoints: [
          'Son ilahi kitap olması',
          'Evrensel olması (tüm insanlığa hitap etmesi)',
          'Kıyamete kadar geçerli olması',
          'Hiç değişmeden günümüze ulaşması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Dört büyük ilahi kitaptan önce bazı peygamberlere gönderilen sayfalara _____ denir.',
        answer: 'suhuf',
        wordBank: ['suhuf', 'sure', 'ayet', 'cüz'],
        explanation: 'Suhuf, sayfa anlamına gelen sahifenin çoğuludur.'
      },
      {
        sentence: 'Zebur adlı ilahi kitap Hz. _____ (a.s.)’a indirilmiştir.',
        answer: 'Davud',
        wordBank: ['Davud', 'Musa', 'İsa', 'İbrahim'],
        explanation: 'Zebur, Hz. Davud’a (a.s.) gönderilmiş ilahi kitaptır.'
      },
      {
        sentence: 'Hz. Şit’e (a.s.) toplam _____ sayfa suhuf gönderilmiştir.',
        answer: '50',
        wordBank: ['50', '10', '30', '40'],
        explanation: 'Hz. Âdem’e 10, Hz. Şit’e 50, Hz. İdris’e 30, Hz. İbrahim’e 10 sayfa verilmiştir.'
      },
      {
        sentence: 'Kur’an-ı Kerim’in tüm insanlığa hitap etmesi onun _____ bir kitap olduğunu gösterir.',
        answer: 'evrensel',
        wordBank: ['evrensel', 'yöresel', 'geçici', 'yerel'],
        explanation: 'Kur’an sadece bir kavme değil bütün insanlara kıyamete kadar rehberdir.'
      }
    ],
    matchingPairs: [
      { left: 'Tevrat', right: 'Hz. Musa’ya (a.s.) gönderildi' },
      { left: 'Zebur', right: 'Hz. Davud’a (a.s.) gönderildi' },
      { left: 'İncil', right: 'Hz. İsa’ya (a.s.) gönderildi' },
      { left: 'Kur’an-ı Kerim', right: 'Hz. Muhammed’e (s.a.v.) gönderildi' }
    ]
  },

  '6.1.4': {
    code: 'DKAB.6.1.4',
    unit: 'Peygamber ve İlahi Kitap İnancı',
    topic: 'Bir Sure Öğreniyorum: Felak Suresi',
    title: 'Felak suresini ve bu surenin anlamını okuyarak yorumlayabilme',
    openEnded: [
      {
        prompt: 'Felak suresinin anlamından yola çıkarak hangi kötülüklerden Allah’a (c.c.) sığınıldığını yazınız.',
        sampleAnswer: 'Felak suresinde; yaratılan şeylerin şerrinden, karanlığın çöktüğü gecenin şerrinden, düğümlere üfleyen büyücülerin şerrinden ve kıskançlık (haset) ettiği zaman hasetçinin şerrinden sabahın Rabbi olan Allah’a sığınılır.',
        keyPoints: [
          'Yaratılan şeylerin şerri',
          'Karanlığın çöktüğü gecenin şerri',
          'Düğümlere üfleyenlerin şerri',
          'Haset (kıskançlık) edenin şerri'
        ]
      },
      {
        prompt: 'Felak ve Nâs surelerine birlikte ne ad verilir ve bu iki sure bize nasıl bir güven duygusu kazandırır?',
        sampleAnswer: 'Felak ve Nâs surelerine birlikte "Muavvizeteyn" (iki sığınılan / koruyucu sure) denir. Bu sureler insana korku, kaygı veya kıskançlık gibi olumsuz durumlarla karşılaştığında batıl inançlara değil yalnızca Yüce Allah’a sığınıp güvenmesi gerektiğini öğretir.',
        keyPoints: [
          'Muavvizeteyn (iki koruyucu/sığınılan sure) denilmesi',
          'Yalnızca Allah’a sığınma ve güvenme bilinci',
          'Batıl inançlardan uzak durmayı öğretmesi'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Felak kelimesi sözlükte "_____ aydınlığı" anlamına gelir.',
        answer: 'sabah',
        wordBank: ['sabah', 'gece', 'öğle', 'akşam'],
        explanation: 'Felak suresi "De ki: Sabahın Rabbine sığınırım" ayetiyle başlar.'
      },
      {
        sentence: 'Felak ve Nâs surelerine birlikte _____ denir.',
        answer: 'Muavvizeteyn',
        wordBank: ['Muavvizeteyn', 'Suhuf', 'Kıssa', 'Mevlit'],
        explanation: 'Muavvizeteyn "iki koruyucu / iki sığınılan sure" demektir.'
      },
      {
        sentence: 'Felak suresi Kur’an-ı Kerim’in 113. suresidir ve _____ ayetten oluşur.',
        answer: '5',
        wordBank: ['5', '3', '7', '10'],
        explanation: 'Felak suresi 5 kısa ve anlamlı ayetten oluşmaktadır.'
      }
    ],
    matchingPairs: [
      { left: 'Felak', right: 'Sabah aydınlığı' },
      { left: 'Haset', right: 'Başkasının iyiliğini kıskanmak' },
      { left: 'Muavvizeteyn', right: 'Felak ve Nâs surelerinin ortak adı' },
      { left: 'Şer', right: 'Kötülük, zarar veren durum' }
    ]
  },

  '6.2.1': {
    code: 'DKAB.6.2.1',
    unit: 'Ramazan ve Oruç',
    topic: 'Oruç ve Kur’an Ayı Ramazan',
    title: 'Ramazan ayının oruç ve Kur’an ayı olduğunu çözümleyebilme',
    openEnded: [
      {
        prompt: 'Ramazan ayının hem "oruç ayı" hem de "Kur’an ayı" olarak anılmasının sebeplerini açıklayınız.',
        sampleAnswer: 'Ramazan ayı, akıllı, ergen ve sağlığı yerinde olan Müslümanlara oruç ibadetinin farz kılındığı aydır. Aynı zamanda Kur’an-ı Kerim bu ayın içinde bulunan Kadir Gecesi’nde indirilmeye başlandığı için Ramazan "Kur’an ayı" olarak da anılır ve bu ayda mukabele geleneğiyle Kur’an okunur.',
        keyPoints: [
          'Farz olan oruç ibadetinin bu ayda tutulması',
          'Kur’an-ı Kerim’in bu ayda indirilmeye başlanması',
          'Kadir Gecesi’nin bu ayın içinde yer alması'
        ]
      },
      {
        prompt: 'Mukabele geleneği nedir ve nasıl ortaya çıkmıştır? Kısaca yazınız.',
        sampleAnswer: 'Mukabele, bir kişinin Kur’an-ı Kerim’i yüksek sesle okuyup diğerlerinin onu takip etmesi veya karşılıklı okumasıdır. Cebrail (a.s.) ile Hz. Muhammed’in (s.a.v.) her Ramazan ayında Kur’an’ı karşılıklı okuyarak gözden geçirmelerine dayanır.',
        keyPoints: [
          'Bir kişinin okuyup diğerlerinin takip etmesi',
          'Cebrail (a.s.) ile Hz. Muhammed’in (s.a.v.) karşılıklı okumasına dayanması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Kur’an-ı Kerim’in indirilmeye başlandığı, bin aydan daha hayırlı gece _____ Gecesi’dir.',
        answer: 'Kadir',
        wordBank: ['Kadir', 'Regaib', 'Miraç', 'Berat'],
        explanation: 'Kadir suresinde Kadir Gecesi’nin bin aydan daha hayırlı olduğu bildirilir.'
      },
      {
        sentence: 'Ramazan ayında Kur’an’ın karşılıklı okunup takip edilmesi geleneğine _____ denir.',
        answer: 'mukabele',
        wordBank: ['mukabele', 'teravih', 'fitre', 'mahya'],
        explanation: 'Mukabele, Cebrail (a.s.) ile Peygamberimizin sünnetine dayanır.'
      },
      {
        sentence: 'Ramazan gecelerinde yatsı namazından sonra kılınan sünnet namaza _____ denir.',
        answer: 'teravih',
        wordBank: ['teravih', 'vitir', 'cuma', 'bayram'],
        explanation: 'Teravih namazı Ramazan ayına özgü bir sünnet namazdır.'
      }
    ],
    matchingPairs: [
      { left: 'Kadir Gecesi', right: 'Kur’an’ın indirilmeye başlandığı mübarek gece' },
      { left: 'Mukabele', right: 'Kur’an’ın karşılıklı okunup takip edilmesi' },
      { left: 'Teravih', right: 'Ramazan gecelerinde kılınan sünnet namaz' },
      { left: 'Mahya', right: 'Minareler arasına asılan ışıklı yazı' }
    ]
  },

  '6.2.2': {
    code: 'DKAB.6.2.2',
    unit: 'Ramazan ve Oruç',
    topic: 'Oruç İbadeti',
    title: 'Oruç ibadeti hakkında bilgi toplayabilme',
    openEnded: [
      {
        prompt: 'Oruç ibadetinin kimlere farz olduğunu ve hangi vakitler arasında tutulduğunu yazınız.',
        sampleAnswer: 'Ramazan orucu; akıllı, ergenlik çağına girmiş ve sağlığı elveren her Müslümana farzdır. İmsak vaktinin girmesiyle başlar, akşam ezanının okunup iftar vaktinin girmesiyle sona erer.',
        keyPoints: [
          'Akıllı, ergen ve sağlığı yerinde Müslümanlara farz olması',
          'İmsak vaktinde başlayıp iftar vaktinde bitmesi'
        ]
      },
      {
        prompt: 'Sahur, imsak, iftar ve fitre kavramlarını kısaca tanımlayınız.',
        sampleAnswer: 'Sahur, imsaktan önce yenilen yemektir. İmsak, orucun başladığı vakittir. İftar, akşam ezanıyla orucun açıldığı zamandır. Fitre ise Ramazan’da bayram namazından önce ihtiyaç sahiplerine verilen vacip sadakadır.',
        keyPoints: [
          'Sahur: imsaktan önceki yemek',
          'İmsak: orucun başlama vakti',
          'İftar: orucun açılma vakti',
          'Fitre: bayram öncesi verilen vacip sadaka'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Orucun başladığı ve yeme içmenin bırakıldığı vakte _____ denir.',
        answer: 'imsak',
        wordBank: ['imsak', 'iftar', 'sahur', 'kuşluk'],
        explanation: 'İmsak vakti girince oruç başlar ve sabah namazı vakti girer.'
      },
      {
        sentence: 'Ramazan’da bayram namazından önce ihtiyaç sahiplerine verilen vacip sadakaya _____ denir.',
        answer: 'fitre',
        wordBank: ['fitre', 'kefaret', 'kurban', 'fidye'],
        explanation: 'Fitre (sadaka-i fıtır) bir kişinin bir günlük normal yiyecek ihtiyacı kadardır.'
      },
      {
        sentence: 'Oruç tutmak için imsak vaktinden önce kalkılıp yenilen yemeğe _____ denir.',
        answer: 'sahur',
        wordBank: ['sahur', 'iftar', 'ziyafet', 'lokma'],
        explanation: 'Peygamberimiz "Sahura kalkın, çünkü sahurda bereket vardır" buyurmuştur.'
      }
    ],
    matchingPairs: [
      { left: 'Sahur', right: 'İmsaktan önce yenilen bereketli yemek' },
      { left: 'İmsak', right: 'Orucun başladığı vakit' },
      { left: 'İftar', right: 'Akşam ezanıyla orucun açılması' },
      { left: 'Fitre', right: 'Bayramdan önce verilen vacip sadaka' }
    ]
  },

  '6.2.3': {
    code: 'DKAB.6.2.3',
    unit: 'Ramazan ve Oruç',
    topic: 'Orucun İnsana Kazandırdıkları',
    title: 'Orucun insana kazandırdıkları konusunda analitik düşünebilme',
    openEnded: [
      {
        prompt: 'Oruç ibadetinin bireye ve topluma kazandırdığı olumlu değerlerden dört tanesini yazınız.',
        sampleAnswer: 'Oruç bireye sabırlı olmayı, iradesini kontrol etmeyi, elindeki nimetlerin kıymetini bilip şükretmeyi öğretir. Toplumsal açıdan ise ihtiyaç sahiplerinin hâlini anlamayı (empati), yardımlaşma, paylaşma ve kardeşlik duygularını güçlendirir.',
        keyPoints: [
          'Sabır ve irade eğitimi',
          'Nimetlerin değerini bilme ve şükür',
          'İhtiyaç sahiplerini anlama (empati)',
          'Paylaşma, yardımlaşma ve dayanışma'
        ]
      },
      {
        prompt: '"Oruç sadece mideye tutturulan bir ibadet değildir" sözünü günlük hayattan örneklerle açıklayınız.',
        sampleAnswer: 'Oruç tutan kişi yalnızca yeme ve içmeden değil; yalan söylemekten, gıybet etmekten, kalp kırmaktan ve kötü sözlerden de uzak durmalıdır. Gözünü, dilini ve davranışlarını kontrol ederek ahlakını güzelleştirir.',
        keyPoints: [
          'Yalan, gıybet ve kaba sözden uzak durmak',
          'Öfkeyi kontrol edip nazik davranmak',
          'Sadece aç kalmak değil ahlaki olgunluğa ulaşmak'
        ]
      },
      {
        prompt: 'Oruç ibadeti yardımlaşma ve empati duygularını nasıl geliştirir?',
        sampleAnswer: 'Gün boyu açlık ve susuzluk yaşayan insan, yoksul ve ihtiyaç sahibi kimselerin neler hissettiğini doğrudan deneyimleyerek anlar. Bu empati duygusu insanı fitre vermeye, iftar sofralarını paylaşmaya ve çevresine yardım etmeye yöneltir.',
        keyPoints: [
          'Açlık ve susuzluğu deneyimleyerek yoksulları anlama',
          'Paylaşma ve sadaka verme isteğinin artması',
          'Toplumsal dayanışmanın güçlenmesi'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Oruç tutan insan açlık ve susuzluğu tadarak ihtiyaç sahipleriyle _____ kurar.',
        answer: 'empati',
        wordBank: ['empati', 'rekabet', 'kibir', 'tartışma'],
        explanation: 'Empati, kendimizi başkalarının yerine koyarak onların duygularını anlamaktır.'
      },
      {
        sentence: 'İstek ve arzularımızı kontrol edebilme gücüne _____ denir; oruç bu gücü artırır.',
        answer: 'irade',
        wordBank: ['irade', 'unutkanlık', 'tembellik', 'acele'],
        explanation: 'Oruç, insanın kendi iradesine hâkim olmasını ve sabrı öğretir.'
      },
      {
        sentence: 'Sahip olduğumuz nimetlerin kıymetini bilip Allah’a teşekkür etmeye _____ denir.',
        answer: 'şükür',
        wordBank: ['şükür', 'haset', 'israf', 'gıybet'],
        explanation: 'Oruç, suyun ve ekmeğin değerini hatırlatarak şükür bilincini güçlendirir.'
      }
    ],
    matchingPairs: [
      { left: 'Sabır', right: 'Zorluklar karşısında dayanıklı olmak' },
      { left: 'İrade', right: 'Kendi isteklerini kontrol edebilmek' },
      { left: 'Empati', right: 'İhtiyaç sahiplerinin hâlini anlayabilmek' },
      { left: 'Şükür', right: 'Verilen nimetler için Allah’a teşekkür etmek' }
    ]
  },

  '6.2.4': {
    code: 'DKAB.6.2.4',
    unit: 'Ramazan ve Oruç',
    topic: 'Bir Dua Öğreniyorum: İftar Duası',
    title: 'İftar duasını ve bu duanın anlamını okuyarak yorumlayabilme',
    openEnded: [
      {
        prompt: 'İftar duasının anlamını yazarak bu duada Allah’a (c.c.) hangi duyguların ifade edildiğini açıklayınız.',
        sampleAnswer: 'İftar duası: "Allah’ım! Senin rızan için oruç tuttum, sana inandım, sana güvendim ve senin rızkınla orucumu açtım." Bu duada ibadette samimiyet (ihlas), Allah’a iman, güven (tevekkül) ve nimetler için şükür duyguları ifade edilir.',
        keyPoints: [
          'Allah’ın rızası için oruç tutmak (ihlas)',
          'İman ve güven (tevekkül)',
          'Verilen rızık için şükür'
        ]
      },
      {
        prompt: 'Oruç açarken yalnızca kendi ihtiyacımızı değil başkalarını da düşünmek nasıl bir ahlaki davranıştır?',
        sampleAnswer: 'İftar sofrasında dua ederken ailemiz, milletimiz ve tüm ihtiyaç sahipleri için iyilik ve bolluk dilemek; paylaşımcı, merhametli ve duyarlı bir Müslümanın göstergesidir.',
        keyPoints: [
          'Dua ederken başkalarını da anmak',
          'Şükür ve paylaşma bilinci'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'İftar duasında "Senin rızan için oruç tuttum" ifadesi ibadette _____ (samimiyet) vurgusudur.',
        answer: 'ihlas',
        wordBank: ['ihlas', 'gösteriş', 'israf', 'kibir'],
        explanation: 'İhlas, bir ibadeti yalnızca Allah’ın rızasını kazanmak için yapmaktır.'
      },
      {
        sentence: 'İftar duasında "Sana _____ ve senin rızkınla orucumu açtım" denilerek şükredilir.',
        answer: 'güvendim',
        wordBank: ['güvendim', 'kızdım', 'unuttum', 'kaçırdım'],
        explanation: 'Allah’a dayanıp güvenmeye tevekkül denir.'
      },
      {
        sentence: 'Akşam ezanıyla orucun hurma veya _____ ile açılması Peygamberimizin sünnetidir.',
        answer: 'su',
        wordBank: ['su', 'çay', 'kahve', 'meyve'],
        explanation: 'Orucu hurma veya su ile açmak güzel bir sünnettir.'
      }
    ],
    matchingPairs: [
      { left: 'Rızan için', right: 'Yalnızca Allah’ın hoşnutluğunu isteyerek' },
      { left: 'Sana güvendim', right: 'Tevekkül etmek' },
      { left: 'Senin rızkınla', right: 'Nimeti verenin Allah olduğunu bilmek' },
      { left: 'İhlas', right: 'İbadeti gösterişten uzak, samimi yapmak' }
    ]
  },

  '6.3.1': {
    code: 'DKAB.6.3.1',
    unit: 'Ahlaki Davranışlar',
    topic: 'Doğru Sözlü Olmak',
    title: 'Doğru sözlü olmayı kendi hayatına yansıtabilme',
    openEnded: [
      {
        prompt: 'Doğru sözlü olmanın (dürüstlüğün) arkadaşlık ilişkilerine ve topluma sağladığı faydaları yazınız.',
        sampleAnswer: 'Doğru sözlü insanlar çevrelerinde güven uyandırır; arkadaşlıklar sağlam ve kalıcı olur. Toplumda yalan ve hile azaldığında huzur, adalet ve kardeşlik ortamı güçlenir.',
        keyPoints: [
          'Güvenilir ilişkiler kurulması',
          'Toplumsal huzur ve adaletin güçlenmesi',
          'Kişinin özsaygısının korunması'
        ]
      },
      {
        prompt: 'Bir öğrenci okulda ve günlük hayatında dürüst olduğunu hangi davranışlarla gösterir? Üç örnek veriniz.',
        sampleAnswer: 'Sınavlarda kopya çekmemek, hata yaptığında gerçeği söyleyip sorumluluk almak, bulduğu bir eşyayı sahibine veya öğretmene teslim etmek ve verdiği sözleri tutmak dürüstlük örnekleridir.',
        keyPoints: [
          'Sınavda kopya çekmemek',
          'Hatasını kabul edip yalan söylememek',
          'Emanete ve sözüne sahip çıkmak'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Hz. Muhammed (s.a.v.) dürüstlüğü sebebiyle toplumda "_____" olarak anılmıştır.',
        answer: 'el-Emîn',
        wordBank: ['el-Emîn', 'el-Kerîm', 'el-Azîm', 'es-Sâlim'],
        explanation: 'el-Emîn, "güvenilir kişi" anlamına gelir.'
      },
      {
        sentence: 'İslam ahlakında söz, iş ve niyette doğru olmaya _____ denir.',
        answer: 'sıdk',
        wordBank: ['sıdk', 'riya', 'israf', 'haset'],
        explanation: 'Sıdk, doğruluğun ve dürüstlüğün Kur’an ve ahlak dilindeki adıdır.'
      },
      {
        sentence: 'Sınavda kopya çekmemek ve alışverişte hile yapmamak _____ davranışına örnektir.',
        answer: 'dürüstlük',
        wordBank: ['dürüstlük', 'bencillik', 'gösteriş', 'tembellik'],
        explanation: 'Dürüstlük hem sözde hem davranışta doğru olmaktır.'
      }
    ],
    matchingPairs: [
      { left: 'Doğruluk (Sıdk)', right: 'Yalandan ve hileden uzak olmak' },
      { left: 'el-Emîn', right: 'Güvenilir kimse' },
      { left: 'Emanet', right: 'Korunmak üzere bırakılan değer' },
      { left: 'Sözünde durmak', right: 'Verilen vaadi yerine getirmek' }
    ]
  },

  '6.3.2': {
    code: 'DKAB.6.3.2',
    unit: 'Ahlaki Davranışlar',
    topic: 'Merhametli Olmak',
    title: 'Merhametli olmayı yorumlayabilme',
    openEnded: [
      {
        prompt: 'Merhamet kavramını tanımlayarak sadece insanlara değil tüm canlılara merhametli olmanın örneklerini yazınız.',
        sampleAnswer: 'Merhamet, canlılara karşı şefkat duymak, nazik davranmak ve onların sıkıntılarını gidermeye çalışmaktır. Yaşlılara yardım etmek, sokak hayvanlarına su ve mama vermek, bitkileri koruyup zarar vermemek merhametin güzel örnekleridir.',
        keyPoints: [
          'Şefkat ve incelik duygusu',
          'İnsanlara (yaşlı, hasta, çocuk) destek olmak',
          'Hayvanlara ve doğaya zarar vermeyip korumak'
        ]
      },
      {
        prompt: 'Peygamberimizin "Merhamet etmeyene merhamet olunmaz" hadisini günlük yaşamımız açısından yorumlayınız.',
        sampleAnswer: 'Başkalarının hatalarını affeden, zayıflara yardım eden ve çevresine şefkat gösteren kişi hem insanların sevgisini hem de Allah’ın rahmetini kazanır. Katı kalpli ve acımasız davranan kişi ise benzer bir karşılık göremez.',
        keyPoints: [
          'Merhametin karşılıklı bir değer olması',
          'Şefkat gösteren kişinin Allah’ın rahmetine ulaşması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Canlılara karşı şefkat göstermek ve sıkıntılarını gidermeye çalışmak _____ duygusudur.',
        answer: 'merhamet',
        wordBank: ['merhamet', 'kıskançlık', 'kibir', 'öfke'],
        explanation: 'Merhamet, İslam ahlakının en temel inceliklerindendir.'
      },
      {
        sentence: 'Peygamberimiz "Merhamet etmeyene _____ olunmaz" buyurmuştur.',
        answer: 'merhamet',
        wordBank: ['merhamet', 'teşekkür', 'hitap', 'davet'],
        explanation: 'Bu hadis tüm canlılara şefkatli olmamızı öğütler.'
      },
      {
        sentence: 'Sıcak yaz günlerinde sokak hayvanları için kapı önüne _____ bırakmak merhamettir.',
        answer: 'su',
        wordBank: ['su', 'çöp', 'taş', 'gürültü'],
        explanation: 'Merhamet yalnızca insanlara değil hayvanlara ve doğaya da yöneliktir.'
      }
    ],
    matchingPairs: [
      { left: 'Merhamet', right: 'Şefkat duyup sıkıntı gidermeye çalışmak' },
      { left: 'Yardımlaşma', right: 'İmkânları ihtiyaç sahipleriyle paylaşmak' },
      { left: 'Hoşgörü', right: 'Farklılıklara anlayışla yaklaşmak' },
      { left: 'Güler yüz', right: 'İletişimde sıcaklık ve iyilik göstergesi' }
    ]
  },

  '6.3.3': {
    code: 'DKAB.6.3.3',
    unit: 'Ahlaki Davranışlar',
    topic: 'Adap ve Nezaket Kurallarına Uymak',
    title: 'Adap ve nezaket kurallarını özetleyebilme',
    openEnded: [
      {
        prompt: 'Adap ve nezaket kurallarına uymak toplum hayatında neden önemlidir? Üç örnek vererek açıklayınız.',
        sampleAnswer: 'Adap ve nezaket kuralları insanlar arasında saygı, sevgi ve huzur ortamı oluşturur. Selamlaşmak, konuşanın sözünü kesmeden dinlemek ve yemekten önce besmele çekip israf etmemek bu kurallara örnektir.',
        keyPoints: [
          'Saygı ve huzurlu iletişim sağlaması',
          'Selamlaşma, dinleme ve sofra adabından örnekler'
        ]
      },
      {
        prompt: 'Konuşma ve iletişim adabına uygun dört davranışı maddeler hâlinde yazınız.',
        sampleAnswer: '1) Karşıdaki kişinin sözünü kesmeden dinlemek. 2) Alçak ve nazik bir ses tonuyla konuşmak. 3) "Teşekkür ederim", "Lütfen", "Özür dilerim" gibi nezaket ifadelerini kullanmak. 4) Kırıcı ve alaycı sözlerden uzak durmak.',
        keyPoints: [
          'Söz kesmeden dinlemek',
          'Nazik ses tonu ve güzel söz',
          'Teşekkür, lütfen ve özür ifadeleri',
          'Alay ve kırıcı sözlerden kaçınmak'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'İnsanlar arasında sevgi, güven ve barış ortamı oluşturan ilk nezaket davranışı _____.',
        answer: 'selamlaşmaktır',
        wordBank: ['selamlaşmaktır', 'tartışmaktır', 'susmaktır', 'kaçmaktır'],
        explanation: 'Selamlaşmak karşılıklı saygıyı ve iyi dileği ifade eder.'
      },
      {
        sentence: 'Sofra adabında yemeğe _____ çekerek başlanır ve asla israf edilmez.',
        answer: 'besmele',
        wordBank: ['besmele', 'dua', 'şikâyet', 'acele'],
        explanation: 'Besmele ile başlayıp şükürle bitirmek sofra adabındandır.'
      },
      {
        sentence: 'Biri konuşurken onun _____ kesmeden dikkatle dinlemek nezaket kuralıdır.',
        answer: 'sözünü',
        wordBank: ['sözünü', 'çantasını', 'kalemini', 'ışığını'],
        explanation: 'Dinleme adabı karşımızdakine değer verdiğimizi gösterir.'
      }
    ],
    matchingPairs: [
      { left: 'Selamlaşma adabı', right: 'Karşılaşana iyi dilek ve barış sunmak' },
      { left: 'Sofra adabı', right: 'Besmele ile başlayıp israftan kaçınmak' },
      { left: 'Konuşma adabı', right: 'Kırıcı sözlerden uzak durup nazik olmak' },
      { left: 'Misafirlik adabı', right: 'İzin isteyerek girmek ve rahatsızlık vermemek' }
    ]
  },

  '6.3.4': {
    code: 'DKAB.6.3.4',
    unit: 'Ahlaki Davranışlar',
    topic: 'Vatanımızı Sevmek',
    title: 'Vatanını sevmenin önemi hakkında çıkarım yapabilme',
    openEnded: [
      {
        prompt: 'Bir öğrencinin vatanını sevdiğini günlük hayatındaki hangi davranışlarıyla gösterebileceğini yazınız.',
        sampleAnswer: 'Derslerine iyi çalışıp kendini geliştirmek, çevreyi ve ortak kullanım alanlarını temiz tutmak, kurallara uymak, enerji ve su tasarrufu yapmak ve ülkesinin değerlerine sahip çıkmak vatan sevgisinin somut göstergeleridir.',
        keyPoints: [
          'Çalışkan ve sorumluluk sahibi olmak',
          'Çevreyi, okulu ve ortak alanları korumak',
          'Tasarruflu olmak ve kurallara uymak'
        ]
      },
      {
        prompt: 'Şehit ve gazi kavramlarını tanımlayarak onlara karşı sorumluluklarımızı belirtiniz.',
        sampleAnswer: 'Allah yolunda ve vatan savunmasında canını feda edenlere şehit, bu mücadeleden sağ olarak dönenlere ise gazi denir. Onların emanetine sahip çıkmak, değerlerimizi korumak, onları saygı ve dua ile anmak hepimizin sorumluluğudur.',
        keyPoints: [
          'Şehit ve gazinin doğru tanımı',
          'Vatanın birliğini korumak ve çalışmak',
          'Saygı, minnet ve dua ile anmak'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Vatan ve millet savunmasında canını feda eden kimseye _____ denir.',
        answer: 'şehit',
        wordBank: ['şehit', 'gazi', 'yolcu', 'komşu'],
        explanation: 'Şehitlik dinimizde ve kültürümüzde çok yüce bir makamdır.'
      },
      {
        sentence: 'Vatan savunmasına katılıp sağ olarak dönen kahramana _____ denir.',
        answer: 'gazi',
        wordBank: ['gazi', 'şehit', 'misafir', 'tüccar'],
        explanation: 'Gazilerimize her zaman saygı ve minnet göstermeliyiz.'
      },
      {
        sentence: 'Suyu ve elektriği boşa harcamamak da bir _____ sevgisi göstergesidir.',
        answer: 'vatan',
        wordBank: ['vatan', 'tatil', 'oyun', 'giysi'],
        explanation: 'Ülke kaynaklarını korumak vatanseverliğin bir parçasıdır.'
      }
    ],
    matchingPairs: [
      { left: 'Vatan', right: 'Bir milletin üzerinde özgürce yaşadığı topraklar' },
      { left: 'Şehit', right: 'Vatan ve inanç uğruna canını veren' },
      { left: 'Gazi', right: 'Vatan savunmasından sağ dönen kahraman' },
      { left: 'Sorumluluk', right: 'Görevlerini en iyi şekilde yerine getirmek' }
    ]
  },

  '6.3.5': {
    code: 'DKAB.6.3.5',
    unit: 'Ahlaki Davranışlar',
    topic: 'Bir Dua Öğreniyorum: Kunut Duaları',
    title: 'Kunut dualarını ve bu duaların anlamlarını okuyarak yorumlayabilme',
    openEnded: [
      {
        prompt: 'Kunut duaları hangi namazda ve nasıl okunur? Bu duaların ana mesajını açıklayınız.',
        sampleAnswer: 'Kunut duaları vitir namazının üçüncü rekâtında rükûya gitmeden önce tekbir alınarak okunur. Bu dualarda Allah’tan yardım, bağışlanma ve doğru yol (hidayet) dilenir; yalnızca Allah’a kulluk edilip O’na güvenildiği ifade edilir.',
        keyPoints: [
          'Vitir namazının son (3.) rekâtında okunması',
          'Yardım, bağışlanma ve hidayet dilemek',
          'Yalnızca Allah’a kulluk ve güven'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Kunut duaları _____ namazının üçüncü rekâtında okunur.',
        answer: 'vitir',
        wordBank: ['vitir', 'sabah', 'öğle', 'cuma'],
        explanation: 'Kunut duaları yatsıdan sonra kılınan vitir namazında okunur.'
      },
      {
        sentence: 'Kunut dualarında Allah’tan yardım, bağışlanma ve doğru yol (_____) istenir.',
        answer: 'hidayet',
        wordBank: ['hidayet', 'servet', 'şöhret', 'zafer'],
        explanation: 'Hidayet, doğru yolu bulmak ve o yolda yürümektir.'
      }
    ],
    matchingPairs: [
      { left: 'Kunut Duaları', right: 'Vitir namazının 3. rekâtında okunan dualar' },
      { left: 'Hidayet', right: 'Doğru yolu bulmak' },
      { left: 'Mağfiret', right: 'Günahların bağışlanmasını istemek' },
      { left: 'Nestaînüke', right: 'Senden yardım isteriz' }
    ]
  },

  '6.4.1': {
    code: 'DKAB.6.4.1',
    unit: 'Peygamberliğinden Önce Hz. Muhammed',
    topic: 'Hz. Muhammed’in (s.a.v.) Doğduğu Çevre',
    title: 'Hz. Muhammed’in (s.a.v.) doğduğu çevreyi tarihsel bağlamda değerlendirebilme',
    openEnded: [
      {
        prompt: 'İslam öncesi Arap Yarımadası’na neden "Cahiliye Dönemi" denmiştir? Bu dönemin olumsuz ve olumlu özelliklerinden örnekler veriniz.',
        sampleAnswer: 'Putperestlik, adaletsizlik, kabile kavgaları, kölelik ve kız çocuklarına değer verilmemesi gibi yanlış anlayışlar yaygın olduğu için bu döneme Cahiliye Dönemi denmiştir. Ancak misafirperverlik, şiire ve güzel konuşmaya değer verme, sözünde durma gibi olumlu kültürel özellikleri de vardı.',
        keyPoints: [
          'Olumsuz: putperestlik, haksızlık, kabile kavgaları, kölelik',
          'Olumlu: misafirperverlik, şiir ve hitabet, cömertlik'
        ]
      },
      {
        prompt: 'Cahiliye Dönemi’nde putlara tapmayıp Hz. İbrahim’in (a.s.) tevhid inancını koruyan kişilere ne ad verilirdi? Kâbe’nin o dönemdeki önemi neydi?',
        sampleAnswer: 'Putlara tapmayıp Allah’ın birliğine inananlara "hanif" denirdi. Kâbe, Hz. İbrahim ve Hz. İsmail tarafından inşa edilmiş kutsal mabet olup Mekke’nin inanç ve ticaret merkezi olması sebebiyle büyük önem taşıyordu.',
        keyPoints: [
          'Hanif kavramının açıklaması',
          'Kâbe’nin Hz. İbrahim ve Hz. İsmail tarafından inşa edilmesi',
          'Mekke’nin dini ve ticari merkezi olması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'İslam’dan önceki döneme putperestlik ve adaletsizlik yaygın olduğu için _____ Dönemi denir.',
        answer: 'Cahiliye',
        wordBank: ['Cahiliye', 'Asr-ı Saadet', 'Medine', 'Barış'],
        explanation: 'Cahiliye, bilgi eksikliğinden ziyade ahlaki ve inançsal sapmayı anlatır.'
      },
      {
        sentence: 'İslam öncesinde putlara tapmayıp tek Allah’a inananlara _____ denirdi.',
        answer: 'hanif',
        wordBank: ['hanif', 'ensar', 'muhacir', 'kâtip'],
        explanation: 'Hanifler Hz. İbrahim’in tevhid inancını sürdüren kimselerdi.'
      },
      {
        sentence: 'Kâbe, Hz. _____ (a.s.) ve oğlu Hz. İsmail (a.s.) tarafından inşa edilmiştir.',
        answer: 'İbrahim',
        wordBank: ['İbrahim', 'Davud', 'Musa', 'Nuh'],
        explanation: 'Kâbe yeryüzünde Allah’a ibadet için kurulan ilk mabettir.'
      }
    ],
    matchingPairs: [
      { left: 'Cahiliye Dönemi', right: 'İslam öncesi Arap toplumunun dönemi' },
      { left: 'Hanif', right: 'Putlara tapmayıp tek Allah’a inanan' },
      { left: 'Kâbe', right: 'Hz. İbrahim’in inşa ettiği kutsal mabet' },
      { left: 'Kureyş', right: 'Hz. Muhammed’in mensup olduğu kabile' }
    ]
  },

  '6.4.2': {
    code: 'DKAB.6.4.2',
    unit: 'Peygamberliğinden Önce Hz. Muhammed',
    topic: 'Hz. Muhammed’in (s.a.v.) Ailesi ve Çocukluğu',
    title: 'Hz. Muhammed’in (s.a.v.) çocukluk yılları hakkında verilen bilgileri yorumlayabilme',
    openEnded: [
      {
        prompt: 'Hz. Muhammed’in (s.a.v.) doğduğu yılı, anne-babasını ve çocukluğunda ona bakan büyüklerini sırasıyla yazınız.',
        sampleAnswer: 'Hz. Muhammed (s.a.v.) 571 yılında Mekke’de doğdu. Babası Abdullah, annesi Âmine’dir. Sütannesi Halime’nin yanında yaklaşık dört yıl kaldı. Dedesi Abdülmuttalib ve onun vefatından sonra amcası Ebû Tâlib tarafından büyütüldü.',
        keyPoints: [
          '571 yılı, Mekke',
          'Baba: Abdullah, Anne: Âmine',
          'Sütanne: Halime',
          'Dede: Abdülmuttalib, Amca: Ebû Tâlib'
        ]
      },
      {
        prompt: 'Küçük yaşta hem yetim hem öksüz kalmak Hz. Muhammed’in (s.a.v.) kişiliğine ve merhametine nasıl yansımış olabilir?',
        sampleAnswer: 'Zorlukları erken yaşta yaşamak O’nu sabırlı, güçlü ve empati sahibi bir insan yapmıştır. Yetimlerin, yoksulların ve kimsesizlerin hâlini çok iyi anladığı için onlara her zaman şefkat ve koruyuculukla yaklaşmıştır.',
        keyPoints: [
          'Yetim ve kimsesizlere karşı yüksek empati',
          'Sabır, çalışkanlık ve sorumluluk bilinci'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Hz. Muhammed’in (s.a.v.) babasının adı _____, annesinin adı ise Âmine’dir.',
        answer: 'Abdullah',
        wordBank: ['Abdullah', 'Abdülmuttalib', 'Ebû Tâlib', 'Hamza'],
        explanation: 'Babası Abdullah, Peygamberimiz doğmadan önce vefat etmiştir.'
      },
      {
        sentence: 'Hz. Muhammed (s.a.v.) çocukluğunda sütannesi _____’nin yanında kalmıştır.',
        answer: 'Halime',
        wordBank: ['Halime', 'Âmine', 'Fatıma', 'Hatice'],
        explanation: 'Mekke geleneğine göre çocuklar sağlıklı büyümeleri için sütanneye verilirdi.'
      },
      {
        sentence: 'Dedesi Abdülmuttalib’in vefatından sonra Peygamberimizi amcası _____ büyüttü.',
        answer: 'Ebû Tâlib',
        wordBank: ['Ebû Tâlib', 'Abbas', 'Ebû Bekir', 'Zeyd'],
        explanation: 'Ebû Tâlib, Hz. Muhammed’i kendi evlatları gibi koruyup kollamıştır.'
      }
    ],
    matchingPairs: [
      { left: 'Âmine', right: 'Hz. Muhammed’in annesi' },
      { left: 'Halime', right: 'Sütannesi' },
      { left: 'Abdülmuttalib', right: 'Dedesi' },
      { left: 'Ebû Tâlib', right: 'Ona kol kanat geren amcası' }
    ]
  },

  '6.4.3': {
    code: 'DKAB.6.4.3',
    unit: 'Peygamberliğinden Önce Hz. Muhammed',
    topic: 'Hz. Muhammed’in (s.a.v.) Gençlik Yılları',
    title: 'Hz. Muhammed’in (s.a.v.) gençlik yılları hakkında verilen bilgileri yapılandırabilme',
    openEnded: [
      {
        prompt: 'Hılfü’l-Fudûl (Erdemliler Topluluğu) nedir? Hz. Muhammed’in (s.a.v.) bu topluluğa katılması bize ne öğretir?',
        sampleAnswer: 'Hılfü’l-Fudûl, Mekke’de haksızlığa uğrayanların ve mazlumların hakkını savunmak için kurulan adalet cemiyetidir. Peygamberimizin gençliğinde bu topluluğa katılması, adaletli olmayı, zulme karşı durmayı ve toplumsal sorumluluk almayı öğretir.',
        keyPoints: [
          'Haksızlığa uğrayanları korumak için kurulması',
          'Adalet, cesaret ve toplumsal duyarlılık örneği olması'
        ]
      },
      {
        prompt: 'Kâbe hakemliği olayını kısaca anlatarak Hz. Muhammed’in (s.a.v.) nasıl bir çözüm ürettiğini yazınız.',
        sampleAnswer: 'Kâbe onarılırken Hacerülesved taşını yerine kimin koyacağı konusunda kabileler anlaşamadı. Hz. Muhammed (s.a.v.) taşı bir örtünün üzerine koydu ve her kabile temsilcisinin örtünün ucundan tutarak birlikte kaldırmasını sağladı; böylece büyük bir çatışmayı önledi.',
        keyPoints: [
          'Hacerülesved taşının yerine konulması anlaşmazlığı',
          'Örtü ile tüm kabilelerin birlikte taşıması',
          'Adaletli ve barışçıl çözüm'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Mekke’de mazlumların hakkını savunmak için kurulan cemiyete _____ denir.',
        answer: 'Hılfü’l-Fudûl',
        wordBank: ['Hılfü’l-Fudûl', 'Dârü’n-Nedve', 'Suffe', 'Ukâz'],
        explanation: 'Hılfü’l-Fudûl "Erdemliler Topluluğu" anlamına gelir.'
      },
      {
        sentence: 'Kâbe hakemliğinde anlaşmazlık konusu olan kutsal taşın adı _____ taşıdır.',
        answer: 'Hacerülesved',
        wordBank: ['Hacerülesved', 'Safa', 'Merve', 'Uhud'],
        explanation: 'Hz. Muhammed tüm kabileleri uzlaştırarak taşı yerine koydurmuştur.'
      },
      {
        sentence: 'Hz. Muhammed (s.a.v.) dürüst ticaret yapmasının ardından Hz. _____ (r.a.) ile evlendi.',
        answer: 'Hatice',
        wordBank: ['Hatice', 'Aişe', 'Fatıma', 'Zeynep'],
        explanation: 'Hz. Hatice, Peygamberimizin ilk eşi ve en büyük destekçisidir.'
      }
    ],
    matchingPairs: [
      { left: 'Hılfü’l-Fudûl', right: 'Mazlumların hakkını koruyan erdemliler topluluğu' },
      { left: 'Muhammedü’l-Emîn', right: 'Güvenilir Muhammed lakabı' },
      { left: 'Kâbe Hakemliği', right: 'Barış ve adaletle çatışmayı önlemek' },
      { left: 'Hz. Hatice', right: 'Peygamberimizin dürüstlüğüyle tanıdığı ilk eşi' }
    ]
  },

  '6.4.4': {
    code: 'DKAB.6.4.4',
    unit: 'Peygamberliğinden Önce Hz. Muhammed',
    topic: 'Bir Sure Öğreniyorum: Fil Suresi',
    title: 'Fil suresini ve bu surenin anlamını okuyarak yorumlayabilme',
    openEnded: [
      {
        prompt: 'Fil Vakası’nı ve Fil suresinin verdiği temel mesajı kısaca açıklayınız.',
        sampleAnswer: 'Yemen valisi Ebrehe, fillerden oluşan ordusuyla Kâbe’yi yıkmaya gelmişti. Allah (c.c.) gönderdiği Ebâbîl kuşlarının attığı pişmiş çamurdan taşlarla bu orduyu dağıtarak Kâbe’yi korudu. Bu sure, kibir ve zulmün karşısında Allah’ın kudretinin her şeyden üstün olduğunu öğretir.',
        keyPoints: [
          'Ebrehe’nin fil ordusuyla Kâbe’ye saldırması',
          'Ebâbîl kuşlarıyla Kâbe’nin korunması',
          'Zulüm ve kibrin karşısında Allah’ın kudretinin üstünlüğü'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Fil Vakası, Hz. Muhammed’in (s.a.v.) doğduğu _____ yılında gerçekleşmiştir.',
        answer: '571',
        wordBank: ['571', '610', '622', '632'],
        explanation: '571 yılı tarihte "Fil Yılı" olarak da anılır.'
      },
      {
        sentence: 'Allah (c.c.) Ebrehe’nin ordusunu _____ kuşlarıyla yenilgiye uğratmıştır.',
        answer: 'Ebâbîl',
        wordBank: ['Ebâbîl', 'Hüdhüd', 'Kırlangıç', 'Güvercin'],
        explanation: 'Fil suresinde sürü sürü gelen Ebâbîl kuşlarından söz edilir.'
      },
      {
        sentence: 'Fil suresi Kur’an-ı Kerim’in 105. suresidir ve _____ ayettir.',
        answer: '5',
        wordBank: ['5', '3', '7', '11'],
        explanation: 'Fil suresi 5 ayetten oluşmaktadır.'
      }
    ],
    matchingPairs: [
      { left: 'Ebrehe', right: 'Kâbe’yi yıkmaya gelen Yemen valisi' },
      { left: 'Ebâbîl', right: 'Ordunun üzerine taş bırakan kuşlar' },
      { left: '571', right: 'Fil Vakası ve Peygamberimizin doğum yılı' },
      { left: 'Siccîl', right: 'Pişmiş çamurdan taşlar' }
    ]
  },

  '6.5.1': {
    code: 'DKAB.6.5.1',
    unit: 'Kültürümüzde Dinî Motifler',
    topic: 'Geleneğimizde, Edebiyatımızda ve Musikimizde Dinin İzleri',
    title: 'Geleneğimizde, edebiyatımızda ve musikimizde dinin izlerini özetleyebilme',
    openEnded: [
      {
        prompt: 'Günlük dilimizde ve geleneklerimizde yer alan dinî motiflere beş örnek yazınız.',
        sampleAnswer: 'Günlük dilimizde "Selamün aleyküm", "Allah razı olsun", "İnşallah", "Maşallah" ve "Geçmiş olsun" gibi ifadeler yer alır. Geleneklerimizde ise bayramlaşma, asker uğurlama, taziye ziyaretleri, bebek doğunca ezan-kamet okuma ve mevlit okutma önemli dinî motiflerdir.',
        keyPoints: [
          'Dildeki örnekler (maşallah, inşallah, selamün aleyküm vb.)',
          'Geleneklerden örnekler (bayram, taziye, mevlit, asker uğurlama vb.)'
        ]
      },
      {
        prompt: 'Türk edebiyatında "Mevlit", "Naat" ve "Münacat" kavramlarını açıklayarak Süleyman Çelebi’nin meşhur eserinin adını yazınız.',
        sampleAnswer: 'Mevlit, Hz. Muhammed’in doğumunu ve üstün ahlakını anlatan şiir türüdür. Naat, Peygamberimizi öven şiir; münacat ise Allah’a dua ve yakarış içeren şiirdir. Süleyman Çelebi’nin ünlü mevlit eserinin adı "Vesîletü’n-Necât"tır.',
        keyPoints: [
          'Mevlit, Naat ve Münacat tanımları',
          'Süleyman Çelebi – Vesîletü’n-Necât'
        ]
      },
      {
        prompt: 'Türk din musikisinde yer alan ilahi kavramını ve kullanılan geleneksel çalgılardan iki tanesini yazınız.',
        sampleAnswer: 'İlahi, Allah’ı övmek, O’na dua etmek ve dinî-ahlaki öğütler vermek amacıyla bestelenen şiir ve ezgi türüdür. Türk tasavvuf musikisinde ney, ud ve bendir gibi çalgılar yaygın olarak kullanılır.',
        keyPoints: [
          'İlahi kavramının tanımı',
          'Ney, ud veya bendir örnekleri'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Süleyman Çelebi’nin Hz. Muhammed’i anlattığı ünlü mevlit eserinin adı _____’tır.',
        answer: 'Vesîletü’n-Necât',
        wordBank: ['Vesîletü’n-Necât', 'Kutadgu Bilig', 'Divan-ı Hikmet', 'Mesnevi'],
        explanation: 'Vesîletü’n-Necât "kurtuluş vesilesi" anlamına gelir.'
      },
      {
        sentence: 'Edebiyatımızda Peygamberimizi öven şiir türüne _____ denir.',
        answer: 'naat',
        wordBank: ['naat', 'münacat', 'hikâye', 'masal'],
        explanation: 'Naat, Peygamber sevgisinin şiirle ifadesidir.'
      },
      {
        sentence: 'Namaz vaktinin girdiğini duyuran çağrıya _____, farz namaza başlanacağını bildiren çağrıya kamet denir.',
        answer: 'ezan',
        wordBank: ['ezan', 'sala', 'hutbe', 'tekbir'],
        explanation: 'Ezan ilk kez Hz. Bilâl-i Habeşî tarafından okunmuştur.'
      },
      {
        sentence: 'Türk din musikisinde _____, ud ve bendir en bilinen çalgılar arasındadır.',
        answer: 'ney',
        wordBank: ['ney', 'gitar', 'piyano', 'bateri'],
        explanation: 'Ney, tasavvuf musikisinin simge enstrümanlarından biridir.'
      }
    ],
    matchingPairs: [
      { left: 'Mevlit', right: 'Peygamberimizin doğumunu anlatan şiir ve merasim' },
      { left: 'Naat', right: 'Hz. Muhammed’i öven şiir türü' },
      { left: 'İlahi', right: 'Allah’ı öven ve öğüt veren dinî ezgi' },
      { left: 'Ezan', right: 'Namaz vaktinin girdiğini duyuran çağrı' }
    ]
  }
};
