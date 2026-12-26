// MEB TYMM 6. Sınıf İngilizce — Gerçek Senaryo Dağılımları ve Bol Pratik Havuzu
// 1. Dönem: 2026-2027 (ingilizce_orta2.xlsx), 2. Dönem: 2025-2026 (ing6.pdf)

export const ENG_OUTCOME_BANK = {
  'ENG.6.1.R2': {
    code: 'ENG.6.1.R2',
    unit: 'Theme 1: School Life',
    topic: 'School Life · Hızlı Okuma (Skimming)',
    title: 'Okul hayatı, rutinler ve millî günlerle ilgili kısa metinden ana bilgiyi bulma',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "On Mondays, our school starts at 8:30. We sing the national anthem in the school garden and then go to our classrooms." What happens before going to the classrooms?',
        sampleAnswer: 'Students sing the national anthem in the school garden.\nTürkçesi: Öğrenciler okul bahçesinde İstiklal Marşı’nı okur.',
        keyPoints: ['Singing the national anthem in the school garden']
      }
    ],
    fillBlank: [
      {
        sentence: 'Students celebrate Republic Day on the 29th of _____.',
        answer: 'October',
        wordBank: ['October', 'May', 'April', 'August'],
        explanation: '29 Ekim = Republic Day (29th of October).'
      }
    ],
    matchingPairs: [
      { left: 'Library', right: 'A quiet place to read and borrow books (Kütüphane)' },
      { left: 'Science lab', right: 'A room for doing experiments (Fen laboratuvarı)' },
      { left: 'National anthem', right: 'İstiklal Marşı' },
      { left: 'School routine', right: 'Daily activities done at school (Okul rutini)' }
    ]
  },

  'ENG.6.1.R3': {
    code: 'ENG.6.1.R3',
    unit: 'Theme 1: School Life',
    topic: 'School Life · Detaylı Okuma',
    title: 'Okul sorumlulukları ve rutinleriyle ilgili metinden anlam çıkarma',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "Selin is the class president. She keeps the classroom tidy and helps new students." Write two of Selin’s responsibilities.',
        sampleAnswer: '1) She keeps the classroom tidy. 2) She helps new students.\nTürkçesi: 1) Sınıfı düzenli tutar. 2) Yeni öğrencilere yardım eder.',
        keyPoints: ['Keep the classroom tidy', 'Help new students']
      }
    ],
    fillBlank: [
      {
        sentence: 'We must keep our classroom clean and _____.',
        answer: 'tidy',
        wordBank: ['tidy', 'noisy', 'dirty', 'late'],
        explanation: 'Tidy = düzenli, derli toplu.'
      }
    ],
    matchingPairs: [
      { left: 'Class president', right: 'Sınıf başkanı' },
      { left: 'Responsibility', right: 'Sorumluluk' },
      { left: 'Principal', right: 'Okul müdürü' },
      { left: 'Canteen', right: 'Kantin' }
    ]
  },

  'ENG.6.1.V1': {
    code: 'ENG.6.1.V1',
    unit: 'Theme 1: School Life',
    topic: 'School Life · Kelime Bilgisi',
    title: 'Hedef kelimeleri doğru bağlamda kullanma',
    openEnded: [
      {
        styleTag: 'Vocabulary',
        prompt: 'Write the English names of three school celebrations or national days in Türkiye.',
        sampleAnswer: 'Republic Day (29th October), National Sovereignty and Children’s Day (23rd April), Victory Day (30th August).\nTürkçesi: Cumhuriyet Bayramı (29 Ekim), Ulusal Egemenlik ve Çocuk Bayramı (23 Nisan), Zafer Bayramı (30 Ağustos).',
        keyPoints: ['3 correct national day names in English']
      }
    ],
    fillBlank: [
      {
        sentence: '23rd April is National Sovereignty and _____ Day.',
        answer: 'Children’s',
        wordBank: ['Children’s', 'Victory', 'Republic', 'Youth'],
        explanation: '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı.'
      }
    ],
    matchingPairs: [
      { left: '29th October', right: 'Republic Day (Cumhuriyet Bayramı)' },
      { left: '23rd April', right: 'Children’s Day (Çocuk Bayramı)' },
      { left: '19th May', right: 'Youth and Sports Day (Gençlik ve Spor Bayramı)' },
      { left: '30th August', right: 'Victory Day (Zafer Bayramı)' }
    ]
  },

  'ENG.6.1.G1': {
    code: 'ENG.6.1.G1',
    unit: 'Theme 1: School Life',
    topic: 'School Life · Dil Bilgisi',
    title: 'Hedef dil bilgisi yapılarını doğru kullanma',
    openEnded: [
      {
        styleTag: 'Grammar',
        prompt: 'Rewrite the sentence for "she": "I always arrive at school on time."',
        sampleAnswer: 'She always arrives at school on time.\nTürkçesi: O, okula her zaman vaktinde gelir.',
        keyPoints: ['Adding -s to arrive → arrives']
      }
    ],
    fillBlank: [
      {
        sentence: 'We _____ raise our hands before speaking in class.',
        answer: 'must',
        wordBank: ['must', 'never', 'don’t', 'doesn’t'],
        explanation: 'Sınıf kuralları ve zorunluluklar için "must" kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'Always', right: '%100 sıklık (her zaman)' },
      { left: 'Usually', right: 'Genellikle' },
      { left: 'Sometimes', right: 'Bazen' },
      { left: 'Never', right: '%0 sıklık (asla)' }
    ]
  },

  'ENG.6.1.W3': {
    code: 'ENG.6.1.W3',
    unit: 'Theme 1: School Life',
    topic: 'School Life · Modelden Yazma',
    title: 'Örnek modele göre okul hayatıyla ilgili kısa yazı düzenleme',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 simple sentences about your school routine using "In the morning" and "After school".',
        sampleAnswer: 'In the morning, I go to school by bus and attend my classes. After school, I do my homework and read a book.\nTürkçesi: Sabahları okula otobüsle gider ve derslerime katılırım. Okuldan sonra ödevimi yapar ve kitap okurum.',
        keyPoints: ['Correct use of both time phrases']
      }
    ],
    fillBlank: [
      {
        sentence: 'I do my homework _____ school every afternoon.',
        answer: 'after',
        wordBank: ['after', 'never', 'under', 'tall'],
        explanation: 'After school = okuldan sonra.'
      }
    ],
    matchingPairs: [
      { left: 'In the morning', right: 'Sabahleyin' },
      { left: 'In the afternoon', right: 'Öğleden sonra' },
      { left: 'In the evening', right: 'Akşamleyin' },
      { left: 'At night', right: 'Geceleyin' }
    ]
  },

  'ENG.6.1.W4': {
    code: 'ENG.6.1.W4',
    unit: 'Theme 1: School Life',
    topic: 'School Life · Özgün Yazma',
    title: 'Okul hayatıyla ilgili özgün kısa yazı oluşturma',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 3 sentences describing your favourite school day and why you like it.',
        sampleAnswer: 'My favourite school day is Wednesday. We have Art and P.E. lessons on that day. I love painting and playing basketball with my friends.\nTürkçesi: En sevdiğim okul günü çarşambadır. O gün Görsel Sanatlar ve Beden Eğitimi derslerimiz var. Arkadaşlarımla resim yapmayı ve basketbol oynamayı seviyorum.',
        keyPoints: ['Day named', 'Lessons/activities mentioned']
      }
    ],
    fillBlank: [
      {
        sentence: 'My favourite _____ is English because I love learning new words.',
        answer: 'subject',
        wordBank: ['subject', 'garden', 'door', 'ruler'],
        explanation: 'School subject = okul dersi.'
      }
    ],
    matchingPairs: [
      { left: 'Art', right: 'Resim dersi' },
      { left: 'P.E.', right: 'Beden eğitimi' },
      { left: 'Science', right: 'Fen bilimleri' },
      { left: 'Maths', right: 'Matematik' }
    ]
  },

  'ENG.6.2.R2': {
    code: 'ENG.6.2.R2',
    unit: 'Theme 2: Classroom Life',
    topic: 'Classroom Life · Hızlı Okuma',
    title: 'Sınıf içi etkinlikler ve sayılarla ilgili ana bilgiyi bulma',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "There are 320 books in our school library, and our classroom is on the second floor." How many books are in the library?',
        sampleAnswer: 'There are 320 (three hundred and twenty) books in the library.\nTürkçesi: Kütüphanede 320 (üç yüz yirmi) kitap var.',
        keyPoints: ['320 / three hundred and twenty']
      }
    ],
    fillBlank: [
      {
        sentence: 'The number 250 is written in English as two _____ and fifty.',
        answer: 'hundred',
        wordBank: ['hundred', 'thousand', 'ten', 'second'],
        explanation: '100 = one hundred, 250 = two hundred and fifty.'
      }
    ],
    matchingPairs: [
      { left: '100', right: 'one hundred (yüz)' },
      { left: '1st', right: 'first (birinci)' },
      { left: '2nd', right: 'second (ikinci)' },
      { left: '3rd', right: 'third (üçüncü)' }
    ]
  },

  'ENG.6.2.R3': {
    code: 'ENG.6.2.R3',
    unit: 'Theme 2: Classroom Life',
    topic: 'Classroom Life · Detaylı Okuma',
    title: 'Çalışma rutinleri ve sınıf etkinliklerini anlama',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "Ali studies English every Tuesday and Thursday for forty minutes." On which days does Ali study English?',
        sampleAnswer: 'He studies English on Tuesdays and Thursdays.\nTürkçesi: Salı ve perşembe günleri İngilizce çalışır.',
        keyPoints: ['Tuesday and Thursday']
      }
    ],
    fillBlank: [
      {
        sentence: 'I am sitting in the _____ row, right after the first row.',
        answer: 'second',
        wordBank: ['second', 'tenth', 'fifth', 'fiftieth'],
        explanation: 'First = 1., second = 2., third = 3.'
      }
    ],
    matchingPairs: [
      { left: 'Take notes', right: 'Not almak' },
      { left: 'Study regularly', right: 'Düzenli çalışmak' },
      { left: 'Do homework', right: 'Ödev yapmak' },
      { left: 'Raise hand', right: 'El kaldırmak' }
    ]
  },

  'ENG.6.2.V1': {
    code: 'ENG.6.2.V1',
    unit: 'Theme 2: Classroom Life',
    topic: 'Classroom Life · Sayılar ve Kelimeler',
    title: '100–500 sayılar ve 1–50 sıra sayılarını doğru kullanma',
    openEnded: [
      {
        styleTag: 'Vocabulary',
        prompt: 'Write the ordinal numbers in English: 1st, 5th, 12th, 20th.',
        sampleAnswer: '1st: first, 5th: fifth, 12th: twelfth, 20th: twentieth.\nTürkçesi: 1. = birinci (first), 5. = beşinci (fifth), 12. = on ikinci (twelfth), 20. = yirminci (twentieth).',
        keyPoints: ['first, fifth, twelfth, twentieth']
      }
    ],
    fillBlank: [
      {
        sentence: 'Four _____ and fifteen equals 415.',
        answer: 'hundred',
        wordBank: ['hundred', 'fifty', 'thirty', 'twelve'],
        explanation: '415 = four hundred and fifteen.'
      }
    ],
    matchingPairs: [
      { left: '4th', right: 'fourth (dördüncü)' },
      { left: '10th', right: 'tenth (onuncu)' },
      { left: '300', right: 'three hundred (üç yüz)' },
      { left: '500', right: 'five hundred (beş yüz)' }
    ]
  },

  'ENG.6.2.G1': {
    code: 'ENG.6.2.G1',
    unit: 'Theme 2: Classroom Life',
    topic: 'Classroom Life · Dil Bilgisi',
    title: 'Sınıf rutinleriyle ilgili zaman ve yapı kullanımı',
    openEnded: [
      {
        styleTag: 'Grammar',
        prompt: 'Make a negative sentence: "Ece plays computer games every evening."',
        sampleAnswer: 'Ece doesn’t play computer games every evening.\nTürkçesi: Ece her akşam bilgisayar oyunu oynamaz.',
        keyPoints: ['doesn’t + play (base verb)']
      }
    ],
    fillBlank: [
      {
        sentence: 'Do you _____ your desk after the lesson?',
        answer: 'clean',
        wordBank: ['clean', 'cleans', 'cleaning', 'cleaned'],
        explanation: 'Soru cümlesinde Do/Does sonrasında fiil yalın (clean) kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'Do you...?', right: 'Yes, I do. / No, I don’t. (Yapar mısın? → Evet / Hayır)' },
      { left: 'Does he...?', right: 'Yes, he does. / No, he doesn’t. (O yapar mı? → Evet / Hayır)' },
      { left: 'How often...?', right: 'Ne sıklıkla?' },
      { left: 'What time...?', right: 'Saat kaçta?' }
    ]
  },

  'ENG.6.2.W3': {
    code: 'ENG.6.2.W3',
    unit: 'Theme 2: Classroom Life',
    topic: 'Classroom Life · Modelden Yazma',
    title: 'Çalışma rutiniyle ilgili modele uygun yazı yazma',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 sentences about what you are doing in class right now (Present Continuous).',
        sampleAnswer: 'I am listening to my teacher carefully. My classmates are taking notes in their notebooks.\nTürkçesi: Öğretmenimi dikkatle dinliyorum. Sınıf arkadaşlarım defterlerine not alıyorlar.',
        keyPoints: ['am/is/are + V-ing']
      }
    ],
    fillBlank: [
      {
        sentence: 'Look! The students _____ listening to the teacher.',
        answer: 'are',
        wordBank: ['are', 'is', 'am', 'do'],
        explanation: 'Çoğul özne (the students) ile "are" kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'I am reading', right: 'Şimdi okuyorum' },
      { left: 'She is writing', right: 'Şimdi yazıyor' },
      { left: 'They are studying', right: 'Şimdi çalışıyorlar' },
      { left: 'Right now', right: 'Şu anda' }
    ]
  },

  'ENG.6.2.W4': {
    code: 'ENG.6.2.W4',
    unit: 'Theme 2: Classroom Life',
    topic: 'Classroom Life · Özgün Yazma',
    title: 'Sınıf etkinlikleriyle ilgili özgün yazı oluşturma',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 3 sentences giving advice to a friend who wants to be a successful student.',
        sampleAnswer: 'You should study every day. You should listen carefully during lessons. You shouldn’t leave your homework to the last day.\nTürkçesi: Her gün ders çalışmalısın. Derslerde dikkatle dinlemelisin. Ödevlerini son güne bırakmamalısın.',
        keyPoints: ['Use of should / shouldn’t']
      }
    ],
    fillBlank: [
      {
        sentence: 'We _____ borrow books from the school library quietly.',
        answer: 'should',
        wordBank: ['should', 'shouldn’t', 'never', 'mustn’t'],
        explanation: 'Tavsiye vermek için "should" kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'Should', right: 'Olumlu tavsiye (-malı / -meli)' },
      { left: 'Shouldn’t', right: 'Olumsuz tavsiye (-mamalı)' },
      { left: 'Borrow', right: 'Ödünç almak' },
      { left: 'Quietly', right: 'Sessizce' }
    ]
  },

  'ENG.6.3.R2': {
    code: 'ENG.6.3.R2',
    unit: 'Theme 3: Personal Life',
    topic: 'Personal Life · Hızlı Okuma',
    title: 'Dış görünüş ve kişilik metninden ana bilgiyi bulma',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "Emre is tall and slim. He has short brown hair. He is very friendly and honest." Write two words about his personality.',
        sampleAnswer: 'Friendly and honest.\nTürkçesi: Arkadaş canlısı ve dürüst.',
        keyPoints: ['friendly', 'honest']
      }
    ],
    fillBlank: [
      {
        sentence: 'My sister always tells the truth. She is very _____.',
        answer: 'honest',
        wordBank: ['honest', 'tall', 'slim', 'curly'],
        explanation: 'Honest = dürüst (kişilik özelliği).'
      }
    ],
    matchingPairs: [
      { left: 'Physical appearance', right: 'Tall, slim, curly hair, blue eyes (Dış görünüş)' },
      { left: 'Personality', right: 'Honest, friendly, generous, polite (Kişilik özellikleri)' },
      { left: 'Generous', right: 'Cömert' },
      { left: 'Polite', right: 'Kibar, nazik' }
    ]
  },

  'ENG.6.3.R3': {
    code: 'ENG.6.3.R3',
    unit: 'Theme 3: Personal Life',
    topic: 'Personal Life · Detaylı Okuma',
    title: 'Kıyafet, görünüş ve karakter ifadelerini anlama',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'What is the difference between the questions "What does she look like?" and "What is she like?"',
        sampleAnswer: '"What does she look like?" asks about physical appearance (tall, blonde, etc.). "What is she like?" asks about personality (kind, helpful, etc.).\nTürkçesi: "What does she look like?" dış görünüşü sorar (uzun, sarışın vb.). "What is she like?" kişilik özelliklerini sorar (nazik, yardımsever vb.).',
        keyPoints: ['look like = appearance', 'be like = personality']
      }
    ],
    fillBlank: [
      {
        sentence: 'He wears a blue _____ and black trousers when it is cold.',
        answer: 'jacket',
        wordBank: ['jacket', 'shorts', 'sunglasses', 'sandals'],
        explanation: 'Jacket = ceket.'
      }
    ],
    matchingPairs: [
      { left: 'What does he look like?', right: 'He is tall with green eyes. (Dış görünüşü nasıldır?)' },
      { left: 'What is he like?', right: 'He is kind and helpful. (Kişiliği nasıldır?)' },
      { left: 'Helpful', right: 'Yardımsever' },
      { left: 'Shy', right: 'Utangaç' }
    ]
  },

  'ENG.6.3.V1': {
    code: 'ENG.6.3.V1',
    unit: 'Theme 3: Personal Life',
    topic: 'Personal Life · Kelime Bilgisi',
    title: 'Vücut bölümleri, kıyafet ve kişilik kelimeleri',
    openEnded: [
      {
        styleTag: 'Vocabulary',
        prompt: 'Write the opposites of these words: tall, generous, polite, hardworking.',
        sampleAnswer: 'tall ↔ short, generous ↔ stingy/selfish, polite ↔ rude, hardworking ↔ lazy.\nTürkçesi: uzun ↔ kısa, cömert ↔ cimri/bencil, kibar ↔ kaba, çalışkan ↔ tembel.',
        keyPoints: ['short, selfish/stingy, rude, lazy']
      }
    ],
    fillBlank: [
      {
        sentence: 'Ali never does his homework. He is a bit _____.',
        answer: 'lazy',
        wordBank: ['lazy', 'hardworking', 'brave', 'slim'],
        explanation: 'Lazy = tembel; hardworking = çalışkan.'
      }
    ],
    matchingPairs: [
      { left: 'Hardworking', right: 'Çalışkan' },
      { left: 'Punctual', right: 'Dakik' },
      { left: 'Curly hair', right: 'Kıvırcık saç' },
      { left: 'Easygoing', right: 'Uyumlu, rahat' }
    ]
  },

  'ENG.6.3.G1': {
    code: 'ENG.6.3.G1',
    unit: 'Theme 3: Personal Life',
    topic: 'Personal Life · Dil Bilgisi (Comparatives)',
    title: 'Kişileri karşılaştıran yapıları doğru kullanma',
    openEnded: [
      {
        styleTag: 'Grammar',
        prompt: 'Make a comparative sentence using "tall": Burak (165 cm) / Can (155 cm).',
        sampleAnswer: 'Burak is taller than Can.\nTürkçesi: Burak, Can’dan daha uzundur.',
        keyPoints: ['taller than']
      }
    ],
    fillBlank: [
      {
        sentence: 'My brother is _____ than me; he helps everyone.',
        answer: 'more generous',
        wordBank: ['more generous', 'generouser', 'most generous', 'generous'],
        explanation: 'Uzun sıfatlarda karşılaştırma için "more + sıfat + than" kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'Tall → comparative', right: 'taller than (daha uzun)' },
      { left: 'Short → comparative', right: 'shorter than (daha kısa)' },
      { left: 'Friendly → comparative', right: 'more friendly / friendlier than (daha arkadaş canlısı)' },
      { left: 'Good → comparative', right: 'better than (daha iyi)' }
    ]
  },

  'ENG.6.3.W3': {
    code: 'ENG.6.3.W3',
    unit: 'Theme 3: Personal Life',
    topic: 'Personal Life · Modelden Yazma',
    title: 'Bir arkadaşını tanıtan kısa yazı düzenleme',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 sentences introducing your best friend (one about appearance, one about personality).',
        sampleAnswer: 'My best friend is Zeynep; she has long straight hair and brown eyes. She is very cheerful and honest.\nTürkçesi: En iyi arkadaşım Zeynep; uzun düz saçlı ve kahverengi gözlüdür. Çok neşeli ve dürüsttür.',
        keyPoints: ['1 appearance sentence', '1 personality sentence']
      }
    ],
    fillBlank: [
      {
        sentence: 'She has got long _____ hair and glasses.',
        answer: 'straight',
        wordBank: ['straight', 'polite', 'lazy', 'brave'],
        explanation: 'Straight hair = düz saç.'
      }
    ],
    matchingPairs: [
      { left: 'Has got', right: 'Sahip olmak (he/she/it)' },
      { left: 'Cheerful', right: 'Neşeli' },
      { left: 'Glasses', right: 'Gözlük' },
      { left: 'Straight hair', right: 'Düz saç' }
    ]
  },

  'ENG.6.3.W4': {
    code: 'ENG.6.3.W4',
    unit: 'Theme 3: Personal Life',
    topic: 'Personal Life · Özgün Yazma',
    title: 'Kişisel özellikler hakkında özgün kısa paragraf yazma',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 3 sentences describing yourself: your appearance, clothes you like, and your personality.',
        sampleAnswer: 'I am medium height with short dark hair. I usually wear jeans and a T-shirt. I am friendly, punctual and helpful.\nTürkçesi: Orta boylu ve kısa koyu saçlıyım. Genellikle kot pantolon ve tişört giyerim. Arkadaş canlısı, dakik ve yardımseverim.',
        keyPoints: ['Appearance, clothes, personality']
      }
    ],
    fillBlank: [
      {
        sentence: 'I am _____ height — not too tall and not too short.',
        answer: 'medium',
        wordBank: ['medium', 'curly', 'generous', 'rude'],
        explanation: 'Medium height = orta boylu.'
      }
    ],
    matchingPairs: [
      { left: 'Medium height', right: 'Orta boylu' },
      { left: 'Well-built', right: 'Yapılı, atletik' },
      { left: 'Headscarf', right: 'Başörtüsü' },
      { left: 'Sneakers', right: 'Spor ayakkabı' }
    ]
  },

  'ENG.6.4.V1': {
    code: 'ENG.6.4.V1',
    unit: 'Theme 4: Family Life & Home',
    topic: 'Family Life & Home · Kelime Bilgisi',
    title: 'Aile bireyleri, meslekler, ev bölümleri ve eşyalarla ilgili kelimeleri kullanabilme',
    openEnded: [
      {
        styleTag: 'Vocabulary',
        prompt: 'Write three rooms in a house and one piece of furniture found in each room.',
        sampleAnswer: 'In the living room there is a sofa. In the bedroom there is a bed. In the kitchen there is a fridge.\nTürkçesi: Oturma odasında bir kanepe var. Yatak odasında bir yatak var. Mutfakta bir buzdolabı var.',
        keyPoints: ['Living room / sofa', 'Bedroom / bed', 'Kitchen / fridge']
      }
    ],
    fillBlank: [
      {
        sentence: 'My mother cooks dinner for our family in the _____.',
        answer: 'kitchen',
        wordBank: ['kitchen', 'garage', 'balcony', 'attic'],
        explanation: 'Yemek pişirilen ev bölümü "kitchen" (mutfak) kelimesidir.'
      },
      {
        sentence: 'My uncle works in a hospital and treats patients; he is a _____.',
        answer: 'doctor',
        wordBank: ['doctor', 'baker', 'pilot', 'farmer'],
        explanation: 'Hastanede hastaları tedavi eden meslek "doctor" kelimesidir.'
      }
    ],
    matchingPairs: [
      { left: 'Living room', right: 'Oturma odası' },
      { left: 'Kitchen', right: 'Mutfak' },
      { left: 'Bedroom', right: 'Yatak odası' },
      { left: 'Bathroom', right: 'Banyo' }
    ]
  },

  'ENG.6.4.G1': {
    code: 'ENG.6.4.G1',
    unit: 'Theme 4: Family Life & Home',
    topic: 'Family Life & Home · Dil Bilgisi',
    title: 'Aile bireylerinin rutinleri ve ev yaşamını anlatan temel yapıları kullanabilme',
    openEnded: [
      {
        styleTag: 'Grammar',
        prompt: 'Write two sentences about where your family members work and what they do.',
        sampleAnswer: 'My father works at a school. He is a teacher and he helps students learn.\nTürkçesi: Babam bir okulda çalışıyor. O bir öğretmen ve öğrencilerin öğrenmesine yardım ediyor.',
        keyPoints: ['Simple present tense (-s)', 'Job + workplace']
      }
    ],
    fillBlank: [
      {
        sentence: 'There _____ two comfortable armchairs in our living room.',
        answer: 'are',
        wordBank: ['are', 'is', 'am', 'be'],
        explanation: 'Çoğul isimlerden önce "There are" kullanılır.'
      },
      {
        sentence: 'My sister _____ her room every Saturday morning.',
        answer: 'tidies',
        wordBank: ['tidies', 'tidy', 'tidying', 'tidied'],
        explanation: 'Geniş zamanda tekil özne (My sister) ile fiile -s/-ies takısı eklenir.'
      }
    ],
    matchingPairs: [
      { left: 'There is a bed', right: 'Tekil eşya varlığı bildirir' },
      { left: 'There are chairs', right: 'Çoğul eşya varlığı bildirir' },
      { left: 'She works at a bank', right: 'Üçüncü tekil şahıs rutin/meslek' },
      { left: 'He lives in a flat', right: 'Konut türünü belirtir' }
    ]
  },

  'ENG.6.5.V1': {
    code: 'ENG.6.5.V1',
    unit: 'Theme 5: Life in the Neighbourhood, City & Social Life',
    topic: 'Neighbourhood & City · Kelime Bilgisi',
    title: 'Mahalle, şehir/kırsal yaşam ve sosyal etkinliklerle ilgili kelimeleri tanıyabilme',
    openEnded: [
      {
        styleTag: 'Comparison',
        prompt: 'Write one difference between city life and country (village) life in English.',
        sampleAnswer: 'City life is busy and crowded, while country life is quiet and peaceful.\nTürkçesi: Şehir hayatı yoğun ve kalabalıktır; kırsal (köy) hayatı ise sessiz ve huzurludur.',
        keyPoints: ['City: busy/crowded', 'Country: quiet/peaceful']
      }
    ],
    fillBlank: [
      {
        sentence: 'You can borrow books and study quietly at the local _____.',
        answer: 'library',
        wordBank: ['library', 'bakery', 'pharmacy', 'stadium'],
        explanation: 'Kitap ödünç alınıp ders çalışılan yer "library" (kütüphane) kelimesidir.'
      },
      {
        sentence: 'People buy fresh bread and simit from the _____.',
        answer: 'bakery',
        wordBank: ['bakery', 'museum', 'hospital', 'cinema'],
        explanation: 'Taze ekmek ve hamur işi alınan yer "bakery" (fırın) kelimesidir.'
      }
    ],
    matchingPairs: [
      { left: 'Library', right: 'Kütüphane' },
      { left: 'Bakery', right: 'Fırın' },
      { left: 'Pharmacy', right: 'Eczane' },
      { left: 'Playground', right: 'Oyun parkı' }
    ]
  },

  'ENG.6.5.G1': {
    code: 'ENG.6.5.G1',
    unit: 'Theme 5: Life in the Neighbourhood, City & Social Life',
    topic: 'Neighbourhood & City · Dil Bilgisi',
    title: 'Şehirdeki yerleri ve kırsal-kentsel yaşamı karşılaştırarak ifade edebilme',
    openEnded: [
      {
        styleTag: 'Grammar',
        prompt: 'Make a comparative sentence comparing a city and a village using "noisy" or "quiet".',
        sampleAnswer: 'A city is noisier than a village. A village is quieter than a city.\nTürkçesi: Şehir bir köyden daha gürültülüdür. Köy bir şehirden daha sessizdir.',
        keyPoints: ['Comparative adjective (-er than)', 'Accurate contrast']
      }
    ],
    fillBlank: [
      {
        sentence: 'The city centre is _____ crowded than our quiet neighbourhood.',
        answer: 'more',
        wordBank: ['more', 'most', 'very', 'much'],
        explanation: 'Uzun sıfatların karşılaştırmasında "more + sıfat + than" kullanılır.'
      },
      {
        sentence: 'We usually _____ basketball at the neighbourhood park on Sundays.',
        answer: 'play',
        wordBank: ['play', 'plays', 'playing', 'played'],
        explanation: 'Geniş zamanda "we" öznesi ile fiil yalın hâlde kullanılır.'
      }
    ],
    matchingPairs: [
      { left: 'Quieter than', right: 'Daha sessiz' },
      { left: 'More crowded than', right: 'Daha kalabalık' },
      { left: 'Bigger than', right: 'Daha büyük' },
      { left: 'More peaceful than', right: 'Daha huzurlu' }
    ]
  },

  // 2. DÖNEM (2025-2026 PDF — Destekleyici / Önceki Program)
  'E6.6.R1': {
    code: 'E6.6.R1',
    unit: 'Occupations (Önceki Program)',
    topic: 'Meslekler ve Tarihler',
    title: 'Understand familiar words and simple sentences about occupations and dates',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "Mr. Demir is an architect. He designs buildings and bridges." What is Mr. Demir’s job and what does he do?',
        sampleAnswer: 'He is an architect. He designs buildings and bridges.\nTürkçesi: O bir mimardır. Binalar ve köprüler tasarlar.',
        keyPoints: ['architect', 'designs buildings and bridges']
      }
    ],
    fillBlank: [
      {
        sentence: 'A _____ examines patients and works at a hospital.',
        answer: 'doctor',
        wordBank: ['doctor', 'driver', 'cook', 'tailor'],
        explanation: 'Doctor = doktor; treats/examines patients.'
      }
    ],
    matchingPairs: [
      { left: 'Architect', right: 'Designs buildings (Mimar — bina tasarlar)' },
      { left: 'Dentist', right: 'Looks after teeth (Diş hekimi — dişlere bakar)' },
      { left: 'Mechanic', right: 'Repairs cars (Tamirci — araba onarır)' },
      { left: 'Tailor', right: 'Sews and makes clothes (Terzi — kıyafet diker)' }
    ]
  },

  'E6.6.W1': {
    code: 'E6.6.W1',
    unit: 'Occupations (Önceki Program)',
    topic: 'Meslekler Hakkında Yazma',
    title: 'Produce a piece of writing about occupations and dates',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 sentences about a job you want to do in the future and why.',
        sampleAnswer: 'I want to be a veterinarian in the future. I love animals and want to help them stay healthy.\nTürkçesi: Gelecekte veteriner olmak istiyorum. Hayvanları seviyorum ve sağlıklı kalmalarına yardım etmek istiyorum.',
        keyPoints: ['Job named', 'Simple reason']
      }
    ],
    fillBlank: [
      {
        sentence: 'My mother was born _____ 1985.',
        answer: 'in',
        wordBank: ['in', 'on', 'at', 'under'],
        explanation: 'Yıllardan önce "in" edatı kullanılır (in 1985).'
      }
    ],
    matchingPairs: [
      { left: 'in 2014', right: 'Before years (Yıllardan önce "in")' },
      { left: 'on May 12', right: 'Before full dates/days (Gün ve tam tarihlerden önce "on")' },
      { left: 'Nurse', right: 'Hemşire' },
      { left: 'Pilot', right: 'Flies planes (Pilot — uçak kullanır)' }
    ]
  },

  'E6.7.R1': {
    code: 'E6.7.R1',
    unit: 'Holidays (Önceki Program)',
    topic: 'Tatiller ve Geçmiş Etkinlikler',
    title: 'Understand short sentences about past holiday activities',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "Last summer, we went to Antalya. We swam in the sea and visited ancient cities." Write two activities they did.',
        sampleAnswer: 'They swam in the sea and visited ancient cities.\nTürkçesi: Denizde yüzdüler ve antik kentleri ziyaret ettiler.',
        keyPoints: ['swam in the sea', 'visited ancient cities']
      }
    ],
    fillBlank: [
      {
        sentence: 'Yesterday, I _____ my grandparents in the village.',
        answer: 'visited',
        wordBank: ['visited', 'visit', 'visiting', 'visits'],
        explanation: 'Geçmiş zamanda (yesterday) düzenli fiile -ed eklenir.'
      }
    ],
    matchingPairs: [
      { left: 'go → past', right: 'went (gitti)' },
      { left: 'swim → past', right: 'swam (yüzdü)' },
      { left: 'see → past', right: 'saw (gördü)' },
      { left: 'visit → past', right: 'visited (ziyaret etti)' }
    ]
  },

  'E6.7.W1': {
    code: 'E6.7.W1',
    unit: 'Holidays (Önceki Program)',
    topic: 'Tatil Hakkında Yazma',
    title: 'Write short and simple pieces about holidays',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 sentences about your last holiday using Past Simple Tense.',
        sampleAnswer: 'Last summer I went to the seaside with my family. We stayed in a tent and picked fruit.\nTürkçesi: Geçen yaz ailemle deniz kenarına gittim. Çadırda kaldık ve meyve topladık.',
        keyPoints: ['Correct past tense verbs']
      }
    ],
    fillBlank: [
      {
        sentence: 'Last weekend we _____ hiking in the forest.',
        answer: 'went',
        wordBank: ['went', 'go', 'goes', 'going'],
        explanation: 'Go fiilinin 2. hâli "went"tir.'
      }
    ],
    matchingPairs: [
      { left: 'Stay in a tent', right: 'Çadırda kalmak' },
      { left: 'Climb mountains', right: 'Dağa tırmanmak' },
      { left: 'Pick fruit', right: 'Meyve toplamak' },
      { left: 'Last summer', right: 'Geçen yaz' }
    ]
  },

  'E6.8.R1': {
    code: 'E6.8.R1',
    unit: 'Bookworms (Önceki Program)',
    topic: 'Kitaplar ve Geçmiş Olaylar',
    title: 'Understand short sentences about past events with definite time',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "I borrowed a novel from the library yesterday. It was on the table." Where was the novel?',
        sampleAnswer: 'It was on the table.\nTürkçesi: Masanın üzerindeydi.',
        keyPoints: ['on the table']
      }
    ],
    fillBlank: [
      {
        sentence: 'The cat is sleeping _____ the chair (altında).',
        answer: 'under',
        wordBank: ['under', 'above', 'behind', 'between'],
        explanation: 'Under = altında.'
      }
    ],
    matchingPairs: [
      { left: 'Under', right: 'Altında' },
      { left: 'Behind', right: 'Arkasında' },
      { left: 'In front of', right: 'Önünde' },
      { left: 'Between', right: 'Arasında' }
    ]
  },

  'E6.8.W1': {
    code: 'E6.8.W1',
    unit: 'Bookworms (Önceki Program)',
    topic: 'Belirli Zamanlı Geçmiş Yazma',
    title: 'Write about past events with definite time',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 sentences about a book you read recently and where you found it.',
        sampleAnswer: 'I read an adventure book last week. I found it on the top shelf in the library.\nTürkçesi: Geçen hafta bir macera kitabı okudum. Onu kütüphanedeki en üst rafta buldum.',
        keyPoints: ['Past tense + definite time']
      }
    ],
    fillBlank: [
      {
        sentence: 'He _____ two magazines two days ago.',
        answer: 'bought',
        wordBank: ['bought', 'buy', 'buys', 'buying'],
        explanation: 'Buy → bought (satın aldı).'
      }
    ],
    matchingPairs: [
      { left: 'Novel', right: 'Roman' },
      { left: 'Dictionary', right: 'Sözlük' },
      { left: 'Magazine', right: 'Dergi' },
      { left: 'Bookshelf', right: 'Kitaplık rafı' }
    ]
  },

  'E6.8.W2': {
    code: 'E6.8.W2',
    unit: 'Bookworms (Önceki Program)',
    topic: 'Konum Bildirme (Prepositions)',
    title: 'Write about the locations of people and things',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 sentences describing where objects are on your desk using "next to" and "on".',
        sampleAnswer: 'My notebook is on the desk. My pencil case is next to the notebook.\nTürkçesi: Defterim sıranın üzerinde. Kalem kutum defterin yanında.',
        keyPoints: ['Correct use of next to and on']
      }
    ],
    fillBlank: [
      {
        sentence: 'The bank is _____ the hospital and the school.',
        answer: 'between',
        wordBank: ['between', 'in', 'under', 'over'],
        explanation: 'Between = iki şeyin arasında.'
      }
    ],
    matchingPairs: [
      { left: 'Next to', right: 'Bitişiğinde / yanında' },
      { left: 'Near', right: 'Yakınında' },
      { left: 'On', right: 'Üzerinde' },
      { left: 'In', right: 'İçinde' }
    ]
  },

  'E6.9.R1': {
    code: 'E6.9.R1',
    unit: 'Saving the Planet (Önceki Program)',
    topic: 'Çevreyi Koruma Metinleri',
    title: 'Understand texts about the protection of the environment',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Read: "We should recycle glass, paper and plastic. We shouldn’t throw rubbish on the ground." Write one thing we should do and one we shouldn’t do.',
        sampleAnswer: 'We should recycle glass, paper and plastic. We shouldn’t throw rubbish on the ground.\nTürkçesi: Cam, kâğıt ve plastiği geri dönüştürmeliyiz. Yere çöp atmamalıyız.',
        keyPoints: ['1 should + 1 shouldn’t']
      }
    ],
    fillBlank: [
      {
        sentence: 'We should _____ off the lights when we leave a room.',
        answer: 'turn',
        wordBank: ['turn', 'throw', 'cut', 'pollute'],
        explanation: 'Turn off = kapatmak (enerji tasarrufu).'
      }
    ],
    matchingPairs: [
      { left: 'Recycle', right: 'Geri dönüştürmek' },
      { left: 'Save energy', right: 'Enerji tasarrufu yapmak' },
      { left: 'Unplug', right: 'Fişini çekmek' },
      { left: 'Plant trees', right: 'Ağaç dikmek' }
    ]
  },

  'E6.9.R2': {
    code: 'E6.9.R2',
    unit: 'Saving the Planet (Önceki Program)',
    topic: 'Kısa Yönergeleri Anlama',
    title: 'Follow short, simple written instructions',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'Translate these classroom eco-instructions into Turkish: "Use both sides of paper. Turn off the tap."',
        sampleAnswer: 'Kâğıdın her iki yüzünü de kullanın. Musluğu kapatın.',
        keyPoints: ['Correct meaning of both instructions']
      }
    ],
    fillBlank: [
      {
        sentence: 'Don’t _____ water while brushing your teeth.',
        answer: 'waste',
        wordBank: ['waste', 'save', 'plant', 'clean'],
        explanation: 'Waste = israf etmek.'
      }
    ],
    matchingPairs: [
      { left: 'Turn off the tap', right: 'Musluğu kapat' },
      { left: 'Don’t cut down trees', right: 'Ağaçları kesme' },
      { left: 'Pick up rubbish', right: 'Çöpleri topla' },
      { left: 'Protect animals', right: 'Hayvanları koru' }
    ]
  },

  'E6.9.W1': {
    code: 'E6.9.W1',
    unit: 'Saving the Planet (Önceki Program)',
    topic: 'Çevre Koruma Yazısı',
    title: 'Write simple pieces about protecting the environment',
    openEnded: [
      {
        styleTag: 'Writing',
        prompt: 'Write 2 simple sentences about how to protect our planet using "should" and "shouldn’t".',
        sampleAnswer: 'We should use public transportation and recycle waste. We shouldn’t pollute the rivers and air.\nTürkçesi: Toplu taşıma kullanmalı ve atıkları geri dönüştürmeliyiz. Nehirleri ve havayı kirletmemeliyiz.',
        keyPoints: ['1 should + 1 shouldn’t sentence']
      }
    ],
    fillBlank: [
      {
        sentence: 'Factories shouldn’t _____ the air and water.',
        answer: 'pollute',
        wordBank: ['pollute', 'recycle', 'protect', 'save'],
        explanation: 'Pollute = kirletmek.'
      }
    ],
    matchingPairs: [
      { left: 'Air pollution', right: 'Hava kirliliği' },
      { left: 'Water pollution', right: 'Su kirliliği' },
      { left: 'Garbage / Rubbish', right: 'Çöp' },
      { left: 'Eco-friendly', right: 'Çevre dostu' }
    ]
  },

  'E6.10.R1': {
    code: 'E6.10.R1',
    unit: 'Democracy (Önceki Program)',
    topic: 'Demokrasi Kavramları',
    title: 'Recognize familiar words and phrases related to democracy',
    openEnded: [
      {
        styleTag: 'Reading',
        prompt: 'What are the basic steps of a school president election in English? Write at least three.',
        sampleAnswer: '1) Choose a candidate / give a speech. 2) Vote in the ballot box. 3) Count the votes and announce the winner.\nTürkçesi: 1) Bir aday seç / konuşma yap. 2) Oy sandığında oy kullan. 3) Oyları say ve kazananı açıkla.',
        keyPoints: ['candidate / speech / vote / ballot box']
      }
    ],
    fillBlank: [
      {
        sentence: 'In a democratic election, everybody is _____ and has one vote.',
        answer: 'equal',
        wordBank: ['equal', 'lazy', 'late', 'unfair'],
        explanation: 'Equal = eşit.'
      }
    ],
    matchingPairs: [
      { left: 'Election', right: 'Seçim' },
      { left: 'Candidate', right: 'Aday' },
      { left: 'Ballot box', right: 'Oy sandığı' },
      { left: 'Vote', right: 'Oy / oy vermek' }
    ]
  }
};

export const ENG_EXAM_PERIODS = [
  {
    id: 'eng-1d1y',
    title: '1. Dönem 1. Yazılı',
    shortTitle: '1.D · 1.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'eng-1d1y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 5, distribution: [{ code: 'ENG.6.1.R2', count: 1 }, { code: 'ENG.6.1.R3', count: 1 }, { code: 'ENG.6.1.V1', count: 1 }, { code: 'ENG.6.1.G1', count: 1 }, { code: 'ENG.6.1.W3', count: 1 }] },
      { id: 'eng-1d1y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 5, distribution: [{ code: 'ENG.6.1.R2', count: 1 }, { code: 'ENG.6.1.R3', count: 1 }, { code: 'ENG.6.1.V1', count: 1 }, { code: 'ENG.6.1.G1', count: 1 }, { code: 'ENG.6.1.W4', count: 1 }] },
      { id: 'eng-1d1y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 6, distribution: [{ code: 'ENG.6.1.R2', count: 2 }, { code: 'ENG.6.1.R3', count: 1 }, { code: 'ENG.6.1.V1', count: 1 }, { code: 'ENG.6.1.G1', count: 1 }, { code: 'ENG.6.1.W3', count: 1 }] },
      { id: 'eng-1d1y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 7, distribution: [{ code: 'ENG.6.1.R2', count: 1 }, { code: 'ENG.6.1.R3', count: 2 }, { code: 'ENG.6.1.V1', count: 2 }, { code: 'ENG.6.1.G1', count: 1 }, { code: 'ENG.6.1.W4', count: 1 }] },
      { id: 'eng-1d1y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 8, distribution: [{ code: 'ENG.6.1.R2', count: 2 }, { code: 'ENG.6.1.R3', count: 1 }, { code: 'ENG.6.1.V1', count: 2 }, { code: 'ENG.6.1.G1', count: 2 }, { code: 'ENG.6.1.W4', count: 1 }] }
    ]
  },
  {
    id: 'eng-1d2y',
    title: '1. Dönem 2. Yazılı',
    shortTitle: '1.D · 2.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'eng-1d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 5, distribution: [{ code: 'ENG.6.1.R3', count: 1 }, { code: 'ENG.6.1.G1', count: 1 }, { code: 'ENG.6.2.R3', count: 1 }, { code: 'ENG.6.2.W3', count: 1 }, { code: 'ENG.6.3.R2', count: 1 }] },
      { id: 'eng-1d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 5, distribution: [{ code: 'ENG.6.1.R2', count: 1 }, { code: 'ENG.6.1.G1', count: 1 }, { code: 'ENG.6.2.R3', count: 1 }, { code: 'ENG.6.3.V1', count: 1 }, { code: 'ENG.6.3.W4', count: 1 }] },
      { id: 'eng-1d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 6, distribution: [{ code: 'ENG.6.1.R3', count: 1 }, { code: 'ENG.6.1.V1', count: 1 }, { code: 'ENG.6.2.R2', count: 1 }, { code: 'ENG.6.2.W4', count: 1 }, { code: 'ENG.6.3.R2', count: 1 }, { code: 'ENG.6.3.G1', count: 1 }] },
      { id: 'eng-1d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 7, distribution: [{ code: 'ENG.6.1.R2', count: 1 }, { code: 'ENG.6.1.W3', count: 1 }, { code: 'ENG.6.2.R2', count: 1 }, { code: 'ENG.6.2.V1', count: 1 }, { code: 'ENG.6.2.G1', count: 1 }, { code: 'ENG.6.3.R3', count: 1 }, { code: 'ENG.6.3.V1', count: 1 }] },
      { id: 'eng-1d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 8, distribution: [{ code: 'ENG.6.1.R2', count: 1 }, { code: 'ENG.6.1.V1', count: 1 }, { code: 'ENG.6.2.R2', count: 1 }, { code: 'ENG.6.2.R3', count: 1 }, { code: 'ENG.6.2.V1', count: 1 }, { code: 'ENG.6.3.R2', count: 1 }, { code: 'ENG.6.3.G1', count: 1 }, { code: 'ENG.6.3.W3', count: 1 }] }
    ]
  },
  {
    id: 'eng-2d1y',
    title: '2. Dönem 1. Yazılı',
    shortTitle: '2.D · 1.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'eng-2d1y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 4, distribution: [{ code: 'E6.6.R1', count: 1 }, { code: 'E6.6.W1', count: 1 }, { code: 'E6.7.R1', count: 1 }, { code: 'E6.7.W1', count: 1 }] },
      { id: 'eng-2d1y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 5, distribution: [{ code: 'E6.6.R1', count: 1 }, { code: 'E6.6.W1', count: 1 }, { code: 'E6.7.R1', count: 2 }, { code: 'E6.7.W1', count: 1 }] },
      { id: 'eng-2d1y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 5, distribution: [{ code: 'E6.6.R1', count: 2 }, { code: 'E6.6.W1', count: 1 }, { code: 'E6.7.R1', count: 2 }] },
      { id: 'eng-2d1y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 6, distribution: [{ code: 'E6.6.R1', count: 2 }, { code: 'E6.6.W1', count: 1 }, { code: 'E6.7.R1', count: 2 }, { code: 'E6.7.W1', count: 1 }] },
      { id: 'eng-2d1y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'E6.6.R1', count: 3 }, { code: 'E6.6.W1', count: 1 }, { code: 'E6.7.R1', count: 2 }, { code: 'E6.7.W1', count: 1 }] }
    ]
  },
  {
    id: 'eng-2d2y',
    title: '2. Dönem 2. Yazılı',
    shortTitle: '2.D · 2.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      { id: 'eng-2d2y-s1', number: 1, title: 'Senaryo 1', mebTotalQuestions: 5, distribution: [{ code: 'E6.6.R1', count: 1 }, { code: 'E6.8.R1', count: 1 }, { code: 'E6.8.W1', count: 1 }, { code: 'E6.9.R1', count: 1 }, { code: 'E6.9.W1', count: 1 }] },
      { id: 'eng-2d2y-s2', number: 2, title: 'Senaryo 2', mebTotalQuestions: 5, distribution: [{ code: 'E6.7.R1', count: 1 }, { code: 'E6.8.R1', count: 1 }, { code: 'E6.8.W2', count: 1 }, { code: 'E6.9.R1', count: 1 }, { code: 'E6.9.R2', count: 1 }] },
      { id: 'eng-2d2y-s3', number: 3, title: 'Senaryo 3', mebTotalQuestions: 6, distribution: [{ code: 'E6.6.R1', count: 1 }, { code: 'E6.8.R1', count: 1 }, { code: 'E6.8.W1', count: 1 }, { code: 'E6.9.R1', count: 2 }, { code: 'E6.9.W1', count: 1 }] },
      { id: 'eng-2d2y-s4', number: 4, title: 'Senaryo 4', mebTotalQuestions: 7, distribution: [{ code: 'E6.7.R1', count: 1 }, { code: 'E6.8.R1', count: 1 }, { code: 'E6.8.W2', count: 1 }, { code: 'E6.9.R1', count: 1 }, { code: 'E6.9.R2', count: 1 }, { code: 'E6.9.W1', count: 1 }, { code: 'E6.10.R1', count: 1 }] },
      { id: 'eng-2d2y-s5', number: 5, title: 'Senaryo 5', mebTotalQuestions: 7, distribution: [{ code: 'E6.6.W1', count: 1 }, { code: 'E6.7.R1', count: 1 }, { code: 'E6.8.R1', count: 1 }, { code: 'E6.8.W1', count: 1 }, { code: 'E6.9.R1', count: 1 }, { code: 'E6.9.R2', count: 1 }, { code: 'E6.10.R1', count: 1 }] }
    ]
  }
];
