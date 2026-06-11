export const cart=[{
    productId: `15b6fc6f-327a-4ec4-896f-486349e85a3d`,
    quantity: 2
},{
    productId: `e43638ce-6aa0-4b85-b27f-e1d07eb678c6`,
    quantity: 1

}];
function cart2(){
    cartQuantity=0;
  const productName =button.dataset.productName;
  let matchingItem;
  cart.forEach((item)=>{

    if(productName===item.productName){
      matchingItem=item;
    }})
    if(matchingItem){
      matchingItem.quantity+=Number(a);
    }
    else{
      cart.push({
        productName:productName,
        quantity:Number(a)
      })
    }
    

cart.forEach((item)=>{
  cartQuantity+=item.quantity;
})
document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;}