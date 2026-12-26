// MEB ÖDSGM soru tarzına uygun (ayet/hadis yorumlama, ipucu verip bulma,
// hatalı bilgiyi düzeltme, günlük hayat durum sorusu) EK TYMM 6. Sınıf DKAB soruları.
// Eski müfredata ait hiçbir konu (namaz çeşitleri, zararlı alışkanlıklar vb.) dahil edilmemiştir.

export const DKAB_MEB_EXTRAS = {
  '6.1.1': {
    openEnded: [
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Andolsun, Allah’ın Resulü’nde sizin için güzel bir örnek vardır..." (Ahzâb suresi, 21. ayet) ayetine göre peygamberlerin insanlara rehberliği hangi kavramla ifade edilir ve bize ne öğretir?',
        sampleAnswer: 'Bu ayette peygamberlerin "güzel örnek" oluşu "üsve-i hasene" kavramıyla ifade edilir. Peygamberimiz; ailesine, arkadaşlarına ve toplumuna karşı dürüst, merhametli ve sabırlı davranarak günlük hayatta nasıl iyi bir insan olunacağını bizzat yaşayarak göstermiştir.',
        keyPoints: [
          'Üsve-i hasene (güzel örnek) kavramı',
          'Güzel ahlakı sözle değil davranışla örneklemeleri',
          'Günlük yaşamda uygulanabilir rehberlik sunmaları'
        ]
      },
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Aşağıdaki cümlelerdeki hatalı bilgiyi bulup doğrusunu yazınız: "Peygamberler melekler gibi yemez ve içmezler. Emanet sıfatı onların akıllı ve zeki olmalarını ifade eder."',
        sampleAnswer: 'İki hata vardır: 1) Peygamberler melek değil insandır; yer, içer, çalışır ve dinlenirler. 2) Akıllı ve zeki olmayı ifade eden sıfat "emanet" değil "fetanet"tir; emanet ise güvenilir olmak demektir.',
        keyPoints: [
          'Peygamberlerin insan olduğunu belirtmek',
          'Fetanet = akıllı/zeki, Emanet = güvenilir düzeltmesi'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Kur’an’da peygamberimizin tüm insanlara güzel örnek oluşu "_____" kavramıyla anlatılır.',
        answer: 'üsve-i hasene',
        wordBank: ['üsve-i hasene', 'muavvizeteyn', 'hılfü’l-fudûl', 'hanif'],
        explanation: 'Üsve-i hasene "en güzel örnek" anlamına gelir.'
      },
      {
        sentence: 'Peygamberlerin günah işlemekten Allah tarafından korunmuş olmasına _____ sıfatı denir.',
        answer: 'ismet',
        wordBank: ['ismet', 'tebliğ', 'fetanet', 'sıdk'],
        explanation: 'İsmet, peygamberlerin günahtan korunmuş olmasını ifade eder.'
      }
    ]
  },

  '6.1.2': {
    openEnded: [
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Ey Peygamber! Rabbinden sana indirileni tebliğ et..." (Mâide suresi, 67. ayet) ayetinde peygamberin hangi temel görevi vurgulanmaktadır? Açıklayınız.',
        sampleAnswer: 'Bu ayette peygamberin Allah’tan aldığı vahyi hiçbir ekleme, çıkarma veya gizleme yapmadan insanlara eksiksiz duyurma görevi olan "tebliğ" vurgulanmaktadır.',
        keyPoints: [
          'Tebliğ görevinin vurgulanması',
          'Vahyin eksiksiz ve değiştirmeden ulaştırılması'
        ]
      },
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Bir öğrenci ödevinde "Vahiy getirmekle görevli melek Mikâil’dir ve her peygamber farklı bir tanrı inancı getirmiştir" yazmıştır. Bu cümledeki iki yanlışı düzeltiniz.',
        sampleAnswer: '1) Vahiy getirmekle görevli melek Mikâil değil Cebrail (a.s.)’dır. 2) Bütün peygamberler aynı temel inancı, yani tek Allah’a inanmayı (tevhid) tebliğ etmişlerdir.',
        keyPoints: [
          'Vahiy meleği Cebrail (a.s.) düzeltmesi',
          'Tüm peygamberlerin tevhid (tek Allah) çağrısı yaptığı düzeltmesi'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Vahyin gönderiliş amacı insanlara doğru yolu göstermek ve dünya ile _____ mutluluğuna ulaştırmaktır.',
        answer: 'ahiret',
        wordBank: ['ahiret', 'geçici', 'yalnız', 'dünyevi'],
        explanation: 'İlahi mesajlar hem dünya hem ahiret hayatına rehberlik eder.'
      },
      {
        sentence: 'Kur’an-ı Kerim’de geçmiş peygamberlerin hayatlarından öğüt almak için anlatılan olaylara _____ denir.',
        answer: 'kıssa',
        wordBank: ['kıssa', 'suhuf', 'naat', 'mahya'],
        explanation: 'Kıssalar insanlara sabır, doğruluk ve iman dersi verir.'
      }
    ]
  },

  '6.1.3': {
    openEnded: [
      {
        styleTag: 'İpucu / Bulmaca',
        prompt: 'Verilen ipuçlarından yola çıkarak hangi peygamberlerden söz edildiğini yazınız:\n• Kendisine 30 sayfa suhuf verilmiştir.\n• Kendisine gönderilen ilahi kitap Zebur’dur.',
        sampleAnswer: '1) 30 sayfa suhuf verilen peygamber Hz. İdris (a.s.)’dır. 2) Zebur adlı ilahi kitap Hz. Davud (a.s.)’a indirilmiştir.',
        keyPoints: [
          '30 sayfa suhuf → Hz. İdris',
          'Zebur → Hz. Davud'
        ]
      },
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Şüphesiz o Zikr’i (Kur’an’ı) biz indirdik ve onu mutlaka biz koruyacağız." (Hicr suresi, 9. ayet) ayeti Kur’an’ın hangi özelliğini anlatır?',
        sampleAnswer: 'Bu ayet Kur’an-ı Kerim’in Allah’ın koruması altında olduğunu, indirildiği günden günümüze kadar hiçbir değişikliğe uğramadan ulaştığını ve kıyamete kadar da bozulmadan kalacağını anlatır.',
        keyPoints: [
          'Allah’ın koruması altında olması',
          'Değişmeden günümüze ulaşması ve bozulmayacak olması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Hz. Âdem’e 10, Hz. Şit’e 50, Hz. İdris’e 30 ve Hz. _____’e 10 sayfa suhuf gönderilmiştir.',
        answer: 'İbrahim',
        wordBank: ['İbrahim', 'Musa', 'İsa', 'Davud'],
        explanation: 'Toplam 100 sayfa suhuf dört peygambere gönderilmiştir.'
      },
      {
        sentence: 'Dört büyük ilahi kitap içinde ilk indirilen _____, son indirilen ise Kur’an-ı Kerim’dir.',
        answer: 'Tevrat',
        wordBank: ['Tevrat', 'Zebur', 'İncil', 'Suhuf'],
        explanation: 'Sırasıyla Tevrat, Zebur, İncil ve Kur’an-ı Kerim indirilmiştir.'
      }
    ]
  },

  '6.1.4': {
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Kerem, başkasının başarısını görünce içi sıkılıyor ve o kişinin başarısız olmasını içten içe istiyor. Felak suresinde anlatılan hangi kavram bu durumu ifade eder? Kerem nasıl davranmalıdır?',
        sampleAnswer: 'Bu durum "haset" (kıskançlık) kavramıyla ifade edilir. Felak suresinde haset edenin şerrinden Allah’a sığınılır. Kerem başkalarının iyiliğini kıskanmak yerine tebrik etmeli, kendi çabasına odaklanmalı ve Allah’tan hayırlı olanı istemelidir.',
        keyPoints: [
          'Haset (kıskançlık) kavramının tespiti',
          'Kıskançlık yerine tebrik, dua ve kendi gayretine odaklanma'
        ]
      },
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Şu ifadeyi düzeltiniz: "Felak suresi Kur’an’ın ilk suresidir ve 10 ayetten oluşur. Anlamında yalnızca gece karanlığından bahsedilir."',
        sampleAnswer: 'Felak suresi Kur’an’ın ilk suresi değil 113. suresidir ve 5 ayetten oluşur. Yalnızca gece karanlığından değil; yaratılanların şerrinden, düğümlere üfleyenlerin şerrinden ve haset edenin şerrinden de Allah’a sığınılır.',
        keyPoints: [
          '113. sure ve 5 ayet düzeltmesi',
          'Diğer sığınılan kötülüklerin eklenmesi'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Başkasının sahip olduğu iyiliğin veya başarının ondan gitmesini istemeye _____ denir.',
        answer: 'haset',
        wordBank: ['haset', 'şükür', 'ihlas', 'sabır'],
        explanation: 'Felak suresinde haset edenin şerrinden Allah’a sığınılır.'
      },
      {
        sentence: 'Korktuğumuzda batıl inançlara değil yalnızca _____’a sığınmalıyız.',
        answer: 'Allah',
        wordBank: ['Allah', 'şans', 'nazar boncuğu', 'uğur'],
        explanation: 'Felak suresi bize tek koruyucunun Yüce Allah olduğunu öğretir.'
      }
    ]
  },

  '6.2.1': {
    openEnded: [
      {
        styleTag: 'İpucu / Bulmaca',
        prompt: 'Aşağıdaki ipuçlarının hangi Ramazan geleneğine ait olduğunu yazınız:\n• Cebrail (a.s.) ile Peygamberimizin her Ramazan Kur’an’ı karşılıklı okumasına dayanır.\n• Camilerde bir kişi okur, diğerleri Mushaf’tan takip eder.',
        sampleAnswer: 'Bu gelenek "mukabele"dir. Ramazan ayında camilerde ve evlerde Kur’an-ı Kerim’in karşılıklı okunup hatmedilmesini sağlar.',
        keyPoints: ['Mukabele kavramının doğru yazılması']
      },
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Kadir Gecesi bin aydan daha hayırlıdır." (Kadir suresi, 3. ayet) ayetine göre bu gece nasıl değerlendirilmelidir?',
        sampleAnswer: 'Kadir Gecesi Kur’an’ın indirilmeye başlandığı en mübarek gecedir. Kur’an okuyarak, dua ve tövbe ederek, namaz kılarak, büyükleri ve ihtiyaç sahiplerini hatırlayarak değerlendirilmelidir.',
        keyPoints: [
          'Kur’an’ın bu gecede indirilmeye başlanması',
          'Dua, Kur’an okuma, tövbe ve iyilik yapma'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Ramazan ayında cami minareleri arasına asılan ışıklı yazılara _____ denir.',
        answer: 'mahya',
        wordBank: ['mahya', 'mukabele', 'fitre', 'sadaka'],
        explanation: 'Mahya, Osmanlı’dan günümüze ulaşan güzel bir Ramazan kültürüdür.'
      },
      {
        sentence: 'Kur’an-ı Kerim’in baştan sona bir kez okunup bitirilmesine _____ denir.',
        answer: 'hatim',
        wordBank: ['hatim', 'tekbir', 'sala', 'hutbe'],
        explanation: 'Mukabele geleneği genellikle Ramazan’da hatimle sonuçlanır.'
      }
    ]
  },

  '6.2.2': {
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: '10 yaşındaki bir öğrenci ile ağır bir hastalığı bulunan dedesi Ramazan orucu tutmakla yükümlü müdür? Nedenini açıklayınız.',
        sampleAnswer: 'İkisi de farz olarak oruç tutmakla yükümlü değildir. Çünkü Ramazan orucu akıllı, ergenlik çağına girmiş ve sağlığı elveren Müslümanlara farzdır. 10 yaşındaki çocuk henüz ergenliğe girmediği için, dede ise sağlığı elvermediği için sorumlu değildir.',
        keyPoints: [
          'Çocuğun henüz ergenlik çağına girmemiş olması',
          'Dedenin sağlığının oruca elvermemesi'
        ]
      },
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Hatalı ifadeyi düzeltiniz: "Fitre (fıtır sadakası) Kurban Bayramı’nda verilir ve sünnet olan bir ibadettir."',
        sampleAnswer: 'Fitre Kurban Bayramı’nda değil Ramazan ayında (bayram namazından önce) verilir ve hükmü sünnet değil vaciptir.',
        keyPoints: [
          'Ramazan ayında bayram namazından önce verilmesi',
          'Hükmünün vacip olması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Ramazan orucunun geçerli olması için kalben veya dil ile _____ etmek gerekir.',
        answer: 'niyet',
        wordBank: ['niyet', 'acele', 'ziyaret', 'şikâyet'],
        explanation: 'Niyet, yapılan işin Allah rızası için ibadet bilinciyle yapılmasıdır.'
      },
      {
        sentence: 'Akşam ezanının okunmasıyla orucun açıldığı zamana _____ vakti denir.',
        answer: 'iftar',
        wordBank: ['iftar', 'imsak', 'sahur', 'sabah'],
        explanation: 'Oruç imsakla başlar, iftarla sona erer.'
      }
    ]
  },

  '6.2.3': {
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Oruçlu olan Selim, arkadaşı yanlışlıkla suyunu döktüğünde çok sinirlenip kırıcı sözler söylemek üzeredir. Orucun kazandırdığı değerleri düşünerek Selim nasıl davranmalıdır?',
        sampleAnswer: 'Selim derin bir nefes alıp öfkesini kontrol etmeli ve arkadaşına anlayışla yaklaşmalıdır. Çünkü oruç yalnızca aç kalmak değil; sabretmek, iradeye hâkim olmak ve kötü sözden uzak durmaktır.',
        keyPoints: [
          'Öfkeyi kontrol etmek (irade)',
          'Sabırlı ve nazik davranmak',
          'Orucun ahlaki boyutunu korumak'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Oruç tutarken başkalarını kırmadan zorluklara göğüs germek bize _____ öğretir.',
        answer: 'sabır',
        wordBank: ['sabır', 'kibir', 'gösteriş', 'israf'],
        explanation: 'Ramazan ayı aynı zamanda sabır ve irade eğitimi ayıdır.'
      },
      {
        sentence: 'Ramazan’da komşularla ve ihtiyaç sahipleriyle sofrayı paylaşmak _____ duygusunu güçlendirir.',
        answer: 'kardeşlik',
        wordBank: ['kardeşlik', 'yalnızlık', 'rekabet', 'kıskançlık'],
        explanation: 'İftar sofraları toplumsal birlik ve dayanışmayı artırır.'
      }
    ]
  },

  '6.2.4': {
    openEnded: [
      {
        styleTag: 'Ayet Yorumlama',
        prompt: 'İftar duasında geçen "Sana inandım, sana güvendim ve senin rızkınla orucumu açtım" bölümü bize nimetler karşısında nasıl bir tutum öğretir?',
        sampleAnswer: 'Elimizdeki yiyecek ve içeceklerin gerçek sahibinin Allah (c.c.) olduğunu hatırlatır. Nimeti israf etmemeyi, şükretmeyi ve her zaman Allah’a güvenip dayanmayı (tevekkül) öğretir.',
        keyPoints: [
          'Rızkı verenin Allah olduğu bilinci',
          'Şükür ve israftan kaçınma',
          'Tevekkül (Allah’a güvenme)'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'İftar duasında "Allah’ım! Senin _____ için oruç tuttum" diyerek niyetimizi dile getiririz.',
        answer: 'rızan',
        wordBank: ['rızan', 'şöhretin', 'övgün', 'malın'],
        explanation: 'İbadetler yalnızca Allah’ın rızasını kazanmak için yapılır.'
      },
      {
        sentence: 'Yemeği bitirince Allah’a teşekkür etmeye _____ denir.',
        answer: 'şükür',
        wordBank: ['şükür', 'haset', 'kibir', 'acele'],
        explanation: 'Şükür, verilen nimetlerin kıymetini bilmektir.'
      }
    ]
  },

  '6.3.1': {
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Kırtasiyeden aldığı kalemin parasını ödemeyi unutan Zeynep, eve gelince durumu fark eder. Dürüstlük ilkesine göre Zeynep ne yapmalıdır?',
        sampleAnswer: 'Zeynep durumu ailesine anlatmalı ve ilk fırsatta kırtasiyeye geri dönüp kalemin ücretini ödemelidir. Bu davranış kul hakkından kaçınmayı ve güvenilir bir insan olmayı sağlar.',
        keyPoints: [
          'Geri dönüp ücreti ödemek',
          'Kul hakkı ve dürüstlük bilinci'
        ]
      },
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Emrolunduğun gibi dosdoğru ol!" (Hûd suresi, 112. ayet) ayeti günlük hayatımızda hangi davranışları gerektirir?',
        sampleAnswer: 'Yalan söylememeyi, sözümüzde durmayı, alışverişte veya oyunlarda hile yapmamayı, emaneti korumayı ve adaletli davranmayı gerektirir.',
        keyPoints: [
          'Yalandan ve hileden kaçınmak',
          'Sözde ve davranışta tutarlı olmak'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Verilen bir sözü tutmak ve emanete sahip çıkmak _____ olmanın göstergesidir.',
        answer: 'güvenilir',
        wordBank: ['güvenilir', 'aceleci', 'bencil', 'kibirli'],
        explanation: 'Güvenilirlik dürüstlüğün en doğal sonucudur.'
      },
      {
        sentence: 'İkiyüzlü ve gösterişli davranmak yerine özü sözü bir olmaya _____ denir.',
        answer: 'doğruluk',
        wordBank: ['doğruluk', 'riya', 'israf', 'gıybet'],
        explanation: 'Doğruluk (sıdk), İslam’ın temel ahlak ilkelerindendir.'
      }
    ]
  },

  '6.3.2': {
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Okul bahçesinde ayağı burkulup düşen küçük bir öğrenciye diğerleri gülerken, Elif onun yanına gidip yardım ediyor ve öğretmenine haber veriyor. Elif’in bu davranışı hangi ahlaki değeri yansıtır?',
        sampleAnswer: 'Elif’in davranışı merhamet, şefkat, empati ve yardımlaşma değerlerini yansıtır. Zor durumda kalan bir canlıyla alay etmek yerine onun sıkıntısını gidermeye çalışmak güzel bir ahlak örneğidir.',
        keyPoints: [
          'Merhamet ve şefkat',
          'Empati ve yardımlaşma',
          'Alay etmek yerine destek olma'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'İnsanın karşısındakine tatlı dille hitap edip güler yüz göstermesi de bir _____ örneğidir.',
        answer: 'iyilik',
        wordBank: ['iyilik', 'kibir', 'haset', 'kaba'],
        explanation: 'Peygamberimiz güler yüzlü olmayı da sadaka/iyilik saymıştır.'
      },
      {
        sentence: 'Sadece insanlara değil _____, bitkilere ve doğaya karşı da merhametli olmalıyız.',
        answer: 'hayvanlara',
        wordBank: ['hayvanlara', 'eşyalara', 'paraya', 'şöhrete'],
        explanation: 'İslam tüm canlılara şefkat göstermeyi emreder.'
      }
    ]
  },

  '6.3.3': {
    openEnded: [
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Kullarıma söyle, sözün en güzelini söylesinler." (İsrâ suresi, 53. ayet) ayetini iletişim ve konuşma adabı açısından yorumlayınız.',
        sampleAnswer: 'İnsanlar konuşurken kırıcı, alaycı ve kaba sözlerden kaçınmalıdır. Nazik, saygılı, gönül alıcı ve doğru bir üslup kullanmak hem ilişkileri güçlendirir hem de Allah’ın rızasını kazandırır.',
        keyPoints: [
          'Kaba ve kırıcı sözden kaçınmak',
          'Nazik ve gönül alıcı konuşmak'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Başkasının odasına veya evine girmeden önce kapıyı çalıp _____ istemek nezakettir.',
        answer: 'izin',
        wordBank: ['izin', 'para', 'yemek', 'hemen'],
        explanation: 'Özel hayata saygı temel adap kurallarındandır.'
      },
      {
        sentence: 'Yemek bitince "Elhamdülillah" diyerek şükretmek _____ adabına girer.',
        answer: 'sofra',
        wordBank: ['sofra', 'yolculuk', 'telefon', 'spor'],
        explanation: 'Sofra adabı besmele, israf etmeme ve şükür içerir.'
      }
    ]
  },

  '6.3.4': {
    openEnded: [
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Allah yolunda öldürülenlere ’ölüler’ demeyin. Bilakis onlar diridirler..." (Bakara suresi, 154. ayet) ayeti dinimizde ve kültürümüzde hangi yüce kavramı anlatır?',
        sampleAnswer: 'Bu ayet "şehitlik" kavramını anlatır. Vatanı ve kutsal değerleri uğruna canını feda eden şehitlerin manevi derecesinin çok yüce olduğunu ve rahmetle anılmaları gerektiğini gösterir.',
        keyPoints: [
          'Şehitlik kavramı',
          'Manevi derecelerinin yüceliği ve rahmetle anılmaları'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Parkları, okulu ve ortak kullanım alanlarını temiz tutmak _____ sevgisinin bir göstergesidir.',
        answer: 'vatan',
        wordBank: ['vatan', 'tatil', 'moda', 'oyun'],
        explanation: 'Ülkemizin her köşesini korumak vatandaşlık sorumluluğumuzdur.'
      },
      {
        sentence: 'Şehitlerimizi ve gazilerimizi her zaman saygı, minnet ve _____ ile anmalıyız.',
        answer: 'dua',
        wordBank: ['dua', 'öfke', 'şikâyet', 'unutarak'],
        explanation: 'Onların fedakârlığını unutmamak ve emanetlerine sahip çıkmak gerekir.'
      }
    ]
  },

  '6.3.5': {
    openEnded: [
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Şu cümledeki hatalı bilgiyi bulup doğrusunu yazınız: "Kunut duaları sabah namazının ilk rekâtında okunur ve toplam 1 tanedir."',
        sampleAnswer: 'Kunut duaları sabah namazında değil vitir namazının üçüncü (son) rekâtında rükûdan önce tekbir alınarak okunur ve iki tanedir (Allâhümme innâ nestaînüke ve Allâhümme iyyâke na’büdü).',
        keyPoints: [
          'Vitir namazının 3. rekâtında okunması',
          'Bir değil iki dua olması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Kunut duaları vitir namazının son rekâtında _____ alınarak okunur.',
        answer: 'tekbir',
        wordBank: ['tekbir', 'selam', 'abdest', 'oruç'],
        explanation: 'Fâtiha ve zamm-ı sureden sonra eller kaldırılıp tekbir alınır ve Kunut duaları okunur.'
      },
      {
        sentence: 'Kunut dualarının sayısı toplam _____ tanedir.',
        answer: 'iki',
        wordBank: ['iki', 'bir', 'üç', 'dört'],
        explanation: 'Allâhümme innâ nestaînüke ve Allâhümme iyyâke na’büdü olmak üzere iki duadır.'
      }
    ]
  },

  '6.4.1': {
    openEnded: [
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Hatalı ifadeyi düzeltiniz: "Cahiliye Dönemi’nde Arap toplumunda hiçbir olumlu özellik yoktu ve herkes tek Allah’a inanıyordu."',
        sampleAnswer: 'Cahiliye Dönemi’nde çoğunluk tek Allah’a değil putlara tapıyordu (sadece az sayıdaki hanifler tek Allah’a inanırdı). Ayrıca olumsuz davranışların yanında misafirperverlik, cömertlik, şiire ve güzel konuşmaya değer verme gibi olumlu özellikleri de vardı.',
        keyPoints: [
          'Putperestliğin yaygın olması (az sayıda hanif hariç)',
          'Misafirperverlik ve şiir/hitabet gibi olumlu özelliklerin varlığı'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Cahiliye Dönemi’nde Arapların şiir ve hitabetin yanında öne çıkan olumlu özelliklerinden biri _____ idi.',
        answer: 'misafirperverlik',
        wordBank: ['misafirperverlik', 'putperestlik', 'kölelik', 'kan davası'],
        explanation: 'Toplumda olumsuz âdetlerin yanında cömertlik ve misafirperverlik yaygındı.'
      },
      {
        sentence: 'İslam öncesinde Kâbe’nin bulunduğu ve ticaretin merkezi olan şehir _____’dir.',
        answer: 'Mekke',
        wordBank: ['Mekke', 'Şam', 'Kudüs', 'Taif'],
        explanation: 'Hz. Muhammed (s.a.v.) Mekke şehrinde dünyaya gelmiştir.'
      }
    ]
  },

  '6.4.2': {
    openEnded: [
      {
        styleTag: 'İpucu / Bulmaca',
        prompt: 'Aşağıdaki ipuçlarında adı geçen aile büyüklerini yazınız:\n• Hz. Muhammed doğmadan önce vefat eden babası.\n• 6 yaşında annesi vefat edince onu yanına alan dedesi.',
        sampleAnswer: 'Babası Abdullah, dedesi ise Abdülmuttalib’dir.',
        keyPoints: ['Baba: Abdullah', 'Dede: Abdülmuttalib']
      }
    ],
    fillBlank: [
      {
        sentence: 'Doğmadan önce babasını kaybettiği için Hz. Muhammed’e (s.a.v.) _____, annesini kaybettiği için ise öksüz denir.',
        answer: 'yetim',
        wordBank: ['yetim', 'muhacir', 'ensar', 'hanif'],
        explanation: 'Babası vefat edene yetim, annesi vefat edene öksüz denir.'
      },
      {
        sentence: 'Hz. Muhammed (s.a.v.) çocukluğunda çobanlık yapmış, gençliğinde ise amcasıyla _____ yolculuklarına katılmıştır.',
        answer: 'ticaret',
        wordBank: ['ticaret', 'tatil', 'deniz', 'av'],
        explanation: 'Çalışkanlığı ve dürüstlüğüyle erken yaşta güven kazanmıştır.'
      }
    ]
  },

  '6.4.3': {
    openEnded: [
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Sınıf içinde iki grup arasında büyük bir tartışma çıktığında, Peygamberimizin Kâbe hakemliği olayını örnek alan bir öğrenci nasıl bir çözüm üretmelidir?',
        sampleAnswer: 'Taraf tutmadan herkesi dinlemeli, ortak bir çözüm bulup iki grubu da sürece dahil ederek barışı ve adaleti sağlamalıdır. Tıpkı Hz. Muhammed’in Hacerülesved taşını bir örtüyle tüm kabilelere birlikte taşıtması gibi.',
        keyPoints: [
          'Tarafsız ve adaletli davranmak',
          'Herkesi çözüme ortak etmek (uzlaşı)'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Peygamberimiz "Hılfü’l-Fudûl’e peygamberlikten sonra da çağrılsam _____" buyurarak adalete verdiği önemi göstermiştir.',
        answer: 'katılırdım',
        wordBank: ['katılırdım', 'katılmazdım', 'giderdim', 'unuturdum'],
        explanation: 'Haksızlığa karşı durmak her dönemde erdemli bir davranıştır.'
      },
      {
        sentence: 'Hacerülesved taşının yerine konulmasında Peygamberimizin tüm kabileleri uzlaştırması onun _____ ve barışçıl kişiliğini gösterir.',
        answer: 'adaletli',
        wordBank: ['adaletli', 'aceleci', 'çekingen', 'tarafgir'],
        explanation: 'Kâbe hakemliği büyük bir kabile çatışmasını önlemiştir.'
      }
    ]
  },

  '6.4.4': {
    openEnded: [
      {
        styleTag: 'Ayet Yorumlama',
        prompt: '"Rabbinin fil sahiplerine neler ettiğini görmedin mi?" (Fil suresi, 1. ayet) ayetiyle başlayan surede kibirli orduların sonu nasıl anlatılmıştır?',
        sampleAnswer: 'Allah’ın gönderdiği Ebâbîl kuşlarının attığı pişmiş çamurdan taşlarla yenilgiye uğratıldıkları ve yenilmiş ekin yaprağı gibi darmadağın edildikleri anlatılmıştır.',
        keyPoints: [
          'Ebâbîl kuşlarının attığı taşlar',
          'Ekin yaprağı gibi darmadağın olmaları'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Kâbe’yi yıkmaya gelen Yemen valisinin adı _____’dir.',
        answer: 'Ebrehe',
        wordBank: ['Ebrehe', 'Hâşim', 'Kusay', 'Nâbiga'],
        explanation: 'Ebrehe, kendi yaptırdığı mabede ilgi çekmek için Kâbe’ye saldırmıştır.'
      },
      {
        sentence: 'Fil suresi, zulüm ve kibir karşısında _____’ın kudretinin her şeyden üstün olduğunu hatırlatır.',
        answer: 'Allah',
        wordBank: ['Allah', 'ordu', 'fil', 'zenginlik'],
        explanation: 'Kâbe’yi Allah’ın gücü korumuştur.'
      }
    ]
  },

  '6.5.1': {
    openEnded: [
      {
        styleTag: 'İpucu / Bulmaca',
        prompt: 'Aşağıdaki ipuçlarının hangi kavramlara ait olduğunu yazınız:\n• Ramazan ve Kurban günlerinde küslüklerin bitip dayanışmanın arttığı dinî günler.\n• Allah’a dua ve yakarış içeren şiir türü.',
        sampleAnswer: '1) Dinî bayramlar. 2) Münacat (Peygamberimizi öven şiirlere naat, Allah’a yakarış içerenlere münacat denir).',
        keyPoints: ['Dinî bayramlar', 'Münacat']
      },
      {
        styleTag: 'Durum Sorusu',
        prompt: 'Kültürümüzdeki "Allah razı olsun", "Hayırlı işler", "Maşallah" ve "Geçmiş olsun" ifadeleri hangi yönümüzü yansıtır? Topluma katkısı nedir?',
        sampleAnswer: 'Bu ifadeler günlük dilimizdeki dinî motifleri yansıtır. İnsanlar arasında iyi dilek, sevgi, nezaket, dua ve dayanışma kültürünü canlı tutarak birlik duygusunu güçlendirir.',
        keyPoints: [
          'Dilimizdeki dinî motifler olması',
          'Nezaket, dua ve toplumsal birlik sağlaması'
        ]
      }
    ],
    fillBlank: [
      {
        sentence: 'Edebiyatımızda Allah’a dua ve yakarış içeren şiirlere _____ denir.',
        answer: 'münacat',
        wordBank: ['münacat', 'naat', 'mevlit', 'ilahi'],
        explanation: 'Münacat Allah’a yalvarış, naat ise Peygamberimize övgü şiiridir.'
      },
      {
        sentence: 'Farz namaza başlanacağını bildiren çağrıya _____ denir.',
        answer: 'kamet',
        wordBank: ['kamet', 'ezan', 'sala', 'hutbe'],
        explanation: 'Ezan namaz vaktini, kamet farz namaza başlanacağını duyurur.'
      }
    ]
  }
};
