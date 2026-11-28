'use strict';
const text = {
  fr:{home:'Accueil',land:'Terrains et zones',services:'Services et démarches',documents:'Documents',about:'L’agence',contact:'Contact',find:'Trouver un terrain',footer:'Copie locale de travail. Les données doivent être confirmées auprès de l’agence.',notice:'Démonstration locale non officielle · données capturées · aucune demande transmise',tag:'Le foncier industriel, plus accessible',hero:'Votre projet mérite le bon terrain.',intro:'Explorez les zones industrielles et retrouvez les informations utiles pour avancer dans votre projet.',learn:'Comprendre la démarche',help:'Comment pouvons-nous vous aider ?',explore:'Rechercher un terrain',exploreText:'Consultez les terrains par région, superficie et état.',prepare:'Préparer son projet',prepareText:'Découvrez les étapes et contactez l’agence.',resources:'Accéder aux documents',resourcesText:'Consultez les documents de référence capturés.',view:'Consulter',search:'Trouvez un terrain pour votre projet',searchIntro:'Affinez votre recherche, puis consultez la liste ou la carte.',snapshot:'Instantané local issu d’une capture initiale du 24 novembre 2026. Prix, statuts et disponibilité doivent être confirmés auprès de l’AFI.',filters:'Votre recherche',region:'Région, zone ou numéro',surface:'Superficie minimale (m²)',status:'État dans la capture',all:'Tous les états',confirm:'Disponibilité à confirmer',auction:'Mis aux enchères dans la capture',apply:'Appliquer les filtres',reset:'Réinitialiser',list:'Liste',map:'Carte',loading:'Chargement des données…',empty:'Aucun terrain ne correspond à ces critères.',error:'Les données ne sont pas disponibles. Réessayez.',retry:'Réessayer',results:'résultats',price:'Prix indicatif de la zone',area:'Superficie',details:'Voir la fiche',previous:'Précédent',next:'Suivant',page:'Page',of:'sur',mapHint:'Carte indicative : les fonds capturés sont partiels. Sélectionnez une zone pour filtrer la liste.',mapMissing:'Carte indisponible : utilisez la liste.',chooseZone:'Filtrer cette zone',allZones:'Toutes les zones',zone:'Zone',number:'Numéro du lot',noValue:'Non renseigné',detailTitle:'Fiche du terrain',back:'Retour aux résultats',interest:'Ce terrain vous intéresse ?',interestText:'Consultez les démarches et contactez l’agence pour confirmer les informations.',serviceTitle:'Préparer votre projet',serviceText:'Les conditions et les pièces nécessaires doivent être confirmées auprès de l’agence.',step1:'Explorez les terrains',step1Text:'Recherchez une zone et consultez les informations disponibles.',step2:'Confirmez les conditions',step2Text:'Contactez l’agence pour vérifier la disponibilité et les conditions applicables.',step3:'Préparez votre dossier',step3Text:'Consultez les documents de référence. Les modalités de dépôt doivent être confirmées.',docsTitle:'Documents et formulaires',docsIntro:'Accès aux pages institutionnelles capturées. Vérifiez la version des documents auprès de l’agence.',docs1:'Formulaires et modèles de demandes',docs2:'Documents et publications',docs3:'Cadre juridique',openCopy:'Ouvrir la copie locale',copyHint:'Les liens ouvrent la copie institutionnelle en fran?ais sur le port local 8000.',contactTitle:'Contacter l’agence',contactText:'Retrouvez les coordonnées dans les pages institutionnelles capturées.',contactNote:'Le formulaire officiel n’est pas connecté. Aucune demande ne sera envoyée.',agencyTitle:'L’Agence Foncière Industrielle',agencyText:'Découvrez les missions et les activités de l’agence.',mission:'Présentation de l’agence',activity:'Activités de l’agence',missing:'Page introuvable',mobileMenu:'Menu',detailMap:'Carte de la zone',geometryEmpty:'Aucune géométrie n’est présente dans la capture pour cette zone.',geometryMissing:'Géométrie non disponible dans la copie locale.',mapCaption:'La géométrie affichée est indicative et non cadastrale.'},
  en:{home:'Home',land:'Land and zones',services:'Services and procedures',documents:'Documents',about:'The agency',contact:'Contact',find:'Find land',footer:'Local working copy. Confirm the information with the agency.',notice:'Unofficial local demonstration · captured data · no requests submitted',tag:'Industrial land, made accessible',hero:'The right land for your project.',intro:'Explore industrial zones and find useful information for your project.',learn:'Understand the process',help:'How can we help?',explore:'Search for land',exploreText:'Browse land by region, area and status.',prepare:'Prepare your project',prepareText:'Explore the steps and contact the agency.',resources:'Access documents',resourcesText:'Browse captured reference documents.',view:'View',search:'Find land for your project',searchIntro:'Refine your search and browse the list or map.',snapshot:'Local snapshot initially captured on 24 November 2026. Confirm prices, status and availability with AFI.',filters:'Your search',region:'Region, zone or number',surface:'Minimum area (m²)',status:'Status in snapshot',all:'All statuses',confirm:'Availability to be confirmed',auction:'Listed for auction in snapshot',apply:'Apply filters',reset:'Reset',list:'List',map:'Map',loading:'Loading data…',empty:'No land matches these filters.',error:'The data could not be loaded.',retry:'Try again',results:'results',price:'Indicative zone price',area:'Area',details:'View details',previous:'Previous',next:'Next',page:'Page',of:'of',mapHint:'Indicative map: captured base tiles are incomplete. Select a zone to filter.',mapMissing:'Map unavailable: use the list.',chooseZone:'Filter this zone',allZones:'All zones',zone:'Zone',number:'Plot number',noValue:'Not provided',detailTitle:'Land details',back:'Back to results',interest:'Interested in this plot?',interestText:'Read the process and contact the agency to confirm the information.',serviceTitle:'Prepare your project',serviceText:'Conditions and required documents must be confirmed with the agency.',step1:'Explore land',step1Text:'Search for a zone and check available information.',step2:'Confirm conditions',step2Text:'Contact the agency to confirm availability and conditions.',step3:'Prepare your application',step3Text:'Consult reference documents and confirm submission requirements.',docsTitle:'Documents and forms',docsIntro:'Browse captured institutional pages and confirm document validity.',docs1:'Forms and application templates',docs2:'Documents and publications',docs3:'Legal framework',openCopy:'Open local copy',copyHint:'These links open the French institutional copy on local port 8000.',contactTitle:'Contact the agency',contactText:'Find contact information in the captured institutional pages.',contactNote:'The official form is not connected. No request can be submitted here.',agencyTitle:'Industrial Land Agency',agencyText:'Learn about the agency’s role and activities.',mission:'About the agency',activity:'Agency activities',missing:'Page not found',mobileMenu:'Menu',detailMap:'Zone map',geometryEmpty:'No geometry is present in the snapshot.',geometryMissing:'Geometry is unavailable in the local copy.',mapCaption:'Geometry is indicative and is not a cadastral plan.'},
  ar:{home:'الرئيسية',land:'المقاسم والمناطق',services:'الخدمات والإجراءات',documents:'الوثائق',about:'الوكالة',contact:'اتصل بنا',find:'البحث عن مقسم',footer:'نسخة محلية للعمل. يجب تأكيد المعلومات لدى الوكالة.',notice:'نسخة محلية غير رسمية · بيانات محفوظة · لا يتم إرسال أي مطلب',tag:'العقار الصناعي في متناولك',hero:'المكان المناسب لمشروعك.',intro:'اكتشف المناطق الصناعية والمعلومات المفيدة لتطوير مشروعك.',learn:'التعرّف على الإجراءات',help:'كيف يمكننا مساعدتك؟',explore:'البحث عن مقسم',exploreText:'تصفّح المقاسم حسب الولاية والمساحة والحالة.',prepare:'إعداد مشروعك',prepareText:'تعرّف على المراحل واتصل بالوكالة.',resources:'الاطلاع على الوثائق',resourcesText:'تصفّح الوثائق المرجعية المحفوظة.',view:'اطلع',search:'ابحث عن مقسم لمشروعك',searchIntro:'حدّد معايير البحث ثم تصفّح القائمة أو الخريطة.',snapshot:'نسخة محلية من بيانات بدأ حفظها يوم 24 نوفمبر 2026. يجب تأكيد الأسعار والحالة والتوفّر لدى الوكالة.',filters:'معايير البحث',region:'الولاية أو المنطقة أو رقم المقسم',surface:'المساحة الدنيا (م²)',status:'الحالة في النسخة المحفوظة',all:'كل الحالات',confirm:'التوفّر قابل للتأكيد',auction:'معروض للمزاد في النسخة المحفوظة',apply:'تطبيق المعايير',reset:'إعادة الضبط',list:'قائمة',map:'خريطة',loading:'جار تحميل البيانات…',empty:'لا توجد نتائج تطابق معايير البحث.',error:'تعذّر تحميل البيانات.',retry:'إعادة المحاولة',results:'نتائج',price:'السعر التقريبي',area:'المساحة',details:'عرض التفاصيل',previous:'السابق',next:'التالي',page:'الصفحة',of:'من',mapHint:'خريطة تقريبية: خرائط الأساس المحفوظة غير مكتملة. اختر منطقة لتصفية القائمة.',mapMissing:'الخريطة غير متوفرة، يرجى استخدام القائمة.',chooseZone:'تصفية حسب المنطقة',allZones:'كل المناطق',zone:'المنطقة',number:'رقم المقسم',noValue:'غير متوفر',detailTitle:'تفاصيل المقسم',back:'العودة إلى النتائج',interest:'هل يهمك هذا المقسم؟',interestText:'اطلع على الإجراءات واتصل بالوكالة لتأكيد المعلومات.',serviceTitle:'إعداد مشروعك',serviceText:'يجب تأكيد الشروط والوثائق المطلوبة لدى الوكالة.',step1:'اكتشف المقاسم',step1Text:'ابحث عن منطقة واطلع على المعلومات المتوفرة.',step2:'تأكّد من الشروط',step2Text:'اتصل بالوكالة لتأكيد التوفّر والشروط.',step3:'أعدّ ملفك',step3Text:'اطلع على الوثائق المرجعية وتأكد من طريقة إيداع الملف.',docsTitle:'الوثائق والاستمارات',docsIntro:'الاطلاع على الصفحات المؤسسية المحفوظة. تأكد من صلاحية الوثائق لدى الوكالة.',docs1:'الاستمارات ونماذج المطالب',docs2:'الوثائق والمنشورات',docs3:'الإطار القانوني',openCopy:'فتح النسخة المحلية',copyHint:'تفتح الروابط النسخة المؤسسية على المنفذ المحلي 8000.',contactTitle:'اتصل بالوكالة',contactText:'اطلع على معلومات الاتصال في الصفحات المؤسسية المحفوظة.',contactNote:'استمارة الاتصال الرسمية غير مرتبطة بهذه النسخة. لا يتم إرسال أي مطلب.',agencyTitle:'الوكالة العقارية الصناعية',agencyText:'تعرّف على مهام الوكالة وأنشطتها.',mission:'تقديم الوكالة',activity:'أنشطة الوكالة',missing:'الصفحة غير موجودة',mobileMenu:'القائمة',detailMap:'خريطة المنطقة',geometryEmpty:'لا توجد بيانات هندسية محفوظة لهذه المنطقة.',geometryMissing:'البيانات الهندسية غير متوفرة في النسخة المحلية.',mapCaption:'الحدود المعروضة تقريبية وليست مخططاً عقارياً.'}
};
text.fr.news='Actualités';text.en.news='News';text.ar.news='المستجدات';text.fr.newsText='Consultez les annonces capturées et vérifiez leurs dates.';text.en.newsText='Browse captured announcements and verify their dates.';text.ar.newsText='تصفح الإعلانات المحفوظة وتحقق من تواريخها.';
text.fr.priceMax='Prix maximum (DT/m²)';text.en.priceMax='Maximum price (DT/m²)';text.ar.priceMax='السعر الأقصى (د.ت/م²)';
text.fr.language='Langue';text.en.language='Language';text.ar.language='اللغة';
text.fr.skip='Aller au contenu';text.en.skip='Skip to content';text.ar.skip='الانتقال إلى المحتوى';
Object.assign(text.fr,{reserve:'Réserver un terrain',footer:'Contactez l’agence pour confirmer les informations.',resourcesText:'Consultez les documents de référence.',snapshot:'Prix, statuts et disponibilités sont à confirmer auprès de l’AFI.',status:'État',auction:'Mis aux enchères',mapHint:'Carte indicative : certains fonds peuvent être incomplets. Sélectionnez une zone pour filtrer la liste.',docsIntro:'Consultez les documents et vérifiez leur validité auprès de l’agence.',openCopy:'Consulter',copyHint:'Consultez la page en français.',contactText:'Retrouvez les coordonnées de l’agence.',geometryEmpty:'Aucune géométrie disponible pour cette zone.',geometryMissing:'Géométrie non disponible.',newsText:'Consultez les annonces et vérifiez leurs dates.'});
Object.assign(text.en,{reserve:'Reserve land',footer:'Contact the agency to confirm the information.',resourcesText:'Browse reference documents.',snapshot:'Confirm prices, status and availability with AFI.',status:'Status',auction:'Listed for auction',mapHint:'Indicative map: some base tiles may be incomplete. Select a zone to filter.',docsIntro:'Browse documents and confirm their validity with the agency.',openCopy:'View',copyHint:'View the page in French.',contactText:'Find the agency’s contact information.',geometryEmpty:'No geometry is available for this zone.',geometryMissing:'Geometry is unavailable.',newsText:'Browse announcements and verify their dates.'});
Object.assign(text.ar,{reserve:'حجز مقسم',footer:'اتصل بالوكالة لتأكيد المعلومات.',resourcesText:'تصفّح الوثائق المرجعية.',snapshot:'يجب تأكيد الأسعار والحالة والتوفّر لدى الوكالة.',status:'الحالة',auction:'معروض للمزاد',mapHint:'خريطة تقريبية: قد تكون بعض أجزاء الخريطة غير مكتملة. اختر منطقة لتصفية القائمة.',docsIntro:'اطلع على الوثائق وتأكد من صلاحيتها لدى الوكالة.',openCopy:'اطلع',copyHint:'الصفحة متاحة باللغة الفرنسية.',contactText:'اطلع على معلومات الاتصال بالوكالة.',contactNote:'استمارة الاتصال الرسمية غير متاحة هنا. لا يتم إرسال أي مطلب.',geometryEmpty:'لا توجد بيانات هندسية متاحة لهذه المنطقة.',geometryMissing:'البيانات الهندسية غير متوفرة.',newsText:'تصفح الإعلانات وتحقق من تواريخها.'});

const extraText = {
  fr: {utility: 'Agence Foncière Industrielle · Tunisie', agencyName: 'Agence Foncière Industrielle', breadcrumb: 'Fil d’Ariane', pagination: 'Pagination des résultats', result1: 'résultat', showing: 'Affichage {range}', sort: 'Trier par', sortDefault: 'Ordre par défaut', sortAreaAsc: 'Superficie croissante', sortAreaDesc: 'Superficie décroissante', sortPriceAsc: 'Prix croissant', sortPriceDesc: 'Prix décroissant', filtersToggle: 'Filtres', display: 'Affichage des résultats', invalid: 'Certains critères sont invalides. Vérifiez-les ou réinitialisez la recherche.', notFoundLot: 'Ce terrain est introuvable dans la copie locale.', missingText: 'La page demandée n’existe pas ou a été déplacée.', backHome: 'Retour à l’accueil', lotTitle: 'Lot n° {n}', unitArea: 'm²', unitPrice: 'DT/m²', opensCopy: 'ouvre la copie institutionnelle locale', step: 'Étape {n}', pageN: 'Page {n}', emptyHint: 'Élargissez la superficie, le prix ou la zone, ou réinitialisez les filtres.'},
  en: {utility: 'Industrial Land Agency · Tunisia', agencyName: 'Industrial Land Agency', breadcrumb: 'Breadcrumb', pagination: 'Results pages', result1: 'result', showing: 'Showing {range}', sort: 'Sort by', sortDefault: 'Default order', sortAreaAsc: 'Area: smallest first', sortAreaDesc: 'Area: largest first', sortPriceAsc: 'Price: lowest first', sortPriceDesc: 'Price: highest first', filtersToggle: 'Filters', display: 'Results display', invalid: 'Some criteria are invalid. Check them or reset the search.', notFoundLot: 'This plot cannot be found in the local copy.', missingText: 'The requested page does not exist or has moved.', backHome: 'Back to home', lotTitle: 'Plot no. {n}', unitArea: 'm²', unitPrice: 'DT/m²', opensCopy: 'opens the local institutional copy', step: 'Step {n}', pageN: 'Page {n}', emptyHint: 'Widen the area, price or zone, or reset the filters.'},
  ar: {utility: 'الوكالة العقارية الصناعية · تونس', agencyName: 'الوكالة العقارية الصناعية', breadcrumb: 'مسار التنقل', pagination: 'صفحات النتائج', result1: 'نتيجة', showing: 'عرض {range}', sort: 'الترتيب حسب', sortDefault: 'الترتيب الافتراضي', sortAreaAsc: 'المساحة تصاعدياً', sortAreaDesc: 'المساحة تنازلياً', sortPriceAsc: 'السعر تصاعدياً', sortPriceDesc: 'السعر تنازلياً', filtersToggle: 'معايير البحث', display: 'طريقة عرض النتائج', invalid: 'بعض المعايير غير صالحة. يرجى التحقق منها أو إعادة ضبط البحث.', notFoundLot: 'هذا المقسم غير موجود في النسخة المحلية.', missingText: 'الصفحة المطلوبة غير موجودة أو تم نقلها.', backHome: 'العودة إلى الرئيسية', lotTitle: 'المقسم عدد {n}', unitArea: 'م²', unitPrice: 'د.ت/م²', opensCopy: 'يفتح النسخة المؤسسية المحلية', step: 'المرحلة {n}', pageN: 'الصفحة {n}', emptyHint: 'وسّع نطاق المساحة أو السعر أو المنطقة، أو أعد ضبط المعايير.'}
};
for (const code of Object.keys(extraText)) Object.assign(text[code], extraText[code]);
/* end-of-translations (tests/test_redesign_translations.cjs reads up to here) */

const LANGS = ['fr', 'en', 'ar'];
const LOCALES = {fr: 'fr-FR', en: 'en-GB', ar: 'ar-TN'};
const GIS_URL = 'http://127.0.0.1:8001/';
const COPY_BASE = 'http://127.0.0.1:8000';
const SORTS = [['', 'sortDefault'], ['superficie_asc', 'sortAreaAsc'], ['superficie_desc', 'sortAreaDesc'], ['prix_asc', 'sortPriceAsc'], ['prix_desc', 'sortPriceDesc']];
const NAV = [['accueil', 'home'], ['terrains', 'land'], ['demarches', 'services'], ['documents', 'documents'], ['agence', 'about'], ['actualites', 'news'], ['contact', 'contact']];
const DIGITS = /^\d{1,32}$/;
// Base tiles exist offline only at these zoom levels (see gis/public/_vendor/tile.openstreetmap.org).
const TILE_ZOOMS = [7, 9, 11];
const AMOUNT = /^\d{1,9}(?:[.,]\d{1,3})?$/;
const mobileQuery = matchMedia('(max-width: 900px)');

let lang = 'fr';
try { const saved = localStorage.getItem('afi-lang'); if (LANGS.includes(saved)) lang = saved; } catch (err) { /* storage unavailable */ }

const state = {q: '', surface: '', price: '', status: '', zone: '', sort: '', page: 1, view: 'list', zones: [], matching: null, map: null, lastQuery: ''};
let rendered = '';
let pendingScroll = false;
let resultRequest = 0;

const $ = selector => document.querySelector(selector);
const main = $('#main'), menu = $('#menu-toggle'), nav = $('#navigation');
const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const t = k => (Object.hasOwn(text[lang], k) ? text[lang][k] : text.fr[k]) ?? k;
const fmt = (k, vars) => t(k).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
const numberFormat = {};
const num = n => (numberFormat[lang] ||= new Intl.NumberFormat(LOCALES[lang])).format(n);
const qty = (n, unit) => n === null || n === undefined ? e(t('noValue')) : e(num(n) + ' ' + t(unit));
const localName = (fr, ar) => lang === 'ar' ? (ar || fr) : fr;
const statusLabel = code => t(code === '4' ? 'auction' : 'confirm');

/* ---------- Routing ---------- */
function parseHash() {
  const raw = location.hash.slice(1);
  const cut = raw.indexOf('?');
  let path = cut < 0 ? raw : raw.slice(0, cut);
  try { path = decodeURIComponent(path); } catch (err) { /* keep raw */ }
  return {path: path || 'accueil', params: new URLSearchParams(cut < 0 ? '' : raw.slice(cut + 1))};
}
const route = () => parseHash().path;

function readFilters(params) {
  const get = key => (params.get(key) || '').trim();
  const amount = key => AMOUNT.test(get(key)) ? get(key).replace(',', '.') : '';
  state.q = get('q').slice(0, 100);
  state.surface = amount('surface_min');
  state.price = amount('prix_max');
  state.status = ['1', '4'].includes(get('statut')) ? get('statut') : '';
  state.zone = DIGITS.test(get('zone_id')) ? get('zone_id') : '';
  state.sort = SORTS.some(([value]) => value === get('tri')) ? get('tri') : '';
  const page = Number.parseInt(get('page'), 10);
  state.page = page >= 1 && page <= 10000 ? page : 1;
  state.view = get('vue') === 'carte' ? 'map' : 'list';
}

function filterQuery() {
  const p = new URLSearchParams();
  for (const [key, value] of [['q', state.q], ['surface_min', state.surface], ['prix_max', state.price], ['statut', state.status], ['zone_id', state.zone], ['tri', state.sort]]) if (value) p.set(key, value);
  if (state.page > 1) p.set('page', String(state.page));
  if (state.view === 'map') p.set('vue', 'carte');
  return p.toString();
}

function apiQuery() {
  return new URLSearchParams({q: state.q, surface_min: state.surface, prix_max: state.price, statut: state.status, zone_id: state.zone, tri: state.sort, page: String(state.page)}).toString();
}

const resultsHref = () => '#terrains' + (state.lastQuery ? '?' + state.lastQuery : '');

function pushFilters() {
  const query = filterQuery();
  const target = '#terrains' + (query ? '?' + query : '');
  if (location.hash === target) { state.lastQuery = query; loadResults(); }
  else location.hash = target;
}

function activeFilterCount() {
  return [state.q, state.surface, state.price, state.status, state.zone].filter(Boolean).length;
}

/* ---------- Shell ---------- */
function setTitle(title) {
  document.title = title ? title + ' · AFI' : 'AFI — ' + t('agencyName');
}

function updateNav(path) {
  const section = path.startsWith('terrain/') ? 'terrains' : path;
  nav.querySelectorAll('a[data-route]').forEach(link => {
    if (link.dataset.route === section) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

function language() {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const select = $('#language');
  select.value = lang;
  select.setAttribute('aria-label', t('language'));
  $('.skip').textContent = t('skip');
  $('.brand').setAttribute('aria-label', 'AFI — ' + t('home'));
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  menu.textContent = t('mobileMenu');
  nav.innerHTML = NAV.map(([r, k]) => `<a href="#${r}" data-route="${r}">${e(t(k))}</a>`).join('') + `<a class="mobile-reserve" href="${GIS_URL}">${e(t('reserve'))}</a>`;
  updateNav(route());
}

const crumbs = items => `<nav class="container breadcrumb" aria-label="${e(t('breadcrumb'))}"><ol><li><a href="#accueil">${e(t('home'))}</a></li>${items.map(([label, href]) => href ? `<li><a href="${e(href)}">${e(label)}</a></li>` : `<li aria-current="page">${e(label)}</li>`).join('')}</ol></nav>`;
const heading = (title, body = '') => `<div class="page-head"><h1>${e(title)}</h1>${body ? `<p>${e(body)}</p>` : ''}</div>`;
const copyLink = path => COPY_BASE + path;
const externalHint = label => `<span class="sr-only"> : ${e(label)} (${e(t('opensCopy'))})</span><span aria-hidden="true"> ↗</span>`;

const externalMark = () => `<span class="sr-only"> (${e(t('opensCopy'))})</span><span aria-hidden="true"> ↗</span>`;

function card(title, body, href, external = false) {
  return `<article class="card card-link"><h3><a href="${e(href)}">${e(title)}${external ? externalMark() : ''}</a></h3><p>${e(body)}</p><span class="card-cta" aria-hidden="true">${e(t('view'))} ${lang === 'ar' ? '←' : '→'}</span></article>`;
}

/* ---------- Pages ---------- */
function home() {
  return window.storyMarkup(lang) + `<section class="section" aria-labelledby="help-title"><div class="container"><h2 id="help-title" tabindex="-1">${e(t('help'))}</h2><div class="actions"><a class="button" href="${GIS_URL}">${e(t('reserve'))}</a><a class="button secondary" href="#terrains">${e(t('find'))}</a></div><div class="grid mt-lg">${card(t('explore'), t('exploreText'), '#terrains')}${card(t('prepare'), t('prepareText'), '#demarches')}${card(t('resources'), t('resourcesText'), '#documents')}</div></div></section><section class="section muted"><div class="container section-head"><div><h2>${e(t('agencyTitle'))}</h2><p>${e(t('agencyText'))}</p></div><a class="button secondary" href="#agence">${e(t('about'))}</a></div></section>`;
}

function zoneOptions() {
  return state.zones.slice().sort((a, b) => localName(a.nom, a.nom_ar).localeCompare(localName(b.nom, b.nom_ar), LOCALES[lang]))
    .map(z => `<option value="${e(z.id)}" ${state.zone === z.id ? 'selected' : ''}>${e(localName(z.nom, z.nom_ar))}</option>`).join('');
}

function listing() {
  const count = activeFilterCount();
  return `${crumbs([[t('land')]])}<div class="container">${heading(t('search'), t('searchIntro'))}<p class="information">${e(t('snapshot'))}</p><div class="workspace"><div class="filter-panel"><button type="button" class="button secondary filter-toggle" id="filter-toggle" aria-expanded="false" aria-controls="filter-form"><span>${e(t('filtersToggle'))}</span><span class="filter-count" id="filter-count" ${count ? '' : 'hidden'}>${count}</span></button><form class="filter collapsed" id="filter-form" role="search" aria-labelledby="filter-title"><h2 id="filter-title">${e(t('filters'))}</h2><label class="field">${e(t('region'))}<input name="q" type="search" maxlength="100" autocomplete="off" value="${e(state.q)}"></label><label class="field">${e(t('surface'))}<input name="surface" type="number" min="0" step="any" inputmode="decimal" value="${e(state.surface)}"></label><label class="field">${e(t('priceMax'))}<input name="price" type="number" min="0" step="any" inputmode="decimal" value="${e(state.price)}"></label><label class="field">${e(t('status'))}<select name="status"><option value="">${e(t('all'))}</option><option value="1" ${state.status === '1' ? 'selected' : ''}>${e(t('confirm'))}</option><option value="4" ${state.status === '4' ? 'selected' : ''}>${e(t('auction'))}</option></select></label><label class="field">${e(t('zone'))}<select name="zone"><option value="">${e(t('allZones'))}</option>${zoneOptions()}</select></label><button class="button" type="submit">${e(t('apply'))}</button><button class="button text" type="button" id="reset-filters">${e(t('reset'))}</button></form></div><div class="results-col"><div class="result-head"><div><p id="result-count" class="result-count" tabindex="-1" aria-live="polite">${e(t('loading'))}</p><p id="result-range" class="meta"></p></div><div class="result-tools"><label class="sort">${e(t('sort'))}<select id="sort">${SORTS.map(([value, key]) => `<option value="${value}" ${state.sort === value ? 'selected' : ''}>${e(t(key))}</option>`).join('')}</select></label><div class="switch" role="group" aria-label="${e(t('display'))}"><button type="button" data-view="list" aria-pressed="${state.view === 'list'}">${e(t('list'))}</button><button type="button" data-view="map" aria-pressed="${state.view === 'map'}">${e(t('map'))}</button></div></div></div><div id="list-panel" ${state.view === 'map' ? 'hidden' : ''}><div id="results" class="list"></div><nav id="pagination" class="pagination" aria-label="${e(t('pagination'))}"></nav></div><div id="map-panel" ${state.view === 'list' ? 'hidden' : ''}><div id="map" class="map" role="region" aria-label="${e(t('map'))}"></div><p class="map-note">${e(t('mapHint'))}</p><button type="button" class="button text" id="map-list-link">${e(t('list'))}</button></div></div></div></div>`;
}

function syncForm() {
  const form = $('#filter-form');
  if (!form) return;
  form.elements.q.value = state.q;
  form.elements.surface.value = state.surface;
  form.elements.price.value = state.price;
  form.elements.status.value = state.status;
  form.elements.zone.value = state.zone;
  $('#sort').value = state.sort;
  const count = activeFilterCount(), badge = $('#filter-count');
  badge.textContent = String(count);
  badge.hidden = !count;
}

function applyView() {
  const list = $('#list-panel'), map = $('#map-panel');
  if (!list || !map) return;
  list.hidden = state.view === 'map';
  map.hidden = state.view !== 'map';
  document.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === state.view)));
  if (state.view !== 'map' && state.map) { state.map.remove(); state.map = null; }
}

function setFilterPanel(open) {
  const toggle = $('#filter-toggle'), form = $('#filter-form');
  if (!toggle || !form) return;
  toggle.setAttribute('aria-expanded', String(open));
  form.classList.toggle('collapsed', !open);
}

async function api(path) {
  const response = await fetch(path, {headers: {Accept: 'application/json'}, credentials: 'same-origin', cache: 'no-store'});
  if (!response.ok) { const err = new Error('HTTP ' + response.status); err.status = response.status; throw err; }
  return response.json();
}

async function ensureZones() {
  if (state.zones.length) return;
  try { state.zones = (await api('/api/zones')).elements; } catch (err) { /* the list still works without zone names */ }
}

function lotCard(x) {
  const title = fmt('lotTitle', {n: x.numero});
  return `<article class="card lot"><div class="lot-main"><span class="badge badge-${x.code_statut === '4' ? 'auction' : 'confirm'}">${e(statusLabel(x.code_statut))}</span><h3><a class="lot-link" href="#terrain/${encodeURIComponent(x.id)}">${e(title)}</a></h3><p class="lot-place">${e(localName(x.zone, x.zone_ar))} · ${e(localName(x.gouvernorat, x.gouvernorat_ar))}</p><dl class="lot-facts"><div><dt>${e(t('area'))}</dt><dd>${qty(x.superficie_m2, 'unitArea')}</dd></div><div><dt>${e(t('price'))}</dt><dd>${qty(x.prix_dt_m2, 'unitPrice')}</dd></div></dl></div><div class="lot-action" aria-hidden="true"><span class="button secondary">${e(t('details'))}</span></div></article>`;
}

function pagination(page, pages) {
  if (pages <= 1) return '';
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter(n => n >= 1 && n <= pages).sort((a, b) => a - b);
  let previous = 0;
  const numbers = shown.map(n => {
    const gap = n - previous > 1 ? '<span class="ellipsis" aria-hidden="true">…</span>' : '';
    previous = n;
    return gap + (n === page ? `<span class="current" aria-current="page">${n}</span>` : `<button type="button" data-page="${n}" aria-label="${e(fmt('pageN', {n}))}">${n}</button>`);
  }).join('');
  return `<button type="button" class="step-button" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>${e(t('previous'))}</button><span class="pages">${numbers}</span><button type="button" class="step-button" data-page="${page + 1}" ${page >= pages ? 'disabled' : ''}>${e(t('next'))}</button>`;
}

function countLabel(total) {
  const plural = new Intl.PluralRules(LOCALES[lang]).select(total);
  return num(total) + ' ' + t(plural === 'one' ? 'result1' : 'results');
}

async function loadResults() {
  const requestId = ++resultRequest;
  const count = $('#result-count'), list = $('#results'), range = $('#result-range');
  if (!count || !list) return;
  const scroll = pendingScroll;
  pendingScroll = false;
  list.setAttribute('aria-busy', 'true');
  list.classList.add('is-loading');
  count.textContent = t('loading');
  range.textContent = '';
  if (!list.children.length) list.innerHTML = '<div class="card skeleton" aria-hidden="true"></div>'.repeat(3);
  try {
    const d = await api('/api/terrains?' + apiQuery());
    if (requestId !== resultRequest || !list.isConnected) return;
    if (d.total && d.page > d.pages) {
      // Stale link past the last page: show the last page instead of an empty one.
      state.page = d.pages;
      state.lastQuery = filterQuery();
      history.replaceState(null, '', resultsHref());
      return loadResults();
    }
    state.matching = d.zone_ids;
    count.textContent = countLabel(d.total);
    range.textContent = d.total ? fmt('showing', {range: '⁦' + num((d.page - 1) * d.par_page + 1) + '–' + num(Math.min(d.page * d.par_page, d.total)) + '⁩'}) : '';
    list.innerHTML = d.elements.length ? d.elements.map(lotCard).join('') : `<div class="empty"><p>${e(t('empty'))}</p><p class="meta">${e(t('emptyHint'))}</p><button type="button" class="button secondary" data-reset-filters>${e(t('reset'))}</button></div>`;
    $('#pagination').innerHTML = pagination(d.page, d.pages);
    if (state.view === 'map') showMap();
    if (scroll) { $('.result-head').scrollIntoView({block: 'start'}); count.focus({preventScroll: true}); }
  } catch (err) {
    if (requestId !== resultRequest || !list.isConnected) return;
    const invalid = err.status === 400;
    count.textContent = '';
    $('#pagination').innerHTML = '';
    list.innerHTML = `<div class="empty" role="alert"><p>${e(t(invalid ? 'invalid' : 'error'))}</p><button type="button" class="button secondary" ${invalid ? 'data-reset-filters' : 'id="retry"'}>${e(t(invalid ? 'reset' : 'retry'))}</button></div>`;
  } finally {
    if (requestId === resultRequest) { list.removeAttribute('aria-busy'); list.classList.remove('is-loading'); }
  }
}

function showMap(id = 'map', zoneId = '') {
  const el = document.getElementById(id);
  if (!el) return;
  if (typeof L === 'undefined') { el.innerHTML = `<p class="empty">${e(t('mapMissing'))}</p>`; return; }
  if (state.map) state.map.remove();
  const map = L.map(el, {zoomAnimation: false, fadeAnimation: false, markerZoomAnimation: false, scrollWheelZoom: false}).setView([34.3, 9.4], 7);
  state.map = map;
  // Wheel zoom only after the user engages with the map, so page scrolling is never hijacked.
  map.on('focus click', () => map.scrollWheelZoom.enable());
  map.on('blur', () => map.scrollWheelZoom.disable());
  L.tileLayer('/gis-assets/_vendor/tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 18, attribution: '© OpenStreetMap contributors'}).addTo(map);
  const zones = zoneId ? state.zones.filter(z => z.id === zoneId) : state.zones.filter(z => state.matching === null || state.matching.includes(z.id));
  const points = [];
  for (const z of zones) {
    if (z.latitude === null || z.longitude === null) continue;
    points.push([z.latitude, z.longitude]);
    const marker = L.marker([z.latitude, z.longitude], {title: localName(z.nom, z.nom_ar), alt: localName(z.nom, z.nom_ar)}).addTo(map);
    const wrap = document.createElement('div'), strong = document.createElement('strong'), place = document.createElement('small');
    wrap.className = 'map-popup';
    strong.textContent = localName(z.nom, z.nom_ar);
    place.textContent = localName(z.gouvernorat, z.gouvernorat_ar);
    wrap.append(strong, place);
    if (!zoneId) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button small';
      button.textContent = t('chooseZone');
      button.addEventListener('click', () => { state.zone = z.id; state.page = 1; state.view = 'list'; pushFilters(); });
      wrap.append(button);
    }
    marker.bindPopup(wrap);
  }
  map.invalidateSize();
  if (zoneId && points[0]) map.setView(points[0], 12);
  else if (points.length) {
    // Fit the markers, but snap to a zoom level whose tiles were captured so the map never renders blank.
    const bounds = L.latLngBounds(points);
    const fit = points.length > 1 ? map.getBoundsZoom(bounds, false, L.point(48, 48)) : 9;
    map.setView(bounds.getCenter(), [...TILE_ZOOMS].reverse().find(z => z <= fit) ?? TILE_ZOOMS[0], {animate: false});
  }
  setTimeout(() => { if (state.map === map) map.invalidateSize(); }, 100);
}

async function detail(id) {
  const back = resultsHref();
  const trail = [[t('land'), back], [t('detailTitle')]];
  if (!DIGITS.test(id)) { main.innerHTML = notFound(); setTitle(t('missing')); return; }
  main.innerHTML = crumbs(trail) + `<div class="container page-end"><p class="meta">${e(t('loading'))}</p></div>`;
  setTitle(t('detailTitle'));
  let x;
  try {
    x = (await api('/api/terrain/' + encodeURIComponent(id))).element;
  } catch (err) {
    if (route() !== 'terrain/' + id) return;
    const missing = err.status === 404;
    main.innerHTML = crumbs(trail) + `<div class="container page-end"><div class="empty" role="alert"><p>${e(t(missing ? 'notFoundLot' : 'error'))}</p><div class="actions">${missing ? '' : `<button type="button" class="button" id="retry-detail">${e(t('retry'))}</button>`}<a class="button secondary" href="${e(back)}">${e(t('back'))}</a></div></div></div>`;
    setTitle(t(missing ? 'missing' : 'detailTitle'));
    return;
  }
  if (route() !== 'terrain/' + id) return;
  const title = fmt('lotTitle', {n: x.numero});
  setTitle(title);
  main.innerHTML = crumbs([[t('land'), back], [title]]) + `<div class="container"><a class="back-link" href="${e(back)}">${e(t('back'))}</a>${heading(title, localName(x.zone, x.zone_ar) + ' · ' + localName(x.gouvernorat, x.gouvernorat_ar))}<p class="information">${e(t('snapshot'))}</p><div class="layout"><div class="stack"><div class="card"><h2>${e(t('detailTitle'))}</h2><dl class="facts"><div class="fact"><dt>${e(t('area'))}</dt><dd>${qty(x.superficie_m2, 'unitArea')}</dd></div><div class="fact"><dt>${e(t('price'))}</dt><dd>${qty(x.prix_dt_m2, 'unitPrice')}</dd></div><div class="fact"><dt>${e(t('status'))}</dt><dd><span class="badge badge-${x.code_statut === '4' ? 'auction' : 'confirm'}">${e(statusLabel(x.code_statut))}</span></dd></div><div class="fact"><dt>${e(t('zone'))}</dt><dd>${e(localName(x.zone, x.zone_ar))}</dd></div></dl></div><div class="card"><h2>${e(t('detailMap'))}</h2><div id="detail-map" class="map" role="region" aria-label="${e(t('detailMap'))}"></div><p class="map-note">${e(t('mapCaption'))}</p><p id="geometry-state" class="meta" aria-live="polite"></p></div></div><aside class="card stack aside-card"><h2>${e(t('interest'))}</h2><p>${e(t('interestText'))}</p><a class="button" href="#demarches">${e(t('learn'))}</a><a class="button secondary" href="#contact">${e(t('contact'))}</a></aside></div></div>`;
  showMap('detail-map', x.zone_id);
  try {
    const g = await api('/api/geometrie/' + encodeURIComponent(x.zone_id));
    if (route() !== 'terrain/' + id) return;
    if (g.etat === 'disponible' && state.map && typeof L !== 'undefined') {
      const layer = L.geoJSON(g.geojson, {style: {color: '#0b4965', weight: 1, fillOpacity: .15}}).addTo(state.map);
      if (layer.getLayers().length) state.map.fitBounds(layer.getBounds(), {animate: false});
    } else $('#geometry-state').textContent = t(g.etat === 'vide' ? 'geometryEmpty' : 'geometryMissing');
  } catch (err) {
    const note = $('#geometry-state');
    if (note) note.textContent = t('geometryMissing');
  }
}

function notFound() {
  return crumbs([[t('missing')]]) + `<div class="container page-end"><div class="empty-state"><p class="big" aria-hidden="true">404</p><h1>${e(t('missing'))}</h1><p>${e(t('missingText'))}</p><div class="actions"><a class="button" href="#accueil">${e(t('backHome'))}</a><a class="button secondary" href="#terrains">${e(t('find'))}</a></div></div></div>`;
}

const doc = (title, path) => `<div class="document"><div><strong>${e(title)}</strong><p class="meta">${e(t('copyHint'))}</p></div><a class="doc-link" href="${e(copyLink(path))}">${e(t('openCopy'))}${externalHint(title)}</a></div>`;

function simple(key) {
  let title, intro = '', body;
  if (key === 'demarches') {
    title = t('serviceTitle'); intro = t('serviceText');
    const step = (n, heading, textKey, link) => `<li class="card step"><span class="step-number" aria-hidden="true">${n}</span><div><h2><span class="sr-only">${e(fmt('step', {n}))} : </span>${e(t(heading))}</h2><p>${e(t(textKey))}</p>${link || ''}</div></li>`;
    body = `<div class="layout page-end"><ol class="steps">${step(1, 'step1', 'step1Text', `<a href="#terrains">${e(t('find'))}</a>`)}${step(2, 'step2', 'step2Text', `<a href="#contact">${e(t('contact'))}</a>`)}${step(3, 'step3', 'step3Text', `<a href="#documents">${e(t('documents'))}</a>`)}</ol><aside class="card stack aside-card"><h2>${e(t('contact'))}</h2><p>${e(t('contactNote'))}</p><a class="button secondary" href="#contact">${e(t('contact'))}</a></aside></div>`;
  } else if (key === 'documents') {
    title = t('docsTitle');
    body = `<div class="card page-end-margin"><p>${e(t('docsIntro'))}</p>${doc(t('docs1'), '/fr/documents/')}${doc(t('docs2'), '/fr/docs/')}${doc(t('docs3'), '/fr/cadre-juridique/')}</div>`;
  } else if (key === 'contact') {
    title = t('contactTitle');
    body = `<div class="grid page-end"><div class="card stack"><h2>${e(t('contact'))}</h2><p>${e(t('contactText'))}</p><a class="doc-link" href="${e(copyLink('/fr/contact/'))}">${e(t('openCopy'))}${externalHint(t('contactTitle'))}</a></div><div class="card stack"><h2>${e(t('services'))}</h2><p>${e(t('contactNote'))}</p><a href="#demarches">${e(t('learn'))}</a></div></div>`;
  } else if (key === 'actualites') {
    title = t('news');
    body = `<div class="card stack page-end-margin"><p>${e(t('newsText'))}</p><a class="doc-link" href="${e(copyLink('/fr/actualites/'))}">${e(t('openCopy'))}${externalHint(t('news'))}</a></div>`;
  } else if (key === 'agence') {
    title = t('agencyTitle'); intro = t('agencyText');
    body = `<div class="grid page-end">${card(t('mission'), t('agencyText'), copyLink('/fr/lagence/'), true)}${card(t('activity'), t('agencyText'), copyLink('/fr/lactivite-de-lagence-fonciere-industrielle/'), true)}${card(t('contact'), t('contactText'), '#contact')}</div>`;
  } else {
    return {title: t('missing'), html: notFound()};
  }
  return {title, html: crumbs([[title]]) + `<div class="container">${heading(title, intro)}${body}</div>`};
}

/* ---------- Rendering ---------- */
async function render({focus = true} = {}) {
  window.destroyStory();
  if (state.map) { state.map.remove(); state.map = null; }
  const key = route();
  rendered = key;
  closeMenu();
  updateNav(key);
  if (key === 'accueil') {
    main.innerHTML = home();
    setTitle('');
    window.initStory(lang);
  } else if (key === 'terrains') {
    await ensureZones();
    if (route() !== key) return;
    main.innerHTML = listing();
    setTitle(t('land'));
    loadResults();
  } else if (key.startsWith('terrain/')) {
    await ensureZones();
    if (route() !== key) return;
    if (focus) window.scrollTo(0, 0);
    await detail(key.slice(8));
  } else {
    const page = simple(key);
    main.innerHTML = page.html;
    setTitle(page.title);
  }
  if (focus && route() === key) { main.focus({preventScroll: true}); window.scrollTo(0, 0); }
}

function navigate() {
  const {path, params} = parseHash();
  if (path === 'carte') { history.replaceState(null, '', '#terrains?vue=carte'); return navigate(); }
  if (path === 'terrains') {
    readFilters(params);
    state.lastQuery = filterQuery();
    if (rendered === 'terrains' && $('#filter-form')) { syncForm(); applyView(); loadResults(); return; }
  }
  render();
}

function resetFilters() {
  Object.assign(state, {q: '', surface: '', price: '', status: '', zone: '', page: 1});
  pushFilters();
}

/* ---------- Events ---------- */
$('#language').addEventListener('change', event => {
  if (!LANGS.includes(event.target.value)) return;
  lang = event.target.value;
  try { localStorage.setItem('afi-lang', lang); } catch (err) { /* storage unavailable */ }
  language();
  render({focus: false});
});

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
});

// The skip link must not change the hash: the hash is the router.
$('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});

main.addEventListener('submit', event => {
  if (event.target.id !== 'filter-form') return;
  event.preventDefault();
  const f = new FormData(event.target);
  state.q = String(f.get('q') || '').trim().slice(0, 100);
  state.surface = String(f.get('surface') || '');
  state.price = String(f.get('price') || '');
  state.status = String(f.get('status') || '');
  state.zone = String(f.get('zone') || '');
  state.page = 1;
  if (mobileQuery.matches) { setFilterPanel(false); pendingScroll = true; }
  pushFilters();
});

main.addEventListener('change', event => {
  if (event.target.id !== 'sort') return;
  state.sort = event.target.value;
  state.page = 1;
  pushFilters();
});

main.addEventListener('click', event => {
  const target = event.target;
  const page = target.closest('[data-page]');
  if (page && !page.disabled) { state.page = Number(page.dataset.page); pendingScroll = true; pushFilters(); return; }
  const view = target.closest('[data-view]');
  if (view) { if (state.view !== view.dataset.view) { state.view = view.dataset.view; pushFilters(); } return; }
  if (target.closest('#map-list-link')) { state.view = 'list'; pushFilters(); return; }
  if (target.closest('#filter-toggle')) { setFilterPanel($('#filter-toggle').getAttribute('aria-expanded') !== 'true'); return; }
  if (target.closest('#reset-filters, [data-reset-filters]')) { resetFilters(); return; }
  if (target.closest('#retry')) { loadResults(); return; }
  if (target.closest('#retry-detail')) render();
});

window.addEventListener('hashchange', navigate);
language();
navigate();
