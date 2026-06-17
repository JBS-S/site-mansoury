
"use strict";

document.addEventListener("DOMContentLoaded", () => {
   initMenu();
   initSliders();
});


function initMenu() {
   const html = document.documentElement;
   const body = document.body;
   const icon = document.querySelector(".icon-menu");

   if (!icon) return;

   const openMenu = () => {
      html.classList.add("open-menu");
      body.classList.add("scroll-lock");
   };

   const closeMenu = () => {
      html.classList.remove("open-menu");
      body.classList.remove("scroll-lock");
   };

   const toggleMenu = () => {
      html.classList.contains("open-menu") ? closeMenu() : openMenu();
   };

   icon.addEventListener("click", toggleMenu);

   document.addEventListener("click", (e) => {
      const isInsideMenu = e.target.closest(".menu");
      const isBurger = e.target.closest(".icon-menu");

      if (!isInsideMenu && !isBurger) {
         closeMenu();
      }
   });

   document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
   });

   document.addEventListener("click", (e) => {
      const link = e.target.closest(".menu a[href^='#']");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      closeMenu();
   });
}


let sliderProducts = null;

function initSliders() {
   if (document.querySelector('.slider-featured-products')) {
      const sliderFeaturedProducts = new Swiper('.slider-featured-products', {
         loop: true,

         navigation: {
            nextEl: '.slider-arrow--right',
            prevEl: '.slider-arrow--left',
         },
         breakpoints: {
            320: {
               slidesPerView: 1.5,
               spaceBetween: 16,
            },
            992: {
               slidesPerView: 4,
               spaceBetween: 31,
            },
         },
      });
   }
   if (document.querySelector('.slider-hero')) {
      const sliderHero = new Swiper('.slider-hero', {
         loop: true,
         pagination: {
            el: ".swiper-pagination",
            clickable: true,
         },

         autoplay: {
            delay: 8000,
            disableOnInteraction: false,
         },

      });
   }
   function handleProductsSlider() {
      const sliderElement = document.querySelector('.slider-products');

      if (!sliderElement) return;

      if (window.innerWidth <= 992 && !sliderProducts) {
         sliderProducts = new Swiper('.slider-products', {
            loop: true,
            navigation: {
               nextEl: '.slider-arrow--right',
               prevEl: '.slider-arrow--left',
            },

            spaceBetween: 16,
            breakpoints: {
               480: {
                  slidesPerView: 2,
               },

            },
         });
      }

      else if (window.innerWidth > 992 && sliderProducts) {
         sliderProducts.destroy(true, true);
         sliderProducts = null;
      }
   }


   handleProductsSlider();


   window.addEventListener('resize', handleProductsSlider);
}




