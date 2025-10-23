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
    `<div class="card h-100" >
  <img src="${data.image}" class="card-img-top" alt="..." style="width:100%;height:80%;margin:auto;background-color:transparent;object-fit:cover">
  <div class="card-body d-flex flex-column" >
    <h5 class="card-title text-center text-truncate" >${data.title}</h1><br>
    <p "fw-bold text-center"><strong>Price:</strong> ${data.price}</p>
        <button onclick="AddtoCart()"  id="btn11"   class="btn btn-success mt-auto"style="background-color:green;margin:auto;width:150px;height:50px;align-item:center">Add to Cart</button> 
      </div>
      </div>`
    document.getElementById("detailDiv").innerHTML= str;
    document.getElementById('description').innerHTML=data.description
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
