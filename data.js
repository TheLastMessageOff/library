// Contenu du site. Pour ajouter un projet ou un fichier, copie un bloc et change les textes.
// status : "out" (disponible), "beta" (en test), "dev" (en développement)
// level : 0 gratuit, 1 Traveller, 2 Explorer, 3 Companion. Les fichiers payants sont listés
// aussi dans backend/src/library.json (même id) : c'est le serveur qui vérifie le niveau.
window.SITE = {
  api: 'https://seerah-patreon-api.onrender.com',
  patreon: 'https://www.patreon.com/TheLastMessage/membership',
  promo: { code: 'SIRA30', until: '2026-12-31' },

  projects: [
    { id: 'tlm', gallery: ['img/g_tlm_0.webp', 'img/g_tlm_1.webp', 'img/g_tlm_2.webp', 'img/g_tlm_3.webp'], img: 'img/p_tlm.webp', kind: 'game', status: 'beta', price: 'freemium',
      fr: { name: 'The Last Message', kind: 'Jeu PC, Unreal Engine 5', text: "Un RPG en monde ouvert dans La Mecque du VIIe siècle. Tu vis les premières années de la révélation aux côtés des premiers croyants. Le Prophète ﷺ n'est jamais représenté.", note: 'La Build 0.1 est déjà jouable sur Patreon pour les membres Explorer et Companion, et les tests de la quête 4 arrivent. La bêta publique sera gratuite, avec un contenu Premium.' },
      en: { name: 'The Last Message', kind: 'PC game, Unreal Engine 5', text: 'An open-world RPG set in 7th-century Makkah. Live the first years of revelation alongside the early believers. The Prophet ﷺ is never depicted.', note: 'Build 0.1 is already playable on Patreon for Explorer and Companion members, with Quest 4 tests coming. The public beta will be free, with Premium content.' },
      links: [{ fr: 'Jouer à la Build 0.1', en: 'Play Build 0.1', href: 'https://www.patreon.com/TheLastMessage/posts/play-last-now-0-170143141' }, { fr: 'Liste de souhaits Steam', en: 'Wishlist on Steam', href: 'https://store.steampowered.com/app/5014440/' }, { fr: 'Site officiel', en: 'Official website', href: 'https://thelastmessage-website.github.io/TheLastMessage/' }] },
    { id: 'seerah', gallery: ['img/g_seerah_0.webp', 'img/g_seerah_1.webp', 'img/g_seerah_2.webp'], img: 'img/p_seerah.webp', kind: 'app', status: 'out', price: 'freemium',
      fr: { name: 'Seerah Timeline', kind: 'Application web et Android', text: 'La vie du Prophète ﷺ dans l\'ordre chronologique : fiches sourcées, biographies, carte des lieux et arbre généalogique, en français, anglais et arabe.', note: 'Les premières périodes sont gratuites. Le reste s\'ouvre dès Explorer.' },
      en: { name: 'Seerah Timeline', kind: 'Web and Android app', text: 'The life of the Prophet ﷺ in chronological order: sourced entries, biographies, a map of places and a family tree, in French, English and Arabic.', note: 'The first periods are free. The rest opens from Explorer.' },
      links: [{ fr: 'Ouvrir dans le navigateur', en: 'Open in the browser', href: 'https://thelastmessageoff.github.io/seerah/' }] },
    { id: 'risala', img: 'img/p_risala.webp', kind: 'app', status: 'out', price: 'free',
      fr: { name: 'Al-Risala', kind: 'Application Android', text: 'Une bibliothèque islamique dans ta poche : le Coran en lecture Hafs et Warsh, plus de 100 récitateurs, le tafsir verset par verset, plus de 50 livres et recueils, des cours audio et les adhkar.', note: 'Entièrement gratuite, comme une sadaqa. Aucun contenu payant.' },
      en: { name: 'Al-Risala', kind: 'Android app', text: "An Islamic library in your pocket: the Qur'an in Hafs and Warsh, over 100 reciters, verse-by-verse tafsir, over 50 books and collections, audio courses and adhkar.", note: 'Completely free, as a sadaqa. No paid content.' },
      links: [{ fr: 'Découvrir Al-Risala', en: 'Discover Al-Risala', href: 'https://thelastmessagestudio.github.io/TheLastMessage.io' }] },
    { id: 'majlis', img: 'img/madinah_oasis.webp', kind: 'app', status: 'beta', price: 'freemium',
      fr: { name: 'Majlis', kind: 'Jeux en famille, web', text: "Des jeux à faire ensemble après le ftour : l'Imposteur, Mime, Qui suis-je ?, Vrai ou Faux, et des quiz sur le Coran et la Sîra. Un seul téléphone suffit.", note: 'Les jeux du Coran restent gratuits. Les packs en plus s\'ouvrent dès Traveller.' },
      en: { name: 'Majlis', kind: 'Family games, web', text: "Games to play together after iftar: Impostor, Charades, Who am I?, True or False, and Qur'an and Seerah quizzes. One phone is enough.", note: "Qur'an games stay free. Extra packs open from Traveller." },
      links: [{ fr: 'Jouer', en: 'Play', href: 'https://thelastmessageoff.github.io/majlis/' }] },
    { id: 'traveller', gallery: ['img/g_traveller_0.webp', 'img/g_traveller_1.webp', 'img/g_traveller_2.webp', 'img/g_traveller_3.webp'], img: 'img/p_traveller.webp', kind: 'game', status: 'dev', price: 'tbd',
      fr: { name: 'The Traveller', kind: 'Jeu 2D, Android et PC', text: "Bagdad, 241 de l'Hégire. Un jeune étudiant du hadith voyage de ville en ville pour vérifier des chaînes de transmission, jusqu'au grand rassemblement de La Mecque.", note: 'Pas encore de date de sortie.' },
      en: { name: 'The Traveller', kind: '2D game, Android and PC', text: 'Baghdad, 241 AH. A young hadith student travels from city to city to verify chains of transmission, all the way to the great gathering in Makkah.', note: 'No release date yet.' },
      links: [] },
    { id: 'codex', gallery: ['img/g_codex_0.webp', 'img/g_codex_2.webp'], img: 'img/p_codex.webp', kind: 'book', status: 'out', price: 'members',
      fr: { name: 'Le Codex de La Mecque', kind: 'Livre numérique, anglais et arabe', text: 'La Mecque en 610 : ses lieux, ses clans, sa vie quotidienne et les premiers croyants. 43 pages illustrées avec des images du jeu, chaque fait avec sa source.', note: 'Inclus dès Explorer. Version papier en préparation.' },
      en: { name: 'The Codex of Makkah', kind: 'Digital book, English and Arabic', text: 'Makkah in 610: its places, clans, daily life and the first believers. 43 pages illustrated with in-game images, every fact with its source.', note: 'Included from Explorer. Print edition in preparation.' },
      links: [{ fr: 'Voir dans la bibliothèque', en: 'See in the library', href: '#bibliotheque' }] }
  ],
  kinds: [{ id: 'all', fr: 'Tout', en: 'All' }, { id: 'game', fr: 'Jeux', en: 'Games' }, { id: 'app', fr: 'Applications', en: 'Apps' }, { id: 'book', fr: 'Livres', en: 'Books' }],
  strip: [['s1', 'The Last Message, le camp de caravanes', 'The Last Message, the caravan camp'], ['s2', 'The Last Message, une maison de La Mecque', 'The Last Message, a house in Makkah'], ['s3', 'The Traveller, les villes', 'The Traveller, the cities'], ['s4', 'The Last Message, dans les montagnes', 'The Last Message, in the mountains'], ['s5', 'Le Codex de La Mecque', 'The Codex of Makkah']],
  categories: [
    { id: 'all', fr: 'Tout', en: 'All' }, { id: 'map', fr: 'Cartes', en: 'Maps' },
    { id: 'tree', fr: 'Arbres généalogiques', en: 'Family trees' }, { id: 'book', fr: 'Codex et livres', en: 'Codex and books' },
    { id: 'art', fr: "Fonds d'écran et affiches", en: 'Wallpapers and posters' }, { id: 'early', fr: 'Avant-premières', en: 'Early access' },
    { id: 'app', fr: 'Applications', en: 'Apps' }
  ],

  // ready:false = annoncé, pas encore en ligne.
  library: [
    { id: 'seerah-android', img: 'img/p_seerah.webp', cat: 'app', level: 1, ready: true, format: 'APK, Android', fr: { t: 'Seerah Timeline pour Android', d: "L'application à installer sur ton téléphone Android, toujours la dernière version. Autorise l'installation depuis ce navigateur, puis ouvre le fichier." }, en: { t: 'Seerah Timeline for Android', d: 'The app to install on your Android phone, always the latest version. Allow installs from this browser, then open the file.' } },
    { id: 'codex-makkah', img: 'img/l_codex.webp', cat: 'book', level: 2, ready: true, format: 'PDF, 43 p.', fr: { t: 'The Codex of Makkah, édition complète (anglais)', d: 'Lieux, clans, vie quotidienne, premiers croyants, frise de 570 à 622 et glossaire.' }, en: { t: 'The Codex of Makkah, complete edition (English)', d: 'Places, clans, daily life, the first believers, a timeline from 570 to 622 and a glossary.' } },
    { id: 'codex-makkah-ar', img: 'img/l_codex_ar.webp', cat: 'book', level: 2, ready: true, format: 'PDF, 43 p.', fr: { t: 'مخطوطة مكة، النسخة العربية', d: 'Le Codex en arabe, même contenu et mêmes illustrations.' }, en: { t: 'مخطوطة مكة, Arabic edition', d: 'The Codex in Arabic, same content and illustrations.' } },
    { id: 'hazwarah-premium', img: 'img/l_hazwarah.webp', cat: 'book', level: 3, ready: true, format: 'PDF, 10 p.', fr: { t: 'Suq al-Hazwarah, le marché de La Mecque en 610', d: "Topographie, maisons voisines, marchands et clans, d'après al-Azraqi et al-Fakihi, avec les vues du jeu." }, en: { t: 'Suq al-Hazwarah, the market of Makkah in 610', d: 'Topography, nearby houses, merchants and clans, from al-Azraqi and al-Fakihi, with views from the game.' } },
    { id: 'map-makkah-610', img: 'img/l_map.webp', cat: 'map', level: 1, ready: false, format: 'PDF, A3', fr: { t: 'Carte de La Mecque en 610', d: 'La vallée, la Kaaba, Safâ et Marwa, les maisons et les montagnes, numérotées.' }, en: { t: 'Map of Makkah in 610', d: 'The valley, the Kaaba, Safa and Marwa, the houses and mountains, numbered.' } },
    { id: 'wallpapers-makkah', img: 'img/l_wall.webp', cat: 'art', level: 1, ready: true, format: 'ZIP, 4K', fr: { t: "Fonds d'écran du jeu", d: '17 fonds d\'écran 4K pour ordinateur et 6 pour téléphone, tirés de The Last Message : le souk, la maison, le campement, la nuit.' }, en: { t: 'Game wallpapers', d: '17 4K wallpapers for desktop and 6 for phone, from The Last Message: the souk, the house, the camp, the night.' } },
    { id: 'tree-prophet', img: 'img/l_tree.webp', cat: 'tree', level: 2, ready: true, format: 'PDF · FR, EN, AR', fr: { t: 'Arbre généalogique du Prophète ﷺ', d: "De ʿAdnân à ses petits-enfants, avec les épouses et les liens d'alliance." }, en: { t: 'Family tree of the Prophet ﷺ', d: 'From ʿAdnan to his grandchildren, with his wives and ties by marriage.' } },
    { id: 'tree-quraysh', img: 'img/l_route.webp', cat: 'tree', level: 2, ready: false, format: 'PDF, A2', fr: { t: 'Les clans de Quraysh', d: 'Les onze clans, leurs chefs et leur rôle à La Mecque.' }, en: { t: 'The clans of Quraysh', d: 'The eleven clans, their chiefs and their role in Makkah.' } },
    { id: 'poster-timeline', img: 'img/l_poster.webp', cat: 'art', level: 2, ready: false, format: 'PDF, A2', fr: { t: 'Affiche : la Sîra en une frise', d: 'De la naissance au décès, à imprimer en grand.' }, en: { t: 'Poster: the Seerah on one timeline', d: 'From birth to passing, to print large.' } },
    { id: 'traveller-preview', img: 'img/l_trav.webp', cat: 'early', level: 3, ready: false, format: 'Android, PC', fr: { t: 'The Traveller, version de test', d: 'Joue avant tout le monde et donne ton avis.' }, en: { t: 'The Traveller, test build', d: 'Play before everyone else and share your feedback.' } }
  ],

  // Mur des soutiens (Founding Supporters 2026). badge : 1st, 2nd, new
  supporters: {
    3: [['Mk', '1st'], ['Albert Feka', '2nd'], ['Alaa J', 'new']],
    2: [['Zayd Essale'], ['Saad Ali'], ['Khanrlz'], ['Fawwaz'], ['Mohsin Kaleem'], ['Tom'], ['Waseem Khan'], ['Brittany'], ['Dayyen']],
    1: [['spirituales'], ['IntellTanito']]
  },
  tiers: [
    { level: 1, name: 'Traveller', price: 2, fr: ['Merci, et ton nom dans les crédits', 'Majlis Premium', 'Carte de La Mecque en 610', "Fonds d'écran 4K"], en: ['Thank you, and your name in the credits', 'Majlis Premium', 'Map of Makkah in 610', '4K wallpapers'] },
    { level: 2, name: 'Explorer', price: 5, best: true, fr: ['Tout le niveau Traveller', 'Seerah Timeline Premium complet', 'Le Codex de La Mecque (PDF)', 'Toutes les cartes et les arbres généalogiques'], en: ['Everything in Traveller', 'Full Seerah Timeline Premium', 'The Codex of Makkah (PDF)', 'All maps and family trees'] },
    { level: 3, name: 'Companion', price: 10, fr: ['Tout le niveau Explorer', 'Les jeux en avant-première', 'Le Journal du Ramadan 2027', 'Coulisses et votes sur les prochains projets'], en: ['Everything in Explorer', 'Games in early access', 'The Ramadan Journal 2027', 'Behind the scenes and votes on next projects'] }
  ],

  road: [
    { fr: ['Journal du Ramadan 2027', "30 jours, un moment de la Sîra par jour, en PDF et en papier."], en: ['Ramadan Journal 2027', '30 days, one moment of the Seerah a day, PDF and print.'], when: { fr: 'Fin janvier', en: 'Late January' } },
    { fr: ['Codex de La Mecque en papier', 'Format livre, imprimé à la demande.'], en: ['The Codex of Makkah in print', 'Book format, printed on demand.'], when: { fr: 'Après relecture', en: 'After review' } },
    { fr: ['The Last Message sur Steam', "Accès anticipé, de la première révélation à l'Hégire."], en: ['The Last Message on Steam', 'Early Access, from the first revelation to the Hijrah.'], when: { fr: '2027', en: '2027' } },
    { fr: ['Codex II : les Compagnons', 'Une page par Compagnon, sans visages, avec les sources.'], en: ['Codex II: the Companions', 'One page per Companion, no faces, with sources.'], when: { fr: 'Bientôt', en: 'Soon' } },
    { fr: ['Caravane de La Mecque', 'Un petit jeu de commerce dans le navigateur.'], en: ['Caravan of Makkah', 'A small trading game in the browser.'], when: { fr: 'Idée', en: 'Idea' } },
    { fr: ["Cahier d'activités pour enfants", 'Coloriages tirés du jeu, quiz et mots mêlés.'], en: ["Children's activity book", 'Colouring pages from the game, quizzes and word searches.'], when: { fr: 'Idée', en: 'Idea' } }
  ],

  devlogsPage: 'https://www.patreon.com/TheLastMessage/posts',
  faq: [
    { fr: ['Comment débloquer la bibliothèque ?', "Abonne-toi sur Patreon, puis clique sur « Connecter Patreon » en haut de cette page. Le site lit ton niveau et ouvre les fichiers correspondants. Aucun mot de passe n'est enregistré ici."], en: ['How do I unlock the library?', 'Join on Patreon, then click "Connect Patreon" at the top of this page. The site reads your tier and opens the matching files. No password is stored here.'] },
    { fr: ['Comment utiliser le code SIRA30 ?', "Sur la page Patreon, choisis Explorer ou Companion, puis entre SIRA30 dans le champ « Code de réduction » au paiement. La réduction s'applique au premier mois ; les mois suivants sont au prix normal."], en: ['How do I use the SIRA30 code?', 'On the Patreon page, choose Explorer or Companion, then enter SIRA30 in the "Discount code" field at checkout. The discount applies to the first month; later months are at the regular price.'] },
    { fr: ['Le même compte marche dans les applications ?', 'Oui. Seerah Timeline et Majlis utilisent la même connexion Patreon : ton niveau débloque aussi leur contenu Premium.'], en: ['Does the same account work in the apps?', 'Yes. Seerah Timeline and Majlis use the same Patreon login: your tier also unlocks their Premium content.'] },
    { fr: ['Al-Risala est-elle payante ?', "Non. Al-Risala est gratuite pour tout le monde, comme une sadaqa. Le soutien Patreon aide le projet mais ne débloque rien dans l'application."], en: ['Does Al-Risala cost anything?', 'No. Al-Risala is free for everyone, as a sadaqa. Patreon support helps the project but unlocks nothing in the app.'] },
    { fr: ["Pourquoi aucun visage n'est montré ?", 'Par respect : le Prophète ﷺ, les prophètes et les Compagnons ne sont jamais représentés, ni dans les jeux ni dans les livres.'], en: ['Why are no faces shown?', 'Out of respect: the Prophet ﷺ, the prophets and the Companions are never depicted, in the games or in the books.'] },
    { fr: ["D'où viennent les informations ?", "Du Coran, des recueils de hadiths authentiques et des grandes sources de la Sîra (Ibn Ishaq, Ibn Saʿd). Chaque fiche indique sa référence, et les récits faibles sont signalés ou écartés."], en: ['Where does the information come from?', "From the Qur'an, the authentic hadith collections and the major Seerah sources (Ibn Ishaq, Ibn Sa'd). Every entry gives its reference, and weak reports are flagged or left out."] }
  ]
};

// Traductions arabes. Si une ligne manque ici, le site affiche la version anglaise.
(function (S) {
  const P = {
    tlm: { name: 'The Last Message', kind: 'لعبة حاسوب، Unreal Engine 5', text: 'لعبة تقمّص أدوار في عالم مفتوح بمكة في القرن السابع الميلادي. تعيش السنوات الأولى من الوحي مع المؤمنين الأوائل. ولا يُصوَّر النبي ﷺ أبدًا.', note: 'نسخة Build 0.1 قابلة للعب الآن على Patreon لأعضاء Explorer وCompanion، وتجارب المهمة 4 قادمة. وستكون النسخة التجريبية العامة مجانية مع محتوى مميز.',
      links: ['العب Build 0.1', 'أضفها إلى قائمة الرغبات على Steam', 'الموقع الرسمي'] },
    seerah: { name: 'Seerah Timeline', kind: 'تطبيق ويب وأندرويد', text: 'حياة النبي ﷺ بترتيبها الزمني: بطاقات موثقة، وتراجم، وخريطة للأماكن، وشجرة نسب، بالعربية والفرنسية والإنجليزية.', note: 'الفترات الأولى مجانية، والباقي يُفتح ابتداءً من Explorer.', links: ['افتح في المتصفح'] },
    risala: { name: 'الرسالة', kind: 'تطبيق أندرويد', text: 'مكتبة إسلامية في جيبك: القرآن برواية حفص وورش، وأكثر من 100 قارئ، والتفسير آية بآية، وأكثر من 50 كتابًا ومجموعة، ودروس صوتية، والأذكار.', note: 'مجاني بالكامل، صدقةً. لا يوجد أي محتوى مدفوع.', links: ['اكتشف تطبيق الرسالة'] },
    majlis: { name: 'Majlis', kind: 'ألعاب عائلية، ويب', text: 'ألعاب نلعبها معًا بعد الإفطار: المحتال، والتمثيل الصامت، ومن أنا؟، وصح أم خطأ، ومسابقات في القرآن والسيرة. يكفي هاتف واحد.', note: 'ألعاب القرآن تبقى مجانية. والحزم الإضافية تُفتح ابتداءً من Traveller.', links: ['العب'] },
    traveller: { name: 'The Traveller', kind: 'لعبة ثنائية الأبعاد، أندرويد وحاسوب', text: 'بغداد، سنة 241 للهجرة. طالب حديث شاب يرحل من مدينة إلى أخرى ليتحقق من الأسانيد، حتى الاجتماع الكبير في مكة.', note: 'لم يُحدَّد موعد الإصدار بعد.', links: [] },
    codex: { name: 'مخطوطة مكة', kind: 'كتاب رقمي، بالإنجليزية والعربية', text: 'مكة سنة 610: أماكنها وقبائلها وحياتها اليومية والمؤمنون الأوائل. 43 صفحة مصورة بلقطات من اللعبة، وكل معلومة بمصدرها.', note: 'متاحة ابتداءً من Explorer. والنسخة الورقية قيد الإعداد.', links: ['عرض في المكتبة'] }
  };
  for (const p of S.projects) { const a = P[p.id]; if (!a) continue; p.ar = { name: a.name, kind: a.kind, text: a.text, note: a.note }; p.links.forEach((l, i) => { if (a.links[i]) l.ar = a.links[i]; }); }
  const K = { all: 'الكل', game: 'ألعاب', app: 'تطبيقات', book: 'كتب' };
  for (const k of S.kinds) if (K[k.id]) k.ar = K[k.id];
  const C = { all: 'الكل', map: 'خرائط', tree: 'شجرات الأنساب', book: 'المخطوطة والكتب', art: 'خلفيات وملصقات', early: 'قبل الجميع', app: 'تطبيقات' };
  for (const c of S.categories) if (C[c.id]) c.ar = C[c.id];
  const LIB = {
    'seerah-android': ['السيرة النبوية لأندرويد', 'التطبيق لتثبيته على هاتفك الأندرويد، دائمًا بآخر نسخة. اسمح بالتثبيت من هذا المتصفح ثم افتح الملف.'],
    'codex-makkah': ['مخطوطة مكة، النسخة الكاملة (بالإنجليزية)', 'الأماكن والقبائل والحياة اليومية والمؤمنون الأوائل، وخط زمني من 570 إلى 622، ومسرد للمصطلحات.'],
    'codex-makkah-ar': ['مخطوطة مكة، النسخة العربية', 'المخطوطة بالعربية، بالمحتوى والرسوم نفسها.'],
    'hazwarah-premium': ['سوق الحَزْوَرة، سوق مكة سنة 610', 'الموقع، والبيوت المجاورة، والتجار والقبائل، اعتمادًا على الأزرقي والفاكهي، مع مشاهد من اللعبة.'],
    'map-makkah-610': ['خريطة مكة سنة 610', 'الوادي والكعبة والصفا والمروة والبيوت والجبال، مرقّمة.'],
    'wallpapers-makkah': ['خلفيات اللعبة', '17 خلفية بدقة 4K للحاسوب و6 للهاتف من The Last Message: السوق، والبيت، والمخيم، والليل.'],
    'tree-prophet': ['شجرة نسب النبي ﷺ', 'من عدنان إلى أحفاده، مع أزواجه وروابط المصاهرة.'],
    'tree-quraysh': ['قبائل قريش', 'البطون الأحد عشر، وزعماؤها، ودورها في مكة.'],
    'poster-timeline': ['ملصق: السيرة في خط زمني واحد', 'من المولد إلى الوفاة، للطباعة بحجم كبير.'],
    'traveller-preview': ['The Traveller، نسخة تجريبية', 'العب قبل الجميع وشاركنا رأيك.']
  };
  for (const i of S.library) { const a = LIB[i.id]; if (a) i.ar = { t: a[0], d: a[1] }; }
  const R = [
    ['يوميات رمضان 2027', '30 يومًا، لحظة من السيرة كل يوم، بصيغة PDF وورقيًا.', 'نهاية يناير'],
    ['مخطوطة مكة ورقيًا', 'بصيغة كتاب، يُطبع عند الطلب.', 'بعد المراجعة'],
    ['The Last Message على Steam', 'وصول مبكر، من أول الوحي إلى الهجرة.', '2027'],
    ['المخطوطة الثانية: الصحابة', 'صفحة لكل صحابي، بلا وجوه، مع المصادر.', 'قريبًا'],
    ['قافلة مكة', 'لعبة تجارة صغيرة في المتصفح.', 'فكرة'],
    ['كتاب أنشطة للأطفال', 'رسومات للتلوين من اللعبة، ومسابقات، وكلمات متقاطعة.', 'فكرة']
  ];
  S.road.forEach((r, i) => { const a = R[i]; if (a) { r.ar = [a[0], a[1]]; r.when.ar = a[2]; } });
  const F = [
    ['كيف أفتح المكتبة؟', 'اشترك في Patreon، ثم اضغط «ربط حساب Patreon» أعلى هذه الصفحة. يقرأ الموقع مستواك ويفتح الملفات المناسبة له. لا تُحفظ أي كلمة مرور هنا.'],
    ['كيف أستخدم الرمز SIRA30؟', 'في صفحة Patreon اختر Explorer أو Companion، ثم أدخل SIRA30 في خانة «رمز الخصم» عند الدفع. يُطبَّق الخصم على الشهر الأول، والأشهر التالية بالسعر العادي.'],
    ['هل يعمل الحساب نفسه في التطبيقات؟', 'نعم. يستخدم Seerah Timeline وMajlis ربط Patreon نفسه، فمستواك يفتح محتواهما المميز أيضًا.'],
    ['هل تطبيق الرسالة مدفوع؟', 'لا. تطبيق الرسالة مجاني للجميع، صدقةً. دعمك على Patreon يساعد المشروع، لكنه لا يفتح شيئًا في التطبيق.'],
    ['لماذا لا تظهر أي وجوه؟', 'احترامًا: لا يُصوَّر النبي ﷺ ولا الأنبياء ولا الصحابة أبدًا، لا في الألعاب ولا في الكتب.'],
    ['من أين تأتي المعلومات؟', 'من القرآن الكريم، وكتب الحديث الصحيحة، ومصادر السيرة الكبرى (ابن إسحاق، ابن سعد). وكل بطاقة تذكر مرجعها، والروايات الضعيفة يُنبَّه عليها أو تُستبعد.']
  ];
  S.faq.forEach((q, i) => { if (F[i]) q.ar = F[i]; });
  const TI = [
    ['شكرًا لك، واسمك في الشارة', 'Majlis المميز', 'خريطة مكة سنة 610', 'خلفيات بدقة 4K'],
    ['كل ما في مستوى Traveller', 'Seerah Timeline المميز كاملًا', 'مخطوطة مكة (PDF)', 'كل الخرائط وشجرات الأنساب'],
    ['كل ما في مستوى Explorer', 'الألعاب قبل الجميع', 'يوميات رمضان 2027', 'الكواليس والتصويت على المشاريع القادمة']
  ];
  S.tiers.forEach((t, i) => { if (TI[i]) t.ar = TI[i]; });
})(window.SITE);
