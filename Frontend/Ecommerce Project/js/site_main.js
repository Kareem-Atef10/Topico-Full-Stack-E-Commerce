
// Open & close cart

var cart = document.querySelector('.cart');

function open_cart() {
    cart.classList.add('active');
}

function close_cart() {
    cart.classList.remove('active');
}


// Change item image

let bigImage = document.getElementById("bigImage");

function changeItemImage(img) {
    bigImage.src = img;
}


// Cart API configuration

var all_products_json;

const userId = 2;
const cartApi = `https://localhost:7105/api/cart/${userId}`;

var items_in_cart = document.querySelector(".items_in_cart");

let product_cart = [];


// Cart elements

let count_item = document.querySelector('.count_item');
let count_item_cart = document.querySelector('.count_item_cart');
let price_cart_total = document.querySelector('.price_cart_total');
let price_cart_Head = document.querySelector('.price_cart_Head');


// Retrieve cart from database

async function loadCart() {

    try {
        const response = await fetch(cartApi);

        if (!response.ok) {
            throw new Error("Failed to load cart");
        }

        const data = await response.json();

        product_cart = data.items;

        getCartItems();

    } catch (error) {
        console.error("Error loading cart:", error);
    }
}


// Add item to cart

async function add_to_cart(id, btn) {

    try {

        const response = await fetch(`${cartApi}/items`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                productId: id,
                quantity: 1
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add product to cart");
        }

        await loadCart();

       

    } catch (error) {
        console.error("Error adding product:", error);
        alert("Could not add product to cart.");
    }
}


// Display cart items

function getCartItems() {

    let total_price = 0;
    let item_c = "";

    for (let i = 0; i < product_cart.length; i++) {

        const item = product_cart[i];

        item_c += `
            <div class="item_cart">

                <img src="${item.imageUrl}">

                <div class="content">
                    <h4>${item.productName}</h4>

                    <p class="price_cart">
                         $${item.unitPrice} each
                    </p>

                    <div class="quantity_controls">
                        <button onclick="change_cart_quantity(${item.productId}, ${item.quantity - 1})">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="change_cart_quantity(${item.productId}, ${item.quantity + 1})">+</button>
                    </div>

                    <p>Subtotal: $${item.subtotal}</p>
                </div>

                <button onclick="remove_from_cart(${item.productId})"
                        class="delete_item">
                    <i class="fa-solid fa-trash-can"></i>
                </button>

            </div>
        `;

        total_price += item.subtotal;
    }

    items_in_cart.innerHTML = item_c;

    price_cart_Head.innerHTML = "$" + total_price;

    count_item.innerHTML = product_cart.length;

    count_item_cart.innerHTML =
        ` (${product_cart.length} Item in Cart)`;

    price_cart_total.innerHTML = "$" + total_price;
}


// Remove item from cart

async function remove_from_cart(productId) {

    try {

        const response = await fetch(
            `${cartApi}/items/${productId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to remove product");
        }

        await loadCart();

    } catch (error) {
        console.error("Error removing product:", error);
        alert("Could not remove product from cart.");
    }
}

async function change_cart_quantity(productId, newQuantity) {

    // Quantity 0 means remove the product completely
    if (newQuantity <= 0) {
        await remove_from_cart(productId);
        return;
    }

    try {
        const response = await fetch(
            `${cartApi}/items/${productId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    quantity: newQuantity
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update quantity");
        }

        await loadCart();

    } catch (error) {
        console.error("Error updating quantity:", error);
        alert("Could not update product quantity.");
    }
}


// Load cart when page opens

loadCart();


// Back to top

let back_to_top = document.querySelector(".back_to_top");

if (back_to_top) {
    back_to_top.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

// Product Search
const searchForm = document.getElementById("searchForm");

if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const searchInput = document.getElementById("searchInput");
        const searchTerm = searchInput.value.trim();

        if (searchTerm) {
            window.location.href =
                `all_products.html?search=${encodeURIComponent(searchTerm)}`;
        }
    });
}