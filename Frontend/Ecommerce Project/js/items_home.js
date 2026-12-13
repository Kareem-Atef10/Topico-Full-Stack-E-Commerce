
fetch('https://localhost:7105/api/Products?page=1&pageSize=100')
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }

        return response.json();
    })
    .then(data => {

        const products = data.products;

        const swiper_items_sale =
            document.getElementById("swiper_items_sale");

        const other_product_swiper =
            document.getElementById("other_product_swiper");

        const other_product_swiper2 =
            document.getElementById("other_product_swiper2");

        // Keep the products available to the rest of the frontend
        all_products_json = products;


        // Reusable function to generate a product card
        function displayProducts(productsList, container) {

            productsList.forEach(product => {

                container.innerHTML += `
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
                                product.productOldPrice &&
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
        }


        // Filter products by category
        const computerProducts = products.filter(product =>
            product.categoryId === 4
        );

        const mobileProducts = products.filter(product =>
            product.categoryId === 5
        );


        // Display computer products
        displayProducts(
            computerProducts,
            other_product_swiper
        );


        // Display mobile phone products
        displayProducts(
            mobileProducts,
            other_product_swiper2
        );


        // Filter products that have a valid discount
        const saleProducts = products.filter(product =>
            product.productOldPrice !== null &&
            product.productOldPrice > product.productPrice
        );


        // Display sale products
        displayProducts(
            saleProducts,
            swiper_items_sale
        );


        // Initialize sliders AFTER adding all products
        initHomeProductSwipers();

    })
    .catch(error => {
        console.error('Error loading products:', error);
    });