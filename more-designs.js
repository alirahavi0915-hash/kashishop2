/* ============================================================
   طرح‌های برند زهره (کاشی زهره کاشمر) و SWT (خاکاب)
   همه در ابعاد ۱۰۰×۱۰۰ — زهره نانوپولیش، SWT مات (بارکو).
   عکس‌ها از صفحه‌ی رسمی زهره و صفحه‌ی محصول بارکو (کاشیران).
   ============================================================ */

const MORE_PRODUCTS = [
  /* ---------- زهره ۱۰۰×۱۰۰ نانوپولیش ---------- */
  { brand: 'zohreh', modelFa: 'آگنولا طوسی', model: 'AGNOLA GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Agnola-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'آنسل طوسی روشن', model: 'ANSEL LIGHT GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Ansel-Light-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'آراد کرم', model: 'ARAD CREAM', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Arad-Cream.jpg'] },
  { brand: 'zohreh', modelFa: 'بلانکا کرم', model: 'BLANCA CREAM', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Blanca-Cream.jpg'] },
  { brand: 'zohreh', modelFa: 'کالاکاتا', model: 'CALACATTA', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Calacatte.jpg'] },
  { brand: 'zohreh', modelFa: 'کامیلا طوسی روشن', model: 'CAMILA LIGHT GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Camila-Light-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'کارولین طوسی', model: 'CAROLINE GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Caroline-Gray-1.jpg'] },
  { brand: 'zohreh', modelFa: 'کسپر', model: 'CASPER', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Casper.jpg'] },
  { brand: 'zohreh', modelFa: 'چیکو طوسی', model: 'CHICO GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Chico-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'کریستین', model: 'CHRISTIN', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Christin.jpg'] },
  { brand: 'zohreh', modelFa: 'کلارا گلد', model: 'CLARA GOLD', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Clara-Gold.jpg'] },
  { brand: 'zohreh', modelFa: 'کلارا', model: 'CLARA', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Clara.jpg'] },
  { brand: 'zohreh', modelFa: 'امیلیا گلد', model: 'EMILIA GOLD', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Emilia-Gold.jpg'] },
  { brand: 'zohreh', modelFa: 'گوچی طوسی', model: 'GUCCI GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Gucci-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'جاستین طوسی', model: 'JUSTIN GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Justin-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'کادیا', model: 'KADIA', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Kadia.jpg'] },
  { brand: 'zohreh', modelFa: 'کوین طوسی', model: 'KEVIN GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Kevin-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'لستر طوسی', model: 'LESTER GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Lester-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'نل', model: 'NELL', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Nell.jpg'] },
  { brand: 'zohreh', modelFa: 'اوکلند قهوه‌ای', model: 'OKLAND BROWN', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Okland-Brown.jpg'] },
  { brand: 'zohreh', modelFa: 'اوکلند طوسی تیره', model: 'OKLAND DARK GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Okland-Dark-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'اوکلند طوسی روشن', model: 'OKLAND LIGHT GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Okland-Light-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'سیلویا طوسی روشن', model: 'SILVIA LIGHT GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Silvia-Light-Gray.jpg'] },
  { brand: 'zohreh', modelFa: 'تریستا کرم', model: 'TRISTA CREAM', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Trista-Cream.jpg'] },
  { brand: 'zohreh', modelFa: 'وگاس', model: 'VEGAS', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: ['https://zohrehtile.com/wp-content/uploads/2026/01/100x100-Vegas.jpg'] },

  /* ---------- SWT ۱۰۰×۱۰۰ مات (بارکو) ---------- */
  { brand: 'swt', modelFa: 'بارکو طوسی تیره', model: 'BARKO DARK GRAY', colour: '', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_dark_graymodel_936502223.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_dark_gray_5357607.jpg'
    ] },
  { brand: 'swt', modelFa: 'بارکو طوسی روشن', model: 'BARKO LIGHT GRAY', colour: '', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_lightgraymodel_1849714859.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_lightgray.jpg'
    ] }
];
