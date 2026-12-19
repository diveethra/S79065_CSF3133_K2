
// Shopping cart array
let cart = [];

// Select HTML elements
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toastMessage = document.getElementById("toastMessage");

// Bootstrap toast
const toastElement = document.getElementById("cartToast");
const toast = new bootstrap.Toast(toastElement);

// Add to Cart buttons
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.getAttribute("data-name");
        const price = Number(button.getAttribute("data-price"));

        // Add product to cart
        cart.push({
            name: name,
            price: price
        });

        // Update cart badge
        cartCount.textContent = cart.length;

        // Update modal
        updateCart();

        // Show toast
        toastMessage.textContent = name + " added to cart!";
        toast.show();

    });

});

// Update shopping cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {

        const li = document.createElement("li");

        li.className = "list-group-item d-flex justify-content-between";

        li.textContent = item.name + " - RM " + item.price.toFixed(2);

        cartItems.appendChild(li);

        total += item.price;

    });

    cartTotal.textContent = total.toFixed(2);

}
