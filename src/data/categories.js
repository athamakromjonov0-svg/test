// Har bir kategoriya uchun mos va chiroyli rasmlar to'plami
const macbookImages = [
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop', // Air M2
  'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=600&auto=format&fit=crop', // Pro 13
  'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=600&auto=format&fit=crop', // Pro 14
  'https://images.unsplash.com/photo-1625766763788-95dcce9bf5ac?q=80&w=600&auto=format&fit=crop', // Pro 16
  'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop'  // Air M1
];

const notebookImages = [
  'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600&auto=format&fit=crop', // ASUS TUF
  'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600&auto=format&fit=crop', // Dell Inspiron
  'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop', // HP Pavilion
  'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?q=80&w=600&auto=format&fit=crop', // Lenovo IdeaPad
  'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=600&auto=format&fit=crop'  // Acer Aspire
];

const componentImages = [
  'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=600&auto=format&fit=crop', // Motherboard
  'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=600&auto=format&fit=crop', // Mouse
  'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop', // Pad
  'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?q=80&w=600&auto=format&fit=crop', // RAM
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop', // SSD
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop', // Ryzen 5
  'https://images.unsplash.com/photo-1563770660941-20978e870e26?q=80&w=600&auto=format&fit=crop', // Intel i7
  'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=600&auto=format&fit=crop', // Fan
  'https://images.unsplash.com/photo-1555617766-c94804975db3?q=80&w=600&auto=format&fit=crop', // Case
  'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=600&auto=format&fit=crop'  // GPU
];

const pcImages = [
  'https://images.unsplash.com/photo-1587202372442-67c03a1f5b17?q=80&w=600&auto=format&fit=crop', // Gaming PC
  'https://images.unsplash.com/photo-1547119957-637f8679db1e?q=80&w=600&auto=format&fit=crop', // Streaming PC
  'https://images.unsplash.com/photo-1593640495253-23196b27a87f?q=80&w=600&auto=format&fit=crop', // Workstation
  'https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?q=80&w=600&auto=format&fit=crop', // Budget PC
  'https://images.unsplash.com/photo-1588702547919-26089e690ecc?q=80&w=600&auto=format&fit=crop'  // Mini PC
];

// Mock data: 25 items per category
const macbookNames = [
  'MacBook Air M2', 'MacBook Pro 13', 'MacBook Pro 14', 'MacBook Pro 16', 'MacBook Air M1'
]
const macbooks = Array.from({ length: 25 }).map((_, i) => ({
  id: `mac${i + 1}`,
  title: `${macbookNames[i % macbookNames.length]} ${2020 + (i % 6)}`,
  price: 999 + i * 20,
  image: macbookImages[i % macbookImages.length],
  description: `Yengil va kuchli MacBook: ${macbookNames[i % macbookNames.length]} — ish va ijod uchun ideal.`
}))

const notebookNames = [
  'ASUS TUF', 'Dell Inspiron', 'HP Pavilion', 'Lenovo IdeaPad', 'Acer Aspire'
]
const notebooks = Array.from({ length: 25 }).map((_, i) => ({
  id: `notebook${i + 1}`,
  title: `${notebookNames[i % notebookNames.length]} ${i + 1}`,
  price: 399 + i * 15,
  image: notebookImages[i % notebookImages.length],
  description: `${notebookNames[i % notebookNames.length]} — portativ va ishonchli noutbuk.`
}))

const componentNames = [
  'Asus TUF Motherboard', 'Logitech G502 Mouse', 'SteelSeries QcK Pad', 'Corsair RAM 16GB', 'Samsung SSD 1TB',
  'AMD Ryzen 5', 'Intel i7', 'Cooler Master Fan', 'NZXT Case', 'MSI GPU'
]
const components = Array.from({ length: 25 }).map((_, i) => ({
  id: `comp${i + 1}`,
  title: `${componentNames[i % componentNames.length]}`,
  price: 29 + i * 5,
  image: componentImages[i % componentImages.length],
  description: `${componentNames[i % componentNames.length]} — sifatli va ishonchli.`
}))

const pcNames = [
  'Gaming PC (Ryzen 5)', 'Streaming PC (i7)', 'Workstation (i9)', 'Budget PC (Ryzen 3)', 'Compact Mini PC'
]
const pcbuilds = Array.from({ length: 25 }).map((_, i) => ({
  id: `pc${i + 1}`,
  title: `${pcNames[i % pcNames.length]} #${i + 1}`,
  price: 599 + i * 30,
  image: pcImages[i % pcImages.length],
  description: `${pcNames[i % pcNames.length]} — tayyor yig'ilgan tizim.`
}))

export { macbooks, notebooks, components, pcbuilds }