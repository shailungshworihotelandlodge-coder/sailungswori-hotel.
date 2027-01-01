// ======================================
// SETTINGS
// ======================================

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyKJI53AqTh9677Mh-L-esnFSIhADstYtCQt1ZO5s1-FdM-5UQfIOLu6uZAJFdIvzqDtA/exec";

const WHATSAPP_NUMBER = "9779813494881";

// ======================================
// MENU ITEMS
// ======================================

const menu = [
    { name: "Milk Tea", price: 100, category: "Breakfast", image: "milk-tea-chiya.jpg" },
    { name: "Black Tea", price: 50, category: "Breakfast", image: "black-tea.jpg" },
    { name: "Hot Lemon", price: 80, category: "Breakfast", image: "hot-lemon.jpg" },
    { name: "Boiled Egg", price: 60, category: "Breakfast", image: "boiled-egg.jpg" },
    { name: "Poached Egg", price: 100, category: "Breakfast", image: "poached-egg.jpg" },
    { name: "Egg Bread", price: 150, category: "Breakfast", image: "egg-bread.jpg" },
    { name: "Toast Omelette", price: 250, category: "Breakfast", image: "toast-omelette.jpg" },
    { name: "Bread Jam", price: 250, category: "Breakfast", image: "bread-jam.jpg" },
    { name: "Masala Omelette", price: 100, category: "Breakfast", image: "masala-omelette.jpg" },

    { name: "Egg Chauchau", price: 150, category: "Noodles", image: "egg-chauchau.jpg" },
    { name: "Buff Chowmein", price: 200, category: "Noodles", image: "buff-chowmein.jpg" },
    { name: "Chicken Chowmein", price: 200, category: "Noodles", image: "chicken-chowmein.jpg" },
    { name: "Veg Chowmein", price: 150, category: "Noodles", image: "veg-chowmein.jpg" },
    { name: "Mix Chowmein", price: 400, category: "Noodles", image: "mix-chowmein.jpg" },
    { name: "Buff Thukpa", price: 250, category: "Noodles", image: "buff-thukpa.jpg" },
    { name: "Veg Thukpa", price: 150, category: "Noodles", image: "veg-thukpa.jpg" },
    { name: "Chicken Thukpa", price: 250, category: "Noodles", image: "chicken-thukpa.jpg" },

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

    { name: "Buff Khaja Set", price: 450, category: "Khaja Set", image: "buff-khaja-set.jpg" },
    { name: "Chicken Khaja Set", price: 450, category: "Khaja Set", image: "chicken-khaja-set.jpg" },
    { name: "Veg Khaja Set", price: 300, category: "Khaja Set", image: "veg-khaja-set.jpg" },

    { name: "Chicken Khana", price: 350, category: "Rice and Curry", image: "chicken-khana.jpg" },
    { name: "Buff Khana", price: 350, category: "Rice and Curry", image: "buff-khana.jpg" },
    { name: "Veg Khana", price: 250, category: "Rice and Curry", image: "veg-khana.jpg" },
    { name: "Mutton Khana", price: 450, category: "Rice and Curry", image: "mutton-khana.jpg" },
    { name: "Chicken Fried Rice", price: 350, category: "Rice and Curry", image: "chicken-fried-rice.jpg" },
    { name: "Buff Fry Rice", price: 350, category: "Rice and Curry", image: "buff-fried-rice.jpg" },
    { name: "Mix Fry Rice", price: 400, category: "Rice and Curry", image: "mix-fried-rice.jpg" },

    { name: "Buff Sausage", price: 50, category: "Sausage", image: "buff-sausage.jpg" },
    { name: "Chicken Sausage", price: 50, category: "Sausage", image: "chicken-sausage.jpg" },

    { name: "Buff Momo", price: 200, category: "Momo", image: "buff-momo.jpg" },
    { name: "Chicken Momo", price: 200, category: "Momo", image: "chicken-momo.jpg" },
    { name: "C. Momo", price: 300, category: "Momo", image: "c-momo.jpg" },
    { name: "Chilly Momo", price: 300, category: "Momo", image: "chilly-momo.jpg" },
    { name: "Kothey Momo", price: 200, category: "Momo", image: "kothey-momo.png" },

    { name: "Americano", price: 100, category: "Hot Coffee", image: "americano.jpg" },
    { name: "Latte", price: 150, category: "Hot Coffee", image: "latte.jpg" },
    { name: "Cappuccino", price: 150, category: "Hot Coffee", image: "cappuccino.jpg" },

    { name: "Iced Americano", price: 110, category: "Cold Coffee", image: "iced-americano.jpg" },
    { name: "Iced Latte", price: 160, category: "Cold Coffee", image: "iced-latte.jpg" },
    { name: "Iced Cappuccino", price: 160, category: "Cold Coffee", image: "iced-cappuccino.jpg" },
    { name: "Iced Flat White", price: 160, category: "Cold Coffee", image: "iced-flat-white.jpg" },
    { name: "Iced Mocha", price: 180, category: "Cold Coffee", image: "iced-mocha.jpg" },
    { name: "Iced Honey Latte", price: 180, category: "Cold Coffee", image: "iced-honey-latte.png" },

    { name: "Oreo Frappe", price: 220, category: "Other Drinks", image: "oreo-frappe.jpg" },
    { name: "Banana Milkshake", price: 180, category: "Other Drinks", image: "banana-milkshake.jpg" },
    { name: "Chocolate Milkshake", price: 180, category: "Other Drinks", image: "chocolate-milkshake.jpg" },
    { name: "Sweet Lassi", price: 120, category: "Other Drinks", image: "sweet-lassi.jpg" },
    { name: "Masala Coke", price: 150, category: "Other Drinks", image: "masala-coke.jpg" },
    { name: "Espresso Bomb", price: 150, category: "Other Drinks", image: "espresso-bomb.jpg" },
    { name: "Hot Chocolate", price: 150, category: "Other Drinks", image: "hot-chocolate.png" },
    { name: "Virgin Mojito", price: 150, category: "Other Drinks", image: "virgin-mojito.png" }
];

// ======================================
// VARIABLES
// ======================================

let cart = [];
let selectedCategory = "All";
let selectedFoodIndex = null;

const menuContainer = document.getElementById("menuContainer");
const categoriesContainer = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");

const cartSection = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalElement = document.getElementById("total");
const mobileCartToggle = document.getElementById("mobileCartToggle");

const foodDialog = document.getElementById("foodDialog");
const confirmationDialog = document.getElementById("confirmationDialog");

const customerForm = document.getElementById("customerForm");
const showOnlineFormButton = document.getElementById("showOnlineForm");
const submitOnlineOrderButton = document.getElementById("submitOnlineOrder");

// ======================================
// AUTOMATIC ROOM NUMBER FROM QR URL
// ======================================

const urlParams = new URLSearchParams(window.location.search);
const roomFromQR = urlParams.get("room");

let automaticRoomNumber = "Not specified";

if (roomFromQR && /^10[1-9]$/.test(roomFromQR)) {
    automaticRoomNumber = roomFromQR;

    document.getElementById("roomNumber").textContent = roomFromQR;
    document.getElementById("roomNotice").hidden = false;
}

// ======================================
// SAFE HTML TEXT
// ======================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// ======================================
// MOBILE CART OPEN / CLOSE
// ======================================

function isMobileScreen() {
    return window.matchMedia("(max-width: 800px)").matches;
}

function openMobileCart() {
    if (!isMobileScreen()) return;

    cartSection.classList.add("mobile-open");
    mobileCartToggle.textContent = "Close Cart";
    mobileCartToggle.setAttribute("aria-expanded", "true");
}

function closeMobileCart() {
    cartSection.classList.remove("mobile-open");

    mobileCartToggle.textContent =
        `View Cart (${cart.reduce((sum, item) => sum + item.quantity, 0)})`;

    mobileCartToggle.setAttribute("aria-expanded", "false");
}

mobileCartToggle.addEventListener("click", () => {
    if (cartSection.classList.contains("mobile-open")) {
        closeMobileCart();
    } else {
        openMobileCart();
    }
});

// ======================================
// DISPLAY CATEGORIES
// ======================================

function displayCategories() {
    const categoryNames = [
        "All",
        ...new Set(menu.map(item => item.category))
    ];

    categoriesContainer.innerHTML = categoryNames.map(category => `
        <button
            class="category-btn ${category === selectedCategory ? "active" : ""}"
            data-category="${escapeHTML(category)}"
        >
            ${escapeHTML(category)}
        </button>
    `).join("");

    categoriesContainer.querySelectorAll(".category-btn").forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category;
            displayCategories();
            displayMenu();
        });
    });
}

// ======================================
// DISPLAY MENU
// ======================================

function displayMenu() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredMenu = menu
        .map((item, index) => ({ ...item, originalIndex: index }))
        .filter(item => {
            const matchesCategory =
                selectedCategory === "All" ||
                item.category === selectedCategory;

            const matchesSearch =
                item.name.toLowerCase().includes(searchText) ||
                item.category.toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });

    if (filteredMenu.length === 0) {
        menuContainer.innerHTML =
            `<p class="no-results">No food or drinks found.</p>`;
        return;
    }

    menuContainer.innerHTML = filteredMenu.map(item => `
        <article class="menu-card">
            <img
                src="images/${encodeURIComponent(item.image)}"
                alt="${escapeHTML(item.name)}"
                data-food-index="${item.originalIndex}"
                loading="lazy"
            >

            <div class="menu-card-content">
                <h3>${escapeHTML(item.name)}</h3>
                <p class="price">Rs. ${item.price}</p>

                <button
                    class="add-button"
                    data-add-index="${item.originalIndex}"
                >
                    Add to Cart
                </button>
            </div>
        </article>
    `).join("");

    menuContainer.querySelectorAll("[data-food-index]").forEach(image => {
        image.addEventListener("click", () => {
            openFoodPopup(Number(image.dataset.foodIndex));
        });
    });

    menuContainer.querySelectorAll("[data-add-index]").forEach(button => {
        button.addEventListener("click", () => {
            addToCart(Number(button.dataset.addIndex), "");
        });
    });
}

searchInput.addEventListener("input", displayMenu);

// ======================================
// FOOD PHOTO POPUP
// ======================================

function openFoodPopup(index) {
    selectedFoodIndex = index;

    const item = menu[index];

    document.getElementById("foodPhoto").src =
        `images/${encodeURIComponent(item.image)}`;

    document.getElementById("foodPhoto").alt = item.name;
    document.getElementById("foodTitle").textContent = item.name;
    document.getElementById("foodCategory").textContent = item.category;
    document.getElementById("foodPrice").textContent = item.price;
    document.getElementById("foodDescription").value = "";

    foodDialog.showModal();
}

document.getElementById("closeDialog").addEventListener("click", () => {
    foodDialog.close();
});

foodDialog.addEventListener("click", event => {
    if (event.target === foodDialog) {
        foodDialog.close();
    }
});

document.getElementById("popupAdd").addEventListener("click", () => {
    if (selectedFoodIndex === null) return;

    const description =
        document.getElementById("foodDescription").value.trim();

    addToCart(selectedFoodIndex, description);
    foodDialog.close();
});

// ======================================
// ADD TO CART
// ======================================

function addToCart(index, description) {
    const item = menu[index];

    const existingItem = cart.find(cartItem =>
        cartItem.index === index &&
        cartItem.description === description
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            index,
            name: item.name,
            price: item.price,
            description,
            quantity: 1
        });
    }

    displayCart();

    if (isMobileScreen()) {
        openMobileCart();
    }
}

// ======================================
// DISPLAY CART
// ======================================

function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML =
            `<p class="empty-cart">Your cart is empty.</p>`;
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-top">
                    <span class="cart-item-name">
                        ${escapeHTML(item.name)}
                    </span>

                    <span class="cart-item-price">
                        Rs. ${item.price * item.quantity}
                    </span>
                </div>

                ${
                    item.description
                        ? `<p class="cart-description">
                            Request: ${escapeHTML(item.description)}
                           </p>`
                        : ""
                }

                <div class="quantity-row">
                    <button data-decrease="${index}" aria-label="Decrease quantity">−</button>

                    <span>${item.quantity}</span>

                    <button data-increase="${index}" aria-label="Increase quantity">+</button>

                    <button class="remove-item" data-remove="${index}">
                        Remove
                    </button>
                </div>
            </div>
        `).join("");
    }

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

    totalElement.textContent = totalPrice;

    mobileCartToggle.textContent =
        cartSection.classList.contains("mobile-open")
            ? "Close Cart"
            : `View Cart (${totalQuantity})`;

    cartItems.querySelectorAll("[data-increase]").forEach(button => {
        button.addEventListener("click", () => {
            cart[Number(button.dataset.increase)].quantity++;
            displayCart();
        });
    });

    cartItems.querySelectorAll("[data-decrease]").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.decrease);
            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }

            displayCart();
        });
    });

    cartItems.querySelectorAll("[data-remove]").forEach(button => {
        button.addEventListener("click", () => {
            cart.splice(Number(button.dataset.remove), 1);
            displayCart();
        });
    });
}

// ======================================
// GET ORDER DETAILS
// ======================================

function getOrderItems() {
    if (cart.length === 0) {
        alert("Please add food items to your cart first.");
        return null;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return {
        room: automaticRoomNumber,
        items: cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            description: item.description
        })),
        total
    };
}

// ======================================
// WHATSAPP ORDER
// ======================================

document.getElementById("whatsapp").addEventListener("click", () => {
    const order = getOrderItems();

    if (!order) return;

    let message = "🍽️ *Sailungswori Hotel and Lodge*\n\n";
    message += "*New Food Order*\n\n";
    message += `Room: ${order.room}\n`;
    message += "\n*Order Details:*\n";

    order.items.forEach(item => {
        message += `\n${item.name} x ${item.quantity}`;
        message += ` - Rs. ${item.price * item.quantity}\n`;

        if (item.description) {
            message += `Request: ${item.description}\n`;
        }
    });

    message += `\n*Total: Rs. ${order.total}*`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});

// ======================================
// SHOW NON-WHATSAPP CUSTOMER FORM
// ======================================

showOnlineFormButton.addEventListener("click", () => {
    const order = getOrderItems();

    if (!order) return;

    customerForm.hidden = false;
    showOnlineFormButton.hidden = true;

    document.getElementById("customerName").focus();
});

// ======================================
// CANCEL NON-WHATSAPP ORDER
// ======================================

document.getElementById("cancelOnlineOrder").addEventListener("click", () => {
    customerForm.hidden = true;
    showOnlineFormButton.hidden = false;

    document.getElementById("customerName").value = "";
    document.getElementById("customerPhone").value = "";
});

// ======================================
// SHOW ORDER CONFIRMATION POPUP
// ======================================

function showOrderConfirmation(order, customerName) {
    document.getElementById("confirmationName").textContent = customerName;

    document.getElementById("confirmationRoom").textContent =
        order.room;

    document.getElementById("confirmationTotal").textContent =
        order.total;

    const confirmationItems =
        document.getElementById("confirmationItems");

    confirmationItems.innerHTML = order.items.map(item => `
        <div class="confirmation-item">
            <div class="confirmation-item-name">
                <strong>${escapeHTML(item.name)}</strong>
                <span> × ${item.quantity}</span>

                ${
                    item.description
                        ? `<span class="confirmation-item-request">
                            Request: ${escapeHTML(item.description)}
                           </span>`
                        : ""
                }
            </div>

            <span class="confirmation-item-price">
                Rs. ${item.price * item.quantity}
            </span>
        </div>
    `).join("");

    confirmationDialog.showModal();
}

// ======================================
// CLOSE ORDER CONFIRMATION POPUP
// ======================================

document.getElementById("closeConfirmation").addEventListener("click", () => {
    confirmationDialog.close();
});

confirmationDialog.addEventListener("click", event => {
    if (event.target === confirmationDialog) {
        confirmationDialog.close();
    }
});

// ======================================
// SUBMIT ORDER TO GOOGLE SHEETS
// ======================================

submitOnlineOrderButton.addEventListener("click", async () => {
    const order = getOrderItems();

    if (!order) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();

    if (!name) {
        alert("Please enter your name.");
        document.getElementById("customerName").focus();
        return;
    }

    if (!phone) {
        alert("Please enter your phone number.");
        document.getElementById("customerPhone").focus();
        return;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
        alert("Please enter a valid phone number.");
        document.getElementById("customerPhone").focus();
        return;
    }

    if (!GOOGLE_SCRIPT_URL) {
        alert("Google Sheets is not connected yet.");
        return;
    }

    // Save a copy before clearing the cart.
    const orderSnapshot = {
        room: order.room,
        items: order.items.map(item => ({ ...item })),
        total: order.total
    };

    const payload = {
        hotel: "Sailungswori Hotel and Lodge",
        customerName: name,
        phone: phone,
        room: order.room,
        items: order.items,
        total: order.total
    };

    submitOnlineOrderButton.disabled = true;
    submitOnlineOrderButton.textContent = "Submitting...";

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(payload)
        });

        // Display the confirmation popup.
        showOrderConfirmation(orderSnapshot, name);

        // Clear the cart after submission.
        cart = [];
        displayCart();

        // Reset customer form.
        document.getElementById("customerName").value = "";
        document.getElementById("customerPhone").value = "";

        customerForm.hidden = true;
        showOnlineFormButton.hidden = false;

        closeMobileCart();

    } catch (error) {
        console.error("Order submission error:", error);

        alert(
            "Unable to send your order. Please try again or use WhatsApp."
        );

    } finally {
        submitOnlineOrderButton.disabled = false;
        submitOnlineOrderButton.textContent = "Submit Order";
    }
});

// ======================================
// CLEAR CART
// ======================================

document.getElementById("clearCart").addEventListener("click", () => {
    if (cart.length === 0) return;

    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        displayCart();

        customerForm.hidden = true;
        showOnlineFormButton.hidden = false;

        closeMobileCart();
    }
});

// ======================================
// BANNER SLIDER
// ======================================

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;
let slideTimer;

slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.className = "banner-dot";
    dot.setAttribute("aria-label", `Go to banner ${index + 1}`);

    dot.addEventListener("click", () => {
        showSlide(index);
        startSlider();
    });

    dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll(".banner-dot");

function showSlide(index) {
    if (!slides.length) return;

    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function startSlider() {
    clearInterval(slideTimer);

    if (slides.length > 1) {
        slideTimer = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4000);
    }
}

document.getElementById("prevBtn").addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startSlider();
});

document.getElementById("nextBtn").addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startSlider();
});

// ======================================
// START WEBSITE
// ======================================

displayCategories();
displayMenu();
displayCart();
showSlide(0);
startSlider();

// ======================================
// SCREEN RESIZE
// ======================================

window.addEventListener("resize", () => {
    if (!isMobileScreen()) {
        cartSection.classList.remove("mobile-open");

        mobileCartToggle.textContent =
            `View Cart (${cart.reduce((sum, item) => sum + item.quantity, 0)})`;

        mobileCartToggle.setAttribute("aria-expanded", "false");
    }
});
