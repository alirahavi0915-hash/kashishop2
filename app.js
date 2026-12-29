/* ============================================================
   کاشی‌سرا — تنظیمات فروشگاه و موجودی
   برای تغییر شماره تماس یا موجودی فقط همین فایل را ویرایش کنید
   (متن‌های ثابت در index.html هستند).

   هر ردیف موجودی = برند + ابعاد + سطح + متراژ هر کارتن.
   تعداد در متر مربع، تعداد در کارتن و کارتن لازم برای ۱۰ متر
   خودکار از همین عددها حساب می‌شود.
   ============================================================ */

/* اطلاعات فروشگاه (شماره، آدرس، ساعت کاری، آدرس سایت) در shop.js است. */

/* برندهای موجود در فروشگاه */
const BRANDS = [
  { id: 'firouzeh', label: 'فیروزه' },
  { id: 'negar',    label: 'نگار' },
  { id: 'zohreh',   label: 'زهره' },
  { id: 'pars',     label: 'پارس' },
  { id: 'swt',      label: 'SWT' },
  { id: 'paranda',  label: 'پراندا' },
  { id: 'besli',    label: 'بسلی' }
];

/* سطح‌ها. desc در صفحه‌ی جزئیات محصول می‌آید و کارت‌های راهنمای سطح
   از where و points ساخته می‌شوند. */
const FINISHES = [
  {
    id: 'matte', label: 'مات', where: 'کف و فضای پرتردد',
    desc: 'لعاب مات نور را بازتاب نمی‌دهد؛ روی کف اصطکاک دارد و خط و خش را کمتر نشان می‌دهد.',
    points: [
      'مناسب کف پذیرایی، راهرو و فضای پرتردد',
      'لک و اثر انگشت کمتر دیده می‌شود',
      'با بندکشی همرنگ، لعاب یکدست دیده می‌شود'
    ]
  },
  {
    id: 'gloss', label: 'براق', where: 'دیوار و فضای خشک',
    desc: 'لعاب براق فضا را روشن‌تر و بزرگ‌تر نشان می‌دهد؛ برای کف فضای خشک مناسب است، نه حمام و تراس.',
    points: [
      'فضای کم‌نور را روشن‌تر نشان می‌دهد',
      'برای دیوار و کف فضای خشک',
      'روی کف فضای پرتردد، بعد از مدتی پر از خط و خش می‌شود'
    ]
  },
  {
    id: 'nano',  label: 'نانوپولیش', where: 'کف لوکس و لابی',
    desc: 'لعاب صیقلی با پوشش نانو: براقیت ملایم‌تر از براق، جذب آب و لک کم، و تمیز کردن آسان.',
    points: [
      'براقیت ملایم، بدون بازتاب تند براق',
      'تمیز کردن و نگهداری آسان‌تر',
      'مناسب کف پذیرایی، لابی و فضای لوکس'
    ]
  }
];

/* موجودی فروشگاه — متراژ بر حسب متر مربع برای هر کارتن.
   pcs: اگر تعداد در کارتن را می‌دانی مستقیم بنویس، وگرنه خودکار حساب می‌شود. */
const INVENTORY = [
  { brand: 'firouzeh', w: 20,  h: 120, finish: 'matte', carton: 1.38, model: 'MAGNUM', modelFa: 'مگنوم', image: 'images/firouzeh-20x120-matte.jpg',
    images: [
      'images/firouzeh-20x120-matte.jpg',
      'images/firouzeh-20x120-matte-2.jpg',
      'images/firouzeh-20x120-matte-3.jpg',
      'images/firouzeh-20x120-matte-4.jpg',
      'images/firouzeh-20x120-matte-5.jpg',
      'images/firouzeh-20x120-matte-6.jpg'
    ] },
  { brand: 'firouzeh', w: 120, h: 40,  finish: 'matte', carton: 1.44, model: 'ARENA', modelFa: 'آرنا', image: 'images/firouzeh-120x40-matte.jpg',
    images: [
      'images/firouzeh-120x40-matte.jpg',
      'images/firouzeh-120x40-matte-2.jpg',
      'images/firouzeh-120x40-matte-3.jpg',
      'images/firouzeh-120x40-matte-4.jpg',
      'images/firouzeh-120x40-matte-5.jpg',
      'images/firouzeh-120x40-matte-6.jpg',
      'images/firouzeh-120x40-matte-7.jpg'
    ] },
  { brand: 'firouzeh', w: 120, h: 60,  finish: 'matte', carton: 1.44, model: 'CLAY', modelFa: 'کلای', image: 'images/firouzeh-120x60-matte.jpg' },
  { brand: 'firouzeh', w: 75,  h: 75,  finish: 'matte', carton: 1.64, pcs: 3, model: 'DAKOTA', modelFa: 'داکوتا', image: 'images/firouzeh-75x75-matte.png' },
  { brand: 'firouzeh', w: 75,  h: 75,  finish: 'gloss', carton: 1.68 },
  { brand: 'zohreh',   w: 120, h: 60,  finish: 'nano',  carton: 1.44 },
  { brand: 'zohreh',   w: 80,  h: 80,  finish: 'nano',  carton: 1.92 },
  { brand: 'swt',      w: 80,  h: 80,  finish: 'matte', carton: 1.92 },
  { brand: 'besli',    w: 120, h: 60,  finish: 'nano',  carton: 2.16 }
];

/* طرح‌های کارخانه‌ی فیروزه (designs.js) — همه به‌جز ۶۰×۶۰ و ۸۰×۱۲۰.
   متراژ کارتن پیش‌فرض است تا فروشگاه خودش اصلاح کند. */
const DEFAULT_CARTON = {
  '30x30': 1.53,
  '20x120': 1.38,
  '120x40': 1.44,
  '120x60': 1.44,
  '75x75': 1.64,
  '100x100': 2,
  '120x120': 1.44,
  '100x200': 2
};

const OWN_ROWS = INVENTORY.length;

/* کارخانه ابعاد را گاهی برعکس فروشگاه می‌نویسد (۶۰×۱۲۰ به‌جای ۱۲۰×۶۰)،
   تا یک طرح دو بار اضافه نشود. */
const ORIENT = {
  '60x120': [120, 60],
  '40x120': [120, 40]
};

DESIGNS.forEach(([w, h, modelFa, model, colour, finish, file]) => {
  const [ow, oh] = ORIENT[w + 'x' + h] || [w, h];

  const exists = INVENTORY.slice(0, OWN_ROWS).some(
    (it) => it.brand === 'firouzeh' && it.w === ow && it.h === oh && it.modelFa === modelFa
  );
  if (exists) return;

  INVENTORY.push({
    brand: 'firouzeh', w: ow, h: oh, finish, colour, model, modelFa,
    carton: DEFAULT_CARTON[ow + 'x' + oh] || 1.44,
    image: /^(https?:|images\/)/.test(file) ? file : DESIGN_BASE + file
  });
});

/* طرح‌های برند پارس (pars-designs.js) — هر محصول برای هر ابعاد و لعابش */
if (typeof PARS_PRODUCTS !== 'undefined') {
  PARS_PRODUCTS.forEach((p) => {
    const faces = p.faces.map((f) => encodeURI(PARS_BASE + f));

    p.sizes.forEach((sz) => {
      const [w, h] = sz.split('x').map(Number);

      p.finishes.forEach((finish) => {
        INVENTORY.push({
          brand: 'pars', w, h, finish,
          colour: p.colour || '',
          model: p.model, modelFa: p.modelFa,
          carton: DEFAULT_CARTON[sz] || 2,
          image: faces[0],
          images: faces
        });
      });
    });
  });
}

/* طرح‌های زهره و SWT (more-designs.js) */
if (typeof MORE_PRODUCTS !== 'undefined') {
  MORE_PRODUCTS.forEach((p) => {
    const faces = p.faces.map((f) => encodeURI(f));

    p.sizes.forEach((sz) => {
      const [w, h] = sz.split('x').map(Number);

      p.finishes.forEach((finish) => {
        INVENTORY.push({
          brand: p.brand, w, h, finish,
          colour: p.colour || '',
          model: p.model, modelFa: p.modelFa,
          carton: DEFAULT_CARTON[sz] || 2,
          image: faces[0],
          images: faces
        });
      });
    });
  });
}

/* طرح‌های نگار (negar-designs.js) */
if (typeof NEGAR_PRODUCTS !== 'undefined') {
  NEGAR_PRODUCTS.forEach((p) => {
    p.sizes.forEach((sz) => {
      const [w, h] = sz.split('x').map(Number);

      p.finishes.forEach((finish) => {
        INVENTORY.push({
          brand: 'negar', w, h, finish,
          colour: p.colour || '',
          model: p.model, modelFa: p.modelFa,
          carton: DEFAULT_CARTON[sz] || 1.44,
          image: p.faces[0],
          images: p.faces
        });
      });
    });
  });
}

/* طرح‌های پراندا (paranda-designs.js) */
if (typeof PRANDA_PRODUCTS !== 'undefined') {
  PRANDA_PRODUCTS.forEach((p) => {
    p.sizes.forEach((sz) => {
      const [w, h] = sz.split('x').map(Number);

      p.finishes.forEach((finish) => {
        INVENTORY.push({
          brand: 'paranda', w, h, finish,
          colour: p.colour || '',
          model: p.model, modelFa: p.modelFa,
          carton: 2.16,
          image: p.faces[0],
          images: p.faces
        });
      });
    });
  });
}

/* ترتیب نمایش ابعاد در جدول */
const SIZE_ORDER = ['30x30', '20x120', '120x40', '120x60', '75x75', '80x80', '100x100', '120x120', '100x200'];

/* ---------- helpers ---------- */
const faNum = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const faDec = (n) =>
  n.toLocaleString('fa-IR', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const waHref = (text) =>
  'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(text);

/* آدرس سایت برای canonical و Open Graph؛ اگر در shop.js خالی باشد
   از آدرس خود همین صفحه استفاده می‌شود. */
const siteUrl = () => SHOP.siteUrl || (location.origin + '/');

const BRAND_LABEL = Object.fromEntries(BRANDS.map((b) => [b.id, b.label]));
const FINISH_LABEL = Object.fromEntries(FINISHES.map((f) => [f.id, f.label]));
const FINISH_DESC = Object.fromEntries(FINISHES.map((f) => [f.id, f.desc]));

const sizeLabel = (it) => faDec(it.w) + '×' + faDec(it.h);

/* ---------- derive products from inventory ---------- */
const ITEMS = INVENTORY.map((it, i) => {
  const area = (it.w * it.h) / 10000;            // متر مربع یک کاشی
  const perM2 = 1 / area;                        // تعداد کاشی در متر مربع
  const pcs = it.pcs || Math.round(it.carton / area);
  return {
    ...it,
    id: it.brand + '-' + it.w + '-' + it.h + '-' + it.finish + '-' + i,
    area,
    perM2,
    pcs
  };
});

/* پیشنهاد کاربرد بر اساس ابعاد و سطح — راهنمای عمومی است، نه مشخصات فنی */
function usageOf(it) {
  const big = Math.max(it.w, it.h);
  const small = Math.min(it.w, it.h);
  if (big >= 200) return 'دیواره‌ی شاخص، کانتر و فضای بزرگ';
  if (small >= 100) return 'پذیرایی و لابی بزرگ';
  if (small >= 75) return 'پذیرایی، نشیمن و فضای عمومی';
  return 'کف پذیرایی، راهرو و فضای عمومی';
}

/* نام طرح با رنگش، تا دو طرح هم‌نام قاطی نشوند */
function designName(it) {
  if (!it.modelFa) return '';
  const name = it.modelFa;
  const colour = it.colour || '';
  const flat = (s) => s.replace(/\u200c/g, ' ');
  return colour && !flat(name).includes(flat(colour)) ? name + ' ' + colour : name;
}

/* نام کامل محصول: برند + نام طرح + ابعاد و لعاب */
function titleOf(it) {
  const name = designName(it);
  return BRAND_LABEL[it.brand] + (name ? ' ' + name : '') +
    ' — ' + sizeLabel(it) + ' ' + FINISH_LABEL[it.finish];
}

/* ---------- state & elements ---------- */
const grid = document.getElementById('products-grid');
const brandFilters = document.getElementById('brand-filters');
const finishFilters = document.getElementById('finish-filters');
const inventoryNote = document.getElementById('inventory-note');
const sizesBody = document.getElementById('sizes-body');
const brandPage = document.getElementById('brand-page');
const brandTitle = document.getElementById('brand-title');
const brandNote = document.getElementById('brand-note');
const brandWa = document.getElementById('brand-wa');
const productsHead = document.getElementById('products-head');
const brandsNav = document.getElementById('brands-nav');

let activeFinish = 'all';
let activeSize = 'all';

/* آدرس صفحه‌ی هر برند: #/brand/firouzeh */
function routeBrand() {
  const m = location.hash.match(/^#\/brand\/([a-z]+)$/);
  return m && BRAND_LABEL[m[1]] ? m[1] : null;
}

/* ---------- card media ---------- */
/* اگر عکس محصول در images/ با همین نام باشد، روی جای کاشی می‌نشیند؛
   وگرنه همان کاشی گرافیکی می‌ماند. */
function photoPath(it) {
  return it.image || ('images/' + it.brand + '-' + it.w + 'x' + it.h + '-' + it.finish + '.jpg');
}

/* همه‌ی عکس‌های یک محصول: فیس‌های مختلف همان مدل، از سایت کارخانه */
function photosOf(it) {
  return it.images && it.images.length ? it.images : [photoPath(it)];
}

/* نام مدل روی عکس: «مگنوم — ۲۰×۱۲۰ مات • عکس ۲ از ۶» */
function photoName(it) {
  const name = designName(it) || it.model;
  return (name ? name + ' — ' : '') + sizeLabel(it) + ' ' + FINISH_LABEL[it.finish];
}

function photoCaption(it, i) {
  const photos = photosOf(it);
  return photoName(it) + ' • عکس ' + faNum(i + 1) + ' از ' + faNum(photos.length);
}

/* نوار عکس‌های کوچک پایین پنجره‌ی جزئیات؛ عکس اصلی را عوض می‌کند */
function thumbsHTML(it) {
  const photos = photosOf(it);
  if (photos.length < 2) return '';

  return (
    '<div class="gallery__thumbs">' +
      photos.map((src, i) =>
        '<button class="gallery__thumb" data-photo="' + src + '" data-index="' + i + '"' +
          (i === 0 ? ' aria-current="true"' : '') +
          ' aria-label="' + photoCaption(it, i) + '">' +
          '<img src="' + src + '" alt="" loading="lazy">' +
          '<span class="gallery__num">' + faNum(i + 1) + '</span>' +
        '</button>'
      ).join('') +
    '</div>'
  );
}

function swatchHTML(it) {
  const orient = it.w > it.h ? 'is-wide' : it.h > it.w ? 'is-tall' : 'is-square';
  const tone = it.tone ? ' swatch--tone-' + it.tone : '';
  return (
    '<div class="swatch swatch--' + it.finish + tone + '">' +
      '<span class="swatch__tile ' + orient + '" style="aspect-ratio:' + it.w + '/' + it.h + '">' +
        '<span class="swatch__size">' + sizeLabel(it) + '</span>' +
      '</span>' +
      '<img class="swatch__photo" src="' + photoPath(it) + '" alt="' + titleOf(it) + '"' +
        ' loading="lazy" onerror="this.remove()">' +
    '</div>'
  );
}

/* ---------- products ---------- */
function cardHTML(it, plain) {
  const title = plain
    ? (designName(it) ? designName(it) + ' — ' : '') + sizeLabel(it) + ' ' + FINISH_LABEL[it.finish]
    : titleOf(it);
  return (
    '<article class="card">' +
      '<button class="card__media" data-open="' + it.id + '" aria-label="جزئیات ' + titleOf(it) + '">' +
        swatchHTML(it) +
        (plain ? '' : '<span class="badge badge--brand">' + BRAND_LABEL[it.brand] + '</span>') +
      '</button>' +
      '<div class="card__body">' +
        '<h3>' + title + '</h3>' +
        '<p class="card__meta">' +
          '<span>کارتن ' + faDec(it.carton) + ' متر</span>' +
          '<span>' + faNum(it.pcs) + ' عدد در کارتن</span>' +
        '</p>' +
        '<div class="card__foot">' +
          '<button class="btn btn--ghost btn--sm" data-open="' + it.id + '">جزئیات</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function render() {
  const brand = routeBrand();
  const list = ITEMS.filter(
    (it) =>
      (!brand || it.brand === brand) &&
      (activeFinish === 'all' || it.finish === activeFinish) &&
      (activeSize === 'all' || it.w + 'x' + it.h === activeSize)
  );

  grid.innerHTML = list.length
    ? list.map((it) => cardHTML(it, !!brand)).join('')
    : '<p class="empty">با این فیلتر محصولی موجود نیست. فیلتر را بردارید یا برای موجودی تماس بگیرید.</p>';
}

function chipHTML(value, label, count, active, attr) {
  return (
    '<button class="chip" role="tab" aria-selected="' + active + '" ' + attr + '="' + value + '">' +
      label + ' <span class="chip__count">' + faNum(count) + '</span>' +
    '</button>'
  );
}

function renderFilters() {
  const brand = routeBrand();
  const brandCount = (id) => ITEMS.filter((it) => it.brand === id).length;
  const finishCount = (id) =>
    ITEMS.filter((it) => it.finish === id && (!brand || it.brand === brand)).length;
  const finishTotal = brand ? ITEMS.filter((it) => it.brand === brand).length : ITEMS.length;

  brandFilters.innerHTML =
    '<a class="chip" href="#products"' + (brand ? '' : ' aria-current="page"') + '>' +
      'همه برندها <span class="chip__count">' + faNum(ITEMS.length) + '</span></a>' +
    BRANDS.map((b) =>
      '<a class="chip" href="#/brand/' + b.id + '"' +
        (brand === b.id ? ' aria-current="page"' : '') + '>' +
        b.label + ' <span class="chip__count">' + faNum(brandCount(b.id)) + '</span></a>'
    ).join('');

  finishFilters.innerHTML =
    chipHTML('all', 'همه', finishTotal, activeFinish === 'all', 'data-finish') +
    FINISHES.map((f) =>
      chipHTML(f.id, f.label, finishCount(f.id), activeFinish === f.id, 'data-finish')
    ).join('');
}

finishFilters.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-finish]');
  if (!chip) return;
  activeFinish = chip.dataset.finish;
  renderFilters();
  render();
});

/* ---------- brand page ---------- */
function renderBrandPage(brand) {
  if (!brand) {
    brandPage.hidden = true;
    productsHead.hidden = false;
    brandsNav.hidden = false;
    document.title = 'کاشی و سرامیک و گرانیت راهوی زاده | کاشی و سرامیک کف ۳۰×۳۰ تا ۱۰۰×۲۰۰';
    return;
  }

  const items = ITEMS.filter((it) => it.brand === brand);
  const sizes = new Set(items.map((it) => it.w + 'x' + it.h));
  const finishes = [...new Set(items.map((it) => FINISH_LABEL[it.finish]))];

  brandTitle.textContent = 'کاشی و سرامیک ' + BRAND_LABEL[brand];
  brandNote.textContent =
    faNum(items.length) + ' مدل موجود در ' + faNum(sizes.size) + ' ابعاد — ' +
    finishes.join('، ') + '.';

  brandWa.textContent = 'استعلام ' + BRAND_LABEL[brand] + ' در واتساپ';
  brandWa.href = waHref('سلام، موجودی و قیمت برند ' + BRAND_LABEL[brand] + ' را می‌خواهم.');
  brandWa.target = '_blank';
  brandWa.rel = 'noopener';

  brandPage.hidden = false;
  productsHead.hidden = true;
  brandsNav.hidden = true;
  document.title = 'کاشی و سرامیک ' + BRAND_LABEL[brand] + ' | کاشی و سرامیک و گرانیت راهوی زاده';
}

function renderBrandsNav() {
  brandsNav.innerHTML =
    '<span class="brands-nav__label">صفحه‌ی هر برند</span>' +
    BRANDS.map((b) => {
      const count = ITEMS.filter((it) => it.brand === b.id).length;
      return (
        '<a class="brands-nav__item" href="#/brand/' + b.id + '">' +
          '<strong>' + b.label + '</strong>' +
          '<span>' + faNum(count) + ' مدل</span>' +
        '</a>'
      );
    }).join('');
}

function renderAll() {
  const brand = routeBrand();
  renderBrandPage(brand);
  renderFilters();
  render();
  renderMenuProducts();
  renderSizeBar();
}

window.addEventListener('hashchange', () => {
  activeFinish = 'all';
  renderAll();

  const id = location.hash.replace(/^#/, '');

  /* آدرس صفحه‌ی یک برند: به بخش محصولات بیا */
  if (id.startsWith('/')) {
    if (routeBrand()) {
      const section = document.getElementById('products');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  /* لینک‌های داخل صفحه: بعد از بازسازی صفحه به بخش خودش برو */
  const section = id && document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* لینک‌های داخل صفحه (مثل «راهنمای لعاب») را خودمان مدیریت می‌کنیم تا
   با عوض شدن تعداد محصولات (همه‌ی برندها) همان بار اول به بخش درست برود */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;

  const href = a.getAttribute('href');
  if (!href || href.startsWith('#/')) return;

  const id = href.slice(1);
  if (!id || !document.getElementById(id)) return;

  e.preventDefault();
  if (a.closest('#menu')) closeMenu();

  if (location.hash !== '#' + id) {
    location.hash = id;
  } else {
    renderAll();
    document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

/* ---------- modal ---------- */
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modal-content');
let lastFocus = null;
let modalItem = null;
let modalPhotoIndex = 0;

function openModal(id) {
  const it = ITEMS.find((x) => x.id === id);
  if (!it) return;
  lastFocus = document.activeElement;
  modalItem = it;
  modalPhotoIndex = 0;

  const specs = [
    ['برند', BRAND_LABEL[it.brand]],
    ...(designName(it) ? [['طرح', designName(it)]] : []),
    ...(it.colour ? [['رنگ', it.colour]] : []),
    ['ابعاد', sizeLabel(it) + ' سانتی‌متر'],
    ['لعاب', FINISH_LABEL[it.finish]],
    ['متراژ هر کارتن', faDec(it.carton) + ' متر مربع'],
    ['تعداد در کارتن', faNum(it.pcs) + ' عدد'],
    ['کاربرد پیشنهادی', usageOf(it)]
  ];

  modalContent.innerHTML =
    '<div class="modal__body">' +
      '<div class="modal__media">' +
        '<div class="modal__photo">' + swatchHTML(it) + thumbsHTML(it) + '</div>' +
        (it.image || it.images
          ? '<p class="gallery__caption" id="gallery-caption">' + photoCaption(it, 0) + '</p>'
          : '') +
      '</div>' +
      '<div class="modal__info">' +
        '<h3 id="modal-title">' + titleOf(it) + '</h3>' +
        '<p class="card__meta">' +
          '<span>' + sizeLabel(it) + '</span>' +
          '<span>' + FINISH_LABEL[it.finish] + '</span>' +
          '<span>' + BRAND_LABEL[it.brand] + '</span>' +
        '</p>' +
        '<p class="modal__desc">' + FINISH_DESC[it.finish] + '</p>' +
        '<ul class="specs">' +
          specs.map(([k, v]) => '<li><span>' + k + '</span><strong>' + v + '</strong></li>').join('') +
        '</ul>' +
        '<a class="modal__brand-link" href="#/brand/' + it.brand + '" data-close>' +
          'همه‌ی مدل‌های ' + BRAND_LABEL[it.brand] +
        '</a>' +
        '<a class="btn btn--accent btn--block" target="_blank" rel="noopener" href="' +
          waHref(
            'سلام، برای این محصول قیمت و موجودی می‌خواهم:\n' +
            'برند: ' + BRAND_LABEL[it.brand] + '\n' +
            (designName(it) ? 'طرح: ' + designName(it) + '\n' : '') +
            'ابعاد: ' + sizeLabel(it) + '\n' +
            'لعاب: ' + FINISH_LABEL[it.finish]
          ) +
        '">استعلام قیمت در واتساپ</a>' +
        '<p class="table-card__note" style="margin-top:.9rem">' +
          'موجودی و قیمت روز را تأیید می‌کنیم؛ رنگ نهایی ممکن است با نور صفحه تفاوت داشته باشد.' +
        '</p>' +
        '<button class="btn btn--ghost btn--block" type="button" data-share style="margin-top:.7rem">' +
          'اشتراک‌گذاری عکس و لینک' +
        '</button>' +
      '</div>' +
    '</div>';

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal__close').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}

/* ---------- share ---------- */
/* اشتراک‌گذاری عکس انتخاب‌شده همراه با لینک همان عکس؛ اگر مرورگر
   نتوانست عکس را بردارد، لینک تنها را می‌فرستد و در آخر کپی می‌کند. */
function absoluteUrl(src) {
  try {
    return new URL(src, location.href).href;
  } catch (err) {
    return src;
  }
}

async function shareProduct(it, index) {
  if (!it) return;
  const photos = photosOf(it);
  const src = photos[index] || photos[0];
  const link = absoluteUrl(src);
  const title = titleOf(it);
  const text = title + '\n' + link;

  if (navigator.share) {
    /* اول تلاش برای فرستادن خود عکس */
    try {
      const res = await fetch(link, { mode: 'cors' });
      if (res.ok) {
        const blob = await res.blob();
        const ext = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg').split('+')[0];
        const file = new File([blob], 'kashi-' + it.id + '.' + ext, { type: blob.type || 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: title, text: text });
          return;
        }
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }

    /* بعد لینک تنها */
    try {
      await navigator.share({ title: title, text: text, url: link });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    alert('لینک عکس کپی شد؛ می‌توانی در هر برنامه‌ای بفرستی.');
  } catch (err) {
    window.prompt('لینک عکس:', text);
  }
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open]');
  if (btn) openModal(btn.dataset.open);
});
modal.addEventListener('click', (e) => {
  const shareBtn = e.target.closest('[data-share]');
  if (shareBtn) {
    shareProduct(modalItem, modalPhotoIndex);
    return;
  }
  const thumb = e.target.closest('[data-photo]');
  if (thumb) {
    const main = modal.querySelector('.swatch__photo');
    if (main) main.src = thumb.dataset.photo;
    modalPhotoIndex = Number(thumb.dataset.index) || 0;
    modal.querySelectorAll('[data-photo]').forEach((b) => {
      b.setAttribute('aria-current', b === thumb ? 'true' : 'false');
    });
    const caption = modal.querySelector('#gallery-caption');
    if (caption) caption.textContent = thumb.getAttribute('aria-label');
    return;
  }
  if (e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

/* ---------- inventory table ---------- */
/* هر ردیف جدول = یک ترکیب برند و ابعاد و لعاب با تعداد مدل‌هایش،
   تا طرح‌های هم‌اندازه به‌صورت ردیف‌های تکراری دیده نشوند. */
function renderSizes() {
  const groups = new Map();

  [...ITEMS]
    .sort((a, b) => {
      const sa = SIZE_ORDER.indexOf(a.w + 'x' + a.h);
      const sb = SIZE_ORDER.indexOf(b.w + 'x' + b.h);
      return sa - sb || a.finish.localeCompare(b.finish) || a.brand.localeCompare(b.brand);
    })
    .forEach((it) => {
      const key = it.w + 'x' + it.h + '|' + it.finish + '|' + it.brand;
      if (!groups.has(key)) groups.set(key, { it, count: 0 });
      groups.get(key).count += 1;
    });

  sizesBody.innerHTML = [...groups.values()].map(({ it, count }) =>
    '<tr>' +
      '<td>' + sizeLabel(it) + '</td>' +
      '<td>' + FINISH_LABEL[it.finish] + '</td>' +
      '<td>' + BRAND_LABEL[it.brand] + '</td>' +
      '<td>' + faDec(it.carton) + '</td>' +
      '<td>' + faNum(it.pcs) + '</td>' +
      '<td>' + faNum(count) + ' مدل</td>' +
    '</tr>'
  ).join('');
}

/* ---------- finish guide ---------- */
function renderFinishCards() {
  const box = document.getElementById('finish-cards');
  if (!box) return;

  box.innerHTML = FINISHES.map((f) => {
    const count = ITEMS.filter((it) => it.finish === f.id).length;
    return (
      '<article class="project">' +
        '<div class="project__media surface surface--' + f.id + '"></div>' +
        '<div class="project__body">' +
          '<h3>' + f.label + ' — ' + f.where + '</h3>' +
          '<p>' + f.desc + '</p>' +
          '<ul class="finish-points">' +
            f.points.map((p) => '<li>' + p + '</li>').join('') +
          '</ul>' +
          '<span class="finish-count">' + faNum(count) + ' مدل موجود با این سطح</span>' +
        '</div>' +
      '</article>'
    );
  }).join('');
}

/* ---------- structured data for search ---------- */
function injectStructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'کاشی و سرامیک و گرانیت راهوی زاده',
    description: 'فروشگاه کاشی و سرامیک کف در ابعاد بزرگ؛ مات، براق و نانوپولیش.',
    url: siteUrl(),
    telephone: SHOP.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SHOP.address,
      addressLocality: 'مشهد',
      addressCountry: 'IR'
    },
    openingHours: ['Sa-Th 09:00-14:00', 'Sa-Th 17:00-21:30'],
    areaServed: 'IR'
  };

  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.textContent = JSON.stringify(data);
  document.head.appendChild(el);
}

/* ---------- meta آدرس سایت (canonical و Open Graph) ---------- */
function applySiteMeta() {
  const url = siteUrl();
  document.querySelectorAll('link[rel="canonical"]').forEach((el) => { el.href = url; });
  document.querySelectorAll('meta[property="og:url"]').forEach((el) => {
    el.setAttribute('content', url);
  });
  document.querySelectorAll('meta[property="og:image"]').forEach((el) => {
    el.setAttribute('content', url + 'images/og.jpg');
  });
}

/* ---------- calculator ---------- */
const calcItem = document.getElementById('calc-item');
const calcSearch = document.getElementById('calc-search');
const calcP = document.getElementById('calc-p');
const calcH = document.getElementById('calc-h');
const calcOut = document.getElementById('calc-out');
const calcWa = document.getElementById('calc-wa');
const round2 = (n) => Math.round(n * 100) / 100;

/* اگر کاربر عدد را فارسی تایپ کند هم قبول شود */
function toNum(value) {
  const s = String(value)
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[٫,]/g, '.');
  const n = parseFloat(s);
  return isNaN(n) || n < 0 ? 0 : n;
}

/* جستجو در مدل کاشی: نام طرح، برند، ابعاد، لعاب و نام انگلیسی */
function normFa(value) {
  return String(value)
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[×xX*]/g, 'x')
    .replace(/\s+/g, '')
    .toLowerCase();
}

function calcOptionText(it) {
  return (
    BRAND_LABEL[it.brand] + (designName(it) ? ' ' + designName(it) : '') + ' ' +
    sizeLabel(it) + ' ' + FINISH_LABEL[it.finish] +
    ' — کارتن ' + faDec(it.carton) + ' متر'
  );
}

function calcSearchText(it) {
  return (
    (designName(it) || '') + ' ' + (it.model || '') + ' ' + (it.colour || '') + ' ' +
    BRAND_LABEL[it.brand] + ' ' + sizeLabel(it) + ' ' + FINISH_LABEL[it.finish]
  );
}

function renderCalcOptions() {
  /* هر کلمهی جستجو جدا بررسی میشود؛ مثلاً «۱۲۰×۶۰ زهره» */
  const words = calcSearch
    ? String(calcSearch.value).trim().split(/\s+/).map(normFa).filter(Boolean)
    : [];
  const list = words.length
    ? ITEMS.filter((it) => {
        const hay = normFa(calcSearchText(it));
        return words.every((w) => hay.includes(w));
      })
    : ITEMS;

  if (!list.length) {
    calcItem.innerHTML = '<option value="">طرحی با این نام پیدا نشد</option>';
    return;
  }

  const current = calcItem.value;
  calcItem.innerHTML = list.map((it) =>
    '<option value="' + it.id + '">' + calcOptionText(it) + '</option>'
  ).join('');

  if (list.some((it) => it.id === current)) calcItem.value = current;
}

function runCalc() {
  const it = ITEMS.find((x) => x.id === calcItem.value);
  if (!it) return;

  const period = toNum(calcP.value);   // دوره/محیط دیوارها، یا متراژ کف اگر ارتفاع ۱ باشد
  const h = toNum(calcH.value);

  const area = period * h;
  const tiles = Math.ceil(area / it.area);
  const cartons = Math.ceil(area / it.carton);

  const rows = [
    ['دوره × ارتفاع', faDec(round2(period)) + ' × ' + faDec(round2(h)) + ' متر'],
    ['متراژ کل', faDec(round2(area)) + ' متر مربع'],
    ['تعداد کاشی', faNum(tiles) + ' عدد'],
    ['تعداد کارتن', faNum(cartons) + ' کارتن'],
    ['هر کارتن', faDec(it.carton) + ' متر، ' + faNum(it.pcs) + ' عدد']
  ];

  calcOut.innerHTML = rows
    .map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>')
    .join('');

  calcWa.href = waHref(
    'سلام، برای ' + faDec(round2(area)) + ' متر مربع این مدل را می‌خواهم:\n' +
    'برند: ' + BRAND_LABEL[it.brand] + '\n' +
    (designName(it) ? 'طرح: ' + designName(it) + '\n' : '') +
    'ابعاد: ' + sizeLabel(it) + '\n' +
    'لعاب: ' + FINISH_LABEL[it.finish] + '\n' +
    'دوره: ' + faDec(period) + ' متر، ارتفاع: ' + faDec(h) + ' متر'
  );
  calcWa.target = '_blank';
  calcWa.rel = 'noopener';
}

function bindCalc() {
  if (!calcItem) return;
  [calcP, calcH, calcItem].forEach((el) => {
    el.addEventListener('input', runCalc);
    el.addEventListener('change', runCalc);
  });
  if (calcSearch) {
    calcSearch.addEventListener('input', () => {
      renderCalcOptions();
      runCalc();
    });
  }
  renderCalcOptions();
  runCalc();
}

/* ---------- menu & size filter ---------- */
const menu = document.getElementById('menu');
const menuOpen = document.getElementById('menu-open');
const menuProducts = document.getElementById('menu-products');
const menuSearchToggle = document.getElementById('menu-search-toggle');
const menuSearchBox = document.getElementById('menu-search-box');
const menuSearch = document.getElementById('menu-search');
const menuSearchResults = document.getElementById('menu-search-results');
const sizeBar = document.getElementById('size-bar');
const sizeBarValue = document.getElementById('size-bar-value');
const sizeClear = document.getElementById('size-clear');

const sizeLabelOf = (key) => {
  const [w, h] = key.split('x');
  return faDec(+w) + '×' + faDec(+h);
};

/* جست و جوی منو: نام طرح، برند، رنگ، ابعاد و لعاب (مات/براق/نانوپولیش) */
function menuSearchText(it) {
  return [
    designName(it) || '',
    it.modelFa || '',
    it.model || '',
    it.colour || '',
    BRAND_LABEL[it.brand] || '',
    sizeLabel(it),
    FINISH_LABEL[it.finish] || '',
    it.finish || ''
  ].join(' ');
}

function renderMenuSearch() {
  if (!menuSearch || !menuSearchResults) return;

  const q = menuSearch.value.trim();
  if (!q) {
    menuSearchResults.innerHTML =
      '<p class="menu__search-hint">نام طرح، برند، ابعاد (مثل ۱۲۰×۶۰) یا لعاب (مات، براق، نانوپولیش) را بنویس.</p>';
    return;
  }

  const words = q.split(/\s+/).map(normFa).filter(Boolean);
  const list = ITEMS.filter((it) => {
    const hay = normFa(menuSearchText(it));
    return words.every((w) => hay.includes(w));
  });

  if (!list.length) {
    menuSearchResults.innerHTML = '<p class="menu__search-hint">چیزی با این عبارت پیدا نشد.</p>';
    return;
  }

  const max = 40;
  menuSearchResults.innerHTML =
    '<p class="menu__search-count">' + faNum(list.length) + ' محصول پیدا شد</p>' +
    list.slice(0, max).map((it) => {
      const name = designName(it) || it.modelFa || it.model || '';
      const label = BRAND_LABEL[it.brand] + (name ? ' ' + name : '');
      return (
        '<button class="menu__search-result" type="button" data-open="' + it.id + '">' +
          (it.image
            ? '<img src="' + it.image + '" alt="" loading="lazy">'
            : '<span class="menu__search-noimg" aria-hidden="true"></span>') +
          '<span class="menu__search-info">' +
            '<strong>' + label + '</strong>' +
            '<small>' + sizeLabel(it) + ' — ' + FINISH_LABEL[it.finish] + '</small>' +
          '</span>' +
        '</button>'
      );
    }).join('') +
    (list.length > max
      ? '<p class="menu__search-more">و ' + faNum(list.length - max) + ' مورد دیگر؛ عبارت دقیق‌تری بنویس.</p>'
      : '');
}

function openMenu() {
  menu.hidden = false;
  menuOpen.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  menu.hidden = true;
  menuOpen.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  if (menuSearchBox) menuSearchBox.hidden = true;
  if (menuSearchToggle) menuSearchToggle.setAttribute('aria-expanded', 'false');
  if (menuSearch) menuSearch.value = '';
  if (menuSearchResults) menuSearchResults.innerHTML = '';
}

/* منو: محصولات → برندها → ابعاد هر برند؛ با هر ابعاد فقط محصولات همان ابعاد می‌آید */
function renderMenuProducts() {
  menuProducts.innerHTML =
    '<button class="menu__size" type="button" data-size="all" data-brand="all">همه محصولات</button>' +
    BRANDS.map((b) => {
      const items = ITEMS.filter((it) => it.brand === b.id);
      const sizes = [...new Set(items.map((it) => it.w + 'x' + it.h))]
        .sort((a, c) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(c));

      return (
        '<div class="menu__brand">' +
          '<button class="menu__brand-head" type="button" data-brand-toggle="' + b.id + '" aria-expanded="false">' +
            '<span>' + b.label + '</span>' +
            '<span class="menu__count">' + faNum(items.length) + ' مدل</span>' +
            '<span class="menu__chev" aria-hidden="true">' +
              '<svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1.5 6 6.5l5-5"/></svg>' +
            '</span>' +
          '</button>' +
          '<div class="menu__sizes" id="menu-sizes-' + b.id + '" hidden>' +
            sizes.map((s) => {
              const count = items.filter((it) => it.w + 'x' + it.h === s).length;
              return (
                '<button class="menu__size" type="button" data-size="' + s + '" data-brand="' + b.id + '">' +
                  sizeLabelOf(s) + '<span>' + faNum(count) + ' مدل</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      );
    }).join('');
}

function renderSizeBar() {
  if (activeSize === 'all') {
    sizeBar.hidden = true;
    return;
  }
  sizeBar.hidden = false;
  sizeBarValue.textContent = sizeLabelOf(activeSize);
}

menuOpen.addEventListener('click', openMenu);
menu.addEventListener('click', (e) => {
  if (e.target.closest('[data-menu-close]')) {
    closeMenu();
    return;
  }

  const searchToggle = e.target.closest('#menu-search-toggle');
  if (searchToggle) {
    const open = menuSearchBox.hidden;
    menuSearchBox.hidden = !open;
    searchToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      renderMenuSearch();
      menuSearch.focus();
    }
    return;
  }

  const searchResult = e.target.closest('#menu-search-results [data-open]');
  if (searchResult) {
    const id = searchResult.dataset.open;
    closeMenu();
    openModal(id);
    return;
  }

  const toggle = e.target.closest('[data-toggle]');
  if (toggle) {
    const box = document.getElementById('menu-' + toggle.dataset.toggle);
    const open = box.hidden;
    box.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    return;
  }

  const brandToggle = e.target.closest('[data-brand-toggle]');
  if (brandToggle) {
    const box = document.getElementById('menu-sizes-' + brandToggle.dataset.brandToggle);
    const open = box.hidden;
    box.hidden = !open;
    brandToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    return;
  }

  const sizeBtn = e.target.closest('[data-size]');
  if (!sizeBtn) return;

  const brand = sizeBtn.dataset.brand;
  activeSize = sizeBtn.dataset.size;
  activeFinish = 'all';
  closeMenu();

  if (brand === 'all') {
    if (location.hash.startsWith('#/brand/')) {
      location.hash = '#products';
    } else {
      renderAll();
    }
  } else if (location.hash !== '#/brand/' + brand) {
    location.hash = '#/brand/' + brand;
  } else {
    renderAll();
  }

  const section = document.getElementById('products');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
sizeClear.addEventListener('click', () => {
  activeSize = 'all';
  renderAll();
});
if (menuSearch) {
  menuSearch.addEventListener('input', renderMenuSearch);
  menuSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = menuSearchResults.querySelector('[data-open]');
      if (first) {
        e.preventDefault();
        first.click();
      }
    }
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) closeMenu();
});

/* ---------- hero mosaic: ۹ کاشی، از برندهای مختلف ---------- */
const HERO_PHOTOS = [
  'images/firouzeh-75x75-matte.png',
  'images/hero-pranda-blue.jpg',
  'images/hero-negartile-dark.jpg',
  'images/hero-zohreh-brown.jpg',
  'images/hero-pranda-gold.jpg',
  'images/hero-pars-black.jpg',
  'images/hero-besli-gray.jpg',
  'images/firouzeh-120x60-matte.jpg',
  'images/hero-swt-tempo.jpg'
];

function renderHeroMosaic() {
  const box = document.getElementById('mosaic');
  if (!box) return;

  box.innerHTML = HERO_PHOTOS.map((src) =>
    '<span class="tile tile--photo">' +
      '<img src="' + src + '" alt="" loading="lazy">' +
    '</span>'
  ).join('');
}

/* ---------- bindings ---------- */
function bindContacts() {
  document.querySelectorAll('[data-tel]').forEach((a) => {
    a.href = 'tel:' + SHOP.phone;
  });
  document.querySelectorAll('[data-phone-text]').forEach((el) => {
    el.textContent = SHOP.phoneDisplay;
  });
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waHref(a.dataset.wa || 'سلام، از سایت پیام می‌دهم.');
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.querySelectorAll('[data-address]').forEach((el) => {
    el.textContent = SHOP.address;
  });
  document.querySelectorAll('[data-hours]').forEach((el) => {
    el.textContent = SHOP.hours;
  });
  document.querySelectorAll('[data-map]').forEach((a) => {
    a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SHOP.address);
  });
}

/* ---------- header shadow, year ---------- */
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.getElementById('year').textContent = faNum(new Date().getFullYear());

/* ---------- init ---------- */
if (inventoryNote) {
  const brandCount = new Set(ITEMS.map((it) => it.brand)).size;
  const sizeCount = new Set(ITEMS.map((it) => it.w + 'x' + it.h)).size;
  inventoryNote.textContent =
    faNum(ITEMS.length) + ' مدل موجود از ' + faNum(brandCount) + ' برند در ' +
    faNum(sizeCount) + ' ابعاد — روی هر محصول بزنید برای مشاهده مشخصات کامل.';
}

bindContacts();
applySiteMeta();
renderHeroMosaic();
renderBrandsNav();
renderAll();
renderSizes();
renderFinishCards();
injectStructuredData();
bindCalc();

/* اگر سایت با لینک صفحه‌ی یک برند باز شود، مستقیم همان صفحه بیاید */
if (routeBrand()) {
  document.getElementById('products').scrollIntoView({ block: 'start' });
}
