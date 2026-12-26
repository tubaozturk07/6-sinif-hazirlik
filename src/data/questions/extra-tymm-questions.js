// 6. Sınıf DKAB (TYMM) — 20 kavrama eklenen 5'er yeni MEB tarzı çoktan seçmeli soru (+100 soru).
// Mevcut 1300 soruluk havuzla birleşerek toplam 1400 soru (her kavramda 70 soru) oluşturur.

export const EXTRA_QUESTIONS_BY_CONCEPT = {
  'nubuvvet-risalet': [
    {
      id: 'nr-ex-01',
      conceptId: 'nubuvvet-risalet',
      difficulty: 'kolay',
      question: '"Andolsun, Allah’ın Resulü’nde sizin için güzel bir örnek vardır." (Ahzâb, 21) ayeti peygamberlerin hangi yönünü vurgular?',
      options: ['Üsve-i hasene (güzel örnek) oluşunu', 'Meleklerden yaratılmış oluşunu', 'Yalnızca kendi kavmine geldiğini', 'Dünya işlerinden tamamen uzak durduğunu'],
      answerIndex: 0,
      explanation: 'Ayette peygamberimizin tüm Müslümanlar için en güzel örnek (üsve-i hasene) olduğu ifade edilmektedir.'
    },
    {
      id: 'nr-ex-02',
      conceptId: 'nubuvvet-risalet',
      difficulty: 'orta',
      question: 'Bir öğrenci ödevinde "Emanet sıfatı peygamberlerin akıllı ve zeki olmalarını ifade eder." yazmıştır. Bu bilgiyi doğru düzeltmek için hangi değişiklik yapılmalıdır?',
      options: ['Emanet yerine fetanet yazılmalıdır.', 'Emanet yerine ismet yazılmalıdır.', 'Akıllı ve zeki yerine sabırlı yazılmalıdır.', 'Peygamberler yerine sahabe yazılmalıdır.'],
      answerIndex: 0,
      explanation: 'Akıllı ve zeki olmayı ifade eden sıfat fetanettir; emanet ise güvenilir olmak demektir.'
    },
    {
      id: 'nr-ex-03',
      conceptId: 'nubuvvet-risalet',
      difficulty: 'orta',
      question: 'Kendisine yeni bir ilahi kitap ve şeriat verilmeyip önceki peygamberin kitabıyla insanları uyaran elçiye özellikle ne ad verilir?',
      options: ['Sahabe', 'Nebi', 'Melek', 'Müctehid'],
      answerIndex: 1,
      explanation: 'Yeni bir kitap verilen elçilere resul, önceki resulün getirdiği vahyi sürdüren peygamberlere nebi denir.'
    },
    {
      id: 'nr-ex-04',
      conceptId: 'nubuvvet-risalet',
      difficulty: 'zor',
      question: 'Peygamberlerin aynı zamanda insan olmalarının insanlık açısından en önemli hikmeti aşağıdakilerden hangisidir?',
      options: ['Mazeret bırakmadan uygulanabilir bir örnek olmaları', 'Hiç hastalanmamaları ve yorulmamaları', 'Yalnızca zenginlerle iletişim kurmaları', 'Her zaman mucize göstermeleri'],
      answerIndex: 0,
      explanation: 'Peygamberler bizim gibi insan oldukları için davranışları herkes tarafından örnek alınıp uygulanabilir.'
    },
    {
      id: 'nr-ex-05',
      conceptId: 'nubuvvet-risalet',
      difficulty: 'kolay',
      question: 'Peygamberlerin günah işlemekten korunmuş olmalarını anlatan sıfat hangisidir?',
      options: ['Sıdk', 'Fetanet', 'İsmet', 'Tebliğ'],
      answerIndex: 2,
      explanation: 'İsmet sıfatı, peygamberlerin günahlardan korunmuş olmasını ifade eder.'
    }
  ],

  'vahiy-teblig': [
    {
      id: 'vt-ex-01',
      conceptId: 'vahiy-teblig',
      difficulty: 'kolay',
      question: 'Allah’ın emir, yasak ve öğütlerini peygamberlerine ulaştırmakla görevli melek hangisidir?',
      options: ['Mikâil (a.s.)', 'Cebrail (a.s.)', 'İsrâfil (a.s.)', 'Azrâil (a.s.)'],
      answerIndex: 1,
      explanation: 'Dört büyük melekten vahiy getirmekle görevli olan Cebrail (a.s.)’dır.'
    },
    {
      id: 'vt-ex-02',
      conceptId: 'vahiy-teblig',
      difficulty: 'orta',
      question: '"Ey Peygamber! Rabbinden sana indirileni tebliğ et..." (Mâide, 67) ayetine göre peygamberden beklenen temel tutum hangisidir?',
      options: ['Vahyi eksiksiz ve değiştirmeden ulaştırmak', 'Vahyi yalnızca yakın çevresiyle paylaşmak', 'Sadece ibadetleri anlatmak', 'Kendi yorumuna göre değiştirmek'],
      answerIndex: 0,
      explanation: 'Tebliğ, Allah’tan alınan mesajın hiçbir ekleme veya eksiltme yapılmadan insanlara duyurulmasıdır.'
    },
    {
      id: 'vt-ex-03',
      conceptId: 'vahiy-teblig',
      difficulty: 'orta',
      question: 'Bütün peygamberlerin insanlara tebliğ ettiği ortak temel inanç ilkesi aşağıdakilerden hangisidir?',
      options: ['Tevhid (Allah’ın birliği)', 'Sadece ticaretle uğraşmak', 'Göçebe yaşam sürmek', 'Aynı dili konuşmak'],
      answerIndex: 0,
      explanation: 'Tüm peygamberler insanları yalnızca tek olan Allah’a inanmaya (tevhide) çağırmıştır.'
    },
    {
      id: 'vt-ex-04',
      conceptId: 'vahiy-teblig',
      difficulty: 'zor',
      question: 'İnsan aklının tek başına bilemeyeceği ve ancak vahiy yoluyla öğrenebileceği konulara aşağıdakilerden hangisi örnek gösterilemez?',
      options: ['Ahiret hayatının aşamaları', 'İbadetlerin nasıl kılınacağı', 'Suyun deniz seviyesinde 100 °C’de kaynaması', 'Cennet ve cehennem bilgisi'],
      answerIndex: 2,
      explanation: 'Suyun kaynama noktası deney ve gözlemle (akıl ve bilimle) öğrenilebilir.'
    },
    {
      id: 'vt-ex-05',
      conceptId: 'vahiy-teblig',
      difficulty: 'kolay',
      question: 'Kur’an-ı Kerim’de geçmiş peygamberlerin hayatlarından ders almak için anlatılan olaylara ne ad verilir?',
      options: ['Kıssa', 'Mahya', 'Naat', 'Kamet'],
      answerIndex: 0,
      explanation: 'Kıssalar geçmiş peygamberlerin ibret ve öğüt dolu hayat kesitleridir.'
    }
  ],

  'ilahi-kitaplar': [
    {
      id: 'ik-ex-01',
      conceptId: 'ilahi-kitaplar',
      difficulty: 'kolay',
      question: 'İlahi kitapların indiriliş sırası aşağıdakilerden hangisinde doğru verilmiştir?',
      options: ['Zebur – Tevrat – İncil – Kur’an', 'Tevrat – Zebur – İncil – Kur’an', 'İncil – Tevrat – Zebur – Kur’an', 'Tevrat – İncil – Zebur – Kur’an'],
      answerIndex: 1,
      explanation: 'İlahi kitaplar sırasıyla Tevrat, Zebur, İncil ve Kur’an-ı Kerim olarak gönderilmiştir.'
    },
    {
      id: 'ik-ex-02',
      conceptId: 'ilahi-kitaplar',
      difficulty: 'orta',
      question: 'Kendisine 30 sayfa suhuf gönderilen peygamber aşağıdakilerden hangisidir?',
      options: ['Hz. Âdem (a.s.)', 'Hz. Şit (a.s.)', 'Hz. İdris (a.s.)', 'Hz. İbrahim (a.s.)'],
      answerIndex: 2,
      explanation: 'Suhuf dağılımı: Hz. Âdem 10, Hz. Şit 50, Hz. İdris 30 ve Hz. İbrahim 10 sayfadır.'
    },
    {
      id: 'ik-ex-03',
      conceptId: 'ilahi-kitaplar',
      difficulty: 'orta',
      question: '"Şüphesiz o Zikr’i (Kur’an’ı) biz indirdik ve onu mutlaka biz koruyacağız." (Hicr, 9) ayeti Kur’an’ın hangi özelliğini bildirir?',
      options: ['Değişikliğe uğramadan günümüze ulaşmasını', 'Sadece Arapça okunacağını', 'Sadece Ramazan ayında okunacağını', 'Dört yılda tamamlandığını'],
      answerIndex: 0,
      explanation: 'Ayet, Kur’an-ı Kerim’in Allah tarafından korunduğunu ve bozulmadan kalacağını müjdeler.'
    },
    {
      id: 'ik-ex-04',
      conceptId: 'ilahi-kitaplar',
      difficulty: 'zor',
      question: 'Kur’an-ı Kerim’in tüm çağlara ve bütün insanlığa hitap etmesi onun hangi özelliğini ifade eder?',
      options: ['Evrensel olması', 'Yerel olması', 'Tarihsel olması', 'Sınırlı olması'],
      answerIndex: 0,
      explanation: 'Evrensellik, Kur’an’ın tek bir millete değil tüm insanlığa hitap etmesi demektir.'
    },
    {
      id: 'ik-ex-05',
      conceptId: 'ilahi-kitaplar',
      difficulty: 'kolay',
      question: 'Hz. Davud (a.s.)’a indirilen ilahi kitap aşağıdakilerden hangisidir?',
      options: ['Tevrat', 'Zebur', 'İncil', 'Suhuf'],
      answerIndex: 1,
      explanation: 'Zebur, Hz. Davud’a (a.s.) indirilen ilahi kitaptır.'
    }
  ],

  'felak-suresi': [
    {
      id: 'fs-ex-01',
      conceptId: 'felak-suresi',
      difficulty: 'kolay',
      question: 'Felak suresinin adını aldığı "felak" kelimesinin anlamı nedir?',
      options: ['Sabah aydınlığı', 'Gece karanlığı', 'Güçlü rüzgâr', 'Yüce dağ'],
      answerIndex: 0,
      explanation: 'Felak kelimesi "sabah aydınlığı" anlamına gelir.'
    },
    {
      id: 'fs-ex-02',
      conceptId: 'felak-suresi',
      difficulty: 'orta',
      question: 'Arkadaşının başarısını kıskanıp başarısız olmasını içten içe isteyen birinin durumu Felak suresindeki hangi kavramla anlatılır?',
      options: ['Şükür', 'Haset', 'Tevekkül', 'Sabır'],
      answerIndex: 1,
      explanation: 'Haset, başkasının iyiliğini kıskanmaktır ve Felak suresinde hasetçinin şerrinden Allah’a sığınılır.'
    },
    {
      id: 'fs-ex-03',
      conceptId: 'felak-suresi',
      difficulty: 'orta',
      question: 'Felak ve Nâs surelerine birlikte "Muavvizeteyn" denmesinin temel sebebi nedir?',
      options: ['İkisinin de uzun sureler olması', 'Her türlü kötülükten Allah’a sığınmayı öğreten koruyucu sureler olmaları', 'Sadece bayramlarda okunmaları', 'Aynı peygamberin adını taşımaları'],
      answerIndex: 1,
      explanation: 'Muavvizeteyn "iki sığınılan / koruyucu sure" anlamına gelir.'
    },
    {
      id: 'fs-ex-04',
      conceptId: 'felak-suresi',
      difficulty: 'zor',
      question: 'Aşağıdakilerden hangisi Felak suresinde şerrinden Allah’a sığınılan durumlardan biri değildir?',
      options: ['Yaratılan şeylerin şerri', 'Karanlığın çöktüğü gecenin şerri', 'Haset edenin şerri', 'Sabah güneşinin doğuşu'],
      answerIndex: 3,
      explanation: 'Surede sabahın Rabbi olan Allah’a sığınılır; sabahın doğuşu bir şer değildir.'
    },
    {
      id: 'fs-ex-05',
      conceptId: 'felak-suresi',
      difficulty: 'kolay',
      question: 'Felak suresi Kur’an-ı Kerim’in kaçıncı suresidir ve kaç ayetten oluşur?',
      options: ['113. sure – 5 ayet', '105. sure – 5 ayet', '114. sure – 6 ayet', '112. sure – 4 ayet'],
      answerIndex: 0,
      explanation: 'Felak suresi 113. suredir ve 5 ayettir.'
    }
  ],

  'ramazan-oruc': [
    {
      id: 'ro-ex-01',
      conceptId: 'ramazan-oruc',
      difficulty: 'kolay',
      question: 'Ramazan ayına "Kur’an ayı" denmesinin en önemli sebebi aşağıdakilerden hangisidir?',
      options: ['Kur’an-ı Kerim’in bu ayda indirilmeye başlanması', 'Sadece bu ayda camiye gidilmesi', 'Kış mevsimine denk gelmesi', 'Bayramla başlaması'],
      answerIndex: 0,
      explanation: 'Kur’an-ı Kerim Ramazan ayı içindeki Kadir Gecesi’nde indirilmeye başlanmıştır.'
    },
    {
      id: 'ro-ex-02',
      conceptId: 'ramazan-oruc',
      difficulty: 'orta',
      question: 'Oruç ibadetinin kimlere farz olduğu aşağıdakilerin hangisinde eksiksiz verilmiştir?',
      options: ['Akıllı, ergen ve sağlığı yerinde Müslümanlara', 'Tüm çocuklara ve yaşlılara', 'Yalnızca erkeklere', 'Sadece hacca gidenlere'],
      answerIndex: 0,
      explanation: 'Oruç akıllı, ergenlik çağına girmiş ve sağlığı elveren Müslümanlara farzdır.'
    },
    {
      id: 'ro-ex-03',
      conceptId: 'ramazan-oruc',
      difficulty: 'orta',
      question: 'Oruç tutarken sinirlenip kaba söz söylemekten kaçınan bir öğrenci, orucun hangi yönüne dikkat etmiştir?',
      options: ['Ahlaki ve manevi olgunluk yönüne', 'Sadece aç kalma yönüne', 'Zamanı ölçme yönüne', 'Spor yapma yönüne'],
      answerIndex: 0,
      explanation: 'Oruç yalnızca mideyle değil; dil, göz ve davranışlarla da kötülükten uzak durmayı gerektirir.'
    },
    {
      id: 'ro-ex-04',
      conceptId: 'ramazan-oruc',
      difficulty: 'zor',
      question: 'Aşağıdakilerden hangisi oruç ibadetinin toplumsal faydalarından biridir?',
      options: ['İhtiyaç sahiplerinin hâlini anlayıp yardımlaşmayı artırması', 'İnsanın daha hızlı koşmasını sağlaması', 'Yalnızca bireysel olarak uyku düzenini değiştirmesi', 'Ticari kârı garanti etmesi'],
      answerIndex: 0,
      explanation: 'Açlığı deneyimlemek empati, paylaşma ve dayanışma duygularını güçlendirir.'
    },
    {
      id: 'ro-ex-05',
      conceptId: 'ramazan-oruc',
      difficulty: 'kolay',
      question: 'Oruç ibadeti İslam’ın beş şartı içinde yer alır. Aşağıdakilerden hangisi Kur’an’da orucun farz kılındığını bildiren suredir?',
      options: ['Bakara suresi (183. ayet)', 'Fil suresi', 'Felak suresi', 'Kevser suresi'],
      answerIndex: 0,
      explanation: 'Bakara suresi 183. ayette orucun müminlere farz kılındığı bildirilir.'
    }
  ],

  'sahur-imsak-iftar': [
    {
      id: 'si-ex-01',
      conceptId: 'sahur-imsak-iftar',
      difficulty: 'kolay',
      question: 'Orucun başladığı ve yeme içmenin sona erdiği vakte ne ad verilir?',
      options: ['İmsak', 'İftar', 'Teravih', 'Kuşluk'],
      answerIndex: 0,
      explanation: 'İmsak vaktinin girmesiyle oruç başlar ve sabah namazı vakti girer.'
    },
    {
      id: 'si-ex-02',
      conceptId: 'sahur-imsak-iftar',
      difficulty: 'orta',
      question: '"Sahura kalkın, çünkü sahurda bereket vardır." hadisi aşağıdakilerden hangisini öğütler?',
      options: ['Sahur yemeğinin sünnet ve bereketli olduğunu', 'Sahursuz orucun geçersiz olduğunu', 'İftarın geciktirilmesi gerektiğini', 'Öğlen yemek yenmesini'],
      answerIndex: 0,
      explanation: 'Sahura kalkmak Peygamberimizin sünnetidir; bedene güç verir ve bereketlidir.'
    },
    {
      id: 'si-ex-03',
      conceptId: 'sahur-imsak-iftar',
      difficulty: 'orta',
      question: 'Orucun akşam ezanı okunduğunda aşağıdakilerden hangisiyle açılması sünnettir?',
      options: ['Hurma veya su ile', 'Soğuk gazlı içecekle', 'Çikolata ile', 'Tuzsuz ekmekle'],
      answerIndex: 0,
      explanation: 'Orucu hurma veya su ile açmak Peygamberimizin güzel sünnetlerindendir.'
    },
    {
      id: 'si-ex-04',
      conceptId: 'sahur-imsak-iftar',
      difficulty: 'zor',
      question: 'Bir öğrenci "İftar vakti sabah ezanıyla başlar, imsak ise akşam yemeğidir." demiştir. Doğru sıralama hangisidir?',
      options: ['İmsak: orucun başlaması, İftar: akşam ezanıyla orucun açılması', 'İmsak: akşam yemeği, İftar: öğle uykusu', 'İkisinin de anlamı aynıdır', 'Sahur: akşam ezanından sonraki yemek'],
      answerIndex: 0,
      explanation: 'Oruç imsak vaktinde başlar, akşam ezanıyla birlikte iftarla sona erer.'
    },
    {
      id: 'si-ex-05',
      conceptId: 'sahur-imsak-iftar',
      difficulty: 'kolay',
      question: 'Oruç ibadeti için niyet etmek aşağıdakilerden hangisiyle yapılabilir?',
      options: ['Kalpten geçirmek veya dil ile söylemek', 'Yalnızca camide ilan etmek', 'Yalnızca yüksek sesle bağırarak', 'Sadece yazılı olarak'],
      answerIndex: 0,
      explanation: 'Niyet kalpten geçirilebileceği gibi dil ile de söylenebilir.'
    }
  ],

  'mukabele-teravih-kadir': [
    {
      id: 'mtk-ex-01',
      conceptId: 'mukabele-teravih-kadir',
      difficulty: 'kolay',
      question: 'Ramazan gecelerinde yatsı namazından sonra kılınan sünnet namaza ne ad verilir?',
      options: ['Teravih', 'Vitir', 'Bayram', 'Cuma'],
      answerIndex: 0,
      explanation: 'Teravih namazı Ramazan ayına özgü bir sünnet namazdır.'
    },
    {
      id: 'mtk-ex-02',
      conceptId: 'mukabele-teravih-kadir',
      difficulty: 'orta',
      question: 'Mukabele geleneğinin kökeni aşağıdakilerden hangisine dayanır?',
      options: ['Cebrail (a.s.) ile Hz. Muhammed’in (s.a.v.) her Ramazan Kur’an’ı karşılıklı okumasına', 'Osmanlı’da kandil yakılmasına', 'İftar topunun atılmasına', 'Bayram ziyaretlerine'],
      answerIndex: 0,
      explanation: 'Mukabele geleneği Cebrail (a.s.) ile Peygamberimizin her Ramazan Kur’an’ı karşılıklı okumasına dayanır.'
    },
    {
      id: 'mtk-ex-03',
      conceptId: 'mukabele-teravih-kadir',
      difficulty: 'orta',
      question: 'Kadir suresinde Kadir Gecesi’nin değerini anlatan ifade hangisidir?',
      options: ['Bin aydan daha hayırlıdır.', 'Bir yıldan kısadır.', 'Sadece gündüz kutlanır.', 'On yılda bir gelir.'],
      answerIndex: 0,
      explanation: 'Kadir suresi 3. ayette Kadir Gecesi’nin bin aydan daha hayırlı olduğu buyurulur.'
    },
    {
      id: 'mtk-ex-04',
      conceptId: 'mukabele-teravih-kadir',
      difficulty: 'zor',
      question: 'Ramazan ayında Kur’an-ı Kerim’in baştan sona bir kez okunup tamamlanmasına ne denir?',
      options: ['Hatim', 'Tebliğ', 'Kıssa', 'Fitre'],
      answerIndex: 0,
      explanation: 'Kur’an’ın tamamının okunmasına hatim denir.'
    },
    {
      id: 'mtk-ex-05',
      conceptId: 'mukabele-teravih-kadir',
      difficulty: 'kolay',
      question: 'Kadir Gecesi geleneksel olarak Ramazan ayının kaçıncı gecesi olarak ihya edilir?',
      options: ['27. gecesi', '1. gecesi', '10. gecesi', '15. gecesi'],
      answerIndex: 0,
      explanation: 'Kadir Gecesi İslam geleneğinde Ramazan’ın 27. gecesi olarak ihya edilir.'
    }
  ],

  'fitre-iftar-duasi': [
    {
      id: 'fid-ex-01',
      conceptId: 'fitre-iftar-duasi',
      difficulty: 'kolay',
      question: 'Fitre (sadaka-i fıtır) ibadetinin dini hükmü nedir?',
      options: ['Vacip', 'Farz', 'Mekruh', 'Haram'],
      answerIndex: 0,
      explanation: 'Fitre, dinen zengin sayılan Müslümanların vermesi gereken vacip bir sadakadır.'
    },
    {
      id: 'fid-ex-02',
      conceptId: 'fitre-iftar-duasi',
      difficulty: 'orta',
      question: 'Fitrenin bayram namazından önce verilmesinin en önemli amacı aşağıdakilerden hangisidir?',
      options: ['İhtiyaç sahiplerinin de bayram sevincine ortak olması', 'Kurban kesilmesi', 'Teravih namazının kısalması', 'Sahur vaktinin uzaması'],
      answerIndex: 0,
      explanation: 'Fitre sayesinde ihtiyaç sahipleri bayram ihtiyaçlarını karşılayabilir.'
    },
    {
      id: 'fid-ex-03',
      conceptId: 'fitre-iftar-duasi',
      difficulty: 'orta',
      question: 'İftar duasındaki "Senin rızan için oruç tuttum" cümlesi hangi kavramla ilgilidir?',
      options: ['İhlas (samimiyet)', 'Riya (gösteriş)', 'Haset (kıskançlık)', 'Kibir (büyüklenme)'],
      answerIndex: 0,
      explanation: 'İbadeti yalnızca Allah’ın rızası için yapmak ihlastır.'
    },
    {
      id: 'fid-ex-04',
      conceptId: 'fitre-iftar-duasi',
      difficulty: 'zor',
      question: 'Fitre miktarı belirlenirken aşağıdakilerden hangisi ölçüt alınır?',
      options: ['Bir kişinin bir günlük normal yiyecek ihtiyacı', 'Ailenin yıllık tatil masrafı', 'Ev kirasının yarısı', 'Araba fiyatı'],
      answerIndex: 0,
      explanation: 'Fitre en az bir kişinin bir günlük normal yiyecek ihtiyacı kadardır.'
    },
    {
      id: 'fid-ex-05',
      conceptId: 'fitre-iftar-duasi',
      difficulty: 'kolay',
      question: 'İftar duasında "Senin rızkınla orucumu açtım" denilerek Allah’a hangi duygu ifade edilir?',
      options: ['Şükür', 'Öfke', 'Pişmanlık', 'Korku'],
      answerIndex: 0,
      explanation: 'Nimeti verenin Allah olduğunu bilip teşekkür etmek şükürdür.'
    }
  ],

  durustluk: [
    {
      id: 'dur-ex-01',
      conceptId: 'durustluk',
      difficulty: 'kolay',
      question: '"Emrolunduğun gibi dosdoğru ol!" (Hûd, 112) ayeti hangi ahlaki değeri emreder?',
      options: ['Dürüstlük ve doğruluk', 'Acelecilik', 'Bencillik', 'Unutkanlık'],
      answerIndex: 0,
      explanation: 'Ayet sözde, işte ve özde dürüst olmayı emreder.'
    },
    {
      id: 'dur-ex-02',
      conceptId: 'durustluk',
      difficulty: 'orta',
      question: 'Kırtasiyeden aldığı silginin parasını ödemeyi unuttuğunu evde fark eden bir öğrencinin dürüstçe yapması gereken davranış hangisidir?',
      options: ['Geri dönüp ücretini ödemek', 'Kimse görmediği için saklamak', 'Arkadaşına hediye etmek', 'Çöpe atmak'],
      answerIndex: 0,
      explanation: 'Kul hakkından kaçınmak ve dürüst olmak için ücret ödenmelidir.'
    },
    {
      id: 'dur-ex-03',
      conceptId: 'durustluk',
      difficulty: 'orta',
      question: 'Aşağıdakilerden hangisi dürüstlüğün zıttı olan davranışlardan biri değildir?',
      options: ['Yalan söylemek', 'Hile yapmak', 'Emanete sahip çıkmak', 'Sözünde durmamak'],
      answerIndex: 2,
      explanation: 'Emanete sahip çıkmak güvenilir ve dürüst insanın özelliğidir.'
    },
    {
      id: 'dur-ex-04',
      conceptId: 'durustluk',
      difficulty: 'zor',
      question: 'Toplumda doğruluk ve dürüstlüğün yaygınlaşmasının en belirgin sonucu nedir?',
      options: ['Karşılıklı güven ve huzurun güçlenmesi', 'Rekabetin düşmanlığa dönüşmesi', 'İnsanların birbirinden uzaklaşması', 'Kurallara ihtiyacın artması'],
      answerIndex: 0,
      explanation: 'Güvenilir ilişkiler toplumsal huzur ve kardeşliğin temelidir.'
    },
    {
      id: 'dur-ex-05',
      conceptId: 'durustluk',
      difficulty: 'kolay',
      question: 'Hz. Muhammed (s.a.v.) güvenilirliği nedeniyle Mekke’de hangi lakapla anılmıştır?',
      options: ['el-Emîn', 'el-Hâkim', 'el-Kâtip', 'es-Sâlim'],
      answerIndex: 0,
      explanation: 'el-Emîn "güvenilir kişi" anlamına gelir.'
    }
  ],

  merhamet: [
    {
      id: 'mer-ex-01',
      conceptId: 'merhamet',
      difficulty: 'kolay',
      question: '"Merhamet etmeyene merhamet olunmaz." hadisi aşağıdakilerden hangisini vurgular?',
      options: ['Tüm canlılara şefkatle yaklaşmanın önemini', 'Sadece zenginlere yardım etmeyi', 'Hataları asla affetmemeyi', 'Yalnızca kendimizi düşünmeyi'],
      answerIndex: 0,
      explanation: 'Merhamet gösteren insan hem Allah’ın rahmetini hem de insanların sevgisini kazanır.'
    },
    {
      id: 'mer-ex-02',
      conceptId: 'merhamet',
      difficulty: 'orta',
      question: 'Okul bahçesinde düşen küçük bir öğrenciye yardım edip öğretmenine haber veren öğrencinin davranışı hangi değere örnektir?',
      options: ['Merhamet ve yardımlaşma', 'Haset', 'Kibir', 'İsraf'],
      answerIndex: 0,
      explanation: 'Zor durumda olan birine destek olmak merhametin somut göstergesidir.'
    },
    {
      id: 'mer-ex-03',
      conceptId: 'merhamet',
      difficulty: 'orta',
      question: 'Sıcak yaz günlerinde sokak hayvanları için kapı önüne bir kap su bırakmak İslam’da nasıl değerlendirilir?',
      options: ['Sevap ve merhamet örneği', 'Gereksiz bir zahmet', 'İsraf', 'Kaba bir davranış'],
      answerIndex: 0,
      explanation: 'İslam yalnızca insanlara değil hayvanlara ve doğaya da merhameti emreder.'
    },
    {
      id: 'mer-ex-04',
      conceptId: 'merhamet',
      difficulty: 'zor',
      question: 'Merhamet duygusunu besleyen en önemli iletişim becerisi aşağıdakilerden hangisidir?',
      options: ['Empati (kendini başkasının yerine koymak)', 'Alay etmek', 'Sürekli tartışmak', 'Ön yargıyla yaklaşmak'],
      answerIndex: 0,
      explanation: 'Empati, başkasının acısını ve ihtiyacını anlayıp şefkat göstermeyi sağlar.'
    },
    {
      id: 'mer-ex-05',
      conceptId: 'merhamet',
      difficulty: 'kolay',
      question: 'Güler yüz göstermek ve gönül almak da dinimizde nasıl bir davranıştır?',
      options: ['İyilik ve sadaka', 'Gösteriş', 'Kayıp', 'Yasak'],
      answerIndex: 0,
      explanation: 'Peygamberimiz güler yüzlü olmayı da sadaka ve iyilik olarak nitelendirmiştir.'
    }
  ],

  'adap-nezaket': [
    {
      id: 'an-ex-01',
      conceptId: 'adap-nezaket',
      difficulty: 'kolay',
      question: '"Kullarıma söyle, sözün en güzelini söylesinler." (İsrâ, 53) ayeti hangi adap türüyle ilgilidir?',
      options: ['Konuşma ve iletişim adabı', 'Yolculuk adabı', 'Ticaret adabı', 'Spor adabı'],
      answerIndex: 0,
      explanation: 'Ayet nazik, saygılı ve gönül alıcı konuşmayı öğütler.'
    },
    {
      id: 'an-ex-02',
      conceptId: 'adap-nezaket',
      difficulty: 'orta',
      question: 'Aşağıdakilerden hangisi sofra adabına uygun bir davranış değildir?',
      options: ['Besmele ile başlamak', 'Yemeği israf etmemek', 'Yemekten sonra şükretmek', 'Ağzı doluyken yüksek sesle konuşmak'],
      answerIndex: 3,
      explanation: 'Ağzı doluyken konuşmak sofra adabına ve nezakete aykırıdır.'
    },
    {
      id: 'an-ex-03',
      conceptId: 'adap-nezaket',
      difficulty: 'orta',
      question: 'Başkasının odasına girmeden önce kapıyı çalıp izin istemek neye duyulan saygıyı gösterir?',
      options: ['Özel hayata ve kişiye', 'Eşyalara', 'Sadece zamana', 'Hava durumuna'],
      answerIndex: 0,
      explanation: 'İzin istemek temel görgü ve özel hayatın gizliliğine saygı kuralıdır.'
    },
    {
      id: 'an-ex-04',
      conceptId: 'adap-nezaket',
      difficulty: 'zor',
      question: 'Toplumda selamlaşmanın yaygınlaşması aşağıdakilerden hangisine katkı sağlamaz?',
      options: ['Sevgi ve güven ortamının oluşmasına', 'Kardeşlik bağlarının güçlenmesine', 'İnsanlar arasındaki iletişimin kopmasına', 'Barış duygusunun artmasına'],
      answerIndex: 2,
      explanation: 'Selamlaşma iletişimi koparmaz, tam tersine güçlendirir.'
    },
    {
      id: 'an-ex-05',
      conceptId: 'adap-nezaket',
      difficulty: 'kolay',
      question: 'Birisi konuşurken onun sözünü kesmeden dikkatle dinlemek hangi kuraldır?',
      options: ['Dinleme adabı', 'Yeme içme adabı', 'Giyim adabı', 'Alışveriş adabı'],
      answerIndex: 0,
      explanation: 'Söz kesmeden dinlemek karşımızdakine verdiğimiz değeri gösterir.'
    }
  ],

  'vatan-sehit-gazi': [
    {
      id: 'vsg-ex-01',
      conceptId: 'vatan-sehit-gazi',
      difficulty: 'kolay',
      question: 'Vatan ve inanç savunmasında canını feda eden kimseye ne ad verilir?',
      options: ['Şehit', 'Gazi', 'Ensar', 'Muhacir'],
      answerIndex: 0,
      explanation: 'Allah yolunda ve vatan savunmasında canını verenlere şehit denir.'
    },
    {
      id: 'vsg-ex-02',
      conceptId: 'vatan-sehit-gazi',
      difficulty: 'orta',
      question: 'Kunut duaları hangi namazda ve nasıl okunur?',
      options: ['Vitir namazının 3. rekâtında tekbir alınarak', 'Sabah namazının ilk rekâtında', 'Teravih namazının sonunda', 'Cuma namazının hutbesinde'],
      answerIndex: 0,
      explanation: 'Kunut duaları vitir namazının son (3.) rekâtında tekbir alınarak okunur.'
    },
    {
      id: 'vsg-ex-03',
      conceptId: 'vatan-sehit-gazi',
      difficulty: 'orta',
      question: 'Bir öğrencinin vatan sevgisini günlük hayatında gösteren en güzel davranışı hangisidir?',
      options: ['Çevreyi temiz tutup derslerine iyi çalışmak', 'Suyu ve elektriği boşa harcamak', 'Okul eşyalarına zarar vermek', 'Kurallara uymamak'],
      answerIndex: 0,
      explanation: 'Ülkemizi sevmek görevimizi en iyi şekilde yapmak ve kaynakları korumaktır.'
    },
    {
      id: 'vsg-ex-04',
      conceptId: 'vatan-sehit-gazi',
      difficulty: 'zor',
      question: 'Kunut dualarında geçen "nestaînüke" ve "hidayet" ifadeleri sırasıyla ne anlama gelir?',
      options: ['Senden yardım isteriz / Doğru yol', 'Seni unuturuz / Zenginlik', 'Yalnızca dinleniriz / Oyun', 'Sana kızarız / Seyahat'],
      answerIndex: 0,
      explanation: 'Nestaînüke "Senden yardım isteriz", hidayet "doğru yol" demektir.'
    },
    {
      id: 'vsg-ex-05',
      conceptId: 'vatan-sehit-gazi',
      difficulty: 'kolay',
      question: 'Vatan savunmasına katılıp sağ olarak dönen kahramanlara ne ad verilir?',
      options: ['Gazi', 'Şehit', 'Tüccar', 'Yolcu'],
      answerIndex: 0,
      explanation: 'Vatan savunmasından sağ dönen kahramanlara gazi denir.'
    }
  ],

  'cahiliye-kabe': [
    {
      id: 'ck-ex-01',
      conceptId: 'cahiliye-kabe',
      difficulty: 'kolay',
      question: 'İslam’dan önce Arap Yarımadası’nda putperestlik ve adaletsizliğin yaygın olduğu döneme ne ad verilir?',
      options: ['Cahiliye Dönemi', 'Asr-ı Saadet', 'Hicret Dönemi', 'Medine Dönemi'],
      answerIndex: 0,
      explanation: 'Bu döneme inanç ve ahlaktaki sapmalar nedeniyle Cahiliye Dönemi denmiştir.'
    },
    {
      id: 'ck-ex-02',
      conceptId: 'cahiliye-kabe',
      difficulty: 'orta',
      question: 'Cahiliye Dönemi’nde putlara tapmayıp Hz. İbrahim’in (a.s.) tevhid dinine bağlı kalanlara ne denirdi?',
      options: ['Hanif', 'Kureyş', 'Ebrehe', 'Tebaa'],
      answerIndex: 0,
      explanation: 'Hanifler İslam öncesinde tek Allah inancını koruyan kimselerdi.'
    },
    {
      id: 'ck-ex-03',
      conceptId: 'cahiliye-kabe',
      difficulty: 'orta',
      question: 'Aşağıdakilerden hangisi Cahiliye Dönemi toplumunun olumlu kültürel özelliklerinden biridir?',
      options: ['Misafirperverlik ve şiire değer vermek', 'Kan davası gütmek', 'Köleliği yaygınlaştırmak', 'Kız çocuklarını hor görmek'],
      answerIndex: 0,
      explanation: 'Olumsuz âdetlerin yanında misafirperverlik, cömertlik ve şiir/hitabet yaygındı.'
    },
    {
      id: 'ck-ex-04',
      conceptId: 'cahiliye-kabe',
      difficulty: 'zor',
      question: 'Kâbe’nin inşasını gerçekleştiren peygamberler aşağıdakilerin hangisinde doğru verilmiştir?',
      options: ['Hz. İbrahim ve Hz. İsmail', 'Hz. Musa ve Hz. Harun', 'Hz. Davud ve Hz. Süleyman', 'Hz. İsa ve Hz. Zekeriya'],
      answerIndex: 0,
      explanation: 'Kâbe, Hz. İbrahim (a.s.) ve oğlu Hz. İsmail (a.s.) tarafından inşa edilmiştir.'
    },
    {
      id: 'ck-ex-05',
      conceptId: 'cahiliye-kabe',
      difficulty: 'kolay',
      question: 'Yeryüzünde Allah’a ibadet için kurulan ilk mabet olan Kâbe hangi şehirdedir?',
      options: ['Mekke', 'Medine', 'Taif', 'Şam'],
      answerIndex: 0,
      explanation: 'Kâbe Mekke şehrindedir.'
    }
  ],

  'ailesi-cocuklugu': [
    {
      id: 'ac-ex-01',
      conceptId: 'ailesi-cocuklugu',
      difficulty: 'kolay',
      question: 'Hz. Muhammed (s.a.v.) hangi yılda ve nerede dünyaya gelmiştir?',
      options: ['571 – Mekke', '610 – Mekke', '622 – Medine', '632 – Medine'],
      answerIndex: 0,
      explanation: 'Hz. Muhammed (s.a.v.) 571 yılında Mekke’de doğmuştur.'
    },
    {
      id: 'ac-ex-02',
      conceptId: 'ailesi-cocuklugu',
      difficulty: 'orta',
      question: 'Hz. Muhammed’in (s.a.v.) çocukluğunda yaklaşık dört yıl yanında kaldığı sütannesi kimdir?',
      options: ['Halime', 'Âmine', 'Fatıma', 'Hatice'],
      answerIndex: 0,
      explanation: 'Sağlıklı büyümesi için sütannesi Halime’nin yanına verilmiştir.'
    },
    {
      id: 'ac-ex-03',
      conceptId: 'ailesi-cocuklugu',
      difficulty: 'orta',
      question: '6 yaşında annesi vefat edince Peygamberimizi önce dedesi _____, onun vefatından sonra ise amcası _____ büyüttü.',
      options: ['Abdülmuttalib / Ebû Tâlib', 'Abdullah / Hamza', 'Ebû Tâlib / Abbas', 'Hamza / Abdülmuttalib'],
      answerIndex: 0,
      explanation: 'Dedesi Abdülmuttalib’den sonra amcası Ebû Tâlib himaye etmiştir.'
    },
    {
      id: 'ac-ex-04',
      conceptId: 'ailesi-cocuklugu',
      difficulty: 'zor',
      question: '"Seni yetim bulup barındırmadı mı?" (Duhâ, 6) ayeti Peygamberimizin hangi yaşam gerçeğini hatırlatır?',
      options: ['Doğmadan önce babasını kaybettiğini ve Allah tarafından korunduğunu', 'Ticaretle uğraştığını', 'Kâbe hakemliğini yaptığını', 'Savaşta yaralandığını'],
      answerIndex: 0,
      explanation: 'Babası Abdullah doğumundan önce vefat ettiği için yetim büyümüş ve korunmuştur.'
    },
    {
      id: 'ac-ex-05',
      conceptId: 'ailesi-cocuklugu',
      difficulty: 'kolay',
      question: 'Hz. Muhammed’in (s.a.v.) annesinin adı aşağıdakilerden hangisidir?',
      options: ['Âmine', 'Halime', 'Hatice', 'Aişe'],
      answerIndex: 0,
      explanation: 'Annesi Âmine, babası Abdullah’tır.'
    }
  ],

  'emin-hilfulfudul': [
    {
      id: 'eh-ex-01',
      conceptId: 'emin-hilfulfudul',
      difficulty: 'kolay',
      question: 'Mekke’de haksızlığa uğrayanların hakkını savunmak için kurulan Erdemliler Topluluğu’nun adı nedir?',
      options: ['Hılfü’l-Fudûl', 'Dârü’n-Nedve', 'Suffe', 'Ukâz'],
      answerIndex: 0,
      explanation: 'Hılfü’l-Fudûl mazlumları koruyan adalet cemiyetidir.'
    },
    {
      id: 'eh-ex-02',
      conceptId: 'emin-hilfulfudul',
      difficulty: 'orta',
      question: 'Kâbe hakemliğinde Peygamberimizin Hacerülesved taşını bir örtüyle tüm kabilelere birlikte taşıtması onun hangi özelliğini gösterir?',
      options: ['Adaletli ve barışçıl çözüm üretmesini', 'Tek başına karar dayatmasını', 'Zenginlere öncelik vermesini', 'Ticareti bıraktığını'],
      answerIndex: 0,
      explanation: 'Uzlaşmacı çözümüyle büyük bir kabile çatışmasını önlemiştir.'
    },
    {
      id: 'eh-ex-03',
      conceptId: 'emin-hilfulfudul',
      difficulty: 'orta',
      question: 'Hz. Muhammed’in (s.a.v.) dürüst ticaret yapması sonrasında evlendiği ilk eşi kimdir?',
      options: ['Hz. Hatice (r.a.)', 'Hz. Fatıma (r.a.)', 'Hz. Halime', 'Hz. Âmine'],
      answerIndex: 0,
      explanation: 'Hz. Hatice, Peygamberimizin ilk eşi ve en büyük destekçisidir.'
    },
    {
      id: 'eh-ex-04',
      conceptId: 'emin-hilfulfudul',
      difficulty: 'zor',
      question: 'Hz. Muhammed’in (s.a.v.) "Peygamberlikten sonra da çağrılsam yine katılırdım." dediği oluşum hangisidir?',
      options: ['Hılfü’l-Fudûl', 'Panayır şenlikleri', 'Kabile savaşları', 'Put yapımcıları birliği'],
      answerIndex: 0,
      explanation: 'Adalet ve mazlumun hakkını koruma ilkesine verdiği önemi gösterir.'
    },
    {
      id: 'eh-ex-05',
      conceptId: 'emin-hilfulfudul',
      difficulty: 'kolay',
      question: 'Hz. Muhammed’in (s.a.v.) gençliğindeki güvenilirliğinden ötürü aldığı unvan hangisidir?',
      options: ['Muhammedü’l-Emîn', 'Muhammedü’s-Sabır', 'Muhammedü’l-Kâtip', 'Muhammedü’l-Gazi'],
      answerIndex: 0,
      explanation: 'Muhammedü’l-Emîn "güvenilir Muhammed" demektir.'
    }
  ],

  'fil-suresi': [
    {
      id: 'fil-ex-01',
      conceptId: 'fil-suresi',
      difficulty: 'kolay',
      question: 'Fil Vakası hangi yılda gerçekleşmiştir?',
      options: ['571', '610', '622', '632'],
      answerIndex: 0,
      explanation: 'Fil Vakası Peygamberimizin doğduğu 571 yılında yaşanmıştır.'
    },
    {
      id: 'fil-ex-02',
      conceptId: 'fil-suresi',
      difficulty: 'orta',
      question: 'Kâbe’yi yıkmak amacıyla fillerden oluşan bir orduyla Mekke’ye yürüyen Yemen valisi kimdir?',
      options: ['Ebrehe', 'Abdülmuttalib', 'Ebû Tâlib', 'Hâşim'],
      answerIndex: 0,
      explanation: 'Yemen valisi Ebrehe’nin ordusu Allah’ın kudretiyle dağılmıştır.'
    },
    {
      id: 'fil-ex-03',
      conceptId: 'fil-suresi',
      difficulty: 'orta',
      question: 'Fil suresine göre Allah (c.c.) Ebrehe’nin ordusunu nasıl yenilgiye uğratmıştır?',
      options: ['Ebâbîl kuşlarının attığı pişmiş çamurdan taşlarla', 'Şiddetli bir depremle', 'Büyük bir deniz fırtınasıyla', 'Kabilelerin kılıçlarıyla'],
      answerIndex: 0,
      explanation: 'Sürü sürü gelen Ebâbîl kuşları siccîl taşlarıyla orduyu bozguna uğrattı.'
    },
    {
      id: 'fil-ex-04',
      conceptId: 'fil-suresi',
      difficulty: 'zor',
      question: 'Fil suresinin günümüz insanına verdiği en temel mesaj nedir?',
      options: ['Kibir ve zulüm ne kadar güçlü görünürse görünsün Allah’ın kudreti üstündür.', 'Filler savaşta yenilmezdir.', 'Büyük binalar her zaman kalıcıdır.', 'Yolculuklar yazın yapılmalıdır.'],
      answerIndex: 0,
      explanation: 'Allah’ın iradesi ve gücü her türlü zulmün üstündedir.'
    },
    {
      id: 'fil-ex-05',
      conceptId: 'fil-suresi',
      difficulty: 'kolay',
      question: 'Fil suresi Kur’an-ı Kerim’in kaçıncı suresidir ve kaç ayettir?',
      options: ['105. sure – 5 ayet', '113. sure – 5 ayet', '108. sure – 3 ayet', '114. sure – 6 ayet'],
      answerIndex: 0,
      explanation: 'Fil suresi 105. suredir ve 5 ayetten oluşur.'
    }
  ],

  'kultur-gelenek': [
    {
      id: 'kg-ex-01',
      conceptId: 'kultur-gelenek',
      difficulty: 'kolay',
      question: 'Aşağıdakilerden hangisi günlük dilimizdeki dinî motiflere örnek değildir?',
      options: ['Allah razı olsun', 'Maşallah', 'İnşallah', 'İyi uçuşlar'],
      answerIndex: 3,
      explanation: 'Selamün aleyküm, maşallah, inşallah ve Allah razı olsun dilimizdeki dinî motiflerdendir.'
    },
    {
      id: 'kg-ex-02',
      conceptId: 'kultur-gelenek',
      difficulty: 'orta',
      question: 'Ramazan ve Kurban bayramlarının topluma en önemli katkısı nedir?',
      options: ['Küslükleri bitirip birlik ve paylaşmayı güçlendirmesi', 'Tatil süresini kısaltması', 'Alışverişi yasaklaması', 'İnsanları yalnızlaştırması'],
      answerIndex: 0,
      explanation: 'Bayramlar ziyaret, barışma ve yardımlaşma vesilesidir.'
    },
    {
      id: 'kg-ex-03',
      conceptId: 'kultur-gelenek',
      difficulty: 'orta',
      question: 'Aşağıdakilerden hangisi kültürümüzde yer alan dinî kökenli geleneklerimizden biridir?',
      options: ['Taziye ziyareti ve mevlit okutma', 'Yalnızca futbol turnuvası', 'Doğum günü mumu üfleme', 'Tek başına film izleme'],
      answerIndex: 0,
      explanation: 'Taziye, asker uğurlama, mevlit ve bebek kulağına ezan okuma yaygın geleneklerimizdendir.'
    },
    {
      id: 'kg-ex-04',
      conceptId: 'kultur-gelenek',
      difficulty: 'zor',
      question: 'Atasözlerimizde "sabır, kanaat, komşuluk ve dürüstlük" konularının sıkça işlenmesi neyin göstergesidir?',
      options: ['Din ve ahlak değerlerinin dil ve kültürümüze yerleştiğinin', 'Sadece ticaret kurallarının bilindiğinin', 'Geleneklerin unutulduğunun', 'Edebiyatın zayıf olduğunun'],
      answerIndex: 0,
      explanation: 'Kültür ve din birbirini besler; değerlerimiz atasözleri ve deyimlerde yaşar.'
    },
    {
      id: 'kg-ex-05',
      conceptId: 'kultur-gelenek',
      difficulty: 'kolay',
      question: 'Bir yakınını kaybeden aileye gidilip başsağlığı ve sabır dilenmesi geleneğine ne ad verilir?',
      options: ['Taziye', 'Kına', 'Düğün', 'Hıdrellez'],
      answerIndex: 0,
      explanation: 'Taziye ziyareti acıları paylaşma geleneğidir.'
    }
  ],

  'ezan-salavat-mahya': [
    {
      id: 'esm-ex-01',
      conceptId: 'ezan-salavat-mahya',
      difficulty: 'kolay',
      question: 'Namaz vaktinin girdiğini duyuran çağrıya _____, farz namaza başlanacağını bildiren çağrıya _____ denir.',
      options: ['ezan / kamet', 'kamet / ezan', 'salavat / mahya', 'hutbe / vaaz'],
      answerIndex: 0,
      explanation: 'Ezan vakti, kamet farz namaza başlanacağını bildirir.'
    },
    {
      id: 'esm-ex-02',
      conceptId: 'ezan-salavat-mahya',
      difficulty: 'orta',
      question: 'İslam tarihinde ilk ezanı okuyan sahabe kimdir?',
      options: ['Hz. Bilâl-i Habeşî (r.a.)', 'Hz. Ebû Bekir (r.a.)', 'Hz. Ömer (r.a.)', 'Hz. Ali (r.a.)'],
      answerIndex: 0,
      explanation: 'Güzel sesiyle ilk ezanı Hz. Bilâl-i Habeşî okumuştur.'
    },
    {
      id: 'esm-ex-03',
      conceptId: 'ezan-salavat-mahya',
      difficulty: 'orta',
      question: 'Ramazan ayında cami minareleri arasına asılan ışıklı yazılara ne ad verilir?',
      options: ['Mahya', 'Mihrap', 'Minber', 'Şadırvan'],
      answerIndex: 0,
      explanation: 'Mahya, Osmanlı döneminden günümüze ulaşan özgün bir Ramazan kültürüdür.'
    },
    {
      id: 'esm-ex-04',
      conceptId: 'ezan-salavat-mahya',
      difficulty: 'zor',
      question: 'Aşağıdakilerden hangisi Peygamberimize sevgi ve saygı ifade eden salavat cümlesidir?',
      options: ['Allahümme salli alâ Muhammed', 'Sübhanallah', 'Elhamdülillah', 'Estağfirullah'],
      answerIndex: 0,
      explanation: 'Salavat getirmek Peygamberimize dua ve bağlılık ifadesidir.'
    },
    {
      id: 'esm-ex-05',
      conceptId: 'ezan-salavat-mahya',
      difficulty: 'kolay',
      question: 'Cami avlusunda abdest alınan yapıya ne ad verilir?',
      options: ['Şadırvan', 'Kubbe', 'Minare', 'Mahya'],
      answerIndex: 0,
      explanation: 'Şadırvan, cami avlularında abdest almaya yarayan yapıdır.'
    }
  ],

  'mevlit-edebiyat': [
    {
      id: 'me-ex-01',
      conceptId: 'mevlit-edebiyat',
      difficulty: 'kolay',
      question: 'Süleyman Çelebi’nin yazdığı en ünlü Mevlit eserinin adı nedir?',
      options: ['Vesîletü’n-Necât', 'Kutadgu Bilig', 'Divan-ı Hikmet', 'Mesnevi'],
      answerIndex: 0,
      explanation: 'Vesîletü’n-Necât "kurtuluş vesilesi" anlamına gelir.'
    },
    {
      id: 'me-ex-02',
      conceptId: 'mevlit-edebiyat',
      difficulty: 'orta',
      question: 'Edebiyatımızda Allah’a yakarış içeren şiirlere _____, Hz. Muhammed’i öven şiirlere ise _____ denir.',
      options: ['münacat / naat', 'naat / münacat', 'mevlit / hikâye', 'masal / destan'],
      answerIndex: 0,
      explanation: 'Münacat Allah’a dua ve yakarış; naat ise Peygamberimize övgü şiiridir.'
    },
    {
      id: 'me-ex-03',
      conceptId: 'mevlit-edebiyat',
      difficulty: 'orta',
      question: 'Yunus Emre, Mevlânâ ve Hacı Bektaş-ı Velî gibi gönül erlerinin eserlerinde en çok vurgulanan ortak değer nedir?',
      options: ['Sevgi, hoşgörü ve güzel ahlak', 'Zenginlik ve gösteriş', 'Kibir ve ayrışma', 'Sadece savaş'],
      answerIndex: 0,
      explanation: 'Eserleriyle insan ve Allah sevgisini, hoşgörüyü asırlara taşımışlardır.'
    },
    {
      id: 'me-ex-04',
      conceptId: 'mevlit-edebiyat',
      difficulty: 'zor',
      question: '"Allah adın zikredelim evvelâ / Vâcib oldur cümle işte her kulâ." dizeleri kime aittir?',
      options: ['Süleyman Çelebi', 'Yunus Emre', 'Mevlânâ', 'Fuzûlî'],
      answerIndex: 0,
      explanation: 'Süleyman Çelebi’nin Vesîletü’n-Necât adlı eserinin giriş dizeleridir.'
    },
    {
      id: 'me-ex-05',
      conceptId: 'mevlit-edebiyat',
      difficulty: 'kolay',
      question: 'Hz. Muhammed’in (s.a.v.) doğumunu, hayatını ve güzel ahlakını anlatan şiir türü hangisidir?',
      options: ['Mevlit', 'Fabl', 'Anı', 'Haber'],
      answerIndex: 0,
      explanation: 'Mevlit, Peygamberimizin doğumu ve hayatını konu alan eser ve merasimdir.'
    }
  ],

  'ilahi-musiki': [
    {
      id: 'im-ex-01',
      conceptId: 'ilahi-musiki',
      difficulty: 'kolay',
      question: 'Allah’ı övmek, O’na dua etmek ve dinî-ahlaki öğütler vermek için bestelenen ezgilere ne denir?',
      options: ['İlahi', 'Marş', 'Ninni', 'Masal'],
      answerIndex: 0,
      explanation: 'İlahiler gönülleri yumuşatan dinî-tasavvufi ezgilerdir.'
    },
    {
      id: 'im-ex-02',
      conceptId: 'ilahi-musiki',
      difficulty: 'orta',
      question: 'Aşağıdakilerden hangisi Türk tasavvuf musikisinde yaygın kullanılan geleneksel çalgılardan biridir?',
      options: ['Ney', 'Elektro gitar', 'Piyano', 'Bateri'],
      answerIndex: 0,
      explanation: 'Ney, ud ve bendir Türk din musikisinin bilinen çalgılarıdır.'
    },
    {
      id: 'im-ex-03',
      conceptId: 'ilahi-musiki',
      difficulty: 'orta',
      question: 'Ezan, sala ve Kur’an tilavetinin güzel ses ve makamla okunması hangi musiki türüne örnektir?',
      options: ['Cami musikisi', 'Tiyatro müziği', 'Film müziği', 'Rock müzik'],
      answerIndex: 0,
      explanation: 'Türk din musikisi cami ve tekke musikisi olarak iki ana kolda gelişmiştir.'
    },
    {
      id: 'im-ex-04',
      conceptId: 'ilahi-musiki',
      difficulty: 'zor',
      question: 'Dinî musikinin toplumumuz açısından en önemli kültürel işlevi nedir?',
      options: ['Sevgi, merhamet ve şükür değerlerini sanatla nesilden nesile aktarmak', 'Yalnızca eğlence yarışmaları düzenlemek', 'Gelenekleri değiştirmek', 'Sözsüz iletişimi yasaklamak'],
      answerIndex: 0,
      explanation: 'İlahiler ve ezgiler manevi değerleri estetik bir biçimde aktarır.'
    },
    {
      id: 'im-ex-05',
      conceptId: 'ilahi-musiki',
      difficulty: 'kolay',
      question: 'Türk edebiyatı ve musikisinde ilahileriyle en çok tanınan gönül eri kimdir?',
      options: ['Yunus Emre', 'Mimar Sinan', 'İbn-i Sina', 'Harezmi'],
      answerIndex: 0,
      explanation: 'Yunus Emre’nin ilahileri asırlardır sevilerek okunmaktadır.'
    }
  ]
};
