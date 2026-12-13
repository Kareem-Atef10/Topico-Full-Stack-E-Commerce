// API configuration
const checkoutUserId = 2;
const checkoutCartApi = `https://localhost:7105/api/cart/${checkoutUserId}`;
const checkoutOrderApi = `https://localhost:7105/api/Orders/${checkoutUserId}`;

// HTML elements
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const orderMessage = document.getElementById("orderMessage");

// Load cart from database
async function loadCheckoutCart() {
    try {
        const response = await fetch(checkoutCartApi);

        if (!response.ok) {
            throw new Error("Failed to load cart");
        }

        const cart = await response.json();

        displayCheckoutItems(cart);

    } catch (error) {
        console.error("Error loading checkout cart:", error);
        checkoutItems.innerHTML = "<p>Could not load your cart.</p>";
        placeOrderBtn.disabled = true;
    }
}

// Display cart products
function displayCheckoutItems(cart) {
    checkoutItems.innerHTML = "";

    if (!cart.items || cart.items.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
        checkoutTotal.textContent = "$0";
        placeOrderBtn.disabled = true;
        return;
    }

    cart.items.forEach(item => {
        checkoutItems.innerHTML += `
            <div class="item_cart">
                <img src="${item.imageUrl}" alt="${item.productName}">

                <div class="content">
                    <h4>${item.productName}</h4>
                    <p class="price_cart">
                        $${item.unitPrice} × ${item.quantity}
                    </p>
                    <p>Subtotal: $${item.subtotal}</p>
                </div>
            </div>
        `;
    });

    checkoutTotal.textContent = `$${cart.totalPrice}`;
    placeOrderBtn.disabled = false;
}

// Place order
async function placeOrder() {
    const checkoutForm = document.querySelector(".checkout form");

    if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
    }

    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = "Processing...";
    const recipientName = document.getElementById("checkoutName").value.trim();
    const contactEmail = document.getElementById("checkoutEmail").value.trim();
    const phoneNumber = document.getElementById("checkoutPhone").value.trim();
    const deliveryAddress = document.getElementById("checkoutAddress").value.trim();
    // Validate Egyptian phone number
    const phoneRegex = /^(010|011|012|015)\d{8}$/;

    if (!phoneRegex.test(phoneNumber)) {
        orderMessage.textContent = "Please enter a valid Egyptian phone number (11 digits).";
        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = "Place Order";
        return;
    }

    orderMessage.textContent = "";

    try {
        const response = await fetch(checkoutOrderApi, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                recipientName: recipientName,
                contactEmail: contactEmail,
                phoneNumber: phoneNumber,
                deliveryAddress: deliveryAddress
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to place order");
        }

        // Display order confirmation
        checkoutItems.innerHTML = `
            <h3>Order placed successfully!</h3>
            <p>Order ID: ${result.orderId}</p>
            <p>Status: ${result.orderStatus}</p>
            <h4>Order Items:</h4>
            ${result.items.map(item => `
                <p>
                    ${item.productName} × ${item.quantity}
                    — $${item.subtotal}
                </p>
            `).join("")}
        `;

        checkoutTotal.textContent = `$${result.totalAmount}`;

        orderMessage.textContent = "Thank you for your purchase!";

        placeOrderBtn.textContent = "Order Placed";

        // Refresh the shared cart displayed in the header
        if (typeof loadCart === "function") {
            await loadCart();
        }

    } catch (error) {
        console.error("Error placing order:", error);

        orderMessage.textContent = error.message;

        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = "Place Order";
    }
}

// Button event
placeOrderBtn.addEventListener("click", placeOrder);

// Load cart when checkout page opens
loadCheckoutCart();