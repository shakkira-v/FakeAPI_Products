

    async function fetchData() {
        try{
       const res=await fetch("https://fakestoreapi.com/products") 
       console.log(res);
       const productss=await res.json()
       console.log(productss);
       let str=``
       productss.map((product)=>{
        str+=`<div class="card" style="width: 28rem;">
            <img src="${product.image}" class="card-img-top" alt="...">
            <div class="card-body">
                 <h5 class="card-title">${product.title}</h5>
                <p class="card-text">${product.description}</p>
                <a href="./detailFake.html?id=${product.id}"class="btn btn-primary">BUY NOW</a>
            </div>
        </div>`
       })
       document.getElementById('FetchDiv').innerHTML = str
       
    }   
      catch(error){
console.log(error);

      }

} 
    
    fetchData()


