
const product_div = document.getElementById("product_div");
const categories_filter = document.getElementById("categories_filter");

const productsApi = "https://localhost:7105/api/Products";
const categoriesApi = "https://localhost:7105/api/Categories";

// Load and display products
function loadProducts(categoryId = null) {

    let url = `${productsApi}?page=1&pageSize=100`;

    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get("search");

    if (searchTerm) {
        url += `&search=${encodeURIComponent(searchTerm)}`;
    }

    if (categoryId !== null) {
        url += `&categoryId=${categoryId}`;
    }

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            return response.json();
        })
        .then(data => {

            const products = data.products;

            // Keep products available to other frontend scripts
            all_products_json = products;

            // Clear previous products before displaying new ones
            product_div.innerHTML = "";

            products.forEach(product => {

                product_div.innerHTML += `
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
                            ${
                                product.productOldPrice !== null &&
                                product.productOldPrice > product.productPrice
                                ? `
                                    <p>
                                        <span>$${product.productPrice}</span>
                                    </p>

                                    <p class="old_price">
                                        $${product.productOldPrice}
                                    </p>

                                    <p class="discount">
                                        ${Math.round(
                                            ((product.productOldPrice - product.productPrice) /
                                            product.productOldPrice) * 100
                                        )}% OFF
                                    </p>
                                `
                                : `
                                    <p>
                                        <span>$${product.productPrice}</span>
                                    </p>
                                `
                            }
                        </div>

                    </div>`;
            });

            if (products.length === 0) {
                product_div.innerHTML =
                    "<p>No products found in this category.</p>";
            }

        })
        .catch(error => {
            console.error("Error loading products:", error);
            product_div.innerHTML = "<p>Failed to load products.</p>";
        });
}


// Load categories from the backend
function loadCategories() {

    fetch(categoriesApi)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch categories");
            }

            return response.json();
        })
        .then(categories => {

            categories_filter.innerHTML = "";

            categories.forEach(category => {

                categories_filter.innerHTML += `
                    <div class="item">
                        <span>${category.categoryName}</span>
                        <input type="checkbox"
                               value="${category.categoryId}">
                    </div>`;
            });

            // Handle category selection
            const categoryCheckboxes =
                categories_filter.querySelectorAll('input[type="checkbox"]');

            categoryCheckboxes.forEach(checkbox => {

                checkbox.addEventListener("change", function () {

                    // Only one category can be selected at a time
                    categoryCheckboxes.forEach(otherCheckbox => {
                        if (otherCheckbox !== this) {
                            otherCheckbox.checked = false;
                        }
                    });

                    if (this.checked) {
                        loadProducts(this.value);
                    } else {
                        loadProducts();
                    }

                });

            });

        })
        .catch(error => {
            console.error("Error loading categories:", error);
            categories_filter.innerHTML = "<p>Failed to load categories.</p>";
        });
}


// Initial loading
loadProducts();
loadCategories();