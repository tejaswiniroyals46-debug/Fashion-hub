let products = [

{
id:1,
name:"Stylish Kurti",
price:"₹999",
category:"Kurtis",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600"
},

{
id:2,
name:"Designer Saree",
price:"₹1499",
category:"Sarees",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"
},

{
id:3,
name:"Fashion Top",
price:"₹699",
category:"Tops",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
},

{
id:4,
name:"Handbag",
price:"₹799",
category:"Handbags",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600"
},

{
id:5,
name:"Jewellery Set",
price:"₹599",
category:"Jewellery",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600"
},

{
id:6,
name:"Party Saree",
price:"₹1899",
category:"Sarees",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600"
}

];

let cart = 0;
let wishlist = 0;

function loadProducts(items){

let productsDiv =
document.getElementById("products");

productsDiv.innerHTML = "";

items.forEach((product)=>{

productsDiv.innerHTML += `

<div class="card">

<img src="${product.image}"
onclick="openProduct(${product.id})">

<div class="info">

<h3>${product.name}</h3>

<p class="price">
${product.price}
</p>

<p class="rating">
${product.rating}
</p>

<div class="buttons">

<button onclick="addCart()">
Cart
</button>

<button onclick="addWishlist()">
❤️
</button>

<button onclick="buyNow(${product.id})">
Buy
</button>

</div>

</div>

</div>

`;

});

}

function filterProducts(category){

if(category === "All"){

loadProducts(products);

}
else{

let filtered =
products.filter(
p => p.category === category
);

loadProducts(filtered);

}

}

function searchProducts(){

let text =
document.getElementById("searchInput")
.value.toLowerCase();

let filtered =
products.filter(
p => p.name.toLowerCase()
.includes(text)
);

loadProducts(filtered);

}

function addCart(){

cart++;

document.getElementById("cart-count")
.innerText = cart;

alert("Added to Cart");

}

function addWishlist(){

wishlist++;

document.getElementById("wishlist-count")
.innerText = wishlist;

}

function openProduct(id){

let product =
products.find(
p => p.id === id
);

localStorage.setItem(
"selectedProduct",
JSON.stringify(product)
);

window.location.href =
"product.html";

}

function buyNow(id){

openProduct(id);

}

function scrollProducts(){

document.getElementById("productsSection")
.scrollIntoView({
behavior:"smooth"
});

}

function toggleDarkMode(){

document.body.classList.toggle("dark");

}

loadProducts(products);