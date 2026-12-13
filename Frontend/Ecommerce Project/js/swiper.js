
/* Main sidebar slider */

document.querySelectorAll(".slide-swp").forEach(slider => {

    new Swiper(slider, {
        pagination: {
            el: slider.querySelector(".swiper-pagination"),
            dynamicBullets: true,
            clickable: true
        },

        autoplay: {
            delay: 2500
        },

        loop: true
    });

});


/* Initialize homepage product sliders after products are loaded */

function initHomeProductSwipers() {

    // On Sale slider
    const saleSlider = document.querySelector(".sale_sec");

    if (saleSlider) {

        const saleCount =
            saleSlider.querySelectorAll(".swiper-slide").length;

        new Swiper(saleSlider, {
            slidesPerView: Math.min(5, saleCount || 1),
            spaceBetween: 30,
            slidesPerGroup: 1,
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
                    slidesPerView:3
                },
                992: {
                    slidesPerView:4
                },
                1200: {
                    slidesPerView:5
                }
            }
        });

    }


    // Computer and Mobile Products sliders
    document.querySelectorAll(".product_swip").forEach(slider => {

        const productCount =
            slider.querySelectorAll(".swiper-slide").length;

        new Swiper(slider, {
            slidesPerView: 4,
            spaceBetween: 30,
            slidesPerGroup: 1,

            autoplay: {
                delay: 3000
            },

            navigation: {
                nextEl: slider.querySelector(".swiper-button-next"),
                prevEl: slider.querySelector(".swiper-button-prev")
            },

            // Enable looping when there are enough products
            loop: productCount > 4,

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
                }
            }
        });

    });

}