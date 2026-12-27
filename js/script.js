
console.log("Restaurant Soblèno : JavaScript fonctionne !");



// Récupération des éléments

const modal = document.getElementById("addToCartModal");
const closeModal = document.getElementById("closeModal");
const addButtons = document.querySelectorAll(".add-to-cart-btn");
const modalProductName = document.getElementById("modalProductName");
const modalProductPrice = document.getElementById("modalProductPrice");
const portionContainer = document.getElementById("portionContainer");
const portionSelect = document.getElementById("portionSelect");
const productQuantity = document.getElementById("productQuantity");
const modalSubtotal = document.getElementById("modalSubtotal");
const confirmAddToCart = document.getElementById("confirmAddToCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkoutButton = document.getElementById("checkoutButton");
const orderTypeInputs = document.querySelectorAll('input[name="orderType"]');

const deliveryAddress = document.getElementById("deliveryAddress");
const customerAddress = document.getElementById("customerAddress");
let currentProductPrice = 0;
let cart = [];

function validateOrder() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return false;
    }

    const selectedOrderType = document.querySelector(
        'input[name="orderType"]:checked'
    );

    if (!selectedOrderType) {
        alert("Veuillez choisir Livraison ou Retrait.");
        return false;
    }

    if (
        selectedOrderType.value === "Livraison" &&
        customerAddress.value.trim() === ""
    ) {
        alert("Veuillez saisir votre adresse de livraison.");
        return false;
    }

    return true;
}



checkoutButton.addEventListener("click", () => {
    if (!validateOrder()) {
        return;
    }

    const orderDetails = getOrderDetails();

    let message = "Bonjour Restaurant Soblèno !\n";
    message += "Je souhaite passer une commande.\n\n";

    message += "*MA COMMANDE*\n";

    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        message += `- ${item.name} x ${item.quantity}`;
        message += ` = ${subtotal.toLocaleString("fr-FR")} FCFA\n`;
    });

    message += `\n*TOTAL : ${total.toLocaleString("fr-FR")} FCFA*\n`;

    message += `\n*Mode de réception :* ${orderDetails.orderType}\n`;

    if (orderDetails.orderType === "Livraison") {
        message += `*Adresse :* ${orderDetails.address}\n`;
    }

    message += "\nMerci !";

    const phone = "2290144444448";

    const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});



function getOrderDetails() {
    const selectedOrderType = document.querySelector(
        'input[name="orderType"]:checked'
    );

    const address = customerAddress.value.trim();

    return {
        orderType: selectedOrderType ? selectedOrderType.value : "",
        address: address
    };
}


orderTypeInputs.forEach(input => {
    input.addEventListener("change", () => {
        const selectedOrderType = document.querySelector(
            'input[name="orderType"]:checked'
        );

        if (!selectedOrderType) return;

        console.log("Mode de réception :", selectedOrderType.value);

        if (selectedOrderType.value === "Livraison") {
            deliveryAddress.style.display = "block";
            customerAddress.required = true;
        } else {
            deliveryAddress.style.display = "none";
            customerAddress.required = false;
            customerAddress.value = "";
        }
    });
});




function updateModalSubtotal() {

    if (portionSelect.value !== "") {
        currentProductPrice = Number(portionSelect.value);
    }

    const quantity = Number(productQuantity.value) || 1;

    const subtotal = currentProductPrice * quantity;

    modalSubtotal.textContent =
        subtotal.toLocaleString("fr-FR") + " FCFA";
}


portionSelect.addEventListener("change", () => {
    updateModalSubtotal();
});

// Afficher le contenu du panier

function displayCart() {

    cartItems.innerHTML = "";

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
);

cartCount.textContent = count;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Votre panier est vide.</p>";
        cartTotal.textContent = "0 FCFA";
        return;
    }

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;
        total += subtotal;

cartItems.innerHTML += `
    <p>
        ${item.name} <br>

        <button
            class="decrease-quantity"
            data-name="${item.name}"
            data-price="${item.price}">
            −
        </button>

        ${item.quantity}

        <button
            class="increase-quantity"
            data-name="${item.name}"
            data-price="${item.price}">
            +
        </button>

        <br>

        Prix unitaire : ${item.price.toLocaleString("fr-FR")} FCFA
        <br>

        Sous-total : ${subtotal.toLocaleString("fr-FR")} FCFA

        <br>

        <button
            class="remove-cart-item"
            data-name="${item.name}"
            data-price="${item.price}">
            Supprimer
        </button>
    </p>
`;

    });

    cartTotal.textContent = total.toLocaleString("fr-FR") + " FCFA";

  // Augmenter la quantité

document.querySelectorAll(".increase-quantity").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const item = cart.find(product =>
            product.name === name && product.price === price
        );

        if (item) {
            item.quantity++;
        }

        displayCart();

    });

});

  // Diminuer la quantité

document.querySelectorAll(".decrease-quantity").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const item = cart.find(product =>
            product.name === name && product.price === price
        );

        if (item && item.quantity > 1) {
            item.quantity--;
        }

        displayCart();

    });

});
  

  document.querySelectorAll(".remove-cart-item").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        cart = cart.filter(item =>
            !(item.name === name && item.price === price)
        );

        displayCart();

    });

});
}


productQuantity.addEventListener("input", updateModalSubtotal);

// Ouvrir la fenêtre

addButtons.forEach(button => {
    button.addEventListener("click", () => {

        const productName = button.dataset.name;
        const productPrice = button.dataset.price;
        const productPrices = button.dataset.prices;

        modalProductName.textContent = productName;

        productQuantity.value = 1;

        if (productPrices) {
            const prices = productPrices.split(",").map(Number);

            portionContainer.style.display = "block";

            portionSelect.innerHTML = `
                <option value="">Choisir un prix</option>
                ${prices.map(price => `
                    <option value="${price}">
                        ${price.toLocaleString("fr-FR")} FCFA
                    </option>
                `).join("")}
            `;

            currentProductPrice = 0;
            modalProductPrice.textContent = "Choisissez un prix";

        } else {
            currentProductPrice = Number(productPrice);

            portionContainer.style.display = "none";

            modalProductPrice.textContent =
                currentProductPrice.toLocaleString("fr-FR") + " FCFA";
        }

        updateModalSubtotal();

        modal.style.display = "flex";
    });
});



// Confirmer l'ajout au panier

confirmAddToCart.addEventListener("click", () => {

    const productName = modalProductName.textContent;
    const quantity = Number(productQuantity.value);

    const item = {
        name: productName,
        price: currentProductPrice,
        quantity: quantity
    };

  if (portionContainer.style.display !== "none" && portionSelect.value === "") {
    alert("Veuillez choisir un prix avant de continuer.");
    return;
  }

    const existingItem = cart.find(
    product => product.name === item.name &&
               product.price === item.price
);

if (existingItem) {
    existingItem.quantity += quantity;
} else {
    cart.push(item);
}

    console.log("Panier :", cart);
      displayCart();
    modal.style.display = "none";

});

// Fermer la fenêtre

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Fermer en cliquant à l'extérieur

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});