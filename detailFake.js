try{let url=window.location.href
console.log(url);
let urlparams=new URLSearchParams(url.split('?')[1])
console.log(urlparams);
let id=urlparams.get('id')
console.log(id);
let data
async function details() {
    let res=await fetch(`https://fakestoreapi.com/products/${id}`)
    data=await res.json()
    console.log(data);
    
    str=
    `<div class="card"  style="width: 30rem;margin:auto;">
  <img src="${data.image}" class="card-img-top" alt="..." style="width:100%;height:80%;margin:auto;background-color:pink">
  <div class="card-body" >
    <h1 class="card-title" style="font-size:20px;color:purple;text-align:center">${data.title}</h1><br>
     <br><p><strong>Price:</strong> ${data.price}</p>
        
        <br>
        <button onclick="AddtoCart()"  id="btn11" style="background-color:green;margin:auto;width:150px;height:50px;align-item:center">Add to Cart</button>
        
      </div>
      </div>`
    document.getElementById("detailDiv").innerHTML= str;
  } 
details()

function AddtoCart() {
  console.log(data);
  localStorage.setItem(data.id,JSON.stringify(data));
  window.location.href="./cartFetch.html" 
}
}
  catch(error){
    console.log(error);
    
  }
