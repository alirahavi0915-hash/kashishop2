/* ============================================================
   طرح‌های برند پارس — از سایت parstile.ir
   هر محصول: نام، رنگ‌ها (faces)، سایزها و لعاب‌هایی که در فروشگاه
   می‌آید. قالب هر خط:
   { modelFa, model, colour, sizes: ['100x100','120x120','100x200'], finishes: ['nano','matte'], faces: [آدرس عکس‌ها] }
   ابعاد ۲۰۰×۱۰۰ کارخانه به‌جای ۱۰۰×۲۰۰ نشسته (مثل بقیه‌ی سایت).
   لعاب «پولیش» پارس در دسته‌ی «نانوپولیش» گذاشته شده.
   ============================================================ */

const PARS_BASE = 'https://www.parstile.ir';

const PARS_PRODUCTS = [
  { modelFa: 'موریس', model: 'MAURICE', colour: 'صدفی', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      '/upload//product/100-100/Maurice/Maurice-Pearl-F1-(Polish).jpg',
      '/upload//product/100-100/Maurice/Maurice-Pearl-F2-(Polish).jpg',
      '/upload//product/100-100/Maurice/Maurice-Pearl-F3-(Polish).jpg'
    ] },
  { modelFa: 'رینا', model: 'RINA', colour: 'صدفی', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      '/upload//product/100-100/Rina/Rina-Pearl-F1(Polish).jpg',
      '/upload//product/100-100/Rina/Rina-Pearl-F2(Polish).jpg',
      '/upload//product/100-100/Rina/Rina-Pearl-F3(Polish).jpg'
    ] },
  { modelFa: 'گلدن وود', model: 'GOLDEN WOOD', colour: 'بژ', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      '/upload//product/100-100/Golden wood/New-Golden-Wood-Light-Beige-roshan-F1(Matt).png',
      '/upload//product/100-100/Golden wood/New-Golden-Wood-Light-Beige-roshan-F2(Matt).png',
      '/upload//product/100-100/Golden wood/New-Golden-Wood-Light-Beige-roshan-F3(Matt).png'
    ] },
  { modelFa: 'باسیو', model: 'BASIO', colour: 'گلد', sizes: ['100x100', '120x120', '100x200'], finishes: ['matte'],
    faces: [
      '/upload//product/100-200/Basio/Basio-Gold--F1(Matt).png',
      '/upload//product/100-200/Basio/Basio-Goldy-F2(Matt).png',
      '/upload//product/100-200/Basio/Basio-Gold-F3(Matt).png'
    ] },
  { modelFa: 'ایمولا', model: 'IMOLA', colour: 'سفید', sizes: ['100x100', '120x120', '100x200'], finishes: ['nano', 'matte'],
    faces: [
      '/upload//product/120-120/IMOLA/Imola-White-F1.jpg',
      '/upload//product/120-120/IMOLA/Imola-White-F2.jpg',
      '/upload//product/120-120/IMOLA/Imola-White-F3.jpg',
      '/upload//product/120-120/IMOLA/Imola White F4.jpg'
    ] },
  { modelFa: 'هریس', model: 'HERIS', colour: 'کرم، طوسی', sizes: ['100x100', '100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/100-200/Heris/Heris-Cream-F2.png',
      '/upload//product/100-200/Heris/Heris-Gray-F2.png'
    ] },
  { modelFa: 'هوگارت', model: 'HOGARTH', colour: 'طوسی روشن، طوسی تیره', sizes: ['100x100', '120x120'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Hogarth/hogart-tosi-Roshan-f1.jpg',
      '/upload/photos/5/product/Hogarth/hogart-tosi-Roshan-f2.jpg',
      '/upload/photos/5/product/Hogarth/hogart-tosi-Roshan-f3.jpg',
      '/upload/photos/5/product/Hogarth/hogart-tosi-tire-f1.jpg',
      '/upload/photos/5/product/Hogarth/hogart-tosi-tire-f2.jpg',
      '/upload/photos/5/product/Hogarth/hogart-tosi-tire-f3.jpg'
    ] },
  { modelFa: 'آرمانی', model: 'ARMANI', colour: 'کرم، طوسی', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Armani/ArmanicreamF1.jpg',
      '/upload/photos/5/product/Armani/ArmanicreamF2.jpg',
      '/upload/photos/5/product/Armani/ArmanicreamF3.jpg',
      '/upload/photos/5/product/Armani/ArmanicreamF4.jpg',
      '/upload/photos/5/product/Armani/ArmanilightgrayF1.jpg',
      '/upload/photos/5/product/Armani/ArmanidarkgrayF1.jpg'
    ] },
  { modelFa: 'رومنس', model: 'ROMANCE', colour: 'کرم، طوسی', sizes: ['100x100', '120x120', '100x200'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Romance/Romanscreamf1.jpg',
      '/upload/photos/5/product/Romance/Romanscreamf2.jpg',
      '/upload/photos/5/product/Romance/Romanscreamf3.jpg',
      '/upload/photos/5/product/Romance/Romanscreamf4.jpg',
      '/upload/photos/5/product/Romance/Romansgrayf1.jpg',
      '/upload/photos/5/product/Romance/Romansgrayf2.jpg',
      '/upload/photos/5/product/Romance/Romansgrayf3.jpg'
    ] },
  { modelFa: 'ولکانو', model: 'VOLCANO', colour: 'کرم، طوسی', sizes: ['100x100', '120x120'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Volcano/vulcanocreamf1.jpg',
      '/upload/photos/5/product/Volcano/vulcanocreamf2.jpg',
      '/upload/photos/5/product/Volcano/vulcanocreamf3.jpg',
      '/upload/photos/5/product/Volcano/vulcano100grayf1.jpg',
      '/upload/photos/5/product/Volcano/vulcanograyf2.jpg',
      '/upload/photos/5/product/Volcano/vulcanograyf3.jpg'
    ] },
  { modelFa: 'تری دی بلک', model: '3D BLACK', colour: 'مشکی', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/3D Black/3blackf1.jpg',
      '/upload/photos/5/product/3D Black/3blackf2.jpg',
      '/upload/photos/5/product/3D Black/3blackf3.jpg',
      '/upload/photos/5/product/3D Black/3blackf4.jpg',
      '/upload/photos/5/product/3D Black/3blackf5.jpg'
    ] },
  { modelFa: 'ماربلا', model: 'MARBELLA', colour: 'کرم، طوسی', sizes: ['100x100', '100x200'], finishes: ['nano', 'matte'],
    faces: [
      '/upload/photos/5/product/Marbella/MarbellaCreamF1.jpg',
      '/upload/photos/5/product/Marbella/MarbellaCreamF2.jpg',
      '/upload/photos/5/product/Marbella/MarbellaCreamF3.jpg',
      '/upload/photos/5/product/Marbella/MarbellaCreamF4.jpg',
      '/upload/photos/5/product/Marbella/MarbelaTosiF1.jpg',
      '/upload/photos/5/product/Marbella/MarbelaTosiF2.jpg',
      '/upload/photos/5/product/Marbella/MarbelaTosiF3.jpg'
    ] },
  { modelFa: 'لوکارنو', model: 'LOCARNO', colour: 'استخوانی', sizes: ['100x100', '120x120'], finishes: ['nano', 'matte'],
    faces: [
      '/upload/photos/5/product/Locarno/LocarnoostokhaniF1.jpg',
      '/upload/photos/5/product/Locarno/LocarnoostokhaniF2.jpg',
      '/upload/photos/5/product/Locarno/LocarnoostokhaniF3.jpg'
    ] },
  { modelFa: 'لیدو', model: 'LIDO', colour: 'صدفی', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/Lido/Lidomatsadafif1(mat).jpg',
      '/upload/photos/5/product/Lido/Lidomatsadafif2(mat).jpg',
      '/upload/photos/5/product/Lido/Lidomatsadafif3(mat).jpg',
      '/upload/photos/5/product/Lido/Lidomatsadafif4(mat).jpg'
    ] },
  { modelFa: 'تراتزو', model: 'TERRAZZO', colour: 'مشکی، صدفی', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/Terrazo/TeratzoBlackf1.jpg',
      '/upload/photos/5/product/Terrazo/TeratzoBlackf2.jpg',
      '/upload/photos/5/product/Terrazo/TeratzoPearlf1.jpg',
      '/upload/photos/5/product/Terrazo/TeratzoPearlf2.jpg'
    ] },
  { modelFa: 'الدوز', model: 'OLDOZ', colour: 'طوسی روشن، طوسی تیره', sizes: ['100x100', '100x200'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/Ulduz/120Ulduz-light-Gray-f1120.jpg',
      '/upload/photos/5/product/Ulduz/120Ulduz-light-Gray-f2120.jpg',
      '/upload/photos/5/product/Ulduz/120Ulduz-dark-Gray-f1120.jpg',
      '/upload/photos/5/product/Ulduz/120Ulduz-dark-Gray-f2120.jpg'
    ] },
  { modelFa: 'ویچنزا', model: 'VICENZA', colour: 'طوسی', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Vicenza/Vichenza100sefidF1.jpg',
      '/upload/photos/5/product/Vicenza/Vichenza100sefidF2.jpg',
      '/upload/photos/5/product/Vicenza/vechenzaF3.jpg',
      '/upload/photos/5/product/Vicenza/Vichenza100sefidF4.jpg'
    ] },
  { modelFa: 'هرمیتاژ', model: 'HERMITAGE', colour: 'سفید', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/Hermitage/Hermitaghe-sefid-f-1.jpg',
      '/upload/photos/5/product/Hermitage/Hermitage100-(2).jpg',
      '/upload/photos/5/product/Hermitage/Hermitage100-(3).jpg',
      '/upload/photos/5/product/Hermitage/Hermitage100-(4).jpg'
    ] },
  { modelFa: 'ستین', model: 'SETIN', colour: 'کرم، صدفی، طوسی', sizes: ['100x100'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/setin/Setincreamf1.jpg',
      '/upload/photos/5/product/setin/Setincreamf2.jpg',
      '/upload/photos/5/product/setin/Setincreamf3.jpg',
      '/upload/photos/5/product/setin/Setinsadafif1.jpg',
      '/upload/photos/5/product/setin/Setinsadafif2.jpg',
      '/upload/photos/5/product/setin/Setinsadafif3.jpg',
      '/upload/photos/5/product/setin/Setin-tosi-light--f1-(60-120-mat)-copy.jpg'
    ] },
  { modelFa: 'آیسبرگ', model: 'ICEBERG', colour: 'سفید', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/iceberg/Iceberg-sefid-f1-nano-polish.jpg',
      '/upload/photos/5/product/iceberg/Iceberg-sefid-f2-nano-polish.jpg',
      '/upload/photos/5/product/iceberg/Iceberg-sefid-f3-nano-polish.jpg',
      '/upload/photos/5/product/iceberg/Iceberg-sefid-f4-polish-100x100.jpg'
    ] },
  { modelFa: 'آنتیمو', model: 'ANTIMO', colour: 'مشکی، طوسی', sizes: ['100x100'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Antimo/Antimoblackf1.jpg',
      '/upload/photos/5/product/Antimo/Antimo100meshkif2.jpg',
      '/upload/photos/5/product/Antimo/Antimo100meshkif3.jpg',
      '/upload/photos/5/product/Antimo/Antimo100TosiRoshanf1.jpg',
      '/upload/photos/5/product/Antimo/Antimo100TosiRoshanf2.jpg',
      '/upload/photos/5/product/Antimo/Antimo100TosiTiref1.jpg',
      '/upload/photos/5/product/Antimo/Antimo100TosiTiref2.jpg'
    ] },
  { modelFa: 'دلوین', model: 'DELVIN', colour: 'استخوانی', sizes: ['100x100', '120x120', '100x200'], finishes: ['nano', 'matte'],
    faces: [
      '/upload/photos/5/product/Delvinwhitef1.jpg',
      '/upload/photos/5/product/Delvinwhitef2.jpg',
      '/upload/photos/5/product/Delvinwhitef3.jpg',
      '/upload/photos/5/product/Delvinwhitef4.jpg',
      '/upload/photos/5/product/Delvinwhitef5.jpg',
      '/upload/photos/5/product/Delvinwhitef6.jpg'
    ] },
  { modelFa: 'میلاش', model: 'MILASH', colour: 'طوسی روشن، صدفی', sizes: ['120x120'], finishes: ['matte'],
    faces: [
      '/upload//product/120-120/Milash/Milash-Light-Gray-F1(Matt).jpg',
      '/upload//product/120-120/Milash/Milash-Light-Gray-F2(Matt).jpg',
      '/upload//product/120-120/Milash/Milash-Light-Gray-F3(Matt).jpg',
      '/upload//product/120-120/Milash/Milash-Pearl-F1(Matt).jpg',
      '/upload//product/120-120/Milash/Milash-Pearl-F2(Matt).jpg'
    ] },
  { modelFa: 'مونزا', model: 'MONZA', colour: 'طوسی', sizes: ['120x120'], finishes: ['matte'],
    faces: [
      '/upload//product/120-120/monza/Monza-Light-Gray-F1(Matt).jpg',
      '/upload//product/120-120/monza/Monza-Light-Gray-F2(Matt).jpg',
      '/upload//product/120-120/monza/Monza-Light-Gray-F3(Matt).jpg'
    ] },
  { modelFa: 'راک', model: 'RACK', colour: 'طوسی', sizes: ['120x120'], finishes: ['matte'],
    faces: [
      '/upload//product/120-120/Rack/Rack-Gray-F1-(Matt).jpg',
      '/upload//product/120-120/Rack/Rack-Gray-F2-(Matt).jpg'
    ] },
  { modelFa: 'مانکا', model: 'MANKA', colour: 'طوسی', sizes: ['120x120'], finishes: ['nano'],
    faces: [
      '/upload//product/120-120/Manka/Manka-Light-Gray-F1-(Polish).jpg',
      '/upload//product/120-120/Manka/Manka-Light-Gray-F2-(Polish).jpg',
      '/upload//product/120-120/Manka/Manka-Light-Gray-F3-(Polish).jpg'
    ] },
  { modelFa: 'روبی', model: 'ROBI', colour: 'طوسی', sizes: ['120x120', '100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/120-120/Robi/Robi-Light-Gray-F1(Polish).png',
      '/upload//product/120-120/Robi/Robi-Light-Gray-F2(Polish).png',
      '/upload//product/120-120/Robi/Robi-Light-Gray-F3(Polish).png'
    ] },
  { modelFa: 'بونته', model: 'BONTE', colour: 'طوسی', sizes: ['120x120', '100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/120-120/Bonte/Bonte-Light-Gray-F3.jpg'
    ] },
  { modelFa: 'روتکو', model: 'ROTKO', colour: 'سفید', sizes: ['120x120', '100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/120-120/Rotko/Rotko-White-F1.png',
      '/upload//product/120-120/Rotko/Rotko-White-F2.png',
      '/upload//product/120-120/Rotko/Rotko-White-F3.png'
    ] },
  { modelFa: 'موتسارت', model: 'MOZART', colour: '', sizes: ['120x120', '100x200'], finishes: ['nano'],
    faces: [
      '/upload/product/154/KVHj0LglL9.jpg'
    ] },
  { modelFa: 'لافایت', model: 'LAFAYETTE', colour: 'استخوانی', sizes: ['120x120'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/Lafayett/Lafayett-ostokhani-f1.jpg',
      '/upload/photos/5/product/Lafayett/Lafayett-ostokhani-f2.jpg',
      '/upload/photos/5/product/Lafayett/Lafayett-ostokhani-f3.jpg',
      '/upload/photos/5/product/Lafayett/Lafaiet-ostokhani-f4.jpg'
    ] },
  { modelFa: 'فندی', model: 'FENDI', colour: 'طوسی، صدفی، آبی', sizes: ['120x120'], finishes: ['matte'],
    faces: [
      '/upload/photos/5/product/fendi/fendi-tosi-f1(mat-60-120).jpg',
      '/upload/photos/5/product/fendi/fendi-tosi-f2(mat-60-120).jpg',
      '/upload/photos/5/product/fendi/fendi-sadafi-f1(mat-60-120).jpg',
      '/upload/photos/5/product/fendi/fendi-sadafi-f2(mat-60-120).jpg',
      '/upload/photos/5/product/fendi/Fenedi-Abi-f1(mat-60-120)-t1.jpg',
      '/upload/photos/5/product/fendi/Fenedi-Abi-f2(mat-60-120)-t1.jpg'
    ] },
  { modelFa: 'کایکا', model: 'KAIKA', colour: 'طوسی', sizes: ['100x200'], finishes: ['matte'],
    faces: [
      '/upload//product/100-200/Kaika/Kaika-Light-Gray-F1-(Matt).jpg',
      '/upload//product/100-200/Kaika/Kaika-Light-Gray-F2-(Matt).jpg',
      '/upload//product/100-200/Kaika/Kaika-Light-Gray-F3-(Matt).jpg'
    ] },
  { modelFa: 'آلبری', model: 'ALBERI', colour: 'مشکی', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/100-200/Alberi/Alberi-Black-F1(Polish).png',
      '/upload//product/100-200/Alberi/Alberi-Black-F2(Polish).png',
      '/upload//product/100-200/Alberi/Alberi-Black-F3(Polish).png'
    ] },
  { modelFa: 'فارما', model: 'FARMA', colour: 'طوسی', sizes: ['100x200'], finishes: ['matte'],
    faces: [
      '/upload//product/100-200/FARMA/Farma-Light-Gray-F1(Matt).png',
      '/upload//product/100-200/FARMA/Farma-Light-Gray-F2(Matt).png',
      '/upload//product/100-200/FARMA/Farma-Light-Gray-F3(Matt).png'
    ] },
  { modelFa: 'هرفورد', model: 'HERFORD', colour: 'طوسی تیره', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/100-200/Herford/Herford-Dark-Gray-F1(Polish).png',
      '/upload//product/100-200/Herford/Herford-Dark-Gray-F2(Polish).png',
      '/upload//product/100-200/Herford/Herford-Dark-Gray-F3(Polish).png',
      '/upload//product/100-200/Herford/Herford-Dark-Gray-F4(Polish).png'
    ] },
  { modelFa: 'شوپن', model: 'SHOPEN', colour: 'مشکی', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/100-200/Shopen/Shopen-Black-F1(Polish).png',
      '/upload//product/100-200/Shopen/Shopen-Black-F2(Polish).png',
      '/upload//product/100-200/Shopen/Shopen-Black-F3(Polish).png'
    ] },
  { modelFa: 'لیکو', model: 'LIKO', colour: 'سفید', sizes: ['100x200'], finishes: ['matte'],
    faces: [
      '/upload//product/100-200/Liko/Liko-White-F1(Matt).png',
      '/upload//product/100-200/Liko/Liko-White-F2(Matt).png',
      '/upload//product/100-200/Liko/Liko-White-F3(Matt).png'
    ] },
  { modelFa: 'ویتساندی', model: 'WHITSUNDAY', colour: 'سبز', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload//product/Whitsunday/Whitsunday-Green-F1.jpg',
      '/upload//product/Whitsunday/Whitsunday-Green-F3.jpg'
    ] },
  { modelFa: 'ساردونیکس', model: 'SARDONIX', colour: '', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload/product/136/X68p74ZXlQ.jpg'
    ] },
  { modelFa: 'آمالفی', model: 'AMALFI', colour: 'سفید', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Amalfi/Amalfif2.jpg',
      '/upload/photos/5/product/Amalfi/Amalfif3.jpg',
      '/upload/photos/5/product/Amalfi/Amalfif4.jpg'
    ] },
  { modelFa: 'پاتریا', model: 'PATRIA', colour: 'مشکی، صدفی', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Patria/PatriaBlackf1.jpg',
      '/upload/photos/5/product/Patria/PatriaBlackf2.jpg',
      '/upload/photos/5/product/Patria/PatriaBlackf3.jpg',
      '/upload/photos/5/product/Patria/PatriaPearlf1.jpg',
      '/upload/photos/5/product/Patria/PatriaPearlf2.jpg',
      '/upload/photos/5/product/Patria/PatriaPearlf3.jpg'
    ] },
  { modelFa: 'آمواژ', model: 'AMOUAGE', colour: 'آبی', sizes: ['100x200'], finishes: ['nano'],
    faces: [
      '/upload/photos/5/product/Amouage/Amouage-abi-f1.jpg',
      '/upload/photos/5/product/Amouage/Amouage-abi-f2.jpg',
      '/upload/photos/5/product/Amouage/Amouage-abi-f3.jpg'
    ] }
];
