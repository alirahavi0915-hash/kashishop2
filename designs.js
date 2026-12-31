/* ============================================================
   طرح‌های کارخانه‌ی فیروزه — به‌جز ابعاد ۶۰×۶۰، ۸۰×۱۲۰ و ۴۰×۱۰۰
   از سایت firoozehtile.com؛ متراژ کارتن پیش‌فرض است و اصلاح‌شدنی.
   قالب هر خط: [ابعاد, نام فارسی, نام انگلیسی, رنگ, لعاب, فایل عکس]
   ============================================================ */

const DESIGN_BASE = 'https://www.firoozehtile.com/thumb/photos/800/800/uploads/products/mainimage/';

const DESIGNS = [
  /* ---------- ۷۵×۷۵ ---------- */
  [75, 75, 'آرکا', 'ARKA', 'کرم', 'matte', 'c24e888011e776aa73a00a284131b70b.jpg'],
  [75, 75, 'داکوتا', 'DAKOTA', 'قهوه ای', 'matte', '93122f34055c38f6ee21203fa846691f.png'],
  [75, 75, 'ساوانا', 'SAVANA', 'طوسی روشن', 'matte', '95e38c7127388e27b8e37298f04b375b.jpg'],
  [75, 75, 'تایبر', 'TIBER', 'طوسی روشن', 'matte', 'b3adfac28062de57174f8f6083e7f70a.jpg'],
  [75, 75, 'ساوانا', 'SAVANA', 'طوسی تیره', 'matte', '158e1380f78c4786bc527edacab73afc.jpg'],
  [75, 75, 'کاراملین', 'KARAMELLEN', 'کرم', 'matte', 'a82787feaed4a7a694624624f405d7d6.jpg'],
  [75, 75, 'آلیس', 'ALICE', 'کرم', 'gloss', '3b21b0d357ec3e7407eb921b56fcbe66.jpg'],
  [75, 75, 'برنادو کرم', 'BERNADO CREAM', 'کرم', 'matte', '12141364c9a29c26fbad24551b8b4f2f.jpg'],
  [75, 75, 'پاویا', 'PAVIA', 'طوسی روشن', 'matte', 'c401d4599a82fae3befd7848bdb76104.jpg'],
  [75, 75, 'نیچر طوسی روشن', 'NATURE LIGHT GRAY', 'طوسی روشن', 'matte', '62f8b7f14ad1ff75da25899bdece94ca.jpg'],
  [75, 75, 'نیچر طوسی تیره', 'NATURE DARK GRAY', 'طوسی تیره', 'matte', 'f748aad344349b75bcd4b08d649eedbb.jpg'],
  [75, 75, 'فالکو طوسی روشن', 'FALCO LIGHT GRAY', 'طوسی روشن', 'matte', '2272a0317f1d26598e4138bf6e2bb991.jpg'],
  [75, 75, 'فالکو کرم', 'FALCO CREAM', 'کرم', 'matte', '054c28772f2d1dc3313f4d85ed447765.jpg'],
  [75, 75, 'پارادایس کرمی', 'PARADISE CREAM', 'کرم', 'gloss', 'b7192a20b07ab405020f43fb3d6bef0a.jpg'],
  [75, 75, 'آلبرتا', 'ALBERTA', 'طوسی', 'matte', 'c8e3705533f4a3206c988318aee04c67.jpg'],
  [75, 75, 'آیلند', 'ILAND', 'کرم', 'matte', 'e299a445b63a1a0151505c6a759d89db.jpg'],
  [75, 75, 'مریلند', 'MERILAND', 'کرم', 'matte', 'f18a196e825a9f914b47a702fdf1de76.jpg'],
  [75, 75, 'آلورا', 'ALORA', 'کرم', 'matte', 'a262a542e0dfb78948943df347c2e0d1.jpg'],
  [75, 75, 'کالیس', 'KALIS', 'کرم روشن', 'gloss', '237a7683348760a5def45e6c60d8ebbb.jpg'],
  [75, 75, 'کارن', 'KAREN', 'کرم روشن', 'gloss', 'b74a5cd6bb8278929ea2bfb6619be5ab.jpg'],
  [75, 75, 'سرنا', 'SERENA', 'طوسی', 'matte', 'a047e4283b2ba97eba94df6f8eed93e5.jpg'],
  [75, 75, 'مدرن استون', 'MODERN STONE', 'طوسی', 'matte', '9b5288140bea44013c7ecaca96592420.jpg'],
  [75, 75, 'گرانژ', 'GRUNGE', 'طوسی', 'matte', '0c67f04fb5a906d5668e491b44640f5b.jpg'],
  [75, 75, 'رونیکا', 'RONIKA', 'کرم', 'matte', 'ad66fb5d8f2b47ca915bdce7b8a7197b.jpg'],
  [75, 75, 'اتاوا', 'OTTAWA', 'کرم تیره', 'matte', '1460f958ad3ead9f376fe1e7e045383a.jpg'],
  [75, 75, 'موناکو', 'MONACO', 'طوسی', 'matte', '689b61a48d147ae53394c5eeb78838bd.jpg'],

  /* ---------- ۶۰×۱۲۰ ---------- */
  [60, 120, 'پابلیک طوسی', 'PUBLIC GRAY', 'طوسی', 'matte', 'db9a75589d442147cee4f338eb8e4de5.jpg'],
  [60, 120, 'پابلیک کرم', 'PUBLIC CR', 'کرم', 'matte', '2293702b448d995c2a9660db6f83ec5d.jpg'],
  [60, 120, 'بلمونت', 'BELMONT', 'کرم روشن', 'matte', '2ed7abe6c4be595e3438c0ae87a686cf.jpg'],
  [60, 120, 'کلای', 'CLAY', 'نسکافه‌ای', 'matte', '160e1ba230a8574b3e59c96a0ba3ddfc.jpg'],
  [60, 120, 'فرانسیس طوسی تیره', 'FRANSIS DARK GRAY', 'طوسی تیره', 'matte', '03d756c2e9f541494b763ca59b97a898.jpg'],
  [60, 120, 'موناریس طوسی روشن', 'MOONARIS', 'طوسی روشن', 'matte', 'a0138d44fd4c5a268d3682eb6ae08658.jpg'],
  [60, 120, 'آمازون دکور', 'AMAZON DECOR', 'طوسی روشن', 'matte', 'f45c0e6871261bcf3938602db74f9e87.jpg'],
  [60, 120, 'آمازون طوسی روشن', 'AMAZON LIGHT GRAY', 'طوسی روشن', 'matte', '2a686fb79f088f1a5d8de2f2c7421f8f.jpg'],
  [60, 120, 'آمازون دکور', 'AMAZON DECOR', 'طوسی تیره', 'matte', '1efffbc9ae6f46f241f191f2e9999e1f.jpg'],
  [60, 120, 'آمازون طوسی تیره', 'AMAZON DARK GRAY', 'طوسی تیره', 'matte', '3ce19c7c8791e271a479991b981c2af4.jpg'],
  [60, 120, 'ساوانا', 'SAVANA', 'طوسی تیره', 'matte', '3fe0082818b5255f49c7a8d049506d95.jpg'],
  [60, 120, 'ساوانا', 'SAVANA', 'طوسی روشن', 'matte', '65014723ba8d9cf47844565541955ecb.jpg'],
  [60, 120, 'راشل', 'RASHEL', 'کرم', 'matte', '552bb9ac8ce2921a67490df08fc54efd.jpg'],
  [60, 120, 'جاسپر قهوه‌ای', 'JOSPER', 'قهوه ای', 'matte', 'aed951f9c75e8f7ba5e7890cc1ccd76e.jpg'],
  [60, 120, 'پریما', 'PRIMA', 'طوسی', 'matte', 'd22178f7d9de1247e99ff7669b21ef52.jpg'],
  [60, 120, 'لئون', 'LEON', 'مشکی', 'matte', '5f3ede7be4848f87147fb2294a05c4a4.jpg'],
  [60, 120, 'الکساندرا', 'ALEXANDRA', 'مشکی', 'matte', '3c1dcc1c371e771112de4b5150737533.jpg'],
  [60, 120, 'فیلادلفیا', 'PHILADELPHIA', 'طلایی', 'matte', '6d84392a5474035ee4f78018ce3c2b27.jpg'],
  [60, 120, 'کازوریا', 'CASORIA', 'آبی تیره', 'matte', '4b1db05b18070ea56720746396ad4111.jpg'],
  [60, 120, 'کلینکر', 'CLINKER', 'آبی', 'matte', 'e55afa284967b28594b58ddec879a7c8.jpg'],
  [60, 120, 'ویستا', 'VISTA', 'مشکی', 'matte', '9917b3b5e96bb0fdb0c38b7928f201cc.jpg'],
  [60, 120, 'سیدنی طوسی تیره', 'SYDNEY DARK GRAY', 'طوسی تیره', 'matte', '7f44c670bba27b59d88cfa012b5156cd.jpg'],
  [60, 120, 'سیدنی طوسی روشن', 'SYDNEY LIGHT GRAY', 'طوسی روشن', 'matte', '619174738b5413e2e61ff397685b6a46.jpg'],
  [60, 120, 'کاراجا', 'KARAJA', 'مشکی', 'matte', '5de348c375a4a7e3ae461ef946f5f58f.jpg'],
  [60, 120, 'کارول طوسی روشن', 'KAROL LIGHT GRAY', 'طوسی روشن', 'matte', '7ff2b53c3ebdc9e5f6fd1bf40b535285.jpg'],
  [60, 120, 'کارول طوسی تیره', 'KAROL DARK GRAY', 'طوسی تیره', 'matte', '2d02b64efd2ffd3dac3a42e1d3ca80fd.jpg'],
  [60, 120, 'پرلاتینو', 'PERLATINO', 'طوسی روشن', 'matte', '57fdd5151e1822801fbdd9dc5f5942b4.jpg'],
  [60, 120, 'پرلاتینو', 'PERLATINO', 'مشکی', 'matte', '89ef92d43b8408b66daa8cc717941093.jpg'],
  [60, 120, 'برنادو', 'BERNADO', 'کرم', 'matte', 'f1bb1f0421835b2996ebeccc62aa3ffd.jpg'],
  [60, 120, 'برایسون', 'BRYSON', 'طوسی روشن', 'matte', 'd0be58dc68321b593943458e1d2d71f2.jpg'],
  [60, 120, 'الگانت', 'ELEGANT', 'طوسی تیره', 'matte', 'e81cfc22058904c09600f4bdb1f54558.jpg'],
  [60, 120, 'الگانت', 'ELEGANT', 'طوسی روشن', 'matte', '5a158dcbe4ebbcf74104f237824621fc.jpg'],
  [60, 120, 'کالاهاری', 'KALAHARI', 'کرم', 'matte', 'e45bd26b8ce34306bcf742020808c390.jpg'],
  [60, 120, 'کالاهاری', 'KALAHARI', 'قهوه ای', 'matte', 'dd3e6e7cc857da8c3bc25224c0152cf9.jpg'],
  [60, 120, 'ویتارو', 'VITARO', 'سفید', 'matte', '0925a5a347339d9f2f1a3c1242fa41d4.jpg'],
  [60, 120, 'سانتانا', 'SANTANA', 'طوسی', 'matte', '6291c322a3f4a3f69325b47c626ec1b7.jpg'],
  [60, 120, 'سرنا', 'SERENA', 'طوسی', 'matte', '993686ac37bb08935addbb7bfaea11e8.jpg'],
  [60, 120, 'هاردستون', 'HARD STONE', 'طوسی روشن', 'matte', 'e19194c63ef0734d53c20a6671568085.jpg'],
  [60, 120, 'هاردستون', 'HARD STONE', 'طوسی تیره', 'matte', 'fc1fda799a356ebdb624d495cad4b8a8.jpg'],

  /* ---------- ۴۰×۱۲۰ ---------- */
  [40, 120, 'کلونا', 'KELONA', 'کرم روشن', 'matte', '1d4e1eda93cf838a3b4a40e532efbc79.jpg'],
  [40, 120, 'فلورانس', 'FLORANCE', 'کرم', 'matte', '07697128a274c039e1158563998bdbb7.jpg'],
  [40, 120, 'فالکو قهوه‌ای', 'FALCO', 'قهوه ای', 'matte', '68554f5ffb01780a2cbac23125328716.jpg'],
  [40, 120, 'راک', 'ROCK', 'سفید', 'matte', '8051a8e955d01e8a770501d61847befb.jpg'],
  [40, 120, 'آرنا', 'ARENA', 'کرم', 'matte', '96130c6b559142a5520fb5a95b7ef5bd.jpg'],
  [40, 120, 'کارولینا', 'CAROLINA', 'کرم', 'matte', '3ae0616acffcc213e3c1bb3c047db45b.jpg'],
  [40, 120, 'ادموند قهوه‌ای', 'EDMOND BROWN', 'قهوه ای', 'matte', 'cdf60d2d84dcb4385b4a82c1c1560080.jpg'],
  [40, 120, 'ادموند کرم', 'EDMOND CREAM', 'کرم', 'matte', '8c2d87103e51943f13baf48982818e3b.jpg'],

  /* ---------- ۲۰×۱۲۰ ---------- */
  [20, 120, 'سوفیا قهوه‌ای', 'SOFIA BROWN', 'قهوه ای', 'matte', '5cb7dd01c19e5cc7da6697f4fdbcb28c.jpg'],
  [20, 120, 'سوفیا کرم', 'SOFIA CREAM', 'کرم', 'matte', 'db80f20d532036a1ee17a6718be0a08b.jpg'],
  [20, 120, 'سوفیا طوسی تیره', 'SOFIA DARK GRAY', 'طوسی تیره', 'matte', '64aff90101f746d7673e7b7e006aa670.jpg'],
  [20, 120, 'سوفیا طوسی روشن', 'SOFIA LIGHT GRAY', 'طوسی روشن', 'matte', 'ce8437dbf64caa048dc0605ec91c6b62.jpg'],
  [20, 120, 'فارست', 'FAREST', 'کرم', 'matte', '1853c47233842a9267b24c4acbb0b0fe.jpg'],
  [20, 120, 'لوگا', 'LOGA', 'قهوه ای', 'matte', 'aac1981d67d2860ec3adeddb6ddf45f9.jpg'],
  [20, 120, 'مگنوم', 'MAGNUM', 'کرم تیره', 'matte', 'f240e2e9a65f23f1a3fa3b499debeb0b.jpg'],
  [20, 120, 'جنسیس', 'GENSIS', 'قهوه ای', 'matte', 'b796271378972d205f06f179fef75112.jpg'],
  [20, 120, 'سالرنو', 'SALERNO', 'نسکافه‌ای', 'matte', '85d1a3b90c6e43cf881d52eedf318bdd.jpg'],

  /* ---------- طرح‌هایی که در لیست محصولات نبودند، از صفحه‌ی خودشان ---------- */
  [60, 120, 'کاتانیا', 'KATANIA', 'اکسید', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/fa08d4e9211ba43ad84faa6a161b19bf.jpg'],
  [60, 120, 'ساتواریو', 'SATVARIO', 'طوسی', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/bbac0ab1a1cfe8ef24e8023938d183ab.jpg'],
  [60, 120, 'برنچ آبی نقره‌ای', 'BRANCH SILVER BLUE', 'آبی نقره ای', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/4b050759bf25d19b3c5d438450601427.jpg'],
  [60, 120, 'برنچ طوسی روشن', 'BRANCH LIGHT GRAY', 'طوسی روشن', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/2045de48fc6081fed7b6890ccbb40dd5.jpg'],
  [60, 120, 'برنچ', 'BRANCH DARK GRAY', 'طوسی تیره', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/1d3ce83237853157171527f5c4e42e4b.jpg'],
  [60, 120, 'برنادو', 'BERNADO GRAY', 'طوسی', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/99a24113d2c5a4bbaa72fc5f2aad01e4.png'],
  [75, 75, 'برنچ آبی و نقره‌ای', 'BRANCH SILVER & BLUE', 'آبی نقره ای', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/6cd2fa765115be826be2b4a9f9b6e120.jpg'],
  [75, 75, 'ساتواریو', 'SATVARIO', 'طوسی', 'matte', 'https://www.firoozehtile.com/uploads/products/gallery/888a1468d0edefe64381e479b9c358bd.jpg'],

  /* ---------- برنادو طوسی روشن و تیره؛ روی سایت فیروزه فقط ۸۰×۱۲۰ هستند،
     به‌خواست فروشگاه در دسته‌ی ۱۲۰×۶۰ گذاشته شدند ---------- */
  [60, 120, 'برنادو طوسی روشن', 'BERNADO LIGHT GRAY', 'طوسی روشن', 'matte', 'images/firouzeh-120x60-matte-bernado-light-gray.jpg'],
  [60, 120, 'برنادو طوسی تیره', 'BERNADO DARK GRAY', 'طوسی تیره', 'matte', 'images/firouzeh-120x60-matte-bernado-dark-gray.jpg']
];
