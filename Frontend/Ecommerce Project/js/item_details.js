// Get HTML elements
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productAvailability = document.getElementById("productAvailability");
const productCategory = document.getElementById("productCategory");
const productDescription = document.getElementById("productDescription");
const productStock = document.getElementById("productStock");
const productImage = document.getElementById("bigImage");
const addToCartBtn = document.getElementById("addToCartBtn");

// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// Load selected product
async function loadProductDetails() {

    if (!productId) {
        productName.textContent = "No product selected";
        addToCartBtn.disabled = true;
        return;
    }

    try {
        const response = await fetch(
            `https://localhost:7105/api/Products/${productId}`
        );

        if (!response.ok) {
            throw new Error("Product not found");
        }

        const product = await response.json();

        // Display product information
        productName.textContent = product.productName;
        productPrice.textContent = `$${product.productPrice}`;
        productAvailability.textContent =
            product.productStock > 0 ? "In Stock" : "Out of Stock";

        productCategory.textContent = product.categoryName;
        productDescription.textContent = product.productDescription;
        productStock.textContent =
            `Available quantity: ${product.productStock}`;

        productImage.src = product.imageUrl;

        // Add selected product to cart
        addToCartBtn.disabled = product.productStock <= 0;

        addToCartBtn.addEventListener("click", function () {
            add_to_cart(product.productId, this);
        });

    } catch (error) {
        console.error("Error loading product:", error);
        productName.textContent = "Product could not be loaded";
        addToCartBtn.disabled = true;
    }
}

// Load discounted products for the On Sale section
async function loadSaleProducts() {
    try {
        const response = await fetch(
            "https://localhost:7105/api/Products?page=1&pageSize=100"
        );

        if (!response.ok) {
            throw new Error("Failed to load sale products");
        }

        const data = await response.json();

        const saleProducts = data.products.filter(product =>
            product.productOldPrice !== null &&
            product.productOldPrice > product.productPrice
        );

        const saleContainer = document.getElementById("swiper_items_sale");

        saleContainer.innerHTML = "";

        saleProducts.forEach(product => {
            const discount = Math.round(
                ((product.productOldPrice - product.productPrice) /
                product.productOldPrice) * 100
            );

            saleContainer.innerHTML += `
                <div class="product swiper-slide">

                    <div class="icons">
                        <span>
                            <i onclick="add_to_cart(${product.productId},this)"
                               class="fa-solid fa-cart-plus"></i>
                        </span>
                        <span><i class="fa-solid fa-heart"></i></span>
                        <span><i class="fa-solid fa-share"></i></span>
                    </div>

                    <a href="item.html?id=${product.productId}">
                        <div class="img_product">
                            <img src="${product.imageUrl}">
                            <img class="img_hover" src="${product.imageUrl}">
                        </div>
                    </a>

                    <h3 class="name_product">
                        <a href="item.html?id=${product.productId}">
                            ${product.productName}
                        </a>
                    </h3>

                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>

                    <div class="price">
                        <p><span>$${product.productPrice}</span></p>
                        <p class="old_price">$${product.productOldPrice}</p>
                        <p class="discount">${discount}% OFF</p>
                    </div>

                </div>
            `;
        });

        // Initialize the On Sale Swiper after loading products
        const saleSlider = document.querySelector(".sale_sec");

        const saleCount =
            saleSlider.querySelectorAll(".swiper-slide").length;

        if (saleCount > 0) {
            new Swiper(saleSlider, {
                slidesPerView: 5,
                slidesPerGroup: 1,
                spaceBetween: 30,
                centeredSlides: false,

                autoplay: {
                    delay: 3000
                },

                navigation: {
                    nextEl: saleSlider.querySelector(".swiper-button-next"),
                    prevEl: saleSlider.querySelector(".swiper-button-prev")
                },

                loop: saleCount > 5,

                breakpoints: {
                    0: {
                        slidesPerView: 1
                    },
                    576: {
                        slidesPerView: 2
                    },
                    768: {
                        slidesPerView: 3
                    },
                    992: {
                        slidesPerView: 4
                    },
                    1200: {
                        slidesPerView: 5
                    }
                }
            });
        }

    } catch (error) {
        console.error("Error loading sale products:", error);
    }
}

loadProductDetails();
loadSaleProducts();