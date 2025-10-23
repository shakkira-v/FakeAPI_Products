
let allProducts = []; // store all products globally
let activeCategory = null;
// Fetch and display products (all or filtered)
async function fetchData(category = null) {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    allProducts = await res.json(); // save all products
    displayProducts(category ? allProducts.filter(p => p.category.toLowerCase() === category.toLowerCase()) : allProducts);
  } catch (error) {
    console.log(error);
  }
}

// Render products into #FetchDiv
function displayProducts(products) {
    const container = document.getElementById("FetchDiv");
  if (!products.length) {
    container.innerHTML = "<p class='text-center mt-4'>No products found</p>";
    return;
  }

  let str = '<div class="row">';
  
  products.forEach((product) => {
    str += `
     <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
        <div class="card h-100 shadow-sm p-2">
        <img src="${product.image}" class="card-img-top img-fluid" style="object-fit:contain;height:200px;">
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${product.title}</h6>
          <p class="text-muted">${product.category}</p>
          <p class="fw-bold">$${product.price}</p>
          <a href="./detailFake.html?id=${product.id}" class="btn btn-primary mt-auto">BUY NOW</a>
        </div>
        </div>
      </div>`;
  });
  str+='</div>'

  container.innerHTML = str || "<p>No products found</p>";
}

// Filter by category
function filterCategory(category) {
  activeCategory=category
  const filtered = allProducts.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
  displayProducts(filtered);


 } 


// Search by title
function filterProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();

  let filtered;

  if (activeCategory) {
    // if a category is selected, search within that category
    filtered = allProducts.filter(p =>
      p.category.toLowerCase().includes(activeCategory.toLowerCase()) &&
      p.title.toLowerCase().includes(query)
    );
  } else {
    // otherwise, search across all products
    filtered = allProducts.filter(p => p.title.toLowerCase().includes(query));
  }

  displayProducts(filtered);
}
function resetCategory() {
  activeCategory = null;
  displayProducts(allProducts);
}

// Load all products on page load
window.onload = () => fetchData();
