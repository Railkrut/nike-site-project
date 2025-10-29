import product1ImageWhite from './assets/images/airforce-white-1.png';
import product2ImageWhite from './assets/images/airforce-white-2.png';
import product3ImageWhite from './assets/images/airforce-white-3.png';
import product4ImageWhite from './assets/images/airforce-white-4.png';
import product1ImageBlack from './assets/images/airforce-black-1.png';
import product2ImageBlack from './assets/images/airforce-black-2.png';
import product3ImageBlack from './assets/images/airforce-black-3.png';
import product4ImageBlack from './assets/images/airforce-black-4.png';
import whiteThumb from './assets/images/airforce-white-2.png';
import blackThumb from './assets/images/airforce-black-2.png';

export const products = [
  {
    id: 1,
    name: "Nike Air Force 1 '07",
    price: "$115",
    color: "White/White/White/White",
    style: "DD8959-100",
    type: "Women's Shoe",
    imageUrl: [product1ImageWhite, product2ImageWhite, product3ImageWhite, product4ImageWhite],
    thumb: whiteThumb
  },
  {
    id: 2,
    name: "Nike Air Force 1 '07",
    price: "$109",
    color: "Black/Black/Black/Black",
    style: "CW2288-001",
    type: "Women's Shoe",
    imageUrl: [product1ImageBlack, product2ImageBlack, product3ImageBlack, product4ImageBlack],
    thumb: blackThumb
  }
];

export const sizes = [
  'EU 33', 'EU 33.5', 'EU 34', 'EU 34.5', 'EU 35',
  'EU 35.5', 'EU 36', 'EU 36.5', 'EU 37', 'EU 37.5',
  'EU 38', 'EU 38.5', 'EU 39', 'EU 39.5', 'EU 40'
];

export const requiredSizes = ['EU 35', 'EU 36', 'EU 36.5', 'EU 37.5', 'EU 38.5', 'EU 40'];