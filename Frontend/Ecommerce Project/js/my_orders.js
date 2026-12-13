
// API configuration
const ordersUserId = 2;
const ordersApi = `https://localhost:7105/api/orders/${ordersUserId}`;

// HTML elements
const ordersContainer = document.getElementById("ordersContainer");
const ordersMessage = document.getElementById("ordersMessage");

// Order status steps
const orderStatuses = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered"
];

// Format order date
function formatOrderDate(date) {
    return new Date(date).toLocaleString();
}

// Display order progress
function displayOrderProgress(status) {

    if (status === "Cancelled") {
        return `
            <p style="color: #e74c3c; font-weight: bold;">
                <i class="fa-solid fa-circle-xmark"></i>
                This order has been cancelled.
            </p>
        `;
    }

    const currentIndex = orderStatuses.indexOf(status);

    return `
        <div style="display: flex; justify-content: space-between;
                    gap: 8px; margin-top: 25px; flex-wrap: wrap;">

            ${orderStatuses.map((step, index) => `
                <div style="flex: 1; min-width: 65px; text-align: center;">

                    <div style="
                        width: 30px;
                        height: 30px;
                        border-radius: 50%;
                        margin: auto;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background: ${index <= currentIndex ? 'var(--main-color)' : '#ddd'};
                        color: white;
                    ">
                        ${index < currentIndex
                            ? '<i class="fa-solid fa-check"></i>'
                            : index + 1}
                    </div>

                    <p style="font-size: 12px; margin-top: 8px;">
                        ${step}
                    </p>

                </div>
            `).join("")}

        </div>
    `;
}

// Display orders
function displayOrders(orders) {

    ordersContainer.innerHTML = "";

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <p style="text-align: center;">
                You haven't placed any orders yet.
            </p>
        `;
        return;
    }

    orders.forEach(order => {

        const orderCard = document.createElement("div");

        orderCard.style.cssText = `
            border: 1px solid #eee;
            border-radius: 10px;
            padding: 25px;
            margin-bottom: 25px;
        `;

        orderCard.innerHTML = `
            <div style="display: flex; justify-content: space-between;
                        flex-wrap: wrap; gap: 15px;">

                <div>
                    <h3>Order #${order.orderId}</h3>
                    <p style="color: var(--parg-color); margin-top: 8px;">
                        ${formatOrderDate(order.orderDate)}
                    </p>
                </div>

                <div>
                    <span style="font-weight: bold; color: var(--main-color);">
                        ${order.orderStatus}
                    </span>
                </div>

            </div>

            <hr style="margin: 20px 0;">

            <h4>Order Items</h4>

            ${order.items.map(item => `
                <div style="display: flex; justify-content: space-between;
                            gap: 10px; margin-top: 15px; flex-wrap: wrap;">

                    <p>
                        ${item.productName} × ${item.quantity}
                    </p>

                    <p>$${item.subtotal}</p>

                </div>
            `).join("")}

            <hr style="margin: 20px 0;">

            <div style="display: flex; justify-content: space-between;">
                <h4>Total Amount</h4>
                <h4 style="color: var(--main-color);">
                    $${order.totalAmount}
                </h4>
            </div>

            <h4 style="margin-top: 25px;">Delivery Progress</h4>

            ${displayOrderProgress(order.orderStatus)}
        `;

        ordersContainer.appendChild(orderCard);
    });
}

// Load orders from API
async function loadOrders() {

    try {

        const response = await fetch(ordersApi);

        if (!response.ok) {
            throw new Error("Failed to load your orders.");
        }

        const orders = await response.json();

        displayOrders(orders);

    } catch (error) {

        console.error("Error loading orders:", error);

        ordersMessage.textContent = error.message;

        ordersContainer.innerHTML = "";
    }
}

// Load orders when page opens
loadOrders();