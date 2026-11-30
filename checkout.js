const bag =
JSON.parse(
localStorage.getItem("bag")
) || [];

const checkoutItems =
document.getElementById("checkoutItems");

const totalPrice =
document.getElementById("totalPrice");

let total = 0;

bag.forEach(item => {

    const price =
    parseInt(
    item.price.replace(/[^0-9]/g, "")
    );

    total += price;

    checkoutItems.innerHTML += `
        <div class="checkout-item">

            <div>
                ${item.name}
            </div>

            <div>
                ${item.price}
            </div>

        </div>
    `;
});

totalPrice.textContent =
`₱${total.toLocaleString()}`;

document
.getElementById("checkoutForm")
.addEventListener("submit", e => {

    e.preventDefault();

    document
    .getElementById(
        "orderSuccessPopup"
    )
    .classList.add("show");

    localStorage.removeItem("bag");
});

function closeOrderPopup() {

    window.location.href =
    "product-catalog.html";
}

document
.getElementById("backToBag")
.addEventListener("click", e => {

    e.preventDefault();

    window.location.href =
        "product-catalog.html";
});