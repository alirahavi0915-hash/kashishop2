/* ============================================================
   طرح‌های برند نگار — صنایع کاشی نگار (اصفهان)
   ۴۲ محصول ۶۰×۱۲۰ مات با عکس محصول، فیس‌ها و عکس اجرا/طرح
   از سایت رسمی negartile.com
   ============================================================ */

const NEGAR_PRODUCTS = [
  { brand: 'negar', modelFa: 'آراز تیره', model: 'ARAZ DARK', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Araz-Dark_F1120-2.jpg',
      'https://negartile.com/wp-content/uploads/Araz-Dark_F2.120-2.jpg',
      'https://negartile.com/wp-content/uploads/Araz-Dark_F4.120-2.jpg',
      'https://negartile.com/wp-content/uploads/Araz-Dark_F3120-2.jpg',
      'https://negartile.com/wp-content/uploads/Araz-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'آراز روشن', model: 'ARAZ LIGHT', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Araz-Light_F1.jpg',
      'https://negartile.com/wp-content/uploads/Araz-Light_F2.jpg',
      'https://negartile.com/wp-content/uploads/Araz-Light_F3.jpg',
      'https://negartile.com/wp-content/uploads/Araz-Light_F4.jpg',
      'https://negartile.com/wp-content/uploads/Araz-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'آرماندو', model: 'ARMANDO', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Armando-Cream-F1-scaled-800x800-1.jpeg',
      'https://negartile.com/wp-content/uploads/Armando-Cream-F2-scaled-800x800-1.jpeg',
      'https://negartile.com/wp-content/uploads/Armando-Cream-F3-scaled-800x800-1.jpeg',
      'https://negartile.com/wp-content/uploads/Armando-2-scaled.jpg'
    ] },
  { brand: 'negar', modelFa: 'آرمانوش سفید', model: 'ARMANOOSH WHITE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Armanoosh-white-F1-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-white-F2-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-white-F3-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-white-2.jpg'
    ] },
  { brand: 'negar', modelFa: 'آرمانوش طوسی روشن', model: 'ARMANOOSH LIGHT GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Armanoosh-Light-Gray-F1-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-Light-Gray-F3-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-Light-Gray-F2-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-white-2.jpg'
    ] },
  { brand: 'negar', modelFa: 'آرمانوش کرم', model: 'ARMANOOSH CREAM', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Armanoosh-cream-F-1-2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-cream-F-2-2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-cream-F-3-2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Armanoosh-white-2.jpg'
    ] },
  { brand: 'negar', modelFa: 'آنترازیت تیره', model: 'ANTHRACITE DARK', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Anthracite-Dark-F1-120-2.jpg',
      'https://negartile.com/wp-content/uploads/Anthracite-Dark-F3-120-1.jpg',
      'https://negartile.com/wp-content/uploads/Anthracite-Dark-F2-120-1.jpg',
      'https://negartile.com/wp-content/uploads/Anthracite-Dark-6.jpg'
    ] },
  { brand: 'negar', modelFa: 'آنترازیت روشن', model: 'ANTHRACITE LIGHT', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Antracite-Light-F1-4.jpg',
      'https://negartile.com/wp-content/uploads/Antracite-Light-F2.120-1.jpg',
      'https://negartile.com/wp-content/uploads/Antracite-Light-F3.120-1.jpg',
      'https://negartile.com/wp-content/uploads/Anthracite-Dark-6.jpg'
    ] },
  { brand: 'negar', modelFa: 'اسپنسر سفید', model: 'SPENCER WHITE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/new-Spencer_F1-2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/new-Spencer_F2-2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/new-Spencer_F3-2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/New-Spencer-2.jpg'
    ] },
  { brand: 'negar', modelFa: 'اکوود', model: 'OAK WOOD', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Oak-Wood_F2-site.jpg',
      'https://negartile.com/wp-content/uploads/Oak-Wood_F1-site.jpg',
      'https://negartile.com/wp-content/uploads/Oak-wood-1-P-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Oak-wood-2-P-scaled.jpg'
    ] },
  { brand: 'negar', modelFa: 'امپریال', model: 'IMPERIAL', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Imperial-Light-Gray__F1-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Imperial-Light-Gray__F2-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Imperial-Light-Gray__F3-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Imperial-Light-Gray__F4-1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Imperial-1-scaled.jpg'
    ] },
  { brand: 'negar', modelFa: 'بایکال کرم', model: 'BAYKAL CREAM', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Baykal-Cream_F1-2.jpg',
      'https://negartile.com/wp-content/uploads/Baykal-Cream_F2-2.jpg',
      'https://negartile.com/wp-content/uploads/Baykal-Cream_F3-2.jpg',
      'https://negartile.com/wp-content/uploads/Baykal-Cream_F4-2.jpg',
      'https://negartile.com/wp-content/uploads/Baykal-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'پارکر کرم', model: 'PARKER CREAM', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Parker-1-2.jpg',
      'https://negartile.com/wp-content/uploads/Parker-3.jpg'
    ] },
  { brand: 'negar', modelFa: 'پامیر طوسی', model: 'PAMIR GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Pamir_F4-1.jpg',
      'https://negartile.com/wp-content/uploads/Pamir_F2-1.jpg',
      'https://negartile.com/wp-content/uploads/Pamir_F3-1.jpg',
      'https://negartile.com/wp-content/uploads/Pamir-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'پتینه', model: 'PATINEH', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Patineh-Light-Grey-F1.jpg',
      'https://negartile.com/wp-content/uploads/Patineh-Light-Grey-F2.jpg',
      'https://negartile.com/wp-content/uploads/Patineh-Light-Grey-F3.jpg',
      'https://negartile.com/wp-content/uploads/Patineh-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'تراورتن نسکافه ای', model: 'TRAVERTINE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Travertine-F1-3.jpg',
      'https://negartile.com/wp-content/uploads/Travertine-F2-3.jpg',
      'https://negartile.com/wp-content/uploads/Travertine-F3-3.jpg',
      'https://negartile.com/wp-content/uploads/Travertine-3.jpg'
    ] },
  { brand: 'negar', modelFa: 'جانسون طوسی تیره', model: 'JOHNSON DARK GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Johnson-Dark-Gray-F1.80-1.jpg',
      'https://negartile.com/wp-content/uploads/Johnson-light-1-2.jpg'
    ] },
  { brand: 'negar', modelFa: 'جانسون طوسی روشن', model: 'JOHNSON LIGHT GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Johnson-Light-Gray-120-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'دونای روشن', model: 'DUNAY LIGHT', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Dunay-Light_F1.120-1.jpg',
      'https://negartile.com/wp-content/uploads/Dunay-Light_F2.120-1.jpg',
      'https://negartile.com/wp-content/uploads/Dunay-Light_F3.120-1.jpg',
      'https://negartile.com/wp-content/uploads/Dunay-Light_F4.120-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'دونای طوسی تیره', model: 'DUNAY DARK', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Dunay-Dark_F1.120.jpg',
      'https://negartile.com/wp-content/uploads/Dunay-Dark_F2.120.jpg',
      'https://negartile.com/wp-content/uploads/Dunay-Dark_F3.120.jpg',
      'https://negartile.com/wp-content/uploads/Dunay-Light-Dark.jpg'
    ] },
  { brand: 'negar', modelFa: 'رافیا استخوانی', model: 'RAFIA BONE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Rafia-Bone_F1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Rafia-Bone_F2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Rafia-Bone_F3-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Rafia-Bone_F4-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Rafia-Bone-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'رافیا طوسی روشن', model: 'RAFIA LIGHT GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Rafia-Light-Gray-F1-4.jpg',
      'https://negartile.com/wp-content/uploads/Rafia-Light-Gray-F2-4.jpg',
      'https://negartile.com/wp-content/uploads/Rafia-Light-Gray-F3-4.jpg',
      'https://negartile.com/wp-content/uploads/Rafia-Light-Gray-F4-4.jpg'
    ] },
  { brand: 'negar', modelFa: 'رمادي البوسفور', model: 'BOSFOR GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Bosfor_F1-1.jpg',
      'https://negartile.com/wp-content/uploads/Bosfor_F2-1.jpg',
      'https://negartile.com/wp-content/uploads/Bosfor_F3-1.jpg',
      'https://negartile.com/wp-content/uploads/Bosfor_F4-1.jpg',
      'https://negartile.com/wp-content/uploads/Bosfor-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'سامانتا کرمی', model: 'SAMANTA CREAM', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Samanta-Cream-F1.jpg',
      'https://negartile.com/wp-content/uploads/Samanta-Cream-F2.jpg',
      'https://negartile.com/wp-content/uploads/Samanta-Cream-F3.jpg',
      'https://negartile.com/wp-content/uploads/Samanta-Cream-F4.jpg',
      'https://negartile.com/wp-content/uploads/Samanta-Cream-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'فندی طوسی', model: 'FENDY GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Fendy-Light-Gray_F1.jpg',
      'https://negartile.com/wp-content/uploads/Fendy-Light-Gray_F2.jpg',
      'https://negartile.com/wp-content/uploads/Fendy-Light-Gray_F3.jpg'
    ] },
  { brand: 'negar', modelFa: 'کارن آبی', model: 'KAREN BLUE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Matte-Blue-Karen_F1.jpg',
      'https://negartile.com/wp-content/uploads/Karen-Blue-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'کارن آبی', model: 'KAREN BLUE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Matte-Blue-Karen_F1.jpg',
      'https://negartile.com/wp-content/uploads/Karen-Blue-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'کارن سفید', model: 'KAREN WHITE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Matte-White-Karen_F1.jpg',
      'https://negartile.com/wp-content/uploads/Karen-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'کارن طوسی', model: 'KAREN GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Matte-Grey-Karen_F1.jpg',
      'https://negartile.com/wp-content/uploads/Karen-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'کارن قهوه‌ای', model: 'KAREN BROWN', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Matte-Brown-Karen_F1.jpg',
      'https://negartile.com/wp-content/uploads/Karen-Brown-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'کریستال گلد بژ', model: 'CRYSTAL GOLD', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Crystal-F1-1-1.jpg',
      'https://negartile.com/wp-content/uploads/Crystal-F2-1-1.jpg',
      'https://negartile.com/wp-content/uploads/Crystal-F3-1-1.jpg',
      'https://negartile.com/wp-content/uploads/Crystal-F4-1-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'کلرادو سفید', model: 'KOLORADO WHITE', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Kolorado_F1-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Kolorado_F2-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Kolorado_F3-scaled.jpg',
      'https://negartile.com/wp-content/uploads/Kolorado_F4-scaled.jpg'
    ] },
  { brand: 'negar', modelFa: 'کنزو', model: 'KENZO', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Kenzo-F1.jpg',
      'https://negartile.com/wp-content/uploads/Kenzo-F2.jpg',
      'https://negartile.com/wp-content/uploads/Kenzo-F3.jpg',
      'https://negartile.com/wp-content/uploads/Kenzo-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'لئو طوسی', model: 'LEO LIGHT GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Leo-Light-Gray-1.jpg',
      'https://negartile.com/wp-content/uploads/Leo-Light-Gray-2.jpg',
      'https://negartile.com/wp-content/uploads/Leo-Light-Gray-4.jpg',
      'https://negartile.com/wp-content/uploads/Leo-60%C3%97120-2.jpg',
      'https://negartile.com/wp-content/uploads/Leo-60%C3%97120-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'مادیرا طوسی تیره', model: 'MADEYRA DARK', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Madeyra-Dark_F1.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Dark_F2.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Dark_F3.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Dark_F4.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra.jpg'
    ] },
  { brand: 'negar', modelFa: 'مادیرا طوسی روشن', model: 'MADEYRA LIGHT', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Madeyra-Light_F1.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Light_F2.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Light_F3.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Light_F4.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Light-Pamir-4.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Light-Pamir-1-1.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Light-Pamir-3-1.jpg',
      'https://negartile.com/wp-content/uploads/Madeyra-Light-Pamir-2-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'مانیلا', model: 'MANILA', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Manila-F1.jpg',
      'https://negartile.com/wp-content/uploads/Manila-F3.jpg',
      'https://negartile.com/wp-content/uploads/Manila-F2.jpg',
      'https://negartile.com/wp-content/uploads/Manila.jpg'
    ] },
  { brand: 'negar', modelFa: 'مرلین', model: 'MERLIN', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Merlin-F1.jpg',
      'https://negartile.com/wp-content/uploads/Merlin-F2.jpg',
      'https://negartile.com/wp-content/uploads/Merlin-new-2.jpg'
    ] },
  { brand: 'negar', modelFa: 'نوا طوسی', model: 'NEVA GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Neva_F1.jpg',
      'https://negartile.com/wp-content/uploads/Neva_F2.jpg',
      'https://negartile.com/wp-content/uploads/Neva_F3.jpg',
      'https://negartile.com/wp-content/uploads/Neva_F4.jpg',
      'https://negartile.com/wp-content/uploads/Neva.jpg'
    ] },
  { brand: 'negar', modelFa: 'نیاگارا مشکی', model: 'NIAGARA DARK', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Niagara-Dark-_F1.jpg',
      'https://negartile.com/wp-content/uploads/Niagara-Dark_F2.jpg',
      'https://negartile.com/wp-content/uploads/Niagara-Dark_F3.jpg',
      'https://negartile.com/wp-content/uploads/Niagara-Dark_F4.jpg',
      'https://negartile.com/wp-content/uploads/Niagara.jpg'
    ] },
  { brand: 'negar', modelFa: 'هوگو', model: 'HUGO', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Hugo.jpg',
      'https://negartile.com/wp-content/uploads/Hugo-1.jpg'
    ] },
  { brand: 'negar', modelFa: 'ولگا طوسی تیره', model: 'VOLGA DARK GRAY', colour: '', sizes: ['120x60'], finishes: ['matte'],
    faces: [
      'https://negartile.com/wp-content/uploads/Volga-Dark-Gray_F1-1.jpg',
      'https://negartile.com/wp-content/uploads/Volga-Dark-Gray_F3-1.jpg',
      'https://negartile.com/wp-content/uploads/Volga-Dark-Gray_F2-1.jpg',
      'https://negartile.com/wp-content/uploads/Volga-Dark-Gray_F4-1.jpg',
      'https://negartile.com/wp-content/uploads/Volga.jpg',
      'https://negartile.com/wp-content/uploads/Volga-1.jpg'
    ] }
];
