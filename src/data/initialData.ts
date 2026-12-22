import { Product, InstagramReel } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'oshxona-1',
    title: 'Imperial Classic Oshxona',
    category: 'oshxona',
    description: 'Qimmatbaho tabiiy yog‘och va premium MDF fasadlari, oltin naqshli detallar va zamonaviy mexanizmlar bilan jihozlangan hashamatli oshxona mebeli.',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Tabiiy eman va MDF', 'Blum soft-close mexanizmlari', 'Marmar stol ustki qismi', '15 yil kafolat'],
    featured: true
  },
  {
    id: 'oshxona-2',
    title: 'Modern Gold Minimalist Oshxona',
    category: 'oshxona',
    description: 'Minimalizm va hashamat uyg‘unligi. Mat qora yuzalar va oltin aksentlar bilan bezatilgan ultra-zamonaviy oshxona.',
    images: [
      'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Akril mat fasad', 'LED yoritish tizimi', 'Inshootga mos o‘lchov', 'Ergonomik dizayn'],
    featured: true
  },
  {
    id: 'oshxona-3',
    title: 'Neo-Classic Royal Oshxona',
    category: 'oshxona',
    description: 'Klassik va zamonaviy uslublarning mukammal sintezi. Keng va qulay, oilaviy kechki ovqatlar uchun ideal tanlov.',
    images: [
      'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Qattiq yog‘och ramka', 'Oltin suvi yugurtirilgan tutqichlar', 'O‘rnatilgan texnika joylari'],
    featured: false
  },
  {
    id: 'zinapoya-1',
    title: 'Royal Oak Tabiiy Zinapoya',
    category: 'zinapoya',
    description: 'Qattiq eman va qora metall panjarali hashamatli ikki qavatli uy zinapoyasi. Qo‘lda ishlangan nafis naqshlar.',
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['100% qattiq eman yog‘ochi', 'Mustahkam metall karkas', 'Pog‘onalar osti yoritgichi', '15 yil kafolat'],
    featured: true
  },
  {
    id: 'zinapoya-2',
    title: 'Classic Spiral Yog‘och Zinapoya',
    category: 'zinapoya',
    description: 'Katta uylar va zallar uchun mo‘ljallangan vintsimon eksklyuziv zinapoya modeli. Har bir detal mahorat bilan yasalgan.',
    images: [
      'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Qimmatbaho qora qarag‘ay va yong‘oq', 'Nafis o‘ymakorlik', 'Mutlaqo xavfsiz va qattiq konstruksiya'],
    featured: true
  },
  {
    id: 'zinapoya-3',
    title: 'Modern Cantilever Zinapoya',
    category: 'zinapoya',
    description: 'Devorga maxsus mahkamlangan, havoda suzib turgandek taassurot qoldiruvchi zamonaviy dizaynli zinapoya.',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Yashirin po‘lat karkas', 'Qalin eman qoplamasi', 'Shisha yoki yog‘och panjara'],
    featured: false
  },
  {
    id: 'eshik-1',
    title: 'Imperator Luxury MDF Eshik',
    category: 'eshik',
    description: 'Yuqori sifatli namlikka chidamli MDF va tabiiy qoplama bilan ishlangan, oltin detal va o‘ymakor naqshli xonalararo eshik.',
    images: [
      'https://images.unsplash.com/photo-1533779283484-8ab4940aa78f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Germaniya texnologiyasi bo‘yicha bo‘yalgan', 'Italiya qulf va tutqichlari', 'Tovush va issiqlik izolyatsiyasi', '15 yil kafolat'],
    featured: true
  },
  {
    id: 'eshik-2',
    title: 'Modern Line MDF Kirish Eshigi',
    category: 'eshik',
    description: 'Mustahkam temir karkas va yuqori darajadagi dekorativ MDF panellar bilan qoplangan premium kirish eshigi.',
    images: [
      'https://images.unsplash.com/photo-1509649033321-72f16ef7b8d4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Qalin po‘lat qatlam', 'Ob-havoga chidamli MDF qoplama', 'Yuqori xavfsizlik qulflari'],
    featured: true
  },
  {
    id: 'eshik-3',
    title: 'Art Deco Panel MDF Eshik',
    category: 'eshik',
    description: 'Art Deco uslubidagi nafis chiziqlar va mutlaq mukammallikka ega ichki eshiklar to‘plami.',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Eko-bo‘yoq qoplami', 'Mustahkam ichki konstruksiya', 'Individual o‘lchov bo‘yicha yasash'],
    featured: false
  }
];

export const INITIAL_REELS: InstagramReel[] = [
  {
    id: 'reel-1',
    title: 'Oshxona mebellarining yasalish jarayoni',
    thumbnail: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.instagram.com/reel/example1/',
    instagramUrl: 'https://www.instagram.com/zinalux_uzb/',
    category: 'Oshxona'
  },
  {
    id: 'reel-2',
    title: 'Nafis yog‘och zinapoya o‘rnatish ishlari',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.instagram.com/reel/example2/',
    instagramUrl: 'https://www.instagram.com/zinalux_uzb/',
    category: 'Zinapoya'
  },
  {
    id: 'reel-3',
    title: 'Premium MDF eshiklar va ularning sifati',
    thumbnail: 'https://images.unsplash.com/photo-1533779283484-8ab4940aa78f?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.instagram.com/reel/example3/',
    instagramUrl: 'https://www.instagram.com/zinalux_uzb/',
    category: 'Eshik'
  }
];
