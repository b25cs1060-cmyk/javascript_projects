import {products} from '../data/products.js';
import{cart , cart2} from './data/cart.js';
import {convert} from './scripts/money.js';

let cartQuantity=0;

const products=[{
    image :'images/products/athletic-cotton-socks-6-pairs.jpg',
    name: 'Black and Gray Athletic Cotton Socks - 6 Pairs',
    rating :{
        stars :4.5,
        rating2 : 87
    },
    priceCents: 1090
},{
    image :'images/products/intermediate-composite-basketball.jpg',
    name: 'Intermediate Size Basketball',
    rating :{
        stars :4,
        rating2 : 127
    },
    priceCents: 2095

},{
    image :'images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg',
    name: 'Adults Plain Cotton T-Shirt - 2 Pack',
    rating :{
        stars :4,
        rating2 : 56
    },
    priceCents: 799
    
},{
    image:'images/products/black-2-slot-toaster.jpg',
    name : '2 SLot Toaster Black',
    rating : {
        stars :5,
        rating2 : 2197
    },
    priceCents : 1899

},
{
    image:'images/products/6-piece-white-dinner-plate-set.jpg',
    name : '6 piece white dinner plate set',
    rating : {
        stars :4,
        rating2 : 37
    },
    priceCents :2067
},{
    image:'images/products/6-piece-non-stick-baking-set.webp',
    name : '6 piece onstick carbon steel oven',
    rating : {
        stars :4.5,
        rating2 : 175
    },
    priceCents : 3499
}]

let productsHTML ='';
products.forEach((products)=>{
    productsHTML += ` <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${products.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${products.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${products.rating.stars*10}.png">
            <div class="product-rating-count link-primary">
              ${products.rating.rating2}
            </div>
          </div>

          <div class="product-price">
            ${convert(products.priceCents)}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>
          <input class="input">

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-name="${products.name}">
            Add to Cart
          </button>
        </div>
`})
let a=document.querySelector('.input').value;
document.querySelector('.js-products-grid').innerHTML=productsHTML;
document.querySelectorAll('.js-add-to-cart').forEach((button)=>{
  button.addEventListener('click',()=>{
    cart2();
    
  }
)



console.log(cartQuantity);
console.log(cart);
})




  



