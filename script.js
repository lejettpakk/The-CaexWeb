/* =====================================
   THE CAEXWEB
   script.js
===================================== */


/* =====================================
   PRODUCT SEARCH
===================================== */

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase().trim();

        if (!value) {
            searchResults.innerHTML = "";
            return;
        }

        const items = document.querySelectorAll(".item-card");
        let resultsHTML = "";
let matchCount = 0;

const foundItems = new Set();

        items.forEach(item => {

            const title =
                item.querySelector("h4")?.textContent || "";

            const description =
                item.querySelector("p")?.textContent || "";

            const rarity =
                item.querySelector(".rarity-badge")?.textContent || "";

            const searchableText =
                `${title} ${description} ${rarity}`.toLowerCase();

            if (
    searchableText.includes(value) &&
    !foundItems.has(title)
) {
    foundItems.add(title);


                matchCount++;

                const image =
                    item.querySelector("img")?.src || "";

                const price =
                    item.querySelector(".price")?.textContent || "";

                resultsHTML += `
                    <div class="item-card mb-3">
                        <img src="${image}"
                             class="item-image"
                             alt="${title}">
                        <h4>${title}</h4>
                        <p>${description}</p>
                        <div class="price">${price}</div>
                    </div>
                `;
            }
        });

        if (matchCount > 0) {
            searchResults.innerHTML = `
                <div class="merchant-section">
                    <h3 class="merchant-header">
                        Search Results (${matchCount})
                    </h3>
                    <div class="item-grid">
                        ${resultsHTML}
                    </div>
                </div>
            `;
        } else {
            searchResults.innerHTML = `
                <div class="merchant-section">
                    <h3 class="merchant-header">
                        Search Results
                    </h3>
                    <p>No matching items found.</p>
                </div>
            `;
        }

    });

}


/* =====================================
   FUTURE CATEGORY FILTERING
===================================== */

function filterProducts(category) {

    let products =
        document.querySelectorAll(".product");

    products.forEach(product => {

        if (category === "all") {

            product.style.display = "block";

            return;
        }

        if (
            product.classList.contains(category)
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


/* =====================================
   CONTACT FORM VALIDATION
===================================== */

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const message =
            document.getElementById("message");

        const confirmation =
            document.getElementById("confirmation");

        if (
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ) {

            confirmation.style.color = "#ff6b6b";

            confirmation.innerHTML =
                "Please complete all required fields.";

            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value)) {

            confirmation.style.color = "#ff6b6b";

            confirmation.innerHTML =
                "Please enter a valid email address.";

            return;
        }

        confirmation.style.color = "#d4af37";

        confirmation.innerHTML =
            "Message successfully delivered to the Merchant Council.";

        contactForm.reset();

    });

}


/* =====================================
   NAVBAR SCROLL EFFECT
===================================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(0,0,0,0.95)";

        navbar.style.boxShadow =
            "0 5px 15px rgba(0,0,0,0.3)";

    } else {

        navbar.style.background =
            "rgba(0,0,0,0.85)";

        navbar.style.boxShadow =
            "none";

    }

});


/* =====================================
   FADE-IN ON SCROLL
===================================== */

const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.15
    });


document
    .querySelectorAll(
        ".card, .merchant-section, section"
    )
    .forEach(element => {

        element.classList.add("hidden");

        observer.observe(element);

    });


/* =====================================
   BACK TO TOP BUTTON
===================================== */

const backToTop =
    document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.id = "backToTop";

document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.bottom = "25px";
backToTop.style.right = "25px";
backToTop.style.display = "none";
backToTop.style.width = "50px";
backToTop.style.height = "50px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.fontSize = "20px";
backToTop.style.cursor = "pointer";
backToTop.style.background = "#d4af37";
backToTop.style.color = "#000";
backToTop.style.zIndex = "9999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log(
    "%cWelcome to The CaexWeb",
    "color: gold; font-size: 20px; font-weight: bold;"
);

console.log(
    "Commerce Beyond The Clouds"
);

/* =====================================
   MY BAG SYSTEM
===================================== */

const bag = [];

const bagButton = document.getElementById("bagButton");
const bagPanel = document.getElementById("bagPanel");
const bagItems = document.getElementById("bagItems");
const bagCount = document.getElementById("bagCount");

if (bagButton) {
    bagButton.addEventListener("click", () => {
        bagPanel.classList.toggle("open");
    });
}

function renderBag() {
    if (!bagItems) return;

    bagItems.innerHTML = "";

    let total = 0;

    bag.forEach((item, index) => {

        const numericPrice =
            parseInt(item.price.replace(/,/g, ""));

        total += numericPrice;

        bagItems.innerHTML += `
            <div class="bag-item">
                <strong>${item.name}</strong>
                <div>${item.price}</div>

                <button
                    class="remove-item"
                    onclick="removeFromBag(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    bagItems.innerHTML += `
        <hr>
        <div class="bag-total">
            <strong>Total: ${total.toLocaleString()}</strong>
        </div>
    `;

    bagCount.textContent = bag.length;
}

function removeFromBag(index) {
    bag.splice(index, 1);
    renderBag();
}

window.removeFromBag = removeFromBag;

document.querySelectorAll(".add-bag-btn")
.forEach(button => {

    button.addEventListener("click", () => {

        const card =
            button.closest(".item-card");

        const itemName =
            card.querySelector("h4")
            .textContent.trim();

        const itemPrice =
            card.querySelector(".price")
            .textContent.trim();

        bag.push({
            name: itemName,
            price: itemPrice
        });

        renderBag();

        const popup =
            document.getElementById("bagPopup");

        const popupText =
            document.getElementById("bagPopupText");

        popupText.textContent =
            `${itemName} added to your bag!`;

        popup.classList.add("show");

        setTimeout(() => {
            popup.classList.remove("show");
        }, 2000);
    });
});
document
.getElementById("checkoutBtn")
.addEventListener("click", () => {

    localStorage.setItem(
        "bag",
        JSON.stringify(bag)
    );

localStorage.setItem(
    "bag",
    JSON.stringify(bag)
);

window.location.href =
    "checkout.html";
});

document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".slide");

    let currentSlide = 0;

    setInterval(() => {

        slides[currentSlide].classList.remove("active");

        currentSlide =
            (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");

    }, 5000);

});