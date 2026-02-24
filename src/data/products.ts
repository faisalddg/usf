import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // Soveværelse produkter
  {
    id: 'sov-1',
    name: 'GOLD sengeramme',
    price: 1999,
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop',
    category: 'soveværelse',
    description: 'Elegant sengeramme i nordisk design'
  },
  {
    id: 'sov-2',
    name: 'PLUS madras',
    price: 2499,
    imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=400&fit=crop',
    category: 'soveværelse',
    description: 'Komfortabel madras med god støtte'
  },
  {
    id: 'sov-3',
    name: 'BASIC sengetøj',
    price: 299,
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop',
    category: 'soveværelse',
    description: 'Blødt bomuldssengetøj'
  },
  {
    id: 'sov-4',
    name: 'NORDBY natbord',
    price: 599,
    imageUrl: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop',
    category: 'soveværelse',
    description: 'Praktisk natbord med skuffe'
  },

  // Stue produkter
  {
    id: 'stu-1',
    name: 'VESTERVIG sofa',
    price: 4999,
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop',
    category: 'stue',
    description: '3-personers sofa i skandinavisk stil'
  },
  {
    id: 'stu-2',
    name: 'TAPS sofabord',
    price: 799,
    imageUrl: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop',
    category: 'stue',
    description: 'Moderne sofabord i træ'
  },
  {
    id: 'stu-3',
    name: 'VIRUM reol',
    price: 1299,
    imageUrl: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=400&h=400&fit=crop',
    category: 'stue',
    description: 'Rummelig reol med hylder'
  },
  {
    id: 'stu-4',
    name: 'TAPS TV-bord',
    price: 999,
    imageUrl: 'https://images.unsplash.com/photo-1565183928294-7d22f2d8c29b?w=400&h=400&fit=crop',
    category: 'stue',
    description: 'Stilrent TV-bord med opbevaring'
  },

  // Køkken produkter
  {
    id: 'kok-1',
    name: 'BJERT spisebord',
    price: 1999,
    imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=400&fit=crop',
    category: 'køkken',
    description: 'Udtrækkeligt spisebord til 4-6 personer'
  },
  {
    id: 'kok-2',
    name: 'TYLSTRUP stol',
    price: 399,
    imageUrl: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=400&fit=crop',
    category: 'køkken',
    description: 'Komfortabel spisebordsstol'
  },
  {
    id: 'kok-3',
    name: 'BASIC køkkenredskaber',
    price: 199,
    imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=400&fit=crop',
    category: 'køkken',
    description: 'Sæt med praktiske køkkenredskaber'
  },
  {
    id: 'kok-4',
    name: 'NORDBY skænk',
    price: 1499,
    imageUrl: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=400&fit=crop',
    category: 'køkken',
    description: 'Elegant skænk med skabe og skuffer'
  },

  // Badeværelse produkter
  {
    id: 'bad-1',
    name: 'BASIC håndklæder',
    price: 149,
    imageUrl: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=400&fit=crop',
    category: 'badeværelse',
    description: 'Bløde bomuldshåndklæder'
  },
  {
    id: 'bad-2',
    name: 'TAPS badeforhæng',
    price: 99,
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop',
    category: 'badeværelse',
    description: 'Vandafvisende badeforhæng'
  },
  {
    id: 'bad-3',
    name: 'NORDBY badeværelsesmøbel',
    price: 1299,
    imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=400&fit=crop',
    category: 'badeværelse',
    description: 'Komplet badeværelsesmøbel med vask'
  },
  {
    id: 'bad-4',
    name: 'BASIC bademåtte',
    price: 79,
    imageUrl: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=400&fit=crop',
    category: 'badeværelse',
    description: 'Blød og absorberende bademåtte'
  },

  // Kontor produkter
  {
    id: 'kon-1',
    name: 'GAMMELGAB skrivebord',
    price: 1499,
    imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop',
    category: 'kontor',
    description: 'Rummeligt skrivebord med skuffer'
  },
  {
    id: 'kon-2',
    name: 'TJELE kontorstol',
    price: 899,
    imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=400&fit=crop',
    category: 'kontor',
    description: 'Ergonomisk kontorstol'
  },
  {
    id: 'kon-3',
    name: 'VIRUM bogreol',
    price: 799,
    imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=400&fit=crop',
    category: 'kontor',
    description: 'Praktisk bogreol med justerbare hylder'
  },
  {
    id: 'kon-4',
    name: 'BASIC skrivebordslampe',
    price: 299,
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    category: 'kontor',
    description: 'Justerbar LED skrivebordslampe'
  }
];
