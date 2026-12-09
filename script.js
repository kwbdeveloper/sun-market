/* =========================================
   SUN MARKET - JAVASCRIPT
========================================= */


/* =========================================
   1. PRODUCT DETAILS
========================================= */

const productButtons = document.querySelectorAll(".add-cart");

productButtons.forEach(button => {

    button.addEventListener("click", function() {

        const product = this.closest(".product-card");

        if (!product) return;

        const name = product.querySelector("h3").textContent.trim();

        const description = product.querySelector(
            ".product-description"
        ).textContent.trim();

        alert(
            "☀️ SUN MARKET\n\n" +
            "Product: " + name + "\n\n" +
            "Description: " + description + "\n\n" +
            "Thank you for exploring Sun Market!"
        );

    });

});


/* =========================================
   2. IMPROVED PRODUCT SEARCH
========================================= */

const searchBtn = document.getElementById("searchBtn");

const products = document.querySelectorAll(".product-card");

const productsSection = document.getElementById("products");


// Create search message automatically

let searchMessage = document.getElementById("searchMessage");

if (!searchMessage && productsSection) {

    searchMessage = document.createElement("p");

    searchMessage.id = "searchMessage";

    searchMessage.style.textAlign = "center";
    searchMessage.style.margin = "25px 0";
    searchMessage.style.fontWeight = "600";
    searchMessage.style.color = "#244B35";
    searchMessage.style.fontSize = "15px";

    const productGrid = productsSection.querySelector(".product-grid");

    if (productGrid) {

        productGrid.before(searchMessage);

    }

}


// Main search function

function searchProducts() {

    const searchInput = window.prompt(
        "☀️ SUN MARKET\n\n" +
        "What product are you looking for?\n\n" +
        "Examples:\n" +
        "• Whey Protein\n" +
        "• Creatine\n" +
        "• BCAA\n" +
        "• Vitamin D3",
        ""
    );


    // If customer presses Cancel

    if (searchInput === null) {

        return;

    }


    // Clean search input

    const search = searchInput.trim().toLowerCase();


    let found = 0;


    // Search through all products

    products.forEach(product => {

        const name = product.querySelector("h3")
            .textContent.trim().toLowerCase();

        const description = product.querySelector(
            ".product-description"
        ).textContent.trim().toLowerCase();


        // Check whether the product matches

        const matches =
            search === "" ||
            name.includes(search) ||
            description.includes(search);


        // Display matching products

        if (matches) {

            product.style.display = "";

            found++;

        } else {

            product.style.display = "none";

        }

    });


    // Display search results

    if (search === "") {

        searchMessage.textContent =
            "Showing all products.";

    }

    else if (found > 0) {

        searchMessage.textContent =
            found + " product(s) found for \"" +
            searchInput.trim() + "\".";

    }

    else {

        searchMessage.textContent =
            "No products found for \"" +
            searchInput.trim() +
            "\". Please try another search.";

    }


    // Scroll to product section

    if (productsSection) {

        productsSection.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

}


// Search button click event

if (searchBtn) {

    searchBtn.addEventListener("click", searchProducts);

}


/* =========================================
   3. NAVIGATION ACTIVE STATE
========================================= */

const navLinks = document.querySelectorAll(
    ".navigation a"
);

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});


/* =========================================
   4. HERO CAROUSEL
========================================= */

const heroSlides = [

    {
        title: 'Be Stronger.<br><span>Live Healthier.</span>',

        description:
            'Discover quality sports nutrition and fitness supplements to support your active lifestyle.'
    },

    {
        title: 'Fuel Your.<br><span>Performance.</span>',

        description:
            'Find nutrition products designed to support your workouts and fitness goals.'
    },

    {
        title: 'Build Your.<br><span>Best Self.</span>',

        description:
            'Take the next step in your fitness journey with Sun Market.'
    }

];


const dots = document.querySelectorAll(".dot");

const heroTitle = document.querySelector(".hero-text h1");

const heroDescription = document.querySelector(".hero-text p");


function changeSlide(index) {

    // Check whether slide exists

    if (!heroSlides[index]) return;


    // Remove active class from all dots

    dots.forEach(dot => {

        dot.classList.remove("active");

    });


    // Activate selected dot

    if (dots[index]) {

        dots[index].classList.add("active");

    }


    // Change hero heading

    if (heroTitle) {

        heroTitle.innerHTML = heroSlides[index].title;

    }


    // Change hero description

    if (heroDescription) {

        heroDescription.textContent =
            heroSlides[index].description;

    }

}


// Add click events to dots

dots.forEach((dot, index) => {

    dot.addEventListener("click", function() {

        currentSlide = index;

        changeSlide(index);

        startSlideshow();

    });

});


/* =========================================
   5. AUTOMATIC HERO SLIDESHOW
========================================= */

let currentSlide = 0;

let slideTimer;


function startSlideshow() {

    clearInterval(slideTimer);

    slideTimer = setInterval(() => {

        currentSlide++;

        if (currentSlide >= heroSlides.length) {

            currentSlide = 0;

        }

        changeSlide(currentSlide);

    }, 5000);

}


// Start slideshow

if (dots.length > 0 && heroSlides.length > 0) {

    changeSlide(0);

    startSlideshow();

}


/* =========================================
   6. WEBSITE INITIALIZATION
========================================= */

console.log(
    "☀️ SUN MARKET loaded successfully!"
);

console.log(
    "Product search initialized."
);

console.log(
    "Hero slideshow initialized."
);

console.log(
    "Website features initialized."
);