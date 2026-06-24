let cart =
JSON.parse(localStorage.getItem("cart")) || [];

// Add Product To Cart
function addToCart(id) {

    fetch(`/api/products/${id}`)
    .then(res => res.json())
    .then(product => {

        let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert("Product Added To Cart");
    });

}

// Display Cart Items
if (document.getElementById("cartItems")) {

    const cartContainer =
    document.getElementById("cartItems");

    let html = "";
    let total = 0;

    if(cart.length === 0){

        html = `
        <div class="empty-cart">
            Your Cart is Empty
        </div>
        `;

    }else{

        cart.forEach((item,index)=>{

            total += item.price;

            html += `
            <div class="cart-item">

                <div class="item-info">

                    <img
                    src="${item.image}"
                    class="item-img"
                    alt="${item.name}">

                    <div>

                        <h3>${item.name}</h3>

                        <p>${item.description}</p>

                        <h4>₹${item.price}</h4>

                    </div>

                </div>

                <button
                onclick="removeItem(${index})"
                style="
                padding:10px 15px;
                border:none;
                background:red;
                color:white;
                border-radius:5px;
                cursor:pointer;">
                Remove
                </button>

            </div>
            `;
        });

    }

    cartContainer.innerHTML = html;

    if(document.getElementById("itemCount")){
        document.getElementById("itemCount").innerText =
        cart.length;
    }

    if(document.getElementById("total")){
        document.getElementById("total").innerText =
        "₹" + total;
    }
}

// Remove Product
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    location.reload();
}

// Checkout
function checkout(){

    if(cart.length === 0){

        alert("Cart is Empty");

        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    fetch("/api/orders", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            products: cart,

            totalAmount: total

        })

    })

    .then(res => res.json())

    .then(data => {

        alert(data.message);

        localStorage.removeItem("cart");

        window.location = "index.html";

    })

    .catch(err => {

        console.log(err);

        alert("Order Failed");

    });
}