/* =========================================
   1. PRODUCT DETAILS
========================================= */

const productButtons = document.querySelectorAll(".add-cart");

productButtons.forEach(button => {

    button.addEventListener("click", function() {

        const product = this.closest(".product-card");

        if (!product) return;

        const name = product.querySelector("h3")?.textContent.trim() || "Product";

        const description = product.querySelector(
            ".product-description"
        )?.textContent.trim() || "No description available.";

        alert(
            "☀️ SUN MARKET\n\n" +
            "Product: " + name + "\n\n" +
            "Description: " + description + "\n\n" +
            "Thank you for exploring Sun Market!"
        );

    });

});


/* =========================================
   2. ADVANCED PRODUCT SEARCH
========================================= */

const searchBtn = document.getElementById("searchBtn");

const products = document.querySelectorAll(".product-card");

const productsSection = document.getElementById("products");

let searchMessage = document.getElementById("searchMessage");


// Create search message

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


// Search keywords for each product

const productKeywords = {

    "whey protein": [
        "protein",
        "whey",
        "muscle",
        "growth",
        "recovery",
        "fitness",
        "bodybuilding",
        "nutrition"
    ],

    "creatine": [
        "creatine",
        "strength",
        "performance",
        "power",
        "workout",
        "muscle"
    ],

    "bcaa 2:1:1": [
        "bcaa",
        "amino",
        "amino acids",
        "recovery",
        "workout",
        "training"
    ],

    "vitamin d3": [
        "vitamin",
        "vitamin d",
        "d3",
        "wellness",
        "health",
        "daily wellness"
    ]

};


// Search function

function searchProducts() {

    const searchInput = window.prompt(
        "☀️ SUN MARKET\n\n" +
        "Search for any product.\n\n" +
        "Examples:\n" +
        "• Protein\n" +
        "• Creatine\n" +
        "• BCAA\n" +
        "• Vitamin\n" +
        "• Recovery\n" +
        "• Strength\n" +
        "• Wellness",
        ""
    );


    // Cancel search

    if (searchInput === null) {
        return;
    }


    const search = searchInput.trim().toLowerCase();

    let found = 0;


    // Check every product

    products.forEach(product => {

        const nameElement = product.querySelector("h3");

        const descriptionElement = product.querySelector(
            ".product-description"
        );

        const name = nameElement
            ? nameElement.textContent.trim().toLowerCase()
            : "";

        const description = descriptionElement
            ? descriptionElement.textContent.trim().toLowerCase()
            : "";


        // Get additional keywords

        const keywords = productKeywords[name] || [];

        const searchableText = (
            name + " " +
            description + " " +
            keywords.join(" ")
        ).toLowerCase();


        // Match the search

        const matches =
            search === "" ||
            searchableText.includes(search);


        if (matches) {

            product.style.display = "";

            found++;

        } else {

            product.style.display = "none";

        }

    });


    // Show search results

    if (searchMessage) {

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
                "\". Please try another keyword.";

        }

    }


    // Scroll to products

    if (productsSection) {

        productsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


// Search button event

if (searchBtn) {

    searchBtn.addEventListener("click", searchProducts);

}


/* =========================================
   3. NAVIGATION ACTIVE STATE
========================================= */

const navLinks = document.querySelectorAll(".navigation a");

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


let currentSlide = 0;

let slideTimer;


function changeSlide(index) {

    if (!heroSlides[index]) return;


    dots.forEach(dot => {
        dot.classList.remove("active");
    });


    if (dots[index]) {
        dots[index].classList.add("active");
    }


    if (heroTitle) {
        heroTitle.innerHTML = heroSlides[index].title;
    }


    if (heroDescription) {
        heroDescription.textContent =
            heroSlides[index].description;
    }

}


/* =========================================
   5. AUTOMATIC HERO SLIDESHOW
========================================= */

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


// Click slideshow dots

dots.forEach((dot, index) => {

    dot.addEventListener("click", function() {

        currentSlide = index;

        changeSlide(currentSlide);

        startSlideshow();

    });

});


// Initialize slideshow

if (dots.length > 0 && heroSlides.length > 0) {

    changeSlide(0);

    startSlideshow();

}


/* =========================================
   6. WEBSITE INITIALIZATION
========================================= */

console.log("☀️ SUN MARKET loaded successfully!");

console.log("All-product search initialized.");

console.log("Hero slideshow initialized.");

console.log("Website features initialized.");