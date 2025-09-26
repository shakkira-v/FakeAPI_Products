    try{
        function cart(){
    console.log(localStorage.length);
    let str=``
     subtotal=0,grand=0,delivery=50
    for (i=0;i<localStorage.length;i++) {
        let key =localStorage.key(i);
        console.log(i);
       let value = JSON.parse(localStorage.getItem(key))
        console.log(value);
        
        str+=`
         <div id="count" style="text-align:center;font-size:24px;padding:4px;"></div>
        <div id="Subtotal" style="text-align:right;font-size:24px;padding:4px;"></div>
        <div id="Gtotal"  style="text-align:right;font-size:24px;padding:4px;"> </div>
        
        <div class="card">
        <img src="${value.image}" class="card-img-top" alt="..." style="width:80%;height:80%;margin:auto;background-color:pink"">
        <h1 class="title">${value.title}</h1>
       <p class="desc"> ${value.description}</p>
        <div class="price" style="color:red;font-size:20px;">$${value.price}</div>
        
        <button onclick="RemovefromCart(${value.id})" class="btn btn-danger" style="margin:auto;width:150px;height:50px;align-item:center">REMOVE</button>
        
        </div>
       
        </div>`;
    subtotal=subtotal+value.price 

    document.getElementById("cartProduct").innerHTML=str  
   
    
        
    }
    grand=subtotal+delivery

    document.getElementById('count').innerHTML='Product count:'+i
    document.getElementById('Subtotal').innerHTML='Product price: ₹'+subtotal
    document.getElementById('Gtotal').innerHTML='Grand Total(Product price+Delivery Charge(₹50)  :₹'+grand

    
    



    
    }
    cart()
    function RemovefromCart(id) {
        
        localStorage.removeItem(id)
        cart();
        
    }
    
    }
    
    
    catch(error){
        console.log(error);
        
    }
    


    // function Cart(){

    //     for(i=0;i<localStorage.length;i++){
    //         let key = localStorage.key(i)
    //         console.log(i);
    //         const value = JSON.parse(localStorage.getItem(key))
    //         console.log(value);
            
            
    //     }

    // }Cart()