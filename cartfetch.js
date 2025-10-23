    // try{
    //     function cart(){
    // console.log(localStorage.length);
    // let str=``
    //  subtotal=0,grand=0,delivery=50
    // for (i=0;i<localStorage.length;i++) {
    //     let key =localStorage.key(i);
    //     console.log(i);
    //    let value = JSON.parse(localStorage.getItem(key))
    //     console.log(value);
        
    //     str+=`
         
        
    //     <div class="card">
    //     <div id="detailDiv" >
    //     <img src="${value.image}" class="card-img-top" alt="..." style="width:50%;height:50%;margin:auto;background-color:grey">
    //     <div class="card-body d-flex flex-column">
    //     <h4 class="card-title" style="font-size:16px">${value.title}</h4>
    //    <span><strong>RATING: ${value.rating.rate}</strong></span>
    //     <div class="fw-bold" style="color:red;font-size:20px;">PRICE: $${value.price}</div>
        
    //     <button onclick="RemovefromCart(${value.id})" class="btn btn-warning" style="margin:auto;width:150px;height:50px;align-item:center">REMOVE</button>
        
    //     </div>
       
    //     </div>`;
    // subtotal=subtotal+value.price 

    // document.getElementById("cartProduct").innerHTML=str  
   
    
        
    // }
    // grand=(subtotal+delivery).round()

    // document.getElementById('count').innerHTML='Product count:'+i
    // document.getElementById('Subtotal').innerHTML='Product price: ₹             '+subtotal
    // document.getElementById('Gtotal').innerHTML='Grand total :₹'+grand

    
    



    
    // }
    // cart()
    // function RemovefromCart(id) {
        
    //     localStorage.removeItem(id)
    //     cart();
        
    // }
    
    // }
    
    
   


    // function Cart(){

    //     for(i=0;i<localStorage.length;i++){
    //         let key = localStorage.key(i)
    //         console.log(i);
    //         const value = JSON.parse(localStorage.getItem(key))
    //         console.log(value);
            
            
    //     }

    // }Cart()

   try{
  function cart() {
      const cartContainer = document.getElementById("cartProduct");
    const countDiv = document.getElementById("count");
    const subtotalDiv = document.getElementById("Subtotal");
    const grandDiv = document.getElementById("Gtotal");
    const sideDiv=document.getElementById("sideCart")

    cartContainer.innerHTML = ""; // clear existing content
    let subtotal = 0;
    const delivery = 50;

    // If cart is empty
    if (localStorage.length === 0) {
      cartContainer.innerHTML = `<h3 class="text-center text-danger">Your cart is empty!</h3>`;
      countDiv.innerHTML = "";
      subtotalDiv.innerHTML = "";
      grandDiv.innerHTML = "";
      sideDiv.innerHTML=`<h4 style="margin-top:160px;margin:auto;color:red">The cart is Empty!!!</h4>`
      return;
    }
        for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const value = JSON.parse(localStorage.getItem(key));

      subtotal += value.price;

      cartContainer.innerHTML += `
        <div class="card shadow text-center" style="padding:10px; border-radius:10px;">
          <img src="${value.image}" alt="Product Image" 
               class="card-img-top" 
               style="width:100%; height:200px; object-fit:contain; border-radius:10px; background-color:#f8f9fa;">
          <div class="card-body">
            <h5 class="card-title" style="font-size:16px;">${value.title}</h5>
            <p><strong>Rating:</strong> ${value.rating?.rate ?? "N/A"}</p>
            <p class="fw-bold text-danger">₹${value.price}</p>
            <button onclick="RemovefromCart(${value.id})" 
                    class="btn btn-warning btn-sm w-100 mt-2">
              Remove
            </button>
          </div>
        </div>
      `;
    }

    
    const grand = (subtotal + delivery).toFixed(2);

    // update totals
    countDiv.innerHTML = `Product count: ${localStorage.length}`;
    subtotalDiv.innerHTML = `Subtotal: ₹${subtotal.toFixed(2)}`;
    grandDiv.innerHTML = `Grand Total: ₹${grand}`;
  }

  // Remove item from cart
  function RemovefromCart(id) {
    localStorage.removeItem(id);
    cart(); // refresh cart after removing
  }
  function clearCart() {
  localStorage.clear();
  cart();
}
  // Run cart() when page loads
  window.onload = cart;
   }
   catch(error){
    console.log(error);
    
   }



    