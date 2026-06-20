const products = [
  {
    id: 'p1',
    title: 'MacBook Air M2',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
    description: 'Ultra-yengil va samarali MacBook Air bilan ish va o‘yinlar uchun ideal.'
  },
  {
    id: 'p2',
    title: 'Dell XPS 13',
    price: 999,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800&auto=format&fit=crop',
    description: 'Kuchli protsessor va zamonaviy dizayn.'
  },
  {
    id: 'p3',
    title: 'Lenovo ThinkPad X1 Carbon',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800&auto=format&fit=crop',
    description: 'Ishbilarmonlar uchun ishonchli va yengil laptop.'
  },
  {
    id: 'p4',
    title: 'MacBook Pro 16" M3 Max',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
    description: 'Professional dasturchilar va video montajchilar uchun cheksiz quvvat.'
  },
  {
    id: 'p5',
    title: 'ASUS ROG Zephyrus G14',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop',
    description: 'Gejmerlar uchun ixcham va o‘ta kuchli o‘yin noutbuki.'
  },
  {
    id: 'p6',
    title: 'HP Spectre x360',
    price: 1399,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
    description: '360 darajaga buyiluvchi sensor ekranli transformerdor laptop.'
  },
  {
    id: 'p7',
    title: 'Razer Blade 15',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    description: 'Premium alyuminiy korpusli, RTX grafikali flagman geyming kompyuter.'
  },
  {
    id: 'p8',
    title: 'Acer Predator Helios 300',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=800&auto=format&fit=crop',
    description: 'Yuqori sovutish tizimiga ega hamyonbop o‘yin noutbuki.'
  },
  {
    id: 'p9',
    title: 'Samsung Galaxy Book4 Ultra',
    price: 2199,
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800&auto=format&fit=crop',
    description: 'Yorqin Dynamic AMOLED 2X ekranli ultra-kuchli noutbuk.'
  },
  {
    id: 'p10',
    title: 'Microsoft Surface Laptop 5',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?q=80&w=800&auto=format&fit=crop',
    description: 'Minimalistik dizayn va o‘ta qulay sensorli klaviatura.'
  },
  {
    id: 'p11',
    title: 'RTX 4090 ROG Strix GPU',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    description: 'Dunyoning eng kuchli grafik kartasi — 4K 240Hz geyming uchun.'
  },
  {
    id: 'p12',
    title: 'Intel Core i9-14900K',
    price: 549,
    image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?q=80&w=800&auto=format&fit=crop',
    description: '24 yadroli eng tezkor desktop protsessori.'
  },
  {
    id: 'p13',
    title: 'AMD Ryzen 7 7800X3D',
    price: 399,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    description: '3D V-Cache texnologiyasiga ega, o‘yinlar uchun eng yaxshi protsessor.'
  },
  {
    id: 'p14',
    title: 'Corsair Dominator 32GB DDR5',
    price: 179,
    image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?q=80&w=800&auto=format&fit=crop',
    description: 'RGB yoritgichli, 6000MHz tezlikda ishlovchi operativ xotira.'
  },
  {
    id: 'p15',
    title: 'Samsung 990 Pro 2TB SSD',
    price: 169,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
    description: 'PCIe 4.0 texnologiyasida ishlovchi o‘ta tezkor SSD disk (7450 MB/s).'
  },
  {
    id: 'p16',
    title: 'ASUS ROG Swift 32" OLED Monitor',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop',
    description: '4K OLED 240Hz displey — mukammal ranglar va tezkor javob qaytarish.'
  },
  {
    id: 'p17',
    title: 'Logitech G Pro X Superlight 2',
    price: 149,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800&auto=format&fit=crop',
    description: 'Professional kibersportchilar tanlovi bo‘lgan o‘ta yengil simsiz sichqoncha.'
  },
  {
    id: 'p18',
    title: 'Razer BlackWidow V4 Pro',
    price: 229,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop',
    description: 'Mexanik yashil svichli, maksimal RGB va media tugmalarga ega klaviatura.'
  },
  {
    id: 'p19',
    title: 'HyperX Cloud III Wireless',
    price: 169,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
    description: '120 soatgacha zaryad saqlovchi premium geymerlar quloqchini.'
  },
  {
    id: 'p20',
    title: 'LIAN LI O11 Dynamic EVO',
    price: 189,
    image: 'https://images.unsplash.com/photo-1555617766-c94804975db3?q=80&w=800&auto=format&fit=crop',
    description: 'Ikki tomonlama shishali, suv bilan sovutish tizimiga moslashtirilgan keys.'
  },
  {
    id: 'p21',
    title: 'ASUS ROG Thor 1200W Platinum',
    price: 329,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    description: 'OLED ekranli va quvvat sarfini ko‘rsatib turuvchi blok pitaniya.'
  },
  {
    id: 'p22',
    title: 'Apple Studio Display 27"',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1547119957-637f8679db1e?q=80&w=800&auto=format&fit=crop',
    description: 'Mac tizimlari uchun 5K Retina ekran va o‘rnatilgan 6 ta dinamik.'
  },
  {
    id: 'p23',
    title: 'Keychron Q1 Pro',
    price: 199,
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=800&auto=format&fit=crop',
    description: 'To‘liq alyuminiyli, dasturchilar uchun maxsus Custom mexanik klaviatura.'
  },
  {
    id: 'p24',
    title: 'Elgato Stream Deck MK.2',
    price: 149,
    image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?q=80&w=800&auto=format&fit=crop',
    description: 'Strimerlar va montajchilar uchun 15 ta dasturlanuvchi LCD tugmacha.'
  },
  {
    id: 'p25',
    title: 'NZXT Kraken Elite 360 RGB',
    price: 279,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=800&auto=format&fit=crop',
    description: 'Suyuqlik yordamida sovutish tizimi (Nasos ustida GIF o‘ynatish ekrani bor).'
  }
];

export default products;