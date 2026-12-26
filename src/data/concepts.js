export const UNITS = [
  { id: 1, title: 'Peygamber ve İlahi Kitap İnancı', shortTitle: '1. Ünite', color: '#0f766e', accent: '#ccfbf1' },
  { id: 2, title: 'Ramazan ve Oruç', shortTitle: '2. Ünite', color: '#b45309', accent: '#fef3c7' },
  { id: 3, title: 'Ahlaki Davranışlar', shortTitle: '3. Ünite', color: '#4338ca', accent: '#e0e7ff' },
  { id: 4, title: 'Peygamberliğinden Önce Hz. Muhammed', shortTitle: '4. Ünite', color: '#be123c', accent: '#ffe4e6' },
  { id: 5, title: 'Kültürümüzdeki Dinî Motifler', shortTitle: '5. Ünite', color: '#0369a1', accent: '#e0f2fe' }
];

export const CONCEPTS = [
  // 1. ÜNİTE: PEYGAMBER VE İLAHİ KİTAP İNANCI
  {
    id: 'nubuvvet-risalet',
    unitId: 1,
    term: 'Nübüvvet, Risalet ve Peygamberlerin Sıfatları',
    subtitle: 'Elçilik görevi ve beş temel sıfat',
    definition:
      'Nübüvvet, Allah’ın (c.c.) insanlara rehberlik etmek üzere seçtiği kişilere peygamberlik vermesi; risalet ise bu elçilerin ilahî mesajları insanlara ulaştırma görevidir. Peygamberler Allah’ın mesajlarını doğru ve eksiksiz iletebilmek için sıdk, emanet, fetanet, ismet ve tebliğ sıfatlarına sahiptir.',
    keyPoints: [
      'Nebi ve resul kavramları elçilik görevini ifade eder; kendisine yeni bir kitap verilen elçilere resul de denir.',
      'Sıdk doğru olmak, emanet güvenilir olmak, fetanet ise akıllı ve zeki olmak anlamına gelir.',
      'İsmet peygamberlerin günah işlemekten korunmuş olması, tebliğ ise vahyi eksiksiz duyurmasıdır.',
      'Peygamberler de insandır; ancak Allah (c.c.) tarafından seçilip vahiyle desteklenirler ve bize örnek (üsve-i hasene) olurlar.'
    ],
    reference: 'Ahzâb suresi, 21. ayet: "Andolsun, Allah’ın Resulü’nde sizin için güzel bir örnek vardır."'
  },
  {
    id: 'vahiy-teblig',
    unitId: 1,
    term: 'Vahiy, Tebliğ ve Allah’ın Elçilerine Mesajı',
    subtitle: 'İlahî bilginin insanlara ulaştırılması',
    definition:
      'Vahiy, Allah’ın (c.c.) emir, yasak ve öğütlerini Cebrail (a.s.) aracılığıyla peygamberlerine bildirmesidir. Tebliğ ise peygamberlerin aldıkları vahyi hiçbir eksiltme veya ekleme yapmadan insanlara ulaştırmasıdır.',
    keyPoints: [
      'Vahiy meleği Cebrail (a.s.) Allah’ın mesajlarını peygamberlere getirmekle görevlidir.',
      'Peygamberlerin temel görevi insanları tevhide (Allah’ın birliğine) çağırmak ve doğru yolu göstermektir.',
      'Kur’an-ı Kerim’de peygamberlerin tebliğde sabırlı, kararlı ve merhametli davrandığı anlatılır.',
      'Vahiy insanın aklıyla tek başına bilemeyeceği inanç, ibadet ve ahiret konularında rehberlik eder.'
    ],
    reference: 'Mâide suresi, 67. ayet: "Ey Peygamber! Rabbinden sana indirileni tebliğ et..."'
  },
  {
    id: 'ilahi-kitaplar',
    unitId: 1,
    term: 'İlahi Kitaplar ve Suhuf',
    subtitle: 'Tevrat, Zebur, İncil, Kur’an-ı Kerim ve sayfalar',
    definition:
      'İlahi kitaplar, Allah’ın (c.c.) peygamberleri aracılığıyla insanlara gönderdiği kutsal kitaplardır. Dört büyük ilahi kitap Tevrat, Zebur, İncil ve Kur’an-ı Kerim’dir; daha az sayıda vahiy içeren sayfalara ise suhuf denir.',
    keyPoints: [
      'Tevrat Hz. Musa’ya (a.s.), Zebur Hz. Davud’a (a.s.), İncil Hz. İsa’ya (a.s.) ve Kur’an-ı Kerim Hz. Muhammed’e (s.a.v.) indirilmiştir.',
      'Suhuf; Hz. Âdem’e 10, Hz. Şit’e 50, Hz. İdris’e 30 ve Hz. İbrahim’e 10 sayfa olarak gönderilmiştir.',
      'Önceki ilahi kitaplar zamanla insanlar tarafından değişikliğe uğramış, Kur’an-ı Kerim ise Allah’ın koruması altında günümüze dek değişmeden gelmiştir.',
      'Kur’an-ı Kerim son ilahi kitaptır; tüm insanlığa hitap eder ve kıyamete kadar geçerlidir.'
    ],
    reference: 'Hicr suresi, 9. ayet: "Şüphesiz o Zikr’i (Kur’an’ı) biz indirdik ve onu mutlaka biz koruyacağız."'
  },
  {
    id: 'felak-suresi',
    unitId: 1,
    term: 'Felak Suresi ve Anlamı',
    subtitle: 'Kötülüklerden yalnızca Allah’a sığınmak',
    definition:
      'Felak suresi, Kur’an-ı Kerim’in 113. suresidir ve 5 ayetten oluşur. İnsanın karşılaştığı her türlü görünür ve görünmez kötülükten sabahın Rabbi olan Allah’a (c.c.) sığınmasını öğretir.',
    keyPoints: [
      'Felak kelimesi "sabah aydınlığı" anlamına gelir; sure adını ilk ayetten alır.',
      'Nâs suresi ile birlikte koruyucu anlamında "Muavvizeteyn" (iki sığınılan sure) olarak anılır.',
      'Yaratılanların şerrinden, karanlığın çöktüğü gecenin şerrinden, düğümlere üfleyenlerin ve haset edenin şerrinden Allah’a sığınılır.',
      'İnsanın korku ve kaygılarda batıl inançlara değil yalnızca Yüce Allah’a güvenmesi gerektiğini vurgular.'
    ],
    reference: 'Felak suresi, 1. ayet: "De ki: Yarattığı şeylerin şerrinden, sabahın Rabbine sığınırım."'
  },

  // 2. ÜNİTE: RAMAZAN VE ORUÇ
  {
    id: 'ramazan-oruc',
    unitId: 2,
    term: 'Ramazan Ayı ve Oruç İbadeti',
    subtitle: 'Farz olan oruç ve sabır eğitimi',
    definition:
      'Ramazan, Kur’an-ı Kerim’in indirilmeye başlandığı mübarek aydır. Oruç ise imsak vaktinden iftar vaktine kadar ibadet niyetiyle yeme, içme ve orucu bozan davranışlardan uzak durmaktır.',
    keyPoints: [
      'Ramazan orucu akıllı, ergenlik çağına girmiş ve sağlığı elveren Müslümanlara farzdır.',
      'İslam’ın beş şartından biri olan oruç, insanın iradesini güçlendirir ve sabrı öğretir.',
      'Oruç sadece mideyle değil; dil, göz, el ve gönülle de kötülüklerden uzak durmayı gerektirir.',
      'Açlık ve susuzluğu deneyimleyen insan, ihtiyaç sahiplerinin hâlini daha iyi anlar ve şükreder.'
    ],
    reference: 'Bakara suresi, 183. ayet: "Ey iman edenler! Oruç sizden öncekilere farz kılındığı gibi size de farz kılındı."'
  },
  {
    id: 'sahur-imsak-iftar',
    unitId: 2,
    term: 'Sahur, İmsak ve İftar',
    subtitle: 'Orucun başlangıç ve bitiş vakitleri',
    definition:
      'Sahur, oruç tutmak için imsak vaktinden önce kalkılıp yenilen yemektir. İmsak, orucun başladığı vakit; iftar ise akşam ezanının okunmasıyla orucun açıldığı zamandır.',
    keyPoints: [
      'Sahura kalkmak Peygamberimizin sünnetidir; hem bedene güç verir hem de bereketlidir.',
      'İmsak vaktinin girmesiyle yeme içme bırakılır ve sabah namazının vakti girer.',
      'Akşam ezanıyla birlikte iftar yapılır; orucun hurma veya su ile açılması sünnettir.',
      'Niyet etmek orucun şartlarındandır; kalpten geçirmek yeterli olduğu gibi dil ile de söylenebilir.'
    ],
    reference: 'Hadis-i Şerif: "Sahura kalkın, çünkü sahurda bereket vardır."'
  },
  {
    id: 'mukabele-teravih-kadir',
    unitId: 2,
    term: 'Mukabele, Teravih ve Kadir Gecesi',
    subtitle: 'Ramazan’a özgü ibadet ve mübarek gece',
    definition:
      'Mukabele, Ramazan’da Kur’an-ı Kerim’in bir kişinin okuyup diğerlerinin takip etmesi şeklinde hatmedilmesidir. Teravih, Ramazan gecelerinde kılınan sünnet namaz; Kadir Gecesi ise Kur’an’ın indirilmeye başlandığı en mübarek gecedir.',
    keyPoints: [
      'Mukabele geleneği Cebrail (a.s.) ile Hz. Muhammed’in (s.a.v.) her Ramazan Kur’an’ı karşılıklı okumasına dayanır.',
      'Teravih namazı yatsı namazından sonra 20 rekât olarak cemaatle veya bireysel kılınabilir.',
      'Kadir Gecesi Ramazan ayının 27. gecesi olarak ihya edilir; bin aydan daha hayırlıdır.',
      'Bu ibadetler Ramazan ayında birlik, kardeşlik ve manevi huzuru güçlendirir.'
    ],
    reference: 'Kadir suresi, 3. ayet: "Kadir Gecesi bin aydan daha hayırlıdır."'
  },
  {
    id: 'fitre-iftar-duasi',
    unitId: 2,
    term: 'Fitre (Fıtır Sadakası) ve İftar Duası',
    subtitle: 'Ramazan’da paylaşma ve şükür',
    definition:
      'Fitre (sadaka-i fıtır), Ramazan ayında dinen zengin sayılan Müslümanların ailedeki her birey için bayram namazından önce ihtiyaç sahiplerine verdikleri vacip sadakadır. İftar duası ise oruç açarken Allah’a (c.c.) şükredip bağışlanma dilemektir.',
    keyPoints: [
      'Fitre miktarı bir kişinin bir günlük normal yiyecek ihtiyacı kadardır.',
      'Bayram namazından önce verilmesi gerekir ki ihtiyaç sahipleri de bayram sevincini yaşayabilsin.',
      'Oruç tutanın nimetler için şükretmesi ve sofrada dua etmesi güzel bir ibadet bilincidir.',
      'İftar sofraları paylaşma, misafirperverlik ve yardımlaşma kültürünü canlı tutar.'
    ],
    reference: 'İftar duası: "Allah’ım! Senin rızan için oruç tuttum, sana inandım, sana güvendim ve senin rızkınla orucumu açtım."'
  },

  // 3. ÜNİTE: AHLAKİ DAVRANIŞLAR
  {
    id: 'durustluk',
    unitId: 3,
    term: 'Dürüstlük ve Doğruluk',
    subtitle: 'Sözde, işte ve özde dosdoğru olmak',
    definition:
      'Dürüstlük (sıdk), kişinin sözleri, davranışları ve niyetlerinde doğru olması; yalan, hile, aldatma ve ikiyüzlülükten uzak durmasıdır. Güvenilir bir toplumun temelidir.',
    keyPoints: [
      'Doğru sözlü olmak ve emanete sahip çıkmak İslam’ın en temel ahlak ilkelerindendir.',
      'Ölçü ve tartıda hile yapmamak, sınavda kopya çekmemek ve sözünde durmak dürüstlük örneğidir.',
      'Yalan söylemek insanın kendisine ve başkalarına olan güvenini zedeler.',
      'Hz. Muhammed (s.a.v.) doğruluğu sayesinde toplumda "el-Emîn" (güvenilir) olarak tanınmıştır.'
    ],
    reference: 'Hûd suresi, 112. ayet: "Emrolunduğun gibi dosdoğru ol!"'
  },
  {
    id: 'merhamet',
    unitId: 3,
    term: 'Merhamet, Şefkat ve Yardımlaşma',
    subtitle: 'Tüm canlılara karşı ince kalplilik',
    definition:
      'Merhamet, acıma ve şefkat duygusuyla canlılara karşı nazik davranmak, onların sıkıntılarını gidermeye çalışmaktır. Yardımlaşma ise imkânlarımızı ihtiyaç sahipleriyle paylaşarak toplumsal dayanışmayı sağlamaktır.',
    keyPoints: [
      'İslam yalnızca insanlara değil; hayvanlara, bitkilere ve doğaya karşı da merhametli olmayı emreder.',
      'Yaşlılara, çocuklara, hastalara ve kimsesizlere destek olmak merhametin somut göstergesidir.',
      'Güler yüz göstermek, gönül almak ve birinin yükünü hafifletmek de iyilik ve sadakadır.',
      'Empati kurmak, başkalarının duygularını anlayıp ona göre davranmamızı sağlar.'
    ],
    reference: 'Hadis-i Şerif: "Merhamet etmeyene merhamet olunmaz."'
  },
  {
    id: 'adap-nezaket',
    unitId: 3,
    term: 'Adap ve Nezaket Kuralları',
    subtitle: 'İletişimde, sofrada ve toplumda görgü',
    definition:
      'Adap ve nezaket; insanların birbirlerine saygılı, ölçülü ve incelikli davranmasını sağlayan görgü ve ahlak kurallarıdır. Selamlaşma, konuşma, dinleme, sofra ve misafirlik adabını kapsar.',
    keyPoints: [
      'Selamlaşmak insanlar arasında sevgi, güven ve barış ortamı oluşturur.',
      'Konuşurken kaba sözlerden kaçınmak, sözü kesmeden dinlemek ve teşekkür/özür ifadelerini kullanmak nezakettir.',
      'Sofra adabında besmele çekmek, israf etmemek ve yemek bitince şükretmek önemlidir.',
      'Büyüklere saygı, küçüklere sevgi ve başkalarının özel hayatına özen göstermek temel adap kurallarıdır.'
    ],
    reference: 'İsrâ suresi, 53. ayet: "Kullarıma söyle, sözün en güzelini söylesinler."'
  },
  {
    id: 'vatan-sehit-gazi',
    unitId: 3,
    term: 'Vatan Sevgisi, Şehitlik, Gazilik ve Kunut Duaları',
    subtitle: 'Milli ve manevi değerlere bağlılık',
    definition:
      'Vatan sevgisi, yaşadığımız topraklara bağlı olmak, bağımsızlığını korumak ve ülkenin gelişmesi için çalışmaktır. Allah yolunda ve vatan savunmasında canını verenlere şehit, sağ dönenlere ise gazi denir. Vitir namazında okunan Kunut duaları da Allah’tan yardım, bağışlanma ve hayır istemeyi öğretir.',
    keyPoints: [
      'Vatanımızı sevmek; görevlerimizi en iyi şekilde yapmak, çevremizi korumak ve birlik içinde yaşamaktır.',
      'Şehitlik ve gazilik dinimizde ve kültürümüzde çok yüce manevi makamlardır.',
      'Kunut Duaları (Allâhümme innâ nestaînüke… ve Allâhümme iyyâke na’büdü…) vitir namazının son rekâtında tekbir alınıp okunur.',
      'Kunut dualarında Allah’tan bağışlanma, hidayet ve rahmet dilenir; yalnızca O’na güvenildiği ifade edilir.'
    ],
    reference: 'Bakara suresi, 154. ayet: "Allah yolunda öldürülenlere ’ölüler’ demeyin. Bilakis onlar diridirler..."'
  },

  // 4. ÜNİTE: PEYGAMBERLİĞİNDEN ÖNCE HZ. MUHAMMED
  {
    id: 'cahiliye-kabe',
    unitId: 4,
    term: 'Cahiliye Dönemi ve Kâbe',
    subtitle: 'İslam öncesi Arap Yarımadası ve tevhid merkezi',
    definition:
      'Cahiliye Dönemi, İslam’dan önce Arap Yarımadası’nda putperestliğin, adaletsizliğin, kabile kavgalarının ve kötü alışkanlıkların yaygın olduğu döneme verilen addır. Kâbe ise Hz. İbrahim (a.s.) ve Hz. İsmail (a.s.) tarafından inşa edilen tevhid mabedidir.',
    keyPoints: [
      'Cahiliye Dönemi’nde insanlar kendi elleriyle yaptıkları putlara tapıyor, kız çocuklarına değer vermiyor ve köleliği yaygınlaştırıyordu.',
      'Kâbe Mekke şehrindedir; İslam öncesinde putlarla doldurulmuş olsa da kutsal ve ziyaret edilen bir merkezdi.',
      'Toplumda az sayıda da olsa putlara tapmayıp Hz. İbrahim’in (a.s.) dinine bağlı kalan "hanifler" vardı.',
      'Şiir, hitabet ve misafirperverlik ise o dönem Arap toplumunun öne çıkan kültürel özellikleriydi.'
    ],
    reference: 'Âl-i İmrân suresi, 96. ayet: "Şüphesiz, insanlar için kurulan ilk mabet, Mekke’deki (Kâbe)dir."'
  },
  {
    id: 'ailesi-cocuklugu',
    unitId: 4,
    term: 'Hz. Muhammed’in (s.a.v.) Ailesi ve Çocukluğu',
    subtitle: 'Doğumu, sütannesi, dedesi ve amcası',
    definition:
      'Hz. Muhammed (s.a.v.) 571 yılında Mekke’de Kureyş kabilesinin Hâşimoğulları kolunda dünyaya geldi. Babası Abdullah, annesi Âmine’dir. Küçük yaşta hem yetim hem öksüz kalmış; dedesi Abdülmuttalib ve amcası Ebû Tâlib tarafından büyütülmüştür.',
    keyPoints: [
      'Doğumundan önce babasını kaybettiği için yetim, 6 yaşında annesini kaybettiği için öksüz kaldı.',
      'Arap geleneğine göre sağlıklı büyümesi için sütannesi Halime’nin yanında yaklaşık 4 yıl kaldı.',
      'Dedesi Abdülmuttalib’in vefatından sonra amcası Ebû Tâlib’in himayesinde büyüdü.',
      'Çocukluğunda çobanlık yapmış, gençliğinde amcasıyla ticaret yolculuklarına katılarak çalışkanlığıyla tanınmıştır.'
    ],
    reference: 'Duhâ suresi, 6. ayet: "Seni yetim bulup barındırmadı mı?"'
  },
  {
    id: 'emin-hilfulfudul',
    unitId: 4,
    term: 'Muhammedü’l-Emîn, Hılfü’l-Fudûl ve Kâbe Hakemliği',
    subtitle: 'Güvenilirlik, adalet ve barışseverlik',
    definition:
      'Hz. Muhammed (s.a.v.) gençliğinde dürüstlüğü ve güvenilirliği sebebiyle "Muhammedü’l-Emîn" (güvenilir Muhammed) olarak anılmıştır. Mazlumları korumak için kurulan Hılfü’l-Fudûl cemiyetine katılmış ve Kâbe hakemliğiyle büyük bir çatışmayı önlemiştir.',
    keyPoints: [
      'Hılfü’l-Fudûl (Erdemliler Topluluğu), Mekke’de haksızlığa uğrayanların hakkını savunmak için kurulmuştur.',
      'Hz. Muhammed (s.a.v.), Kâbe’nin onarımında Hacerülesved taşının yerine konulması anlaşmazlığını adaletli çözümüyle sonlandırmıştır.',
      'Hz. Hatice (r.a.) ile dürüst ticaret yapmasının ardından evlenmiş, örnek bir aile yuvası kurmuştur.',
      'Peygamberliğinden önce de putlara tapmamış, kötü alışkanlıklardan uzak durmuştur.'
    ],
    reference: 'Hz. Muhammed (s.a.v.), peygamberlikten sonra bile Hılfü’l-Fudûl’e tekrar çağrılsa katılacağını söylemiştir.'
  },
  {
    id: 'fil-suresi',
    unitId: 4,
    term: 'Fil Suresi ve Anlamı',
    subtitle: 'Kâbe’yi koruyan ilahî kudret',
    definition:
      'Fil suresi, Kur’an-ı Kerim’in 105. suresidir ve 5 ayetten oluşur. Yemen valisi Ebrehe’nin fillerden oluşan ordusuyla Kâbe’yi yıkmaya gelmesini ve Allah’ın (c.c.) Kâbe’yi Ebâbîl kuşlarıyla korumasını anlatır.',
    keyPoints: [
      'Fil Vakası, Hz. Muhammed’in (s.a.v.) doğduğu 571 yılında gerçekleşmiştir.',
      'Ebrehe, Kâbe’ye olan ilgiyi azaltmak için yaptırdığı kiliseye yönlendirme başarısız olunca Kâbe’ye saldırmıştır.',
      'Ebâbîl kuşlarının attığı pişmiş çamurdan taşlarla fil ordusu yenilmiş, ekin sapı gibi darmadağın olmuştur.',
      'Bu sure, kibir ve zulmün karşısında Allah’ın kudretinin her şeyden üstün olduğunu hatırlatır.'
    ],
    reference: 'Fil suresi, 1. ayet: "Rabbinin fil sahiplerine neler ettiğini görmedin mi?"'
  },

  // 5. ÜNİTE: KÜLTÜRÜMÜZDEKİ DİNÎ MOTİFLER
  {
    id: 'kultur-gelenek',
    unitId: 5,
    term: 'Kültürümüzdeki Dinî Motifler ve Gelenekler',
    subtitle: 'Dilimizde, bayramlarımızda ve günlük yaşamda din',
    definition:
      'Din, toplumun diline, geleneklerine, mimarisine, edebiyatına ve sanatına derin biçimde yansır. Selamlaşma ifadeleri, dua cümleleri, bayramlaşma, asker uğurlama, taziye ve kandil gelenekleri kültürümüzdeki başlıca dinî motiflerdir.',
    keyPoints: [
      'Selamün aleyküm, maşallah, inşallah, Allah razı olsun ve geçmiş olsun gibi ifadeler dilimizdeki dinî motiflerdendir.',
      'Ramazan ve Kurban bayramları; ziyaret, büyüklerin elini öpme, küslükleri bitirme ve yardımlaşma vesilesidir.',
      'Sünnet düğünleri, bebek doğunca ezan-kamet okuma, mevlit okutma ve taziye ziyaretleri yaygın geleneklerimizdendir.',
      'Bu motifler toplumsal hafızamızı canlı tutar, birlik ve beraberlik duygusunu pekiştirir.'
    ],
    reference: 'Kültür ve din birbirini besler; İslam inancı Türk kültürünün nezaket ve paylaşma anlayışıyla bütünleşmiştir.'
  },
  {
    id: 'ezan-salavat-mahya',
    unitId: 5,
    term: 'Ezan, Kamet, Salavat ve Mahya',
    subtitle: 'Camilerimizin sesi ve ışıklı geleneği',
    definition:
      'Ezan, namaz vaktinin girdiğini duyuran çağrı; kamet ise farz namaza başlanacağını bildiren çağrıdır. Salavat, Hz. Muhammed’e (s.a.v.) dua ve saygı ifadesi; mahya ise Ramazan’da cami minareleri arasına asılan ışıklı yazılardır.',
    keyPoints: [
      'Ezan ilk kez Hz. Bilâl-i Habeşî (r.a.) tarafından okunmuştur; tevhid ve namaza davet mesajı taşır.',
      'Salavat getirmek (Allahümme salli alâ Muhammed) Peygamberimize olan sevgi ve bağlılığın ifadesidir.',
      'Mahya geleneği Osmanlı döneminden günümüze ulaşan özgün bir Ramazan kültürüdür.',
      'Minare, kubbe, şadırvan ve mihrap da dinî mimarimizin temel unsurları arasındadır.'
    ],
    reference: 'Ahzâb suresi, 56. ayet: "Ey iman edenler! Ona (Peygamber’e) salât edin ve içtenlikle selâm verin."'
  },
  {
    id: 'mevlit-edebiyat',
    unitId: 5,
    term: 'Mevlit, Naat ve Dinî Edebiyat',
    subtitle: 'Peygamber sevgisinin sözle ifadesi',
    definition:
      'Mevlit, Hz. Muhammed’in (s.a.v.) doğumunu, hayatını ve üstün ahlakını anlatan şiir türü ve bu vesileyle yapılan programlardır. Edebiyatımızda Allah’a yakarış içeren eserlere münacat, Peygamberimizi öven şiirlere ise naat denir.',
    keyPoints: [
      'Süleyman Çelebi’nin yazdığı "Vesîletü’n-Necât" kültürümüzde en çok bilinen Mevlit eseridir.',
      'Naatlar Hz. Muhammed’e (s.a.v.) duyulan sevgi, özlem ve saygıyı dile getirir.',
      'Yunus Emre, Mevlânâ ve Hacı Bektaş-ı Velî gibi gönül erleri Türkçe şiirleriyle sevgi, hoşgörü ve ahlakı yaymıştır.',
      'Atasözleri ve deyimlerimizde de sabır, kanaat, komşuluk ve dürüstlük gibi dinî-ahlaki değerler yer alır.'
    ],
    reference: 'Süleyman Çelebi, Vesîletü’n-Necât: "Allah adın zikredelim evvelâ / Vâcib oldur cümle işte her kulâ."'
  },
  {
    id: 'ilahi-musiki',
    unitId: 5,
    term: 'İlahi, Ezgi ve Dinî Musiki',
    subtitle: 'Gönülleri yumuşatan sanat ve nağmeler',
    definition:
      'İlahi, Allah’ı (c.c.) övmek, O’na dua etmek ve dinî-ahlaki öğütler vermek amacıyla bestelenen şiir ve ezgi türüdür. Türk din musikisi; cami ve tekke musikisi olarak zengin bir kültürel miras oluşturmuştur.',
    keyPoints: [
      'İlahiler cami, kandil, mevlit ve bayram programlarında birlik ve manevi huzur duygusunu artırır.',
      'Ney, ud ve bendir gibi enstrümanlar Türk tasavvuf musikisinde önemli yer tutar.',
      'Ezan, sala, kamet ve Kur’an tilavetinin güzel ses ve makamla okunması cami musikisinin örnekleridir.',
      'Dinî musiki, sanat yoluyla sevgi, merhamet, sabır ve şükür gibi değerleri nesilden nesile aktarır.'
    ],
    reference: 'Yunus Emre’nin ilahileri asırlardır kültürümüzde Allah ve insan sevgisinin en güçlü seslerinden olmuştur.'
  }
];

export const getConceptById = (id) => CONCEPTS.find((c) => c.id === id);
export const getUnitById = (id) => UNITS.find((u) => u.id === id);
