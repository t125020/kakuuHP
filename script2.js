const seihin=document.querySelector('#seihin');

const lists=[
  {
    name: '架空太郎　白Tシャツ',
    img: 'img/Tシャツ.jpeg',
    price: 1000,
  },
  {
    name: '架空太郎　黒Tシャツ',
    img: 'img/黒Tシャツ.png',
    price: 1000,
  },
  {
    name: '架空太郎　著書　「架空」',
    img: 'img/著書.jpg',
    price: 800,
  },
]
for(let i=0; i<lists.length; i++){
  const {name, img, price}=lists[i];
  const content=`<div><img src="${img}" alt=""><h2>${name}</h2><p>${price}円</p></div>`;
  seihin.insertAdjacentHTML('beforeend',content);
}