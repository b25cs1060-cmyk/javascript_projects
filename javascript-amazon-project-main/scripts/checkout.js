import{cart} from 'scripts/cart.js';
import{products} from '../data/products.js'
import{convert} from './scripts/money.js'

let cartsummayHTML='';

cart.forEach((cartItem)=>{
    const productID=cartItem.productId;
    let matchingProducts;
    products.forEach((productItem)=>{
        if(productID=productItem.id){
            productItem=matchingProducts;
        }

    })
    console.log(matchingProducts);










cartsummayHTML+=

    ` <div class="cart-item-container">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProducts.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProducts.name}
                </div>
                <div class="product-price">
                  ${convert(matchingProducts.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete" data-product-id="${matchingProducts.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-1">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-1">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-1">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>`;

})
console.log(cartsummayHTML);
document.querySelector('.js-order-summary').innerHTML=cartsummayHTML;
document.querySelectorAll('.js-delete').addEventListener('click',(item)=>{
    console.log('delete');
    let a =item.dataset.id;
    matchingProducts.forEach((matchingProductsitem)=>{
        if(matchingProductsitem.id===a){
            cart.remove.matchingProductsitem;
            cartsummayHTML-=matchingProductsitem;
        }

    })



})