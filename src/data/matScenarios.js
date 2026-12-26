// MEB TYMM 6. Sınıf İlköğretim Matematik — Gerçek Senaryo Dağılımları ve Bol Pratik Havuzu
// 1. Dönem 1.Y: 2026-2027 Ülke Geneli Ortak Sınav, 1. Dönem 2.Y: 2026-2027 (ilkmat3.xlsx)
// 2. Dönem 1.Y: 2025-2026 Ülke Geneli Ortak Sınav, 2. Dönem 2.Y: 2025-2026 (mat6.pdf)

export const MAT_OUTCOME_BANK = {
  'MAT.6.1.1': {
    code: 'MAT.6.1.1',
    unit: 'Sayılar ve Nicelikler (1)',
    topic: 'Doğal Sayının Çarpanları ve Katları',
    title: 'Karşılaştığı problem durumlarında bir doğal sayının çarpan ve katlarına yönelik muhakeme yapabilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: 'Alanı 36 cm² olan bir dikdörtgenin kenar uzunlukları birer doğal sayıdır. Bu dikdörtgenin kenar uzunluklarının alabileceği tüm farklı değer çiftlerini yazınız.',
        sampleAnswer: '36 sayısının çarpan çiftleri: (1 cm, 36 cm), (2 cm, 18 cm), (3 cm, 12 cm), (4 cm, 9 cm) ve (6 cm, 6 cm). (Kare de özel bir dikdörtgendir.)',
        keyPoints: ['1×36, 2×18, 3×12, 4×9 ve 6×6 çiftlerinin bulunması']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir doğal sayıyı kalansız bölen sayılara o sayının _____ (bölenleri) denir.',
        answer: 'çarpanları',
        wordBank: ['çarpanları', 'katları', 'üssü', 'kesri'],
        explanation: 'Örneğin 12’nin çarpanları 1, 2, 3, 4, 6 ve 12’dir.'
      },
      {
        sentence: '8 sayısının 30’dan küçük doğal sayı katları 8, 16 ve _____’tür.',
        answer: '24',
        wordBank: ['24', '20', '28', '18'],
        explanation: '8×1=8, 8×2=16, 8×3=24 (8×4=32, 30’dan büyüktür).'
      }
    ],
    matchingPairs: [
      { left: 'Çarpan', right: 'Bir sayıyı kalansız bölen doğal sayı' },
      { left: 'Kat', right: 'Sayının 1, 2, 3... ile çarpım sonucu' },
      { left: '12’nin en büyük çarpanı', right: '12 (kendisidir)' },
      { left: 'En küçük pozitif çarpan', right: '1 (her doğal sayı için)' }
    ]
  },

  'MAT.6.1.2': {
    code: 'MAT.6.1.2',
    unit: 'Sayılar ve Nicelikler (1)',
    topic: 'Bölünebilme Kriterleri (2, 3, 4, 5, 6, 9, 10)',
    title: 'Bir doğal sayının 2, 3, 4, 5, 6, 9 ve 10 ile tam bölünebilme kriterlerine ilişkin çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: 'Dört basamaklı 4A26 sayısı 3 ile kalansız bölünebildiğine göre A yerine yazılabilecek rakamları bulunuz.',
        sampleAnswer: '3 ile bölünebilme kuralına göre rakamlar toplamı 3’ün katı olmalıdır: 4 + A + 2 + 6 = 12 + A. Toplamın 3’ün katı olması için A yerine 0, 3, 6 veya 9 yazılabilir.',
        keyPoints: ['Rakamlar toplamı kuralı', 'A ∈ {0, 3, 6, 9}']
      }
    ],
    fillBlank: [
      {
        sentence: 'Hem 2 hem de 3 ile tam bölünebilen sayılar _____ ile de tam bölünür.',
        answer: '6',
        wordBank: ['6', '4', '9', '10'],
        explanation: 'Bir sayının 6 ile bölünebilmesi için hem çift olması hem rakamları toplamının 3’ün katı olması gerekir.'
      },
      {
        sentence: 'Birler basamağı 0 olan tüm doğal sayılar 2, 5 ve _____ ile tam bölünür.',
        answer: '10',
        wordBank: ['10', '3', '4', '9'],
        explanation: '10 ile bölünebilme kuralı birler basamağının 0 olmasıdır.'
      }
    ],
    matchingPairs: [
      { left: '2 ile bölünebilme', right: 'Birler basamağı çift (0, 2, 4, 6, 8) olmalı' },
      { left: '5 ile bölünebilme', right: 'Birler basamağı 0 veya 5 olmalı' },
      { left: '9 ile bölünebilme', right: 'Rakamları toplamı 9’un katı olmalı' },
      { left: '4 ile bölünebilme', right: 'Son iki basamağı 00 veya 4’ün katı olmalı' }
    ]
  },

  'MAT.6.1.3': {
    code: 'MAT.6.1.3',
    unit: 'Sayılar ve Nicelikler (1)',
    topic: 'Asal Sayılar ve Asal Çarpanlar',
    title: 'Bir doğal sayının asal olma durumunu ve asal çarpanlarını çözümleyebilme',
    openEnded: [
      {
        styleTag: 'İşlem Sorusu',
        prompt: '60 sayısını asal çarpanlarına ayırarak üslü ifadelerin çarpımı şeklinde yazınız ve kaç farklı asal çarpanı olduğunu belirtiniz.',
        sampleAnswer: '60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5 = 2² × 3 × 5. Asal çarpanları 2, 3 ve 5 olmak üzere 3 tanedir.',
        keyPoints: ['60 = 2² × 3 × 5', '3 farklı asal çarpan: 2, 3, 5']
      }
    ],
    fillBlank: [
      {
        sentence: 'En küçük asal sayı _____’dir ve aynı zamanda çift olan tek asal sayıdır.',
        answer: '2',
        wordBank: ['2', '1', '3', '0'],
        explanation: '1 asal sayı değildir; 2 en küçük ve tek çift asal sayıdır.'
      },
      {
        sentence: 'Yalnızca 1’e ve kendisine kalansız bölünebilen 1’den büyük sayılara _____ sayı denir.',
        answer: 'asal',
        wordBank: ['asal', 'çift', 'tek', 'ondalık'],
        explanation: 'Örnek asal sayılar: 2, 3, 5, 7, 11, 13...'
      }
    ],
    matchingPairs: [
      { left: 'En küçük asal sayı', right: '2' },
      { left: '1 sayısı', right: 'Ne asal ne bileşik sayıdır' },
      { left: '18’in asal çarpanları', right: '2 ve 3' },
      { left: 'İki basamaklı en küçük asal', right: '11' }
    ]
  },

  'MAT.6.1.4': {
    code: 'MAT.6.1.4',
    unit: 'Sayılar ve Nicelikler (1)',
    topic: 'Ortak Kat ve Ortak Bölen',
    title: 'Günlük hayat problemleri ya da matematiksel durumlar üzerinden ortak kat ve ortak böleni yorumlayabilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: 'İki zilden biri 6 dakikada bir, diğeri 8 dakikada bir çalmaktadır. İkisi birlikte saat 09.00’da çaldığına göre ilk kez tekrar saat kaçta birlikte çalarlar?',
        sampleAnswer: '6 ve 8’in en küçük ortak katını buluruz: 6’nın katları (6, 12, 18, 24...), 8’in katları (8, 16, 24...). Ortak kat 24 dakikadır. İlk kez 09.24’te birlikte çalarlar.',
        keyPoints: ['6 ve 8’in ortak katı = 24', 'Saat 09.24']
      }
    ],
    fillBlank: [
      {
        sentence: '12 ve 18 sayılarının en büyük ortak böleni _____ sayısıdır.',
        answer: '6',
        wordBank: ['6', '3', '9', '12'],
        explanation: 'Ortak bölenler 1, 2, 3 ve 6’dır; en büyüğü 6’dır.'
      }
    ],
    matchingPairs: [
      { left: 'Ortak bölen', right: 'İki sayıyı da kalansız bölen sayı' },
      { left: 'Ortak kat', right: 'İki sayının da katı olan sayı' },
      { left: '4 ve 6’nın en küçük ortak katı', right: '12' },
      { left: '10 ve 15’in en büyük ortak böleni', right: '5' }
    ]
  },

  'MAT.6.6.1': {
    code: 'MAT.6.6.1',
    unit: 'Veriden Olasılığa',
    topic: 'Deneysel Olasılık',
    title: 'Bir olayın olasılığını gözleme dayalı tahmin edebilme',
    openEnded: [
      {
        styleTag: 'Olasılık Yorumlama',
        prompt: 'Bir madeni para 20 kez havaya atılmış ve 12 kez yazı, 8 kez tura gelmiştir. Bu deney sonuçlarına göre yazı gelmesinin deneysel olasılığı nedir?',
        sampleAnswer: 'Deneysel olasılık = İstenen sonucun tekrar sayısı / Toplam deneme sayısı = 12 / 20 = 3 / 5 (veya %60).',
        keyPoints: ['12/20 = 3/5 veya %60']
      }
    ],
    fillBlank: [
      {
        sentence: 'Gerçekleştirilen bir deneyin sonuçlarına bakılarak hesaplanan olasılığa _____ olasılık denir.',
        answer: 'deneysel',
        wordBank: ['deneysel', 'kesin', 'imkânsız', 'geometrik'],
        explanation: 'Deneysel olasılık yapılan gözlem ve denemelere dayanır.'
      }
    ],
    matchingPairs: [
      { left: 'Deneysel olasılık', right: 'Gözlem ve deney sonuçlarına göre tahmin' },
      { left: 'İmkânsız olay', right: 'Olasılığı 0 olan olay' },
      { left: 'Kesin olay', right: 'Olasılığı 1 olan olay' },
      { left: 'Deneme sayısı arttıkça', right: 'Tahmin gerçeğe daha çok yaklaşır' }
    ]
  },

  'MAT.6.1.5': {
    code: 'MAT.6.1.5',
    unit: 'Sayılar ve Nicelikler (2)',
    topic: 'Ondalık Gösterimleri Çözümleme',
    title: 'Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme',
    openEnded: [
      {
        styleTag: 'İşlem Sorusu',
        prompt: '24,307 ondalık gösterimini basamak değerlerine göre çözümleyip her rakamın basamak adını yazınız.',
        sampleAnswer: '2×10 + 4×1 + 3×0,1 + 0×0,01 + 7×0,001. (2: onlar, 4: birler, 3: onda birler, 0: yüzde birler, 7: binde birler.)',
        keyPoints: ['Doğru çözümleme', 'Onda birler, yüzde birler, binde birler adları']
      }
    ],
    fillBlank: [
      {
        sentence: '3,45 ondalık gösteriminde "5" rakamı _____ basamağındadır.',
        answer: 'yüzde birler',
        wordBank: ['yüzde birler', 'onda birler', 'birler', 'binde birler'],
        explanation: 'Virgülden sonraki ilk basamak onda birler, ikinci basamak yüzde birlerdir.'
      }
    ],
    matchingPairs: [
      { left: '0,1', right: '1/10 (onda bir)' },
      { left: '0,01', right: '1/100 (yüzde bir)' },
      { left: '0,001', right: '1/1000 (binde bir)' },
      { left: '0,25', right: '25/100 = 1/4' }
    ]
  },

  'MAT.6.1.6': {
    code: 'MAT.6.1.6',
    unit: 'Sayılar ve Nicelikler (2)',
    topic: 'Kesir ve Bölme İlişkisi',
    title: 'Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: '3 özdeş pizza 4 arkadaşa eşit olarak paylaştırılacaktır. Her bir kişiye düşen pizza miktarını kesir ve ondalık gösterimle yazınız.',
        sampleAnswer: '3 pizza ÷ 4 kişi = 3/4 pizza. Ondalık olarak 3/4 = 75/100 = 0,75 pizza düşer.',
        keyPoints: ['3 ÷ 4 = 3/4', '0,75 ondalık gösterim']
      }
    ],
    fillBlank: [
      {
        sentence: 'Kesir çizgisi matematikte _____ işlemini temsil eder.',
        answer: 'bölme',
        wordBank: ['bölme', 'toplama', 'çıkarma', 'çarpma'],
        explanation: 'Örneğin 7/2 kesri "7 bölü 2" anlamına gelir.'
      }
    ],
    matchingPairs: [
      { left: '3 ÷ 5', right: '3/5 = 0,6' },
      { left: '1 ÷ 4', right: '1/4 = 0,25' },
      { left: '5 ÷ 2', right: '5/2 = 2,5' },
      { left: 'Pay / Payda', right: 'Bölünen / Bölen' }
    ]
  },

  'MAT.6.1.7': {
    code: 'MAT.6.1.7',
    unit: 'Sayılar ve Nicelikler (2)',
    topic: 'Kesir, Ondalık ve Yüzde Problemleri',
    title: 'Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: 'Bir öğrenci 240 sayfalık kitabın ilk gün 1/4’ünü, ikinci gün 2/6’sını okumuştur. Geriye okuması gereken kaç sayfa kalmıştır?',
        sampleAnswer: 'İlk gün: 240 × 1/4 = 60 sayfa. İkinci gün: 240 × 2/6 = 240 × 1/3 = 80 sayfa. Toplam okunan: 60 + 80 = 140 sayfa. Kalan: 240 − 140 = 100 sayfa.',
        keyPoints: ['60 + 80 = 140 okunan', '240 − 140 = 100 kalan']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir sayının %50’si o sayının _____’sine (1/2) eşittir.',
        answer: 'yarısı',
        wordBank: ['yarısı', 'çeyreği', 'tamamı', 'üçte biri'],
        explanation: '%50 = 50/100 = 1/2.'
      }
    ],
    matchingPairs: [
      { left: '%25', right: '1/4 (çeyrek)' },
      { left: '%50', right: '1/2 (yarım)' },
      { left: '%75', right: '3/4' },
      { left: '%10', right: '1/10 = 0,1' }
    ]
  },

  'MAT.6.1.8': {
    code: 'MAT.6.1.8',
    unit: 'Sayılar ve Nicelikler (2)',
    topic: 'Uzunluk Ölçme Birimleri',
    title: 'Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: '2,5 km uzunluğundaki bir yürüyüş parkurunun 850 metresini yürüyen biri geriye kaç metre yürümelidir?',
        sampleAnswer: '2,5 km = 2500 metre. Kalan mesafe = 2500 − 850 = 1650 metre.',
        keyPoints: ['2,5 km = 2500 m dönüşümü', '2500 − 850 = 1650 m']
      }
    ],
    fillBlank: [
      {
        sentence: '1 kilometre toplam _____ metreye eşittir.',
        answer: '1000',
        wordBank: ['1000', '100', '10', '500'],
        explanation: 'Uzunluk birimleri 10’ar kat büyür ve küçülür (km → m: ×1000).'
      }
    ],
    matchingPairs: [
      { left: '1 km', right: '1000 m' },
      { left: '1 m', right: '100 cm' },
      { left: '1 cm', right: '10 mm' },
      { left: '1 dm', right: '10 cm' }
    ]
  },

  'MAT.6.5.1': {
    code: 'MAT.6.5.1',
    unit: 'İstatistiksel Araştırma Süreci',
    topic: 'Kategorik ve Nicel Veri Dağılımları',
    title: 'Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme',
    openEnded: [
      {
        styleTag: 'Veri Yorumlama',
        prompt: 'Bir sınıfta öğrencilerin en sevdiği sporlar sorulmuştur: Futbol (12), Basketbol (8), Voleybol (6), Yüzme (4). Bu veri türü kategorik midir nicel midir? En çok tercih edilen spor sınıfın yüzde kaçıdır?',
        sampleAnswer: 'Sözel cevaplar (spor adları) olduğu için kategorik veridir. Toplam öğrenci = 12 + 8 + 6 + 4 = 30. En çok tercih edilen futbol 12/30 = 2/5 = %40’tır.',
        keyPoints: ['Kategorik veri', '12/30 = %40']
      }
    ],
    fillBlank: [
      {
        sentence: 'Ölçüm veya sayma ile sayısal değer alan verilere _____ veri denir.',
        answer: 'nicel',
        wordBank: ['nicel', 'kategorik', 'sözel', 'sabit'],
        explanation: 'Örneğin öğrenci sayısı ve sınav notu nicel veridir.'
      }
    ],
    matchingPairs: [
      { left: 'Kategorik veri', right: 'Renk, spor türü, memleket gibi sözel veri' },
      { left: 'Nicel veri', right: 'Boy, yaş, adet gibi sayısal veri' },
      { left: 'Aritmetik ortalama', right: 'Veri toplamı ÷ veri sayısı' },
      { left: 'Açıklık', right: 'En büyük değer − en küçük değer' }
    ]
  },

  'MAT.6.2.1': {
    code: 'MAT.6.2.1',
    unit: 'İşlemlerle Cebirsel Düşünme',
    topic: 'Cebirsel İfadeler',
    title: 'Gerçek yaşam durumlarında bilinen niceliklerden bilinmeyen niceliklere ilişkin muhakeme yapabilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: '"Bir sayının 3 katının 5 eksiği" ifadesini cebirsel olarak yazınız ve x = 7 için değerini hesaplayınız.',
        sampleAnswer: 'Cebirsel ifade: 3x − 5. x = 7 için: 3(7) − 5 = 21 − 5 = 16.',
        keyPoints: ['3x − 5 ifadesi', 'x = 7 için sonuç 16']
      }
    ],
    fillBlank: [
      {
        sentence: '4x + 7 cebirsel ifadesinde "x" harfine _____ (bilinmeyen) denir.',
        answer: 'değişken',
        wordBank: ['değişken', 'katsayı', 'sabit terim', 'payda'],
        explanation: 'Cebirsel ifadelerde harfler bilinmeyen niceliği (değişkeni) gösterir.'
      }
    ],
    matchingPairs: [
      { left: 'Bir sayının 2 fazlası', right: 'x + 2' },
      { left: 'Bir sayının 4 katı', right: '4x' },
      { left: 'Bir sayının yarısı', right: 'x / 2' },
      { left: 'Sabit terim (5x + 9)', right: '9' }
    ]
  },

  'MAT.6.2.2': {
    code: 'MAT.6.2.2',
    unit: 'İşlemlerle Cebirsel Düşünme',
    topic: 'Sayı ve Şekil Örüntüleri',
    title: 'Sayı ve şekil örüntülerini yorumlayabilme',
    openEnded: [
      {
        styleTag: 'İşlem Sorusu',
        prompt: '5, 9, 13, 17, ... sayı örüntüsünün kuralını yazınız ve 10. adımındaki sayıyı bulunuz.',
        sampleAnswer: 'Sayılar 4’er artmaktadır. Kural: 4n + 1. 10. adım: 4(10) + 1 = 41.',
        keyPoints: ['Kural: 4n + 1', '10. adım = 41']
      }
    ],
    fillBlank: [
      {
        sentence: '3n − 1 kuralına sahip örüntünün 5. terimi _____’tür.',
        answer: '14',
        wordBank: ['14', '15', '12', '16'],
        explanation: '3 × 5 − 1 = 15 − 1 = 14.'
      }
    ],
    matchingPairs: [
      { left: '2, 4, 6, 8...', right: 'Kuralı: 2n' },
      { left: '3, 6, 9, 12...', right: 'Kuralı: 3n' },
      { left: '4, 7, 10, 13...', right: 'Kuralı: 3n + 1' },
      { left: 'n (adım sayısı)', right: 'Örüntüdeki sırayı gösterir' }
    ]
  },

  'MAT.6.2.3': {
    code: 'MAT.6.2.3',
    unit: 'İşlemlerle Cebirsel Düşünme',
    topic: 'Algoritmalar',
    title: 'Cebirsel ifadeler içeren durumlardaki algoritmaları yorumlayabilme',
    openEnded: [
      {
        styleTag: 'Algoritma Sorusu',
        prompt: 'Bir makineye x sayısı girildiğinde önce 2 ile çarpılıyor, ardından sonuca 6 eklenip çıkışa veriliyor. Makineye 9 girerse çıkış sayısı kaç olur? İşlem kuralını cebirsel yazınız.',
        sampleAnswer: 'Kural: 2x + 6. Giriş x = 9 için çıkış = 2(9) + 6 = 18 + 6 = 24.',
        keyPoints: ['Kural: 2x + 6', 'Çıkış: 24']
      }
    ],
    fillBlank: [
      {
        sentence: 'Bir problemin çözümünde izlenen sıralı işlem adımlarına _____ denir.',
        answer: 'algoritma',
        wordBank: ['algoritma', 'açıklık', 'kesir', 'örneklem'],
        explanation: 'Algoritmalar adım adım net kurallardan oluşur.'
      }
    ],
    matchingPairs: [
      { left: 'Giriş', right: 'Algoritmaya verilen ilk değer' },
      { left: 'İşlem adımı', right: 'Sayıya uygulanan kural' },
      { left: 'Çıkış', right: 'Kurallar sonrası elde edilen sonuç' },
      { left: 'Sıra önemi', right: 'Adım sırası sonucu değiştirir' }
    ]
  },

  'MAT.6.3.1': {
    code: 'MAT.6.3.1',
    unit: 'Geometrik Şekiller',
    topic: 'İki Paralel Doğru ve Bir Kesenle Oluşan Açılar',
    title: 'Düzlemde iki paralel doğru ve bir kesen ile oluşan açıları sınıflandırabilme',
    openEnded: [
      {
        styleTag: 'Geometri Sorusu',
        prompt: 'Paralel iki doğruyu bir kesen doğrunun kestiği şekilde oluşan yöndeş, iç ters ve dış ters açı çiftlerinin ölçüleri arasında nasıl bir ilişki vardır?',
        sampleAnswer: 'İki paralel doğru bir kesenle kesildiğinde oluşan yöndeş açıların ölçüleri eşittir, iç ters açıların ölçüleri eşittir ve dış ters açıların ölçüleri eşittir.',
        keyPoints: ['Yöndeş açılar eşit', 'İç ters ve dış ters açılar eşit']
      }
    ],
    fillBlank: [
      {
        sentence: 'Ölçüleri toplamı 180° olan iki açıya _____ açılar denir.',
        answer: 'bütünler',
        wordBank: ['bütünler', 'tümler', 'dar', 'dik'],
        explanation: 'Tümler açıların toplamı 90°, bütünler açıların toplamı 180°’dir.'
      }
    ],
    matchingPairs: [
      { left: 'Tümler açılar', right: 'Toplamları 90° olan açılar' },
      { left: 'Bütünler açılar', right: 'Toplamları 180° olan açılar' },
      { left: 'Ters açılar', right: 'Ölçüleri birbirine eşittir' },
      { left: 'Yöndeş açılar', right: 'Aynı yöne bakan eş açılar' }
    ]
  },

  'MAT.6.3.2': {
    code: 'MAT.6.3.2',
    unit: 'Geometrik Şekiller',
    topic: 'Paralel Doğrular ve Kesenlerin Oluşturduğu Şekiller',
    title: 'İki paralel doğrunun iki kesenle oluşturduğu şekillerin özelliklerine dair çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Geometri Sorusu',
        prompt: 'Paralel iki doğru ile iki farklı kesenin oluşturduğu dörtgenlerden hangilerinde karşılıklı kenarlar birbirine paraleldir?',
        sampleAnswer: 'Eğer iki kesen de birbirine paralelse paralelkenar (özel olarak dikdörtgen, kare veya eşkenar dörtgen) oluşur. Sadece iki kenar paralelse yamuk oluşur.',
        keyPoints: ['Paralelkenar / dikdörtgen / kare / eşkenar dörtgen', 'En az bir çift paralel kenar: yamuk']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yalnızca en az bir çift karşılıklı kenarı paralel olan dörtgene _____ denir.',
        answer: 'yamuk',
        wordBank: ['yamuk', 'üçgen', 'daire', 'beşgen'],
        explanation: 'Yamukta paralel olan kenarlara alt taban ve üst taban denir.'
      }
    ],
    matchingPairs: [
      { left: 'Paralelkenar', right: 'Karşılıklı kenarları paralel ve eşit dörtgen' },
      { left: 'Yamuk', right: 'En az bir çift kenarı paralel dörtgen' },
      { left: 'Dikdörtgen', right: 'Tüm açıları 90° olan paralelkenar' },
      { left: 'Kare', right: 'Tüm kenarları eşit ve tüm açıları 90°' }
    ]
  },

  'MAT.6.3.3': {
    code: 'MAT.6.3.3',
    unit: 'Geometrik Şekiller',
    topic: 'Dörtgenlerde Köşegen Özellikleri',
    title: 'Birbirlerini ortalayan doğru parçalarını köşegen kabul eden dörtgenlere yönelik çıkarım yapabilme',
    openEnded: [
      {
        styleTag: 'Geometri Sorusu',
        prompt: 'Köşegenleri birbirini hem dik kesen hem de ortalayan dörtgenler hangileridir?',
        sampleAnswer: 'Kare ve eşkenar dörtgenin köşegenleri birbirini dik keser ve ortalar.',
        keyPoints: ['Kare', 'Eşkenar dörtgen']
      }
    ],
    fillBlank: [
      {
        sentence: 'Köşegen uzunlukları birbirine eşit olan ve tüm açıları 90° olan dörtgenler kare ve _____’dir.',
        answer: 'dikdörtgen',
        wordBank: ['dikdörtgen', 'yamuk', 'eşkenar dörtgen', 'üçgen'],
        explanation: 'Kare ve dikdörtgenin köşegenleri eşittir ve birbirini ortalar.'
      }
    ],
    matchingPairs: [
      { left: 'Kare', right: 'Köşegenler eşit, dik kesişir ve ortalar' },
      { left: 'Dikdörtgen', right: 'Köşegenler eşit ve birbirini ortalar' },
      { left: 'Eşkenar dörtgen', right: 'Köşegenler dik kesişir ve ortalar' },
      { left: 'Paralelkenar', right: 'Köşegenler birbirini ortalar' }
    ]
  },

  'MAT.6.3.4': {
    code: 'MAT.6.3.4',
    unit: 'Geometrik Şekiller',
    topic: 'Üçgen ve Dörtgenlerde Açı Problemleri',
    title: 'Üçgen, yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin açıları ile ilgili problemleri çözebilme',
    openEnded: [
      {
        styleTag: 'Geometri Sorusu',
        prompt: 'Bir üçgenin iki iç açısının ölçüsü 48° ve 72° olduğuna göre üçüncü iç açısının ölçüsü kaç derecedir?',
        sampleAnswer: 'Üçgenin iç açıları toplamı 180°’dir. 48° + 72° = 120°. Üçüncü açı = 180° − 120° = 60°.',
        keyPoints: ['İç açılar toplamı = 180°', 'Sonuç = 60°']
      }
    ],
    fillBlank: [
      {
        sentence: 'Tüm dörtgenlerin iç açılarının toplamı _____ derecedir.',
        answer: '360',
        wordBank: ['360', '180', '90', '270'],
        explanation: 'Üçgenlerin 180°, dörtgenlerin 360°’dir.'
      }
    ],
    matchingPairs: [
      { left: 'Üçgen iç açıları toplamı', right: '180°' },
      { left: 'Dörtgen iç açıları toplamı', right: '360°' },
      { left: 'Eşkenar üçgenin her açısı', right: '60°' },
      { left: 'Karenin her iç açısı', right: '90°' }
    ]
  },

  'MAT.6.4.1': {
    code: 'MAT.6.4.1',
    unit: 'Geometrik Nicelikler',
    topic: 'Uzunluk ve Alan Ölçme Birimleri',
    title: 'Uzunluk ve alan ölçme birimleri arasındaki ilişkilerle ilgili analojik akıl yürütebilme',
    openEnded: [
      {
        styleTag: 'İşlem Sorusu',
        prompt: '1 m uzunluk 100 cm olduğuna göre 1 m² alan kaç cm² eder? Sebebini kısaca açıklayınız.',
        sampleAnswer: 'Alan iki boyutludur (en × boy). 1 m² = 1 m × 1 m = 100 cm × 100 cm = 10.000 cm².',
        keyPoints: ['100 × 100 = 10.000 cm²', 'İki boyutlu olma mantığı']
      }
    ],
    fillBlank: [
      {
        sentence: 'Alan ölçme birimleri birbirine çevrilirken her adımda _____ ile çarpılır veya bölünür.',
        answer: '100',
        wordBank: ['100', '10', '1000', '50'],
        explanation: 'Uzunlukta 10’ar, alanda 100’er dönüşüm yapılır.'
      }
    ],
    matchingPairs: [
      { left: '1 m²', right: '10.000 cm²' },
      { left: '1 cm²', right: '100 mm²' },
      { left: '1 ar (a)', right: '100 m²' },
      { left: '1 dönüm (dekar)', right: '1000 m²' }
    ]
  },

  'MAT.6.4.2': {
    code: 'MAT.6.4.2',
    unit: 'Geometrik Nicelikler',
    topic: 'Paralelkenar ve Üçgenin Alan Bağıntısı',
    title: 'Dikdörtgenin alan bağıntısına yönelik deneyimlerini paralelkenar ve üçgenin alan bağıntılarına yansıtabilme',
    openEnded: [
      {
        styleTag: 'Geometri Sorusu',
        prompt: 'Tabanı 12 cm ve bu tabana ait yüksekliği 8 cm olan bir üçgenin alanını hesaplayınız.',
        sampleAnswer: 'Üçgenin alanı = (taban × yükseklik) / 2 = (12 × 8) / 2 = 96 / 2 = 48 cm².',
        keyPoints: ['Formül: (a × h) / 2', 'Sonuç: 48 cm²']
      }
    ],
    fillBlank: [
      {
        sentence: 'Paralelkenarın alanı, bir taban uzunluğu ile o tabana ait _____ çarpımına eşittir.',
        answer: 'yüksekliğin',
        wordBank: ['yüksekliğin', 'çevrenin', 'açının', 'köşegenin'],
        explanation: 'Paralelkenarın alanı = taban × yükseklik.'
      }
    ],
    matchingPairs: [
      { left: 'Dikdörtgen alanı', right: 'Kısa kenar × uzun kenar' },
      { left: 'Paralelkenar alanı', right: 'Taban × yükseklik' },
      { left: 'Üçgen alanı', right: '(Taban × yükseklik) ÷ 2' },
      { left: 'Kare alanı', right: 'Kenar × kenar' }
    ]
  },

  'MAT.6.4.3': {
    code: 'MAT.6.4.3',
    unit: 'Geometrik Nicelikler',
    topic: 'Alan Problemleri',
    title: 'Geometrik şekillerin alanları ile modellenen gerçek yaşam durumlarına yönelik problem çözebilme',
    openEnded: [
      {
        styleTag: 'Problem Çözme',
        prompt: 'Tabanı 15 m ve yüksekliği 10 m olan paralelkenar biçimindeki bir bahçenin tamamı çimle kaplanacaktır. Çimin metrekaresi 40 TL ise toplam maliyet kaç TL olur?',
        sampleAnswer: 'Bahçenin alanı = 15 × 10 = 150 m². Toplam maliyet = 150 × 40 = 6000 TL.',
        keyPoints: ['Alan = 150 m²', 'Maliyet = 6000 TL']
      }
    ],
    fillBlank: [
      {
        sentence: 'Kenar uzunlukları 6 m ve 9 m olan dikdörtgen bir odanın alanı _____ m²’dir.',
        answer: '54',
        wordBank: ['54', '30', '15', '45'],
        explanation: '6 × 9 = 54 m².'
      }
    ],
    matchingPairs: [
      { left: 'Bahçe çim maliyeti', right: 'Alan × birim fiyat' },
      { left: 'Birleşik şekil alanı', right: 'Parçalara ayırıp topla' },
      { left: 'Boyalı bölge alanı', right: 'Büyük alandan küçük alanı çıkar' },
      { left: 'Alan birimi', right: 'm², cm², km²' }
    ]
  }
};

export const MAT_EXAM_PERIODS = [
  {
    id: 'mat-1d1y',
    title: '1. Dönem 1. Yazılı',
    shortTitle: '1.D · 1.Y',
    yearLabel: '2026-2027 (Ülke Geneli Ortak Sınav)',
    sourceNote: 'MEB Ülke Geneli Ortak Yazılı Sınav Kılavuzu (Ek-1)',
    scenarios: [
      {
        id: 'mat-1d1y-ortak',
        number: 1,
        title: 'Ülke Geneli Ortak Sınav',
        mebTotalQuestions: 7,
        distribution: [
          { code: 'MAT.6.1.1', count: 1 },
          { code: 'MAT.6.1.2', count: 1 },
          { code: 'MAT.6.1.3', count: 1 },
          { code: 'MAT.6.1.4', count: 1 },
          { code: 'MAT.6.6.1', count: 2 },
          { code: 'MAT.6.1.5', count: 1 }
        ]
      }
    ]
  },
  {
    id: 'mat-1d2y',
    title: '1. Dönem 2. Yazılı',
    shortTitle: '1.D · 2.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'mat-1d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 7, distribution: [{ code: 'MAT.6.1.5', count: 1 }, { code: 'MAT.6.1.6', count: 1 }, { code: 'MAT.6.1.7', count: 2 }, { code: 'MAT.6.1.8', count: 1 }, { code: 'MAT.6.5.1', count: 2 }] },
      { id: 'mat-1d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 7, distribution: [{ code: 'MAT.6.1.6', count: 1 }, { code: 'MAT.6.1.7', count: 2 }, { code: 'MAT.6.1.8', count: 2 }, { code: 'MAT.6.5.1', count: 2 }] },
      { id: 'mat-1d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 6, distribution: [{ code: 'MAT.6.1.5', count: 1 }, { code: 'MAT.6.1.6', count: 1 }, { code: 'MAT.6.1.7', count: 2 }, { code: 'MAT.6.1.8', count: 1 }, { code: 'MAT.6.5.1', count: 1 }] },
      { id: 'mat-1d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 7, distribution: [{ code: 'MAT.6.6.1', count: 1 }, { code: 'MAT.6.1.6', count: 1 }, { code: 'MAT.6.1.7', count: 2 }, { code: 'MAT.6.1.8', count: 2 }, { code: 'MAT.6.5.1', count: 1 }] },
      { id: 'mat-1d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 6, distribution: [{ code: 'MAT.6.1.5', count: 2 }, { code: 'MAT.6.1.6', count: 1 }, { code: 'MAT.6.1.7', count: 2 }, { code: 'MAT.6.1.8', count: 1 }] }
    ]
  },
  {
    id: 'mat-2d1y',
    title: '2. Dönem 1. Yazılı',
    shortTitle: '2.D · 1.Y',
    yearLabel: '2025-2026 (Ülke Geneli Ortak Sınav)',
    sourceNote: 'MEB Ülke Geneli Ortak Yazılı Sınav Kılavuzu (Ek-2)',
    scenarios: [
      {
        id: 'mat-2d1y-ortak',
        number: 1,
        title: 'Ülke Geneli Ortak Sınav',
        mebTotalQuestions: 8,
        distribution: [
          { code: 'MAT.6.1.7', count: 1 },
          { code: 'MAT.6.6.1', count: 1 },
          { code: 'MAT.6.3.1', count: 1 },
          { code: 'MAT.6.3.2', count: 1 },
          { code: 'MAT.6.3.3', count: 1 },
          { code: 'MAT.6.3.4', count: 2 },
          { code: 'MAT.6.2.1', count: 1 }
        ]
      }
    ]
  },
  {
    id: 'mat-2d2y',
    title: '2. Dönem 2. Yazılı',
    shortTitle: '2.D · 2.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'mat-2d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 8, distribution: [{ code: 'MAT.6.2.1', count: 1 }, { code: 'MAT.6.2.2', count: 1 }, { code: 'MAT.6.2.3', count: 1 }, { code: 'MAT.6.4.1', count: 1 }, { code: 'MAT.6.4.2', count: 2 }, { code: 'MAT.6.4.3', count: 2 }] },
      { id: 'mat-2d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 7, distribution: [{ code: 'MAT.6.2.2', count: 1 }, { code: 'MAT.6.2.3', count: 2 }, { code: 'MAT.6.4.1', count: 1 }, { code: 'MAT.6.4.2', count: 1 }, { code: 'MAT.6.4.3', count: 2 }] },
      { id: 'mat-2d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 8, distribution: [{ code: 'MAT.6.2.1', count: 1 }, { code: 'MAT.6.2.2', count: 2 }, { code: 'MAT.6.2.3', count: 1 }, { code: 'MAT.6.4.1', count: 1 }, { code: 'MAT.6.4.2', count: 1 }, { code: 'MAT.6.4.3', count: 2 }] },
      { id: 'mat-2d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 8, distribution: [{ code: 'MAT.6.2.1', count: 1 }, { code: 'MAT.6.2.2', count: 1 }, { code: 'MAT.6.2.3', count: 2 }, { code: 'MAT.6.4.1', count: 1 }, { code: 'MAT.6.4.2', count: 1 }, { code: 'MAT.6.4.3', count: 2 }] },
      { id: 'mat-2d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'MAT.6.2.1', count: 1 }, { code: 'MAT.6.2.2', count: 2 }, { code: 'MAT.6.2.3', count: 1 }, { code: 'MAT.6.4.1', count: 1 }, { code: 'MAT.6.4.2', count: 2 }] },
      { id: 'mat-2d2y-s6', number: 6, title: 'Senaryo 6', mebTotalQuestions: 7, distribution: [{ code: 'MAT.6.2.1', count: 1 }, { code: 'MAT.6.2.2', count: 1 }, { code: 'MAT.6.2.3', count: 2 }, { code: 'MAT.6.4.1', count: 1 }, { code: 'MAT.6.4.2', count: 2 }] }
    ]
  }
];
