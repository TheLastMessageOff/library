{
const S = window.SITE;
const T = {
  fr: {
    promo: 'Offre de lancement : 30 % de réduction sur ton premier mois Explorer ou Companion, jusqu\'au 31 décembre.',
    nProj: 'Projets', nLib: 'Bibliothèque', nTier: 'Devenir membre', nRoad: 'À venir',
    connect: 'Connecter Patreon', disconnect: 'Déconnexion', connecting: 'Connexion…',
    hTitle: 'Jeux, applications et livres sur la Sîra.',
    hSub: "The Last Message réunit nos jeux, nos applications et nos livres sur la vie du Prophète ﷺ et le savoir islamique. Chaque fait est sourcé et le Prophète ﷺ n'est jamais représenté. Les membres Patreon ont accès à la bibliothèque complète.",
    hProj: 'Voir les projets', hJoin: 'Devenir membre', hLauncher: 'Télécharger le launcher', hLauncherSub: 'Windows · gratuit', hMobile: 'Les applis sur ton téléphone', hMobileSub: 'Android · iPhone', mTitle: 'Sur ton téléphone', mSub: 'Le launcher est fait pour PC. Sur téléphone, tout passe directement par le navigateur, sans rien télécharger.', mMajlis: 'Les jeux en famille. Joue tout de suite dans le navigateur.', mPlay: 'Jouer', mInstall: 'Pour l’avoir comme une appli : menu du navigateur, puis « Ajouter à l’écran d’accueil ».', mSeerah: 'La vie du Prophète ﷺ événement par événement.', mOpen: 'Ouvrir', mApk: 'Appli Android (Patreon)', mTlm: 'Le jeu se joue sur PC. Envoie-toi le lien pour le télécharger plus tard sur ton ordinateur.', mSend: 'M’envoyer le lien pour mon PC', mCopied: 'Lien copié', 
    artNote: 'Images tirées de nos projets.', heroCredit: 'Images de The Last Message',
    pTitle: 'Projets', pSub: 'Ce qui est sorti, ce qui est en test et ce qui se construit en ce moment.',
    count: n => n > 1 ? `${n} projets` : `${n} projet`,
    out: 'Disponible', beta: 'En test', dev: 'En développement',
    price: { free: 'Gratuit', freemium: 'Gratuit, avec du Premium', members: 'Membres' },
    lTitle: 'Bibliothèque des membres', lSub: 'Cartes, arbres généalogiques, Codex et fonds d\'écran. Chaque fichier indique le niveau qui le débloque.',
    mine: 'Seulement ce que je peux ouvrir',
    lvl: n => ['Gratuit', 'Traveller', 'Explorer', 'Companion'][n],
    get: 'Télécharger', unlock: 'Débloquer', soon: 'Bientôt', empty: 'Aucun fichier dans cette catégorie pour ton niveau.',
    accGuest: 'Connecte ton compte Patreon pour ouvrir les fichiers de ton niveau.',
    accOn: (n, l) => `Connecté${n ? ' en tant que ' + n : ''}. Niveau ${l}.`, accFree: n => `Connecté${n ? ' en tant que ' + n : ''}. Aucun niveau payant actif.`,
    accPending: "Connexion en cours. Termine l'autorisation sur Patreon puis reviens ici.",
    tTitle: 'Devenir membre', tSub: "L'abonnement se fait sur Patreon. Connecte ensuite ton compte sur ce site : ton niveau débloque la bibliothèque, Seerah Timeline et Majlis.",
    perMonth: 'par mois', until: "jusqu'au 31 déc.", free: 'Gratuit', join: 'Rejoindre',
    rows: ["Al-Risala : toute l'application", "Seerah Timeline : fiches gratuites", "Majlis : jeux du Coran", "Coulisses et actualités du développement", "Ton nom sur le mur des soutiens", "Discussions de la communauté", "Majlis Premium", "Carte de La Mecque et fonds d'écran", "Ton nom dans les crédits du jeu", "Toutes les builds jouables de The Last Message (Build 0.1, tests de la quête 4)", "Devlogs et vidéos en avant-première", "Seerah Timeline Premium", "Le Codex de La Mecque, en anglais et en arabe", "Toutes les cartes et les arbres généalogiques", "Tous les futurs volumes du Codex", "Vote sur le contenu et les fonctionnalités", "Canal direct avec le développeur", "The Traveller en avant-première"],
    cTitle: 'Code de lancement', cText: '30 % de réduction sur le premier mois Explorer ou Companion, jusqu\'au 31 décembre.', cCopy: 'Copier le code', copied: 'Code copié',
    cSteps: ['Ouvre la page Patreon et choisis Explorer ou Companion.', 'Au paiement, entre SIRA30 dans le champ du code de réduction.', 'Reviens ici et connecte ton compte Patreon.'],
    fTitle: 'Founding Supporters, jusqu\'au 31 décembre', fText: "Rejoins le Patreon avant la fin de l'année et ton nom ira dans les crédits du jeu, pour toujours. Dès 2 $ par mois, et la démo jouable dès 5 $.", fCount: n => `${n} membres fondateurs nous soutiennent déjà.`, fWall: 'Voir le mur des soutiens', nWall: 'Soutiens',
    dTitle: 'Journal de développement', dSub: 'Les dernières nouvelles du Patreon, mises à jour automatiquement.', dAll: 'Tous les devlogs', dRead: 'Lire sur Patreon', dMembers: 'Membres', dEmpty: 'Les devlogs se chargent… Si rien ne s’affiche, retrouve-les directement sur Patreon.', nDev: 'Devlogs',
    rTitle: 'À venir', rSub: 'Les prochaines sorties. Les membres Companion y ont accès en premier.',
    qTitle: 'Questions fréquentes', foot: 'Le Prophète ﷺ et les Compagnons ne sont jamais représentés.', priv: 'Confidentialité',
    eNet: "Le serveur ne répond pas. Il peut mettre jusqu'à une minute à démarrer, réessaie.", eLevel: l => `Ce fichier demande le niveau ${l}.`, eSoon: "Ce fichier n'est pas encore en ligne.", eLogin: 'Connecte d\'abord ton compte Patreon.', opening: 'Préparation du téléchargement…'
  },
  en: {
    promo: 'Launch offer: 30% off your first month of Explorer or Companion, until December 31.',
    nProj: 'Projects', nLib: 'Library', nTier: 'Become a member', nRoad: 'Coming next',
    connect: 'Connect Patreon', disconnect: 'Sign out', connecting: 'Connecting…',
    hTitle: 'Games, apps and books about the Seerah.',
    hSub: 'The Last Message brings together our games, apps and books on the life of the Prophet ﷺ and Islamic knowledge. Every fact is sourced and the Prophet ﷺ is never depicted. Patreon members get the full library.',
    hProj: 'See the projects', hJoin: 'Become a member', hLauncher: 'Download the launcher', hLauncherSub: 'Windows · free', hMobile: 'Get the apps on your phone', hMobileSub: 'Android · iPhone', mTitle: 'On your phone', mSub: 'The launcher is for PC. On a phone, everything runs right in the browser, nothing to download.', mMajlis: 'Family games. Play right away in your browser.', mPlay: 'Play', mInstall: 'To keep it as an app: open the browser menu, then “Add to Home Screen”.', mSeerah: 'The life of the Prophet ﷺ, event by event.', mOpen: 'Open', mApk: 'Android app (Patreon)', mTlm: 'The game runs on PC. Send yourself the link to download it later on your computer.', mSend: 'Send me the link for my PC', mCopied: 'Link copied', 
    artNote: 'Images from our projects.', heroCredit: 'Footage from The Last Message',
    pTitle: 'Projects', pSub: 'What is out, what is in testing and what is being built right now.',
    count: n => n > 1 ? `${n} projects` : `${n} project`,
    out: 'Available', beta: 'In testing', dev: 'In development',
    price: { free: 'Free', freemium: 'Free, with Premium', members: 'Members' },
    lTitle: 'Members library', lSub: 'Maps, family trees, the Codex and wallpapers. Each file shows the tier that unlocks it.',
    mine: 'Only what I can open',
    lvl: n => ['Free', 'Traveller', 'Explorer', 'Companion'][n],
    get: 'Download', unlock: 'Unlock', soon: 'Soon', empty: 'No file in this category for your tier.',
    accGuest: 'Connect your Patreon account to open the files of your tier.',
    accOn: (n, l) => `Connected${n ? ' as ' + n : ''}. ${l} tier.`, accFree: n => `Connected${n ? ' as ' + n : ''}. No paid tier active.`,
    accPending: 'Connecting. Finish the authorisation on Patreon, then come back here.',
    tTitle: 'Become a member', tSub: 'Membership happens on Patreon. Then connect your account on this site: your tier unlocks the library, Seerah Timeline and Majlis.',
    perMonth: 'per month', until: 'until Dec 31', free: 'Free', join: 'Join',
    rows: ["Al-Risala: the whole app", "Seerah Timeline: free entries", "Majlis: Qur'an games", "Behind-the-scenes posts and dev updates", "Your name on the Supporters Wall", "Community discussions", "Majlis Premium", "Map of Makkah and wallpapers", "Your name in the game credits", "All playable builds of The Last Message (Build 0.1, Quest 4 tests)", "Devlogs and videos before everyone else", "Seerah Timeline Premium", "The Codex of Makkah, in English and Arabic", "All maps and family trees", "Every future Codex volume", "Vote on upcoming content and features", "Direct feedback channel with the developer", "The Traveller in early access"],
    cTitle: 'Launch code', cText: '30% off your first month of Explorer or Companion, until December 31.', cCopy: 'Copy the code', copied: 'Code copied',
    cSteps: ['Open the Patreon page and pick Explorer or Companion.', 'At checkout, enter SIRA30 in the discount code field.', 'Come back here and connect your Patreon account.'],
    fTitle: 'Founding Supporters, until December 31', fText: 'Join the Patreon before the end of the year and your name goes in the game credits, forever. From $2 a month, playable demo from $5.', fCount: n => `${n} founding members already support us.`, fWall: 'See the supporters wall', nWall: 'Supporters',
    dTitle: 'Development journal', dSub: 'The latest news from the Patreon, updated automatically.', dAll: 'All devlogs', dRead: 'Read on Patreon', dMembers: 'Members', dEmpty: 'Devlogs are loading… If nothing shows, find them directly on Patreon.', nDev: 'Devlogs',
    rTitle: 'Coming next', rSub: 'The next releases. Companion members get them first.',
    qTitle: 'Questions', foot: 'The Prophet ﷺ and the Companions are never depicted.', priv: 'Privacy',
    eNet: 'The server is not answering. It can take up to a minute to start, try again.', eLevel: l => `This file needs the ${l} tier.`, eSoon: 'This file is not online yet.', eLogin: 'Connect your Patreon account first.', opening: 'Preparing the download…'
  },
  ar: {
    promo: 'عرض الإطلاق: خصم 30٪ على الشهر الأول في مستوى Explorer أو Companion، حتى 31 ديسمبر.',
    nProj: 'المشاريع', nLib: 'المكتبة', nTier: 'كن عضوًا', nRoad: 'القادم',
    connect: 'ربط حساب Patreon', disconnect: 'تسجيل الخروج', connecting: 'جارٍ الربط…',
    hTitle: 'ألعاب وتطبيقات وكتب عن السيرة النبوية.',
    hSub: 'يجمع The Last Message ألعابنا وتطبيقاتنا وكتبنا عن حياة النبي ﷺ والعلم الشرعي. كل معلومة موثقة بمصدرها، ولا يُصوَّر النبي ﷺ أبدًا. ويحصل أعضاء Patreon على المكتبة كاملة.',
    hProj: 'عرض المشاريع', hJoin: 'كن عضوًا', hLauncher: 'تحميل المشغّل', hLauncherSub: 'ويندوز · مجاني', hMobile: 'التطبيقات على هاتفك', hMobileSub: 'أندرويد · آيفون', mTitle: 'على هاتفك', mSub: 'المشغّل مخصّص للكمبيوتر. على الهاتف يعمل كل شيء مباشرة في المتصفح دون تحميل.', mMajlis: 'ألعاب العائلة. العب فورًا في المتصفح.', mPlay: 'العب', mInstall: 'لتثبيته كتطبيق: افتح قائمة المتصفح ثم «إضافة إلى الشاشة الرئيسية».', mSeerah: 'سيرة النبي ﷺ حدثًا بعد حدث.', mOpen: 'افتح', mApk: 'تطبيق أندرويد (Patreon)', mTlm: 'اللعبة تعمل على الكمبيوتر. أرسل الرابط لنفسك لتحمّلها لاحقًا على حاسوبك.', mSend: 'أرسل لي الرابط لحاسوبي', mCopied: 'تم نسخ الرابط', 
    artNote: 'صور من مشاريعنا.', heroCredit: 'لقطات من The Last Message',
    pTitle: 'المشاريع', pSub: 'ما صدر، وما هو قيد التجربة، وما نعمل عليه الآن.',
    count: n => n === 1 ? 'مشروع واحد' : n === 2 ? 'مشروعان' : n <= 10 ? `${n} مشاريع` : `${n} مشروعًا`,
    out: 'متاح', beta: 'قيد التجربة', dev: 'قيد التطوير',
    price: { free: 'مجاني', freemium: 'مجاني، مع محتوى مميز', members: 'للأعضاء' },
    lTitle: 'مكتبة الأعضاء', lSub: 'خرائط وشجرات أنساب والمخطوطة وخلفيات. يبيّن كل ملف المستوى الذي يفتحه.',
    mine: 'ما يمكنني فتحه فقط',
    lvl: n => ['مجاني', 'Traveller', 'Explorer', 'Companion'][n],
    get: 'تحميل', unlock: 'فتح', soon: 'قريبًا', empty: 'لا يوجد ملف في هذا القسم لمستواك.',
    accGuest: 'اربط حسابك في Patreon لفتح ملفات مستواك.',
    accOn: (n, l) => `تم الربط${n ? ' باسم ' + n : ''}. المستوى: ${l}.`, accFree: n => `تم الربط${n ? ' باسم ' + n : ''}. لا يوجد مستوى مدفوع مفعّل.`,
    accPending: 'جارٍ الربط. أكمل التفويض في Patreon ثم عد إلى هنا.',
    tTitle: 'كن عضوًا', tSub: 'يتم الاشتراك عبر Patreon. ثم اربط حسابك في هذا الموقع: مستواك يفتح المكتبة وSeerah Timeline وMajlis.',
    perMonth: 'شهريًا', until: 'حتى 31 ديسمبر', free: 'مجاني', join: 'انضم',
    rows: ['الرسالة: التطبيق كاملًا', 'Seerah Timeline: البطاقات المجانية', 'Majlis: ألعاب القرآن', 'كواليس التطوير وآخر الأخبار', 'اسمك على جدار الداعمين', 'نقاشات المجتمع', 'Majlis المميز', 'خريطة مكة والخلفيات', 'اسمك في شارة اللعبة', 'كل النسخ القابلة للعب من The Last Message (Build 0.1، تجارب المهمة 4)', 'يوميات التطوير والفيديوهات قبل الجميع', 'Seerah Timeline المميز', 'مخطوطة مكة بالإنجليزية والعربية', 'كل الخرائط وشجرات الأنساب', 'كل الأجزاء القادمة من المخطوطة', 'التصويت على المحتوى والميزات القادمة', 'تواصل مباشر مع المطوّر', 'The Traveller قبل الجميع'],
    cTitle: 'رمز الإطلاق', cText: 'خصم 30٪ على الشهر الأول في مستوى Explorer أو Companion، حتى 31 ديسمبر.', cCopy: 'نسخ الرمز', copied: 'تم نسخ الرمز',
    cSteps: ['افتح صفحة Patreon واختر Explorer أو Companion.', 'عند الدفع، أدخل SIRA30 في خانة رمز الخصم.', 'عد إلى هنا واربط حسابك في Patreon.'],
    fTitle: 'الداعمون المؤسسون، حتى 31 ديسمبر', fText: 'انضم إلى Patreon قبل نهاية العام وسيُكتب اسمك في شارة اللعبة إلى الأبد. ابتداءً من 2 دولار شهريًا، والنسخة التجريبية القابلة للعب ابتداءً من 5 دولارات.', fCount: n => `${n} من الأعضاء المؤسسين يدعموننا بالفعل.`, fWall: 'عرض جدار الداعمين', nWall: 'الداعمون',
    dTitle: 'يوميات التطوير', dSub: 'آخر الأخبار من Patreon، تُحدَّث تلقائيًا.', dAll: 'كل اليوميات', dRead: 'اقرأ على Patreon', dMembers: 'للأعضاء', dEmpty: 'جارٍ تحميل اليوميات… إن لم يظهر شيء، تجدها مباشرة على Patreon.', nDev: 'اليوميات',
    rTitle: 'القادم', rSub: 'الإصدارات القادمة. يحصل عليها أعضاء Companion أولًا.',
    qTitle: 'أسئلة شائعة', foot: 'لا يُصوَّر النبي ﷺ ولا الصحابة أبدًا.', priv: 'الخصوصية',
    eNet: 'الخادم لا يستجيب. قد يستغرق بدء تشغيله دقيقة، أعد المحاولة.', eLevel: l => `يتطلب هذا الملف مستوى ${l}.`, eSoon: 'هذا الملف غير متاح بعد.', eLogin: 'اربط حسابك في Patreon أولًا.', opening: 'جارٍ تجهيز التحميل…'
  }
};
// Accès par niveau : gratuit, Traveller, Explorer, Companion.
const MATRIX = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1], [0, 1, 1, 1], [0, 1, 1, 1], [0, 1, 1, 1], [0, 1, 1, 1], [0, 'until', 'until', 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 0, 1], [0, 0, 0, 1], [0, 0, 0, 1], [0, 0, 0, 1]];

const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d = null) { try { const v = localStorage.getItem('tlm_' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { v === null ? localStorage.removeItem('tlm_' + k) : localStorage.setItem('tlm_' + k, JSON.stringify(v)); } catch {} }
};
// Langue : celle choisie sur le site, sinon la première langue du navigateur parmi fr, en, ar.
const LANGS = ['fr', 'en', 'ar'];
function detectLang() { for (const l of (navigator.languages || [navigator.language || ''])) { const c = String(l).slice(0, 2).toLowerCase(); if (LANGS.includes(c)) return c; } return 'en'; }
let lang = store.get('lang', null); if (!LANGS.includes(lang)) lang = detectLang();
const L = o => (o && (o[lang] ?? o.en)) ?? '';
let kind = 'all', cat = 'all', mineOnly = false;
const t = k => T[lang][k] ?? T.en[k];
const me = { level: 0, name: null, connected: false, ...store.get('me', {}), pending: !!store.get('poll') };
const lock = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const check = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg>';

function render() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i]').forEach(el => { const v = t(el.dataset.i); if (typeof v === 'string') el.textContent = v; });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
  $('#kinds').innerHTML = S.kinds.map(k => `<button data-k="${k.id}" aria-pressed="${k.id === kind}">${esc(L(k))}</button>`).join('');
  const projects = S.projects.filter(p => kind === 'all' || p.kind === kind);
  $('#pcount').textContent = t('count')(projects.length);
  $('#projects').innerHTML = projects.map(p => {
    const c = L(p);
    const go = p.links.length ? `<div class="golinks">${p.links.map(l => `<a class="go" href="${esc(l.href)}">${esc(L(l))}</a>`).join('')}</div>` : '';
    const price = t('price')[p.price] ? `<span class="price ${p.price}">${t('price')[p.price]}</span>` : '';
    const gal = p.gallery ? ` data-gal="${esc(JSON.stringify(p.gallery))}"` : '';
    return `<article class="pcard"><div class="img"${gal}><img src="${esc(p.img)}" alt="" loading="lazy">${p.gallery ? `<span class="dots">${[p.img, ...p.gallery].map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span>` : ''}</div>
      <span class="state st-${p.status}"><i></i>${t(p.status)}</span><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p>
      <div class="meta"><span>${esc(c.kind)}</span>${price}</div><p class="pnote">${esc(c.note)}</p>${go}</article>`;
  }).join('');
  $('#cats').innerHTML = S.categories.map(c => `<button data-c="${c.id}" aria-pressed="${c.id === cat}">${esc(L(c))}</button>`).join('');
  $('#mineOnly').checked = mineOnly;
  renderLibrary(); renderAccount();
  renderTable(); renderDevlogs();
  const n = Object.values(S.supporters || {}).reduce((a, l) => a + l.length, 0);
  if ($('#fCount')) $('#fCount').textContent = t('fCount')(n);
  $('#cSteps').innerHTML = t('cSteps').map(x => `<li>${esc(x)}</li>`).join('');
  $('#road').innerHTML = S.road.map(r => `<div class="ritem"><time>${esc(L(r.when))}</time><div><b>${esc(L(r)[0])}</b><span>${esc(L(r)[1])}</span></div></div>`).join('');
  $('#faqList').innerHTML = S.faq.map(q => `<details><summary>${esc(L(q)[0])}</summary><p>${esc(L(q)[1])}</p></details>`).join('');
}
function renderLibrary() {
  const list = S.library.filter(i => (cat === 'all' || i.cat === cat) && (!mineOnly || (i.ready && me.level >= i.level)));
  $('#rows').innerHTML = list.length ? list.map(i => {
    const c = L(i); const open = me.level >= i.level;
    const lv = i.level ? `<span class="lvl paid">${open ? check : lock}${t('lvl')(i.level)}</span>` : `<span class="lvl free">${check}${t('lvl')(0)}</span>`;
    const act = !i.ready ? `<span class="soon">${t('soon')}</span>` : open ? `<button class="btn b-green" data-get="${i.id}">${t('get')}</button>` : `<a class="btn b-out" href="${S.patreon}">${t('unlock')}</a>`;
    return `<div class="row"><img src="${esc(i.img)}" alt=""><div><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></div><span class="fmt">${esc(i.format)}</span>${lv}<div class="act">${act}</div></div>`;
  }).join('') : `<p class="lede">${t('empty')}</p>`;
  const a = $('#accState');
  a.className = 'acc' + (me.connected ? ' on' : '');
  a.innerHTML = `<span class="dot"></span><span>${esc(me.pending ? t('accPending') : !me.connected ? t('accGuest') : me.level ? t('accOn')(me.name || '', t('lvl')(me.level)) : t('accFree')(me.name || ''))}</span>`;
}
function renderTable() {
  const head = [[t('free'), 0, null], ...S.tiers.map(x => [x.name, x.price, x])];
  const best = 2;
  $('#tbl').innerHTML = `<thead><tr><th></th>${head.map(([n, p], i) => `<th class="${i === best ? 'best' : ''}">${esc(n)}<span class="pr">${p ? p + ' $' : '0 $'}</span><small>${p ? t('perMonth') : ''}</small></th>`).join('')}</tr></thead>
  <tbody>${t('rows').map((r, ri) => `<tr><td>${esc(r)}</td>${MATRIX[ri].map((v, i) => `<td class="${i === best ? 'best' : ''}">${v === 'until' ? `<span class="until">${t('until')}</span>` : v ? `<span class="yes" aria-label="oui">${check}</span>` : '<span class="no" aria-label="non">–</span>'}</td>`).join('')}</tr>`).join('')}</tbody>
  <tfoot><tr><td></td>${head.map((h, i) => `<td class="${i === best ? 'best' : ''}">${i ? `<a class="btn ${i === best ? 'b-green' : 'b-out'}" href="${S.patreon}">${t('join')}</a>` : ''}</td>`).join('')}</tr></tfoot>`;
}
function renderAccount() {
  $('#acct').innerHTML = me.connected
    ? `<button class="btn b-out" id="logout">${t('disconnect')}</button>`
    : `<button class="btn b-dark" id="login">${me.pending ? t('connecting') : `<span class="long">${t('connect')}</span><span class="short">Patreon</span>`}</button>`;
}

// Patreon : même serveur que Seerah Timeline et Majlis.
function uuid() { if (crypto.randomUUID) return crypto.randomUUID(); const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128; const h = [...b].map(x => x.toString(16).padStart(2, '0')).join(''); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`; }
function iid() { let id = store.get('iid'); if (!id) { id = uuid(); store.set('iid', id); } return id; }
async function call(path, opts = {}, ms = 70000) {
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), ms);
  try {
    const h = { 'Content-Type': 'application/json' }; const tok = store.get('session'); if (tok) h.Authorization = 'Bearer ' + tok;
    const r = await fetch(S.api + path, { ...opts, headers: h, signal: ctl.signal });
    return { ok: r.ok, status: r.status, body: await r.json().catch(() => ({})) };
  } finally { clearTimeout(tm); }
}
const say = m => { $('#libMsg').textContent = m || ''; };
async function login() {
  const secret = [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, '0')).join('');
  me.pending = true; renderAccount(); renderLibrary();
  try {
    const r = await call('/v1/patreon/oauth/start', { method: 'POST', body: JSON.stringify({ installation_id: iid(), poll_secret: secret, app: 'hub' }) });
    if (!r.ok || !r.body.authorization_url) throw new Error();
    store.set('poll', secret); location.href = r.body.authorization_url;
  } catch { me.pending = false; renderAccount(); renderLibrary(); location.hash = 'bibliotheque'; say(t('eNet')); }
}
async function poll() {
  const secret = store.get('poll'); if (!secret) return;
  for (let i = 0; i < 12; i++) {
    try {
      const r = await call('/v1/patreon/oauth/poll', { method: 'POST', body: JSON.stringify({ installation_id: iid(), poll_secret: secret }) });
      if (r.status === 404) break;
      if (r.ok && r.body.status === 'done') { store.set('session', r.body.session_token); break; }
      if (r.ok && ['failed', 'expired', 'already_delivered'].includes(r.body.status)) break;
    } catch {}
    await new Promise(res => setTimeout(res, 2500));
  }
  store.set('poll', null); me.pending = false;
}
async function refresh() {
  if (!store.get('session')) return;
  try {
    const r = await call('/v1/premium/status');
    if (r.status === 401) { store.set('session', null); Object.assign(me, { connected: false, level: 0, name: null }); }
    else if (r.ok) Object.assign(me, { connected: !!r.body.patreon_connected, level: Number(r.body.hub_level || 0), name: r.body.patreon_name || null });
    store.set('me', { connected: me.connected, level: me.level, name: me.name });
  } catch {}
}
async function logout() {
  try { await call('/v1/patreon/disconnect', { method: 'POST', body: '{}' }); } catch {}
  store.set('session', null); store.set('me', null); Object.assign(me, { connected: false, level: 0, name: null }); render();
}
async function download(id) {
  const item = S.library.find(i => i.id === id); if (!item) return;
  if (!store.get('session')) return say(t('eLogin'));
  say(t('opening'));
  try {
    const r = await call('/v1/library/link', { method: 'POST', body: JSON.stringify({ id }) });
    if (r.ok && r.body.url) { say(''); location.href = r.body.url; return; }
    if (r.status === 403) return say(t('eLevel')(t('lvl')(r.body.required_level || item.level)));
    if (r.status === 404) return say(t('eSoon'));
    say(t('eNet'));
  } catch { say(t('eNet')); }
}
function copy(btn, label) {
  navigator.clipboard?.writeText(S.promo.code).then(() => { btn.textContent = t('copied'); setTimeout(() => { btn.textContent = label(); }, 1800); }).catch(() => {});
}

document.addEventListener('click', e => {
  const el = e.target.closest('button'); if (!el) return;
  if (el.dataset.l) { lang = el.dataset.l; store.set('lang', lang); render(); }
  else if (el.dataset.k) { kind = el.dataset.k; render(); }
  else if (el.dataset.c) { cat = el.dataset.c; render(); }
  else if (el.dataset.get) download(el.dataset.get);
  else if (el.id === 'login') login();
  else if (el.id === 'logout') logout();
  else if (el.id === 'copyCode') copy(el, () => S.promo.code);
  else if (el.id === 'copyCode2') copy(el, () => t('cCopy'));
});
// Devlogs : les 3 dernières publications Patreon (le serveur les relit toutes les 30 minutes).
let devlogs = null;
function fmtDate(d) { try { return new Date(d).toLocaleDateString(({ fr: 'fr-FR', en: 'en-GB', ar: 'ar-u-nu-latn' })[lang], { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return ''; } }
function devCard(p) {
  return `<a class="dcard" href="${esc(p.url)}">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : '<span class="noimg"></span>'}
    <span class="dmeta"><time>${esc(fmtDate(p.date))}</time>${p.public !== false ? '' : `<span class="dlock">${lock}${t('dMembers')}</span>`}</span>
    <b>${esc(p.title)}</b>${p.excerpt ? `<span class="dex">${esc(p.excerpt)}</span>` : ''}</a>`;
}
function renderDevlogs() {
  const box = $('#devGrid'); if (!box) return;
  box.innerHTML = devlogs && devlogs.length ? devlogs.slice(0, 3).map(devCard).join('') : `<p class="lede">${esc(t('dEmpty'))} <a href="${S.devlogsPage}">Patreon</a></p>`;
}
async function loadDevlogs() {
  try { const r = await call('/v1/devlogs?limit=3', {}, 70000); if (r.ok) devlogs = r.body.items || []; } catch {}
  renderDevlogs();
}
// Survol d'un projet : l'image s'agrandit et ses captures défilent.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function startGallery(box) {
  if (box._timer || !box.dataset.gal) return;
  if (!box._built) {
    for (const src of JSON.parse(box.dataset.gal)) { const im = new Image(); im.src = src; im.alt = ''; im.className = 'g'; box.insertBefore(im, box.querySelector('.dots')); }
    box._built = true;
  }
  const imgs = [...box.querySelectorAll('img')], dots = [...box.querySelectorAll('.dots i')];
  let i = 0;
  const show = n => { imgs.forEach((im, k) => im.classList.toggle('show', k === n && k > 0)); dots.forEach((d, k) => d.classList.toggle('on', k === n)); };
  const step = () => { i = (i + 1) % imgs.length; show(i); };
  box._stop = () => { clearInterval(box._timer); box._timer = null; i = 0; show(0); };
  step(); box._timer = setInterval(step, reduce ? 2600 : 1700);
}
document.addEventListener('mouseover', e => { const b = e.target.closest('.pcard'); if (b) startGallery(b.querySelector('.img')); });
document.addEventListener('mouseout', e => { const b = e.target.closest('.pcard'); if (b && !b.contains(e.relatedTarget)) b.querySelector('.img')._stop?.(); });
document.addEventListener('focusin', e => { const b = e.target.closest('.pcard'); if (b) startGallery(b.querySelector('.img')); });
$('#mineOnly').addEventListener('change', e => { mineOnly = e.target.checked; renderLibrary(); });
render(); loadDevlogs();
(async () => { if (store.get('poll')) await poll(); await refresh(); render(); })();

// Phones: no launcher (Windows only). Point to the apps that run in the browser instead.
(function(){
  const phone=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));
  if(!phone) return;
  const sec=document.getElementById('mobile'); if(sec) sec.hidden=false;
  const b=document.getElementById('getBtn');
  if(b){ b.href='#mobile'; const s=b.querySelector('[data-i="hLauncher"]'), m=b.querySelector('[data-i="hLauncherSub"]');
    if(s) s.dataset.i='hMobile'; if(m) m.dataset.i='hMobileSub';
    document.querySelectorAll('[data-i]').forEach(el=>{const v=t(el.dataset.i); if(typeof v==='string') el.textContent=v;}); }
  const send=document.getElementById('sendPc');
  if(send) send.addEventListener('click',async()=>{
    const url=location.origin+location.pathname;
    try{ if(navigator.share){ await navigator.share({title:'The Last Message',url}); return; } }catch(e){ return; }
    try{ await navigator.clipboard.writeText(url); send.textContent=t('mCopied'); }catch(e){}
  });
})();
}
