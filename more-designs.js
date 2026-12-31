/* ============================================================
   طرح‌های برند SWT (خاکاب) در ابعاد ۱۰۰×۱۰۰ و ۳۰×۳۰
   عکس‌ها از صفحه‌ی محصول بارکو و کاتالوگ (کاشیران).
   ============================================================ */

const MORE_PRODUCTS = [
  /* ---------- SWT ۱۰۰×۱۰۰ مات (بارکو) ---------- */
  { brand: 'swt', modelFa: 'بارکو طوسی تیره', model: 'BARKO DARK GRAY', colour: '', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_dark_gray_5357607.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_dark_graymodel_936502223.jpg'
    ] },
  { brand: 'swt', modelFa: 'بارکو طوسی روشن', model: 'BARKO LIGHT GRAY', colour: '', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_lightgray.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/barko_lightgraymodel_1849714859.jpg'
    ] },

  /* ---------- SWT ۱۰۰×۱۰۰ پولیش (کاتالوگ ۱۴۰۴/۰۳/۱۰) ---------- */
  { brand: 'swt', modelFa: 'داریک طوسی', model: 'DAREK GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/darek_gray.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/daryek_gray_2122234501.jpg'
    ] },
  { brand: 'swt', modelFa: 'دراهو بونی', model: 'DERAHO BONY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/deraho_bony.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/deraho_bonymodel_2025449085.jpg'
    ] },
  { brand: 'swt', modelFa: 'نوژیان کرم', model: 'NOZHIAN CREAM', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/nozhin_creaqm.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/nozhin_creaqmmodel_587644614.jpg'
    ] },
  { brand: 'swt', modelFa: 'تمپو', model: 'TEMPO', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/tempo.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/tempomodel_1483218478.jpg'
    ] },
  { brand: 'swt', modelFa: 'ویوا طوسی تیره', model: 'VIVA DARK GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/viva_dark_gray.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/viva_dark_graymodel_611834521.jpg'
    ] },
  { brand: 'swt', modelFa: 'ویوا طوسی روشن', model: 'VIVA LIGHT GRAY', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/viva_light_gray.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/viva_light_graymodel_757265090.jpg'
    ] },
  { brand: 'swt', modelFa: 'توکاس بژ', model: 'TOKAS BEIGE', colour: '', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/tokas_bezh.jpg',
      'https://www.tileiran.co/images/shopimages/upload/thumbnails/500x500f/tokas_bezhmodel_1827244621.jpg'
    ] },

  /* ---------- SWT ۳۰×۳۰ مات (متراژ کارتن: ۱٫۵۳ متر، ۱۷ عدد) ---------- */
  { brand: 'swt', modelFa: 'آرو', model: 'ARO', colour: '', sizes: ['30x30'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/aro.jpg',
      'https://www.tileiran.co/images/shopimages/upload/aromodel.jpg'
    ] },
  { brand: 'swt', modelFa: 'تاش', model: 'TUSH', colour: '', sizes: ['30x30'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/tush.jpg',
      'https://www.tileiran.co/images/shopimages/upload/tushmodel.jpg'
    ] },
  { brand: 'swt', modelFa: 'ویک', model: 'WEEK', colour: '', sizes: ['30x30'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/week.jpg',
      'https://www.tileiran.co/images/shopimages/upload/weekmodel.jpg'
    ] },
  { brand: 'swt', modelFa: 'سمنت بژ', model: 'CEMENT BEIGE', colour: '', sizes: ['30x30'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/cement_bezh_961512553.jpg',
      'https://www.tileiran.co/images/shopimages/upload/cement_bezhmodel_1060649153.jpg'
    ] },
  { brand: 'swt', modelFa: 'سمنت طوسی', model: 'CEMENT GRAY', colour: '', sizes: ['30x30'], finishes: ['matte'],
    faces: [
      'https://www.tileiran.co/images/shopimages/upload/cement_gray_1556558666.jpg',
      'https://www.tileiran.co/images/shopimages/upload/cement_graymoel.jpg'
    ] }
];
