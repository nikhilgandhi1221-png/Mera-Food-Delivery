var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },
});

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardlist = document.querySelector('.card-list');
const cartlist = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartvalue = document.querySelector('.cart-value');
const hamburger = document.querySelector(".humburger");
const mobileMenu = document.querySelector(".mobile-menu");

cartIcon.addEventListener("click", () => cartTab.classList.add('cart-tab-active'));
closeBtn.addEventListener("click", () => cartTab.classList.remove('cart-tab-active'));

hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("mobile-menu-active");
});

// PRODUCT LIST
let productlist = [
    { id: 1, name: "Chicken burger", price: 100, image: "images/burger.png" },
    { id: 2, name: "Veggie pizza", price: 10.99, image: "images/pizza.png" },
    { id: 3, name: "Fried chicken", price: 13.45, image: "images/fried-chicken.png" },
    { id: 4, name: "Chicken roll", price: 7.58, image: "images/chicken-roll.png" },
    { id: 5, name: "Sub sandwich", price: 8.99, image: "images/sandwich.png" },
    { id: 6, name: "Chicken Lasagna", price: 16.49, image: "images/lasagna.png" },
    { id: 7, name: "Itallian Spaghetti", price: 12.99, image: "images/spaghetti.png" },
    { id: 8, name: "Spring rolls", price: 9.99, image: "images/spring-roll.png" }
];

const showCards = () => {
    cardlist.innerHTML = "";
    productlist.forEach(product => {
        cardlist.innerHTML += `
        <div class="order-card">
            <div class="card-image">
                <img src="${product.image}">
            </div>
            <h4>${product.name}</h4>
            <h4 class="price">$${product.price}</h4>
            <a href="#" class="btn add-btn" data-id="${product.id}">Add to Cart</a>
        </div>`;
    });

    document.querySelectorAll(".add-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();
            addToCart(e.target.dataset.id);
        });
    });
};
showCards();

let cartProducts = [];

function addToCart(id) {
    id = parseInt(id);
    let item = cartProducts.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        let product = productlist.find(p => p.id === id);
        cartProducts.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    cartlist.innerHTML = "";

    let totalAmount = 0;
    let totalQuantity = 0;

    cartProducts.forEach(item => {
        let itemTotal = item.price * item.quantity;   
        totalAmount += itemTotal;
        totalQuantity += item.quantity;

        cartlist.innerHTML += `
        <div class="item cart-item">
            <div class="item-image">
                <img src="${item.image}">
            </div>
            <div class="item-detail">
                <h4>${item.name}</h4>
                <h4 class="item-total">$${item.price}</h4>
            </div>
            <div class="flex">
                <a href="#" class="quantity-btn minus" data-id="${item.id}">
                    <i class="fa-solid fa-minus"></i>
                </a>
                <h4 class="quantity-value">${item.quantity}</h4>
                <a href="#" class="quantity-btn plus" data-id="${item.id}">
                    <i class="fa-solid fa-plus"></i>
                </a>
            </div>
        </div>`;
    });

    cartTotal.textContent = `$${totalAmount.toFixed(2)}`;
    cartvalue.textContent = totalQuantity;

    document.querySelectorAll(".plus").forEach(btn =>
        btn.addEventListener("click", () => changeQty(btn.dataset.id, 1))
    );
    document.querySelectorAll(".minus").forEach(btn =>
        btn.addEventListener("click", () => changeQty(btn.dataset.id, -1))
    );
}

function changeQty(id, amount) {
    id = parseInt(id);
    let item = cartProducts.find(p => p.id === id);

    if (!item) return;
    item.quantity += amount;

    if (item.quantity <= 0) {
        cartProducts = cartProducts.filter(p => p.id !== id);
    }
    updateCartUI();
}


