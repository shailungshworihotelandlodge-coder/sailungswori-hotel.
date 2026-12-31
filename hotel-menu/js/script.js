
// =====================================
// GET ROOM NUMBER FROM QR CODE
// =====================================

const urlParams = new URLSearchParams(window.location.search);
const roomParam = urlParams.get("room");

const allowedRooms = ["101", "102", "103", "104", "105", "106", "107", "108", "109"];

const roomNumber = allowedRooms.includes(roomParam) ? roomParam : "";

if (roomNumber) {
    document.getElementById("roomDisplay").textContent =
        "Your Order - Room " + roomNumber;

    document.getElementById("roomWelcome").textContent =
        "Welcome! You are ordering from Room " + roomNumber;
}


// =====================================
// HOTEL MENU ITEMS
// =====================================

const menu = [

    // BREAKFAST
    { name: "Milk Tea", price: 100, category: "Breakfast", image: "milk-tea-chiya.jpg" },
    { name: "Black Tea", price: 50, category: "Breakfast", image: "black-tea.jpg" },
    { name: "Hot Lemon", price: 80, category: "Breakfast", image: "hot-lemon.jpg" },
    { name: "Boiled Egg", price: 50, category: "Breakfast", image: "boiled-egg.jpg" },
    { name: "Poached Egg", price: 60, category: "Breakfast", image: "poached-egg.jpg" },
    { name: "Egg Bread", price: 150, category: "Breakfast", image: "egg-bread.jpg" },
    { name: "Toast Omelette", price: 250, category: "Breakfast", image: "toast-omelette.jpg" },
    { name: "Bread Jam", price: 250, category: "Breakfast", image: "bread-jam.jpg" },
    { name: "Masala Omelette", price: 100, category: "Breakfast", image: "masala-omelette.jpg" },

    // NOODLES
    { name: "Egg Chauchau", price: 150, category: "Noodles", image: "egg-chauchau.jpg" },
    { name: "Buff Chowmein", price: 200, category: "Noodles", image: "buff-chowmein.jpg" },
    { name: "Chicken Chowmein", price: 200, category: "Noodles", image: "chicken-chowmein.jpg" },
    { name: "Veg Chowmein", price: 150, category: "Noodles", image: "veg-chowmein.jpg" },
    { name: "Mix Chowmein", price: 400, category: "Noodles", image: "mix-chowmein.jpg" },
    { name: "Buff Thukpa", price: 250, category: "Noodles", image: "buff-thukpa.jpg" },
    { name: "Veg Thukpa", price: 150, category: "Noodles", image: "veg-thukpa.jpg" },
    { name: "Chicken Thukpa", price: 250, category: "Noodles", image: "chicken-thukpa.jpg" },

    // PUB SNACKS
    { name: "French Fries", price: 150, category: "Pub Snacks", image: "french-fries.jpg" },
    { name: "Bhatmas Sadheko", price: 150, category: "Pub Snacks", image: "bhatmas-sadheko.jpg" },
    { name: "Chicken Roast", price: 350, category: "Pub Snacks", image: "chicken-roast.jpg" },
    { name: "Bhutan", price: 350, category: "Pub Snacks", image: "bhutan.jpg" },
    { name: "Chauchau Sadheko", price: 150, category: "Pub Snacks", image: "chauchau-sadheko.jpg" },
    { name: "Buff Chilly", price: 350, category: "Pub Snacks", image: "buff-chilly.jpg" },
    { name: "Chicken Chilly", price: 350, category: "Pub Snacks", image: "chicken-chilly.jpg" },
    { name: "Buff Fry", price: 350, category: "Pub Snacks", image: "buff-fry.jpg" },
    { name: "Chicken Fry", price: 350, category: "Pub Snacks", image: "chicken-fry.jpg" },
    { name: "Chicken Curry", price: 350, category: "Pub Snacks", image: "chicken-curry.jpg" },
    { name: "Curry Chiura", price: 350, category: "Pub Snacks", image: "curry-chiura.jpg" },

    // KHAJA SET
    { name: "Buff Khaja Set", price: 450, category: "Khaja Set", image: "buff-khaja-set.jpg" },
    { name: "Chicken Khaja Set", price: 450, category: "Khaja Set", image: "chicken-khaja-set.jpg" },
    { name: "Veg Khaja Set", price: 300, category: "Khaja Set", image: "veg-khaja-set.jpg" },

    // RICE AND CURRY
    { name: "Chicken Khana", price: 350, category: "Rice and Curry", image: "chicken-khana.jpg" },
    { name: "Buff Khana", price: 350, category: "Rice and Curry", image: "buff-khana.jpg" },
    { name: "Veg Khana", price: 250, category: "Rice and Curry", image: "veg-khana.jpg" },
    { name: "Mutton Khana", price: 450, category: "Rice and Curry", image: "mutton-khana.jpg" },
    { name: "Chicken Fried Rice", price: 350, category: "Rice and Curry", image: "chicken-fried-rice.jpg" },
    { name: "Buff Fry Rice", price: 350, category: "Rice and Curry", image: "buff-fried-rice.jpg" },
    { name: "Mix Fry Rice", price: 400, category: "Rice and Curry", image: "mix-fried-rice.jpg" },

    // SAUSAGE
    { name: "Buff Sausage", price: 50, category: "Sausage", image: "buff-sausage.jpg" },
    { name: "Chicken Sausage", price: 50, category: "Sausage", image: "chicken-sausage.jpg" },

    // MOMO
    { name: "Buff Momo", price: 200, category: "Momo", image: "buff-momo.jpg" },
    { name: "Chicken Momo", price: 200, category: "Momo", image: "chicken-momo.jpg" },
    { name: "C. Momo", price: 300, category: "Momo", image: "c-momo.jpg" },
    { name: "Chilly Momo", price: 300, category: "Momo", image: "chilly-momo.jpg" },
    { name: "Kothey Momo", price: 200, category: "Momo", image: "kothey-momo.png" },

    // HOT COFFEE
    { name: "Americano", price: 100, category: "Hot Coffee", image: "americano.jpg" },
    { name: "Latte", price: 150, category: "Hot Coffee", image: "latte.jpg" },
    { name: "Cappuccino", price: 150, category: "Hot Coffee", image: "cappuccino.jpg" },

    // COLD COFFEE
    { name: "Iced Americano", price: 110, category: "Cold Coffee", image: "iced-americano.jpg" },
    { name: "Iced Latte", price: 160, category: "Cold Coffee", image: "iced-latte.jpg" },
    { name: "Iced Cappuccino", price: 160, category: "Cold Coffee", image: "iced-cappuccino.jpg" },
    { name: "Iced Flat White", price: 160, category: "Cold Coffee", image: "iced-flat-white.jpg" },
    { name: "Iced Mocha", price: 180, category: "Cold Coffee", image: "iced-mocha.jpg" },
    { name: "Iced Honey Latte", price: 180, category: "Cold Coffee", image: "iced-honey-latte.png" },

    // OTHER DRINKS
    { name: "Oreo Frappe", price: 220, category: "Other Drinks", image: "oreo-frappe.jpg" },
    { name: "Banana Milkshake", price: 180, category: "Other Drinks", image: "banana-milkshake.jpg" },
    { name: "Chocolate Milkshake", price: 180, category: "Other Drinks", image: "chocolate-milkshake.jpg" },
    { name: "Sweet Lassi", price: 120, category: "Other Drinks", image: "sweet-lassi.jpg" },
    { name: "Masala Coke", price: 150, category: "Other Drinks", image: "masala-coke.jpg" },
    { name: "Espresso Bomb", price: 150, category: "Other Drinks", image: "espresso-bomb.jpg" },
    { name: "Hot Chocolate", price: 150, category: "Other Drinks", image: "hot-chocolate.png" },
    { name: "Virgin Mojito", price: 150, category: "Other Drinks", image: "virgin-mojito.png" }

];


// =====================================
// CART
// =====================================

let cart = [];


// =====================================
// DISPLAY MENU
// =====================================

function displayMenu(items = menu) {

    const container = document.getElementById("menuContainer");

    if (items.length === 0) {
        container.innerHTML = '<p class="no-results">No menu items found.</p>';
        return;
    }

    container.innerHTML = items.map(item => {

        const index = menu.indexOf(item);

        return `
            <div class="item">

                <img
                    src="images/${item.image}"
                    alt="${item.name}"
                    class="food-image"
                    onerror="this.onerror=null; this.src='images/no-image.jpeg';"
                >

                <h3>${item.name}</h3>
                <p class="category-name">${item.category}</p>
                <p class="price">Rs. ${item.price}</p>

                <button onclick="addToCart(${index})">
                    + Add to Order
                </button>

            </div>
        `;

    }).join("");
}


// =====================================
// FILTER MENU
// =====================================

function filterMenu(category, button) {

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    document.getElementById("searchInput").value = "";

    if (category === "All") {
        displayMenu(menu);
    } else {
        const filtered = menu.filter(item => item.category === category);
        displayMenu(filtered);
    }
}


// =====================================
// SEARCH MENU
// =====================================

function searchMenu() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    const filtered = menu.filter(item =>
        item.name.toLowerCase().includes(searchValue) ||
        item.category.toLowerCase().includes(searchValue)
    );

    displayMenu(filtered);
}


// =====================================
// ADD TO CART
// =====================================

function addToCart(index) {

    const selectedItem = menu[index];

    const existingItem = cart.find(item => item.index === index);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            index: index,
            name: selectedItem.name,
            price: selectedItem.price,
            quantity: 1
        });

    }

    updateCart();

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// =====================================
// CHANGE QUANTITY
// =====================================

function changeQuantity(index, amount) {

    const item = cart.find(item => item.index === index);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.index !== index);
    }

    updateCart();
}


// =====================================
// REMOVE ITEM
// =====================================

function removeFromCart(index) {

    cart = cart.filter(item => item.index !== index);

    updateCart();
}


// =====================================
// UPDATE CART
// =====================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const totalElement = document.getElementById("total");

    if (cart.length === 0) {

        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';

        totalElement.textContent = "0";

        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        return `
            <div class="cart-item">

                <div>
                    <span class="cart-item-name">${item.name}</span>
                    <br>
                    <small>Rs. ${item.price} × ${item.quantity} = Rs. ${itemTotal}</small>
                </div>

                <div class="cart-controls">

                    <button onclick="changeQuantity(${item.index}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.index}, 1)">+</button>

                    <button class="remove-btn" onclick="removeFromCart(${item.index})">×</button>

                </div>

            </div>
        `;

    }).join("");

    totalElement.textContent = total;
}


// =====================================
// SEND ORDER TO WHATSAPP
// =====================================

function sendWhatsAppOrder() {

    if (cart.length === 0) {

        alert("Please add items to your order first.");

        return;
    }

    let message = "*Sailungswori Hotel and Lodge*\n\n";

    message += "*Room Number: " + (roomNumber || "Not specified") + "*\n\n";

    message += "*New Food Order:*\n\n";

    let total = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        message += `${item.name} x ${item.quantity} - Rs. ${itemTotal}\n`;

    });

    message += "\n*Total: Rs. " + total + "*";

    const phoneNumber = "9779813494881";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}


// =====================================
// SLIDING BANNER
// =====================================

let currentSlide = 0;

const slides = document.querySelectorAll(".slide");

const dotsContainer = document.getElementById("sliderDots");


function showSlide(index) {

    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

        slide.classList.toggle("active", i === currentSlide);

    });

    document.querySelectorAll(".dot").forEach((dot, i) => {

        dot.classList.toggle("active", i === currentSlide);

    });
}


function changeSlide(direction) {

    showSlide(currentSlide + direction);

}


function createDots() {

    dotsContainer.innerHTML = "";

    slides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.className = "dot";

        dot.setAttribute("aria-label", "Go to slide " + (index + 1));

        dot.addEventListener("click", () => {

            showSlide(index);

        });

        dotsContainer.appendChild(dot);

    });

    showSlide(0);
}


createDots();


setInterval(() => {

    changeSlide(1);

}, 4000);


// =====================================
// INITIAL DISPLAY
// =====================================

displayMenu();
