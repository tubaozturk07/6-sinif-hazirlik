// Diğer 5 ders için (Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İngilizce)
// 10'ar soruluk karışık setlerin defalarca taze gelmesini sağlayan ek TYMM soruları.

export const EXTRA_TURKCE = {
  'T.O.6.5': {
    openEnded: [
      {
        styleTag: 'Metin Anlamı',
        prompt: '"Fırtına dinince deniz yeniden sütliman oldu." cümlesindeki "sütliman" sözcüğünün anlamını bağlamdan tahmin edip yazınız.',
        sampleAnswer: '"Sütliman", fırtınasız, çok sakin ve dalgasız anlamına gelir.',
        keyPoints: ['Sakin, dalgasız, durgun anlamı']
      }
    ],
    fillBlank: [
      {
        sentence: '"Ağzı kulaklarına varmak" deyimi çok _____ anlamına gelir.',
        answer: 'sevinmek',
        wordBank: ['sevinmek', 'üzülmek', 'korkmak', 'yorulmak'],
        explanation: 'Deyimler cümleye mecaz ve etkili anlam katar.'
      }
    ]
  },
  'T.O.6.6': {
    openEnded: [
      {
        styleTag: 'Metin Anlamı',
        prompt: '"Küçük yardımlar biriktiğinde büyük sorunları bile çözebilir." cümlesinde verilen ana fikir nedir?',
        sampleAnswer: 'Dayanışma ve küçük katkılar birleştiğinde büyük sonuçlar doğurur.',
        keyPoints: ['Birlik ve küçük katkıların gücü']
      }
    ],
    fillBlank: [
      {
        sentence: 'Metnin "Neyden söz ediyor?" sorusuna cevap veren ögesine _____ denir.',
        answer: 'konu',
        wordBank: ['konu', 'ana fikir', 'ek', 'kafiye'],
        explanation: 'Konu, metnin odaklandığı durum veya kavramdır.'
      }
    ]
  },
  'T.O.6.7': {
    openEnded: [
      {
        styleTag: 'Görsel Yorumlama',
        prompt: 'Bir kütüphane afişinde açık bir kitaptan uçuşan kuşlar çizilmişse bu görsel neyi simgeliyor olabilir?',
        sampleAnswer: 'Kitap okumanın insanın hayal gücünü özgürleştirdiğini ve yeni dünyalara açılmasını sağladığını simgeler.',
        keyPoints: ['Özgürlük, hayal gücü, yeni dünyalar']
      }
    ],
    fillBlank: [
      {
        sentence: 'Trafik levhaları birer _____ iletişim aracıdır.',
        answer: 'görsel',
        wordBank: ['görsel', 'sözlü', 'şiirsel', 'müzikal'],
        explanation: 'Görsel işaretler hızlı ve evrensel mesaj verir.'
      }
    ]
  },
  'T.O.6.8': {
    openEnded: [
      {
        styleTag: 'Çıkarım Sorusu',
        prompt: '"Ece montunu ilikledi, şemsiyesini açtı ve hızlı adımlarla durağa yürüdü." cümlesinden hava durumu hakkında ne çıkarırsınız?',
        sampleAnswer: 'Havanın soğuk ve yağmurlu olduğu çıkarılabilir.',
        keyPoints: ['Soğuk ve yağmurlu hava']
      }
    ],
    fillBlank: [
      {
        sentence: '"Erken yattığı için dinç uyandı." cümlesinde _____ ilişkisi vardır.',
        answer: 'neden-sonuç',
        wordBank: ['neden-sonuç', 'karşılaştırma', 'benzetme', 'abartma'],
        explanation: 'Dinç uyanmasının nedeni erken yatmasıdır.'
      }
    ]
  },
  'T.O.6.9': {
    openEnded: [
      {
        styleTag: 'Çıkarım Sorusu',
        prompt: '"Dün kaybettiğin bir yarış, yarın kazanacağın bir ders olabilir." sözü bize nasıl bir bakış açısı kazandırır?',
        sampleAnswer: 'Başarısızlıklardan ders çıkarıp pes etmeden çalışmaya devam etmemiz gerektiğini öğretir.',
        keyPoints: ['Hatalardan ders alma ve azim']
      }
    ],
    fillBlank: [
      {
        sentence: 'Kanıtlanabilen, herkese göre aynı olan cümlelere _____ yargı denir.',
        answer: 'nesnel',
        wordBank: ['nesnel', 'öznel', 'örtük', 'hayali'],
        explanation: 'Nesnel yargılar kişisel görüş içermez.'
      }
    ]
  },
  'T.O.6.10': {
    fillBlank: [
      {
        sentence: '"Elma, armuda göre daha serttir." cümlesi bir _____ cümlesidir.',
        answer: 'karşılaştırma',
        wordBank: ['karşılaştırma', 'tanımlama', 'koşul', 'amaç'],
        explanation: 'Elma ve armut sertlik yönünden kıyaslanmıştır.'
      }
    ]
  },
  'T.O.6.16': {
    fillBlank: [
      {
        sentence: 'Metni özetlerken en önce metnin _____ kelimelerini belirlemek gerekir.',
        answer: 'anahtar',
        wordBank: ['anahtar', 'uzun', 'mecaz', 'süs'],
        explanation: 'Anahtar kelimeler özetin omurgasını oluşturur.'
      }
    ]
  },
  'T.O.6.18': {
    fillBlank: [
      {
        sentence: 'Dört dizeden oluşan şiir bölümlerine _____ denir.',
        answer: 'dörtlük',
        wordBank: ['dörtlük', 'paragraf', 'cümle', 'başlık'],
        explanation: 'Halk şiirinde nazım birimi genellikle dörtlüktür.'
      }
    ]
  },
  'T.O.6.21': {
    openEnded: [
      {
        styleTag: 'Söz Varlığı',
        prompt: '"Yüz" kelimesini iki farklı anlamda (sesteş olacak şekilde) birer cümlede kullanınız.',
        sampleAnswer: '1) Havuzda iki saat yüzdü. 2) Bu ayakkabı yüz liraymış.',
        keyPoints: ['İki farklı anlamda doğru kullanım']
      }
    ],
    fillBlank: [
      {
        sentence: '"Geniş - dar" sözcükleri _____ anlamlı sözcüklerdir.',
        answer: 'zıt',
        wordBank: ['zıt', 'eş', 'sesteş', 'terim'],
        explanation: 'Anlamca birbirinin karşıtı olan sözcükler zıt anlamlıdır.'
      }
    ]
  },
  'T.Y.6.21': {
    openEnded: [
      {
        styleTag: 'Hatalı Bilgiyi Düzelt',
        prompt: 'Yazım yanlışını düzeltiniz: "Atatürk 19 mayıs 1919 da samsuna çıktı"',
        sampleAnswer: 'Atatürk 19 Mayıs 1919’da Samsun’a çıktı.',
        keyPoints: ['Mayıs büyük', '1919’da kesme işareti', 'Samsun’a büyük ve kesme']
      }
    ],
    fillBlank: [
      {
        sentence: 'Sevinç, korku veya şaşkınlık bildiren cümlelerin sonuna _____ işareti konur.',
        answer: 'ünlem',
        wordBank: ['ünlem', 'soru', 'virgül', 'nokta'],
        explanation: 'Örnek: Ne kadar güzel bir manzara!'
      }
    ]
  }
};

export const EXTRA_MAT = {
  'MAT.6.1.1': {
    openEnded: [
      {
        styleTag: 'İşlem Sorusu',
        prompt: '24 sayısının tüm doğal sayı çarpanlarını küçükten büyüğe doğru yazınız.',
        sampleAnswer: '1, 2, 3, 4, 6, 8, 12, 24 (toplam 8 çarpan).',
        keyPoints: ['8 çarpanın eksiksiz yazılması']
      }
    ],
    fillBlank: [
      {
        sentence: 'Her doğal sayının en küçük pozitif çarpanı _____’dir.',
        answer: '1',
        wordBank: ['1', '0', '2', 'kendisi'],
        explanation: '1 sayısı bütün doğal sayıları kalansız böler.'
      }
    ]
  },
  'MAT.6.1.2': {
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: '35B üç basamaklı sayısı hem 2 hem de 5 ile tam bölünebildiğine göre B rakamı kaç olmalıdır?',
        sampleAnswer: 'Hem 2 hem 5 ile bölünmesi için birler basamağı 0 olmalıdır. B = 0.',
        keyPoints: ['B = 0']
      }
    ],
    fillBlank: [
      {
        sentence: 'Birler basamağı 0 veya 5 olan tüm doğal sayılar _____ ile tam bölünür.',
        answer: '5',
        wordBank: ['5', '3', '4', '9'],
        explanation: '5 ile bölünebilme kuralıdır.'
      }
    ]
  },
  'MAT.6.1.3': {
    fillBlank: [
      {
        sentence: 'İki basamaklı en küçük asal sayı _____’dir.',
        answer: '11',
        wordBank: ['11', '10', '13', '12'],
        explanation: '10 çifttir, 11 sadece 1 ve 11’e bölünür.'
      }
    ]
  },
  'MAT.6.1.4': {
    fillBlank: [
      {
        sentence: '6 ve 9 sayılarının en küçük ortak katı _____’dir.',
        answer: '18',
        wordBank: ['18', '12', '27', '36'],
        explanation: '6’nın katları: 6, 12, 18. 9’un katları: 9, 18.'
      }
    ]
  },
  'MAT.6.6.1': {
    openEnded: [
      {
        styleTag: 'Olasılık Sorusu',
        prompt: 'Bir zar 10 kez atıldığında 4 kez "6" gelmiştir. Bu deneye göre "6" gelmesinin deneysel olasılığı nedir?',
        sampleAnswer: '4 / 10 = 2 / 5 (veya %40).',
        keyPoints: ['4/10 = 2/5 = %40']
      }
    ],
    fillBlank: [
      {
        sentence: 'Gerçekleşmesi kesin olan bir olayın olasılığı _____’dir.',
        answer: '1',
        wordBank: ['1', '0', '1/2', '2'],
        explanation: 'İmkânsız olay 0, kesin olay 1’dir.'
      }
    ]
  },
  'MAT.6.1.5': {
    fillBlank: [
      {
        sentence: '7,48 ondalık gösteriminde "4" rakamının basamak değeri _____’tür.',
        answer: '0,4',
        wordBank: ['0,4', '4', '0,04', '40'],
        explanation: '4 onda birler basamağındadır (4 × 0,1 = 0,4).'
      }
    ]
  },
  'MAT.6.1.6': {
    fillBlank: [
      {
        sentence: '7 ÷ 2 bölme işleminin kesir gösterimi _____ kesridir.',
        answer: '7/2',
        wordBank: ['7/2', '2/7', '7/10', '2/10'],
        explanation: 'Bölünen paya, bölen paydaya yazılır.'
      }
    ]
  },
  'MAT.6.1.7': {
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: '200 TL’lik bir çantaya %25 indirim yapılmıştır. Çantanın indirimli fiyatı kaç TL’dir?',
        sampleAnswer: 'İndirim = 200 × 25/100 = 50 TL. İndirimli fiyat = 200 − 50 = 150 TL.',
        keyPoints: ['50 TL indirim', '150 TL sonuç']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir sayının %25’i o sayının _____’ine (1/4) eşittir.',
        answer: 'çeyreği',
        wordBank: ['çeyreği', 'yarısı', 'tamamı', 'iki katı'],
        explanation: '%25 = 25/100 = 1/4.'
      }
    ]
  },
  'MAT.6.1.8': {
    fillBlank: [
      {
        sentence: '3 metre toplam _____ santimetreye eşittir.',
        answer: '300',
        wordBank: ['300', '30', '3000', '150'],
        explanation: '1 m = 100 cm → 3 m = 300 cm.'
      }
    ]
  },
  'MAT.6.5.1': {
    fillBlank: [
      {
        sentence: '8, 10, 12 veri grubunun aritmetik ortalaması _____’dur.',
        answer: '10',
        wordBank: ['10', '8', '12', '30'],
        explanation: '(8 + 10 + 12) ÷ 3 = 30 ÷ 3 = 10.'
      }
    ]
  },
  'MAT.6.2.1': {
    fillBlank: [
      {
        sentence: 'x = 5 için 2x + 3 cebirsel ifadesinin değeri _____’tür.',
        answer: '13',
        wordBank: ['13', '10', '11', '15'],
        explanation: '2×5 + 3 = 10 + 3 = 13.'
      }
    ]
  },
  'MAT.6.3.4': {
    fillBlank: [
      {
        sentence: 'İki iç açısı 50° ve 60° olan üçgenin üçüncü açısı _____ derecedir.',
        answer: '70',
        wordBank: ['70', '60', '80', '90'],
        explanation: '180° − (50° + 60°) = 70°.'
      }
    ]
  },
  'MAT.6.4.2': {
    fillBlank: [
      {
        sentence: 'Tabanı 8 cm, yüksekliği 5 cm olan paralelkenarın alanı _____ cm²’dir.',
        answer: '40',
        wordBank: ['40', '20', '13', '26'],
        explanation: 'Paralelkenar alanı = taban × yükseklik = 8 × 5 = 40.'
      }
    ]
  }
};

export const EXTRA_FEN = {
  'FB.6.1.1': {
    openEnded: [
      {
        styleTag: 'İpucu / Bulmaca',
        prompt: 'Güneş’e en uzak gezegen ile en sıcak gezegenin adlarını yazınız.',
        sampleAnswer: 'En uzak gezegen Neptün, kalın atmosferi nedeniyle en sıcak gezegen Venüs’tür.',
        keyPoints: ['Neptün', 'Venüs']
      }
    ],
    fillBlank: [
      {
        sentence: 'İç (karasal) gezegenlerin tamamında _____ bulunmaz.',
        answer: 'halka',
        wordBank: ['halka', 'kaya', 'yüzey', 'yörünge'],
        explanation: 'Halkalar dış (gazsal) gezegenlerin özelliğidir.'
      }
    ]
  },
  'FB.6.1.3': {
    fillBlank: [
      {
        sentence: 'Güneş tutulması Ay’ın _____ evresinde gerçekleşir.',
        answer: 'Yeni Ay',
        wordBank: ['Yeni Ay', 'Dolunay', 'İlk Dördün', 'Son Dördün'],
        explanation: 'Yeni Ay evresinde Ay, Güneş ile Dünya arasına girer.'
      }
    ]
  },
  'FB.6.2.1': {
    openEnded: [
      {
        styleTag: 'Hesaplama',
        prompt: 'Aynı doğrultuda kuzeye 18 N ve güneye 10 N kuvvet etki ederse bileşke kuvvet kaç N ve hangi yöndedir?',
        sampleAnswer: 'R = 18 − 10 = 8 N, kuzey yönündedir.',
        keyPoints: ['8 N', 'Kuzey yönü']
      }
    ],
    fillBlank: [
      {
        sentence: 'Kuvvetin büyüklüğünü ölçen araca _____ denir.',
        answer: 'dinamometre',
        wordBank: ['dinamometre', 'termometre', 'kronometre', 'cetvel'],
        explanation: 'Dinamometre yay esnekliğinden yararlanır.'
      }
    ]
  },
  'FB.6.2.3': {
    fillBlank: [
      {
        sentence: '120 km yolu 2 saatte alan aracın sürati _____ km/h’dir.',
        answer: '60',
        wordBank: ['60', '120', '240', '40'],
        explanation: 'Sürat = yol / zaman = 120 / 2 = 60 km/h.'
      }
    ]
  },
  'FB.6.3.6': {
    fillBlank: [
      {
        sentence: 'İğne batınca elimizi aniden çekmek _____ davranışına örnektir.',
        answer: 'refleks',
        wordBank: ['refleks', 'öğrenme', 'denge', 'sindirim'],
        explanation: 'Refleksleri omurilik kontrol eder.'
      }
    ]
  },
  'FB.6.4.2': {
    fillBlank: [
      {
        sentence: 'Bir aynaya 40° gelme açısıyla gelen ışın _____ derece açıyla yansır.',
        answer: '40',
        wordBank: ['40', '50', '80', '90'],
        explanation: 'Gelme açısı her zaman yansıma açısına eşittir.'
      }
    ]
  },
  'FB.6.5.1.1': {
    fillBlank: [
      {
        sentence: 'Isı veren bir maddenin hacminin küçülmesine _____ denir.',
        answer: 'büzülme',
        wordBank: ['büzülme', 'genleşme', 'erime', 'kaynama'],
        explanation: 'Soğuyan maddeler büzülür.'
      }
    ]
  },
  'FB.6.5.3.1': {
    fillBlank: [
      {
        sentence: 'Kütlesi 60 g, hacmi 30 cm³ olan cismin yoğunluğu _____ g/cm³’tür.',
        answer: '2',
        wordBank: ['2', '30', '90', '1'],
        explanation: 'd = 60 / 30 = 2 g/cm³.'
      }
    ]
  },
  'FB.6.6.1.1': {
    fillBlank: [
      {
        sentence: 'Cam, plastik ve kuru tahta elektriği iletmeyen _____ maddelerdir.',
        answer: 'yalıtkan',
        wordBank: ['yalıtkan', 'iletken', 'parlak', 'metal'],
        explanation: 'Yalıtkan maddeler güvenlik amacıyla kabloları kaplar.'
      }
    ]
  }
};

export const EXTRA_SOSYAL = {
  'SB.6.1.1': {
    fillBlank: [
      {
        sentence: 'Bir grupta doğuştan sahip olduğumuz ilk rolümüz _____ rolüdür.',
        answer: 'evlat',
        wordBank: ['evlat', 'sınıf başkanı', 'kaptan', 'doktor'],
        explanation: 'Aile içinde doğuştan evlat/çocuk rolüne sahip oluruz.'
      }
    ]
  },
  'SB.6.1.2': {
    fillBlank: [
      {
        sentence: 'Türk kültürünün en önemli taşıyıcısı ve iletişim aracımız _____’dir.',
        answer: 'Türkçe',
        wordBank: ['Türkçe', 'harita', 'ticaret', 'iklim'],
        explanation: 'Ortak dil, milli birlik ve kültür aktarımının temelidir.'
      }
    ]
  },
  'SB.6.2.1': {
    fillBlank: [
      {
        sentence: 'Türkiye Asya ve _____ kıtalarını birbirine bağlayan bir köprü konumundadır.',
        answer: 'Avrupa',
        wordBank: ['Avrupa', 'Afrika', 'Amerika', 'Antarktika'],
        explanation: 'İstanbul ve Çanakkale boğazları iki kıtayı bağlar.'
      }
    ]
  },
  'SB.6.3.1': {
    fillBlank: [
      {
        sentence: 'İlk Türk devletlerinde onlu ordu sistemini kuran hükümdar _____’dır.',
        answer: 'Metehan',
        wordBank: ['Metehan', 'Alparslan', 'Fatih', 'Kanuni'],
        explanation: 'Asya Hun hükümdarı Metehan onlu teşkilatı kurmuştur.'
      }
    ]
  },
  'SB.6.3.2': {
    fillBlank: [
      {
        sentence: 'Cebir biliminin kurucusu sayılan İslam bilgini _____’dir.',
        answer: 'Harezmi',
        wordBank: ['Harezmi', 'İbn-i Sina', 'Mimar Sinan', 'Piri Reis'],
        explanation: 'Algoritma kavramı da Harezmi’nin adından gelir.'
      }
    ]
  },
  'SB.6.4.2': {
    fillBlank: [
      {
        sentence: 'Seçme ve seçilme hakkı en temel _____ haklarımızdan biridir.',
        answer: 'siyasi',
        wordBank: ['siyasi', 'ticari', 'spor', 'coğrafi'],
        explanation: 'Demokraside vatandaşlar oylarıyla yönetime katılır.'
      }
    ]
  },
  'SB.6.5.1': {
    fillBlank: [
      {
        sentence: 'Zonguldak çevresinde çıkarılan _____ madeni sanayiye güç verir.',
        answer: 'taş kömürü',
        wordBank: ['taş kömürü', 'çay', 'fındık', 'pamuk'],
        explanation: 'Zonguldak taş kömürü yataklarıyla ünlüdür.'
      }
    ]
  }
};

export const EXTRA_ENG = {
  'ENG.6.1.V1': {
    fillBlank: [
      {
        sentence: '30th August is _____ Day in Türkiye.',
        answer: 'Victory',
        wordBank: ['Victory', 'Republic', 'Children’s', 'Youth'],
        explanation: '30 Ağustos Zafer Bayramı.'
      }
    ]
  },
  'ENG.6.1.G1': {
    fillBlank: [
      {
        sentence: 'My brother _____ to school by bus every morning.',
        answer: 'goes',
        wordBank: ['goes', 'go', 'going', 'went'],
        explanation: 'He/She/It öznelerinde geniş zamanda fiile -s/-es eklenir.'
      }
    ]
  },
  'ENG.6.2.V1': {
    fillBlank: [
      {
        sentence: 'The ordinal number 3rd is written as _____.',
        answer: 'third',
        wordBank: ['third', 'three', 'thirty', 'thirteen'],
        explanation: '1st: first, 2nd: second, 3rd: third.'
      }
    ]
  },
  'ENG.6.3.V1': {
    fillBlank: [
      {
        sentence: 'She always shares her things with friends. She is very _____.',
        answer: 'generous',
        wordBank: ['generous', 'stingy', 'rude', 'lazy'],
        explanation: 'Generous = cömert, paylaşımcı.'
      }
    ]
  },
  'E6.6.R1': {
    fillBlank: [
      {
        sentence: 'A _____ repairs cars and motorbikes.',
        answer: 'mechanic',
        wordBank: ['mechanic', 'dentist', 'pilot', 'waiter'],
        explanation: 'Mechanic = tamirci.'
      }
    ]
  },
  'E6.7.R1': {
    fillBlank: [
      {
        sentence: 'We _____ in the sea yesterday afternoon.',
        answer: 'swam',
        wordBank: ['swam', 'swim', 'swims', 'swimming'],
        explanation: 'Swim fiilinin geçmiş zaman hâli "swam"dir.'
      }
    ]
  },
  'E6.9.R1': {
    fillBlank: [
      {
        sentence: 'We shouldn’t _____ down trees in the forests.',
        answer: 'cut',
        wordBank: ['cut', 'plant', 'save', 'protect'],
        explanation: 'Cut down trees = ağaçları kesmek.'
      }
    ]
  },
  'E6.10.R1': {
    fillBlank: [
      {
        sentence: 'We put our votes into the ballot _____.',
        answer: 'box',
        wordBank: ['box', 'book', 'bag', 'table'],
        explanation: 'Ballot box = oy sandığı.'
      }
    ]
  }
};
