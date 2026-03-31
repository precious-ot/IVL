import React, { createContext } from 'react';
import { Product } from '../ShopComponent/types/product';
import top1 from '../Assests/image/top1.jpg'
import top2 from '../Assests/image/top2.jpg'
import top3 from '../Assests/image/top3.jpg'
import top4 from '../Assests/image/top4.jpg'
import top5 from '../Assests/image/top5.jpg'
import leggings1 from '../Assests/image/leggings1.jpg'
import leggings2 from '../Assests/image/leggings2.jpg'
import leggings3 from '../Assests/image/leggings3.jpg'
import leggings4 from '../Assests/image/legging4.jpg'
import leggings5 from '../Assests/image/legging5.jpg'
import kit1 from '../Assests/image/kit1.jpg'
import kit2 from '../Assests/image/kit2.jpg'
import kit4 from '../Assests/image/kit6.jpg'
import kit5 from '../Assests/image/kit5.jpg'
import kit6 from '../Assests/image/kit6.jpg'
import kit7 from '../Assests/image/kit7.jpg'
import kit8 from '../Assests/image/kit8.jpg'
import kit9 from '../Assests/image/kit9.jpg'
import kit10 from '../Assests/image/kit10.jpg'
import kit11 from '../Assests/image/kit1.jpg'
import kit12 from '../Assests/image/kit12.jpg'
import kit13 from '../Assests/image/kit13.jpg'
import kit14 from '../Assests/image/kit14.png'
import shoe1 from '../Assests/image/shoe1.jpg'
import shoe2 from '../Assests/image/shoe2.jpg'
import shoe3 from '../Assests/image/shoeplane6.jpg'
import shoe4 from '../Assests/image/shoe4.jpg'
import shoe5 from '../Assests/image/shoe5.jpg'
import shoe7 from '../Assests/image/shoeplane7.jpg'
import hoodie1 from '../Assests/image/hoodie1.jpg'
import hoodie2 from '../Assests/image/hoodie2.jpg'
import hoodie3 from '../Assests/image/hoodie3.jpg'
import hoodie4 from '../Assests/image/hoodie4.jpg'
import hoodie5 from '../Assests/image/hoodie5.jpg'
import hoodie6 from '../Assests/image/hoodie6.jpg'
import hoodie7 from '../Assests/image/hoodieplane7.jpg'
import hoodie8 from '../Assests/image/hoodie8.jpg'
import hoodie9 from '../Assests/image/hoodie9.jpg'
import pant1 from "../Assests/image/pant1.jpg"
import pant2 from "../Assests/image/pant2.jpg"
import pant3 from "../Assests/image/pant3.jpg"
import pant4 from "../Assests/image/pant4.jpg"

export const products: Product[] = [
  {
    id: 1,
    name: 'Athletic Top',
    price: 25,
    image: top1,
    category: 'Top'
  },
  {
    id: 6,
    name: 'Athletic Leggings',
    price: 40,
    image: leggings1,
    category: 'Legging'
  },
  {
    id: 25,
    name: 'Athletic Shoe',
    price: 60,
    image: shoe1,
    category: 'Shoe'
  },
  {
    id: 11,
    name: 'Athletic Kit',
    price: 90,
    image: kit1,
    category: 'Kit'
  },
  {
    id: 29,
    name: 'Athletic Hoddie',
    price: 50,
    image: hoodie1,
    category: 'Hoodie'
  },
  {
    id: 38,
    name: 'Athletic Pant',
    price: 30,
    image: pant1,
    category: 'Pants'
  },
  {
    id: 7,
    name: 'Athletic Leggings',
    price: 100,
    image: leggings2,
    category: 'Legging'
  },
  {
    id: 8,
    name: 'Athletic Leggings',
    price: 100,
    image: leggings3,
    category: 'Legging'
  },
  {
    id: 9,
    name: 'Athletic Leggings',
    price: 100,
    image: leggings4,
    category: 'Legging'
  },
  {
    id: 10,
    name: 'Athletic Leggings',
    price: 100,
    image: leggings5,
    category: 'Legging'
  },
  {
    id: 12,
    name: 'Athletic Kit',
    price: 100,
    image: kit2,
    category: 'Kit'
  },
  {
    id: 14,
    name: 'Athletic Kit',
    price: 100,
    image: kit4,    
    category: 'Kit'
  },
  {
    id: 15,
    name: 'Athletic Kit',
    price: 100,
    image: kit5,
    category: 'Kit'
  },
  {
    id: 16,
    name: 'Athletic Kit',
    price: 100,
    image: kit6,
    category: 'Kit'
  },
  {
    id: 17,
    name: 'Athletic Kit',    
    price: 100,
    image: kit7,
    category: 'Kit'
  },
  {
    id: 18,
    name: 'Athletic Kit',
    price: 100,
    image: kit8,
    category: 'Kit'
  },
  {
    id: 19,
    name: 'Athletic Kit',
    price: 100,
    image: kit9,
    category: 'Kit'
  },
  {
    id: 20,
    name: 'Athletic Kit',
    price: 100,
    image: kit10,
    category: 'Kit'
  },
  {
    id: 21,
    name: 'Athletic Kit',
    price: 100,
    image: kit11,
    category: 'Kit'
  },
  {
    id: 22,
    name: 'Athletic Kit',
    price: 100,
    image: kit12,
    category: 'Kit'
  },
  {
    id: 23,
    name: 'Athletic Kit',
    price: 100,
    image: kit13,
    category: 'Kit'
  },
  {
    id: 24,
    name: 'Athletic Kit',
    price: 100,
    image: kit14,
    category: 'Kit'
  },
  {
    id: 26,
    name: 'Athletic Shoe',
    price: 100,
    image: shoe2,
    category: 'Shoe'
  },
  {
    id: 27,
    name: 'Athletic Shoe',
    price: 100,
    image: shoe3,
    category: 'Shoe'
  },
  {
    id: 28,
    name: 'Athletic Shoe',
    price: 100,
    image: shoe4,
    category: 'Shoe'
  },
  {
    id: 29,
    name: 'Athletic Shoe',
    price: 100,
    image: shoe5,
    category: 'Shoe'
  },
  {
    id: 30,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie2,
    category: 'Hoodie'
  },
  {
    id: 31,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie3,
    category: 'Hoodie'
  },
  {
    id: 32,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie4,
    category: 'Hoodie'
  },
  {
    id: 33,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie5,
    category: 'Hoodie'
  },
  {
    id: 34,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie6,
    category: 'Hoodie'
  },
  {
    id: 35,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie7,
    category: 'Hoodie'
  },
  {
    id: 36,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie8,
    category: 'Hoodie'
  },
  {
    id: 37,
    name: 'Athletic Hoddie',
    price: 100,
    image: hoodie9,
    category: 'Hoodie'
  },
  {
    id: 39,
    name: 'Athletic Pant',
    price: 100,
    image: pant2,
    category: 'Pants'
  },
  {
    id: 40,
    name: 'Athletic Pant',
    price: 100,
    image: pant3,
    category: 'Pants'
  },
  {
    id: 41,
    name: 'Athletic Pant',
    price: 100,
    image: pant4,
    category: 'Pants'
  },

  {
    id: 2,
    name: 'Athletic Top',
    price: 100,
    image: top2,
    category: 'Top'  
  },  
  {
    id: 3,
    name: 'Athletic Top',
    price: 100,
    image: top3,
    category: 'Top'
  },
  {
    id: 4,
    name: 'Athletic Top',
    price: 100,
    image: top4,
    category: 'Top'
  },
  {
    id: 5,
    name: 'Athletic Top',
    price: 100,
    image: top5,
    category: 'Top'
  },
]