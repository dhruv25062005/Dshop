let allProducts = [];

fetch("/api/products")
.then(res => res.json())
.then(products => {

    allProducts = products;

    displayProducts(products);

});

function displayProducts(products){

    let output = "";

    products.forEach(product => {

        output += `
        <div class="card">

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart('${product._id}')">
                Add To Cart
            </button>

            <br><br>

            <a href="product.html?id=${product._id}">
                View Details
            </a>

        </div>
        `;
    });

    document.getElementById("products").innerHTML =
    output;
}

function searchProducts(){

    const searchValue =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    const filteredProducts =
    allProducts.filter(product =>

        product.name
        .toLowerCase()
        .includes(searchValue)

    );

    displayProducts(filteredProducts);
}