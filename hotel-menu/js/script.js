// ======================================
// SAILUNGSWORI HOTEL AND LODGE
// COMPLETE FOOD ORDER WEBSITE
// ======================================

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxwZ6kdnKo20oEuGtI_UqxhDWjToyMaV56zC5p09In2rYIW-Q7WirlyiaQGYvmV1UhQ/exec";
const WHATSAPP_NUMBER = "9779813494881";

const HOTEL_CONTACT_NUMBERS = ["9810031418", "9813494881"];
const KITCHEN_OPEN_HOUR = 5;   // 5:00 AM (Nepal Time)
const KITCHEN_CLOSE_HOUR = 22; // 10:00 PM (Nepal Time)
const TIME_ZONE = "Asia/Kathmandu";

// ======================================
// MENU ITEMS (available: true / false)
// ======================================

const menu = [
    // BREAKFAST
    { name: "Milk Tea", price: 100, category: "Breakfast", image: "milk-tea-chiya.jpg", available: true },
    { name: "Black Tea", price: 50, category: "Breakfast", image: "black-tea.jpg", available: true },
    { name: "Hot Lemon", price: 80, category: "Breakfast", image: "hot-lemon.jpg", available: true },
    { name: "Boiled Egg", price: 60, category: "Breakfast", image: "boiled-egg.jpg", available: true },
    { name: "Poached Egg", price: 100, category: "Breakfast", image: "poached-egg.jpg", available: true },
    { name: "Egg Bread", price: 150, category: "Breakfast", image: "egg-bread.jpg", available: true },
    { name: "Toast Omelette", price: 250, category: "Breakfast", image: "toast-omelette.jpg", available: true },
    { name: "Bread Jam", price: 250, category: "Breakfast", image: "bread-jam.jpg", available: true },
    { name: "Masala Omelette", price: 100, category: "Breakfast", image: "masala-omelette.jpg", available: true },

    // NOODLES
    { name: "Egg Chauchau", price: 150, category: "Noodles", image: "egg-chauchau.jpg", available: true },
    { name: "Buff Chowmein", price: 200, category: "Noodles", image: "buff-chowmein.jpg", available: true },
    { name: "Chicken Chowmein", price: 200, category: "Noodles", image: "chicken-chowmein.jpg", available: true },
    { name: "Veg Chowmein", price: 150, category: "Noodles", image: "veg-chowmein.jpg", available: true },
    { name: "Mix Chowmein", price: 400, category: "Noodles", image: "mix-chowmein.jpg", available: true },
    { name: "Buff Thukpa", price: 250, category: "Noodles", image: "buff-thukpa.jpg", available: true },
    { name: "Veg Thukpa", price: 150, category: "Noodles", image: "veg-thukpa.jpg", available: true },
    { name: "Chicken Thukpa", price: 250, category: "Noodles", image: "chicken-thukpa.jpg", available: true },

    // PUB SNACKS
    { name: "French Fries", price: 150, category: "Pub Snacks", image: "french-fries.jpg", available: true },
    { name: "Bhatmas Sadheko", price: 150, category: "Pub Snacks", image: "bhatmas-sadheko.jpg", available: true },
    { name: "Chicken Roast", price: 350, category: "Pub Snacks", image: "chicken-roast.jpg", available: true },
    { name: "Bhutan", price: 350, category: "Pub Snacks", image: "bhutan.jpg", available: true },
    { name: "Chauchau Sadheko", price: 150, category: "Pub Snacks", image: "chauchau-sadheko.jpg", available: true },
    { name: "Buff Chilly", price: 350, category: "Pub Snacks", image: "buff-chilly.jpg", available: true },
    { name: "Chicken Chilly", price: 350, category: "Pub Snacks", image: "chicken-chilly.jpg", available: true },
    { name: "Buff Fry", price: 350, category: "Pub Snacks", image: "buff-fry.jpg", available: true },
    { name: "Chicken Fry", price: 350, category: "Pub Snacks", image: "chicken-fry.jpg", available: true },
    { name: "Chicken Curry", price: 350, category: "Pub Snacks", image: "chicken-curry.jpg", available: true },
    { name: "Curry Chiura", price: 350, category: "Pub Snacks", image: "curry-chiura.jpg", available: true },

    // KHAJA SET
    { name: "Buff Khaja Set", price: 450, category: "Khaja Set", image: "buff-khaja-set.jpg", available: true },
    { name: "Chicken Khaja Set", price: 450, category: "Khaja Set", image: "chicken-khaja-set.jpg", available: true },
    { name: "Veg Khaja Set", price: 300, category: "Khaja Set", image: "veg-khaja-set.jpg", available: true },

    // RICE AND CURRY
    { name: "Chicken Khana", price: 350, category: "Rice and Curry", image: "chicken-khana.jpg", available: true },
    { name: "Buff Khana", price: 350, category: "Rice and Curry", image: "buff-khana.jpg", available: true },
    { name: "Veg Khana", price: 250, category: "Rice and Curry", image: "veg-khana.jpg", available: true },
    { name: "Mutton Khana", price: 450, category: "Rice and Curry", image: "mutton-khana.jpg", available: true },
    { name: "Chicken Fried Rice", price: 350, category: "Rice and Curry", image: "chicken-fried-rice.jpg", available: true },
    { name: "Buff Fry Rice", price: 350, category: "Rice and Curry", image: "buff-fried-rice.jpg", available: true },
    { name: "Mix Fry Rice", price: 400, category: "Rice and Curry", image: "mix-fried-rice.jpg", available: true },

    // SAUSAGE
    { name: "Buff Sausage", price: 50, category: "Sausage", image: "buff-sausage.jpg", available: true },
    { name: "Chicken Sausage", price: 50, category: "Sausage", image: "chicken-sausage.jpg", available: true },

    // MOMO
    { name: "Buff Momo", price: 200, category: "Momo", image: "buff-momo.jpg", available: true },
    { name: "Chicken Momo", price: 200, category: "Momo", image: "chicken-momo.jpg", available: true },
    { name: "C. Momo", price: 300, category: "Momo", image: "c-momo.jpg", available: true },
    { name: "Chilly Momo", price: 300, category: "Momo", image: "chilly-momo.jpg", available: true },
    { name: "Kothey Momo", price: 200, category: "Momo", image: "kothey-momo.png", available: true },

    // HOT COFFEE
    { name: "Americano", price: 100, category: "Hot Coffee", image: "americano.jpg", available: true },
    { name: "Latte", price: 150, category: "Hot Coffee", image: "latte.jpg", available: true },
    { name: "Cappuccino", price: 150, category: "Hot Coffee", image: "cappuccino.jpg", available: true },

    // COLD COFFEE
    { name: "Iced Americano", price: 110, category: "Cold Coffee", image: "iced-americano.jpg", available: true },
    { name: "Iced Latte", price: 160, category: "Cold Coffee", image: "iced-latte.jpg", available: true },
    { name: "Iced Cappuccino", price: 160, category: "Cold Coffee", image: "iced-cappuccino.jpg", available: true },
    { name: "Iced Flat White", price: 160, category: "Cold Coffee", image: "iced-flat-white.jpg", available: true },
    { name: "Iced Mocha", price: 180, category: "Cold Coffee", image: "iced-mocha.jpg", available: true },
    { name: "Iced Honey Latte", price: 180, category: "Cold Coffee", image: "iced-honey-latte.png", available: true },

    // OTHER DRINKS
    { name: "Oreo Frappe", price: 220, category: "Other Drinks", image: "oreo-frappe.jpg", available: true },
    { name: "Banana Milkshake", price: 180, category: "Other Drinks", image: "banana-milkshake.jpg", available: true },
    { name: "Chocolate Milkshake", price: 180, category: "Other Drinks", image: "chocolate-milkshake.jpg", available: true },
    { name: "Sweet Lassi", price: 120, category: "Other Drinks", image: "sweet-lassi.jpg", available: true },
    { name: "Masala Coke", price: 150, category: "Other Drinks", image: "masala-coke.jpg", available: true },
    { name: "Espresso Bomb", price: 150, category: "Other Drinks", image: "espresso-bomb.jpg", available: true },
    { name: "Hot Chocolate", price: 150, category: "Other Drinks", image: "hot-chocolate.png", available: true },
    { name: "Virgin Mojito", price: 150, category: "Other Drinks", image: "virgin-mojito.png", available: true }
];

// ======================================
// STATE & DOM
// ======================================

let cart = [];
let selectedCategory = "All";
let selectedFoodIndex = null;
let isSubmittingOrder = false;
let orderSubmissionUncertain = false;
let previewKitchenClosed = false;

const menuContainer = document.getElementById("menuContainer");
const categoriesContainer = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");

const cartSection = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalElement = document.getElementById("total");
const mobileCartToggle = document.getElementById("mobileCartToggle");

const kitchenNotice = document.getElementById("kitchenNotice");
const kitchenClosedBox = document.getElementById("kitchenClosedBox");
const whatsappBtn = document.getElementById("whatsapp");
const showOnlineFormButton = document.getElementById("showOnlineForm");
const customerForm = document.getElementById("customerForm");
const submitOnlineOrderButton = document.getElementById("submitOnlineOrder");

const foodDialog = document.getElementById("foodDialog");
const confirmationDialog = document.getElementById("confirmationDialog");

// ======================================
// KITCHEN HOURS (OPEN 5:00 AM - CLOSED 10:00 PM)
// ======================================

function getNepalHour() {
    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        hour12: false
    });
    const hourPart = formatter.format(new Date());
    const parsed = Number(hourPart);
    return parsed === 24 ? 0 : parsed;
}

function isKitchenClosed() {
    if (previewKitchenClosed) return true;
    const hour = getNepalHour();
    return hour < KITCHEN_OPEN_HOUR || hour >= KITCHEN_CLOSE_HOUR;
}

function updateKitchenStatusUI() {
    const closed = isKitchenClosed();
    if (kitchenNotice) kitchenNotice.hidden = !closed;
    if (kitchenClosedBox) kitchenClosedBox.hidden = !closed;

    whatsappBtn.disabled = closed;
    showOnlineFormButton.disabled = closed;
    submitOnlineOrderButton.disabled = closed || isSubmittingOrder || orderSubmissionUncertain;

    if (closed) {
        customerForm.hidden = true;
    }
}

function alertKitchenClosed() {
    const contacts = HOTEL_CONTACT_NUMBERS.join(" / ");
    alert(`Sorry, kitchen closed (Open 5:00 AM – 10:00 PM).\nContact: ${contacts}`);
}

// ======================================
// ROOM NUMBER FROM QR CODE
// ======================================

const urlParams = new URLSearchParams(window.location.search);
const roomFromQR = urlParams.get("room");
let automaticRoomNumber = "Not specified";

if (roomFromQR && /^10[1-9]$/.test(roomFromQR)) {
    automaticRoomNumber = roomFromQR;
    const roomNumberEl = document.getElementById("roomNumber");
    const roomNoticeEl = document.getElementById("roomNotice");
    if (roomNumberEl) roomNumberEl.textContent = roomFromQR;
    if (roomNoticeEl) roomNoticeEl.hidden = false;
}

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
// GOOGLE SHEET AVAILABILITY SYNC
// ======================================

function parseAvailabilityValue(value) {
    if (typeof value === "boolean") return value;
    const normalized = String(value ?? "").trim().toLowerCase();
    if (["false", "no", "0", "unavailable", "out of stock"].includes(normalized)) return false;
    if (["true", "yes", "1", "available", "in stock"].includes(normalized)) return true;
    return true;
}

function applyAvailabilityMap(rawMap) {
    if (!rawMap || typeof rawMap !== "object") return;

    const normalizedMap = {};
    Object.entries(rawMap).forEach(([key, val]) => {
        const cleanKey = String(key || "").trim().toLowerCase();
        if (cleanKey) normalizedMap[cleanKey] = parseAvailabilityValue(val);
    });

    menu.forEach(item => {
        const key = item.name.trim().toLowerCase();
        if (Object.prototype.hasOwnProperty.call(normalizedMap, key)) {
            item.available = normalizedMap[key];
        }
    });
}

async function syncMenuAvailabilityFromSheet() {
    try {
        const separator = GOOGLE_SCRIPT_URL.includes("?") ? "&" : "?";
        const url = `${GOOGLE_SCRIPT_URL}${separator}action=availability&_t=${Date.now()}`;
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) return;

        const data = await response.json();
        if (!data || data.success !== true || !data.availability) return;

        applyAvailabilityMap(data.availability);
        displayMenu();

        if (foodDialog.open && selectedFoodIndex !== null) {
            openFoodPopup(selectedFoodIndex);
        }
    } catch (error) {
        console.warn("Availability sync skipped:", error);
    }
}

// ======================================
// MOBILE CART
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
    const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    mobileCartToggle.textContent = `View Cart (${quantity})`;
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
// CATEGORIES & MENU
// ======================================

function displayCategories() {
    const categoryNames = ["All", ...new Set(menu.map(item => item.category))];

    categoriesContainer.innerHTML = categoryNames.map(category => `
        <button
            type="button"
            class="category-btn ${category === selectedCategory ? "active" : ""}"
            data-category="${escapeHTML(category)}">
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

function displayMenu() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredMenu = menu
        .map((item, index) => ({ ...item, originalIndex: index }))
        .filter(item => {
            const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
            const matchesSearch =
                item.name.toLowerCase().includes(searchText) ||
                item.category.toLowerCase().includes(searchText);
            return matchesCategory && matchesSearch;
        });

    if (filteredMenu.length === 0) {
        menuContainer.innerHTML = `<p class="no-results">No food or drinks found.</p>`;
        return;
    }

    menuContainer.innerHTML = filteredMenu.map(item => {
        const isAvailable = item.available !== false;
        return `
            <article class="menu-card ${isAvailable ? "" : "unavailable"}">
                <img
                    src="images/${encodeURIComponent(item.image)}"
                    alt="${escapeHTML(item.name)}"
                    data-food-index="${item.originalIndex}"
                    loading="lazy">

                <div class="menu-card-content">
                    <span class="availability-badge ${isAvailable ? "available" : "unavailable"}">
                        ${isAvailable ? "Available" : "Unavailable"}
                    </span>
                    <h3>${escapeHTML(item.name)}</h3>
                    <p class="price">Rs. ${item.price}</p>

                    <button
                        type="button"
                        class="add-button"
                        data-add-index="${item.originalIndex}"
                        ${isAvailable ? "" : "disabled"}>
                        ${isAvailable ? "Add to Cart" : "Unavailable"}
                    </button>
                </div>
            </article>
        `;
    }).join("");

    menuContainer.querySelectorAll("[data-food-index]").forEach(img => {
        img.addEventListener("click", () => openFoodPopup(Number(img.dataset.foodIndex)));
        img.addEventListener("error", () => {
            img.onerror = null;
            img.src = "images/no-image.jpeg";
        });
    });

    menuContainer.querySelectorAll("[data-add-index]").forEach(button => {
        button.addEventListener("click", () => addToCart(Number(button.dataset.addIndex), ""));
    });
}

searchInput.addEventListener("input", displayMenu);

// ======================================
// FOOD POPUP
// ======================================

function openFoodPopup(index) {
    selectedFoodIndex = index;
    const item = menu[index];
    const isAvailable = item.available !== false;
    const photo = document.getElementById("foodPhoto");

    photo.src = `images/${encodeURIComponent(item.image)}`;
    photo.alt = item.name;
    photo.onerror = () => {
        photo.onerror = null;
        photo.src = "images/no-image.jpeg";
    };

    document.getElementById("foodTitle").textContent = item.name;
    document.getElementById("foodCategory").textContent = item.category;
    document.getElementById("foodPrice").textContent = item.price;

    const availabilityEl = document.getElementById("foodAvailability");
    availabilityEl.textContent = isAvailable ? "Status: Available" : "Status: Unavailable";
    availabilityEl.className = `availability-label ${isAvailable ? "available" : "unavailable"}`;

    const descInput = document.getElementById("foodDescription");
    descInput.value = "";
    descInput.disabled = !isAvailable;

    const popupAdd = document.getElementById("popupAdd");
    popupAdd.disabled = !isAvailable;
    popupAdd.textContent = isAvailable ? "Add to Cart" : "Unavailable";

    if (!foodDialog.open) {
        foodDialog.showModal();
    }
}

document.getElementById("closeDialog").addEventListener("click", () => foodDialog.close());
foodDialog.addEventListener("click", event => {
    if (event.target === foodDialog) foodDialog.close();
});

document.getElementById("popupAdd").addEventListener("click", () => {
    if (selectedFoodIndex === null) return;
    const item = menu[selectedFoodIndex];
    if (item.available === false) return;

    const description = document.getElementById("foodDescription").value.trim();
    addToCart(selectedFoodIndex, description);
    foodDialog.close();
});

// ======================================
// CART
// ======================================

function addToCart(index, description) {
    const item = menu[index];
    if (!item || item.available === false) {
        alert("Sorry, this item is currently unavailable.");
        return;
    }

    const existingItem = cart.find(cartItem => cartItem.index === index && cartItem.description === description);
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
    if (isMobileScreen()) openMobileCart();
}

function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-top">
                    <span class="cart-item-name">${escapeHTML(item.name)}</span>
                    <span class="cart-item-price">Rs. ${item.price * item.quantity}</span>
                </div>
                ${item.description ? `<p class="cart-description">Request: ${escapeHTML(item.description)}</p>` : ""}
                <div class="quantity-row">
                    <button type="button" data-decrease="${index}">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-increase="${index}">+</button>
                    <button type="button" class="remove-item" data-remove="${index}">Remove</button>
                </div>
            </div>
        `).join("");
    }

    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;
    totalElement.textContent = totalPrice;
    mobileCartToggle.textContent = cartSection.classList.contains("mobile-open")
        ? "Close Cart"
        : `View Cart (${totalQuantity})`;

    cartItems.querySelectorAll("[data-increase]").forEach(btn => {
        btn.addEventListener("click", () => {
            cart[Number(btn.dataset.increase)].quantity++;
            displayCart();
        });
    });

    cartItems.querySelectorAll("[data-decrease]").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = Number(btn.dataset.decrease);
            cart[index].quantity--;
            if (cart[index].quantity <= 0) cart.splice(index, 1);
            displayCart();
        });
    });

    cartItems.querySelectorAll("[data-remove]").forEach(btn => {
        btn.addEventListener("click", () => {
            cart.splice(Number(btn.dataset.remove), 1);
            displayCart();
        });
    });
}

function getOrderItems() {
    if (isKitchenClosed()) {
        updateKitchenStatusUI();
        alertKitchenClosed();
        return null;
    }

    if (cart.length === 0) {
        alert("Please add food items to your cart first.");
        return null;
    }

    const unavailableItem = cart.find(item => menu[item.index]?.available === false);
    if (unavailableItem) {
        alert(`Sorry, "${unavailableItem.name}" is unavailable. Please remove it from your cart.`);
        return null;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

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

whatsappBtn.addEventListener("click", () => {
    const order = getOrderItems();
    if (!order) return;

    const customerName = document.getElementById("customerName").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();

    let message = "🍽️ *Sailungswori Hotel and Lodge*\n\n*New Food Order*\n\n";
    message += `Room: ${order.room}\n`;
    if (customerName) message += `Name: ${customerName}\n`;
    if (customerPhone) message += `Phone: ${customerPhone}\n`;
    message += "\n*Order Details:*\n";

    order.items.forEach(item => {
        message += `\n${item.name} x ${item.quantity} - Rs. ${item.price * item.quantity}\n`;
        if (item.description) message += `Request: ${item.description}\n`;
    });

    message += `\n*Total: Rs. ${order.total}*`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank", "noopener");
});

// ======================================
// ONLINE FORM & SUBMISSION
// ======================================

showOnlineFormButton.addEventListener("click", () => {
    const order = getOrderItems();
    if (!order) return;
    customerForm.hidden = false;
    showOnlineFormButton.hidden = true;
    document.getElementById("customerName").focus();
});

document.getElementById("cancelOnlineOrder").addEventListener("click", () => {
    if (isSubmittingOrder || orderSubmissionUncertain) return;
    customerForm.hidden = true;
    showOnlineFormButton.hidden = false;
    document.getElementById("customerName").value = "";
    document.getElementById("customerPhone").value = "";
});

function showOrderConfirmation(order, customerName, orderId) {
    document.getElementById("confirmationName").textContent = customerName;
    document.getElementById("confirmationRoom").textContent = order.room;
    document.getElementById("confirmationTotal").textContent = order.total;

    const confirmationItems = document.getElementById("confirmationItems");
    confirmationItems.innerHTML = order.items.map(item => `
        <div class="confirmation-item">
            <div class="confirmation-item-name">
                <strong>${escapeHTML(item.name)}</strong>
                <span> × ${item.quantity}</span>
                ${item.description ? `<span class="confirmation-item-request">Request: ${escapeHTML(item.description)}</span>` : ""}
            </div>
            <span class="confirmation-item-price">Rs. ${item.price * item.quantity}</span>
        </div>
    `).join("");

    const orderIdElement = document.getElementById("confirmationOrderId");
    if (orderIdElement) orderIdElement.textContent = orderId || "Pending";

    confirmationDialog.showModal();
}

document.getElementById("closeConfirmation").addEventListener("click", () => confirmationDialog.close());
confirmationDialog.addEventListener("click", event => {
    if (event.target === confirmationDialog) confirmationDialog.close();
});

function submitOrderToGoogle(payload) {
    return new Promise((resolve, reject) => {
        const requestToken = "order_" + Date.now() + "_" + Math.random().toString(36).slice(2);
        payload.requestToken = requestToken;

        const iframe = document.createElement("iframe");
        iframe.name = "orderFrame_" + requestToken;
        iframe.style.display = "none";

        const form = document.createElement("form");
        form.method = "POST";
        form.action = GOOGLE_SCRIPT_URL;
        form.target = iframe.name;
        form.style.display = "none";

        const input = document.createElement("input");
        input.type = "hidden";
        input.name = "payload";
        input.value = JSON.stringify(payload);
        form.appendChild(input);

        document.body.appendChild(iframe);
        document.body.appendChild(form);

        let finished = false;

        function cleanup() {
            clearTimeout(timeout);
            window.removeEventListener("message", handleMessage);
            form.remove();
            iframe.remove();
        }

        function handleMessage(event) {
            const result = event.data;
            if (!result || typeof result !== "object") return;
            if (result.type !== "SAILUNGSWORI_ORDER_RESULT" || result.requestToken !== requestToken) return;
            if (finished) return;

            finished = true;
            cleanup();

            if (result.success === true) resolve(result);
            else reject(new Error(result.message || "Order submission failed."));
        }

        window.addEventListener("message", handleMessage);

        const timeout = setTimeout(() => {
            if (finished) return;
            finished = true;
            cleanup();
            reject(new Error("confirmation_not_received"));
        }, 60000);

        try {
            form.submit();
        } catch (error) {
            if (!finished) {
                finished = true;
                cleanup();
                reject(error);
            }
        }
    });
}

submitOnlineOrderButton.addEventListener("click", async () => {
    if (isSubmittingOrder || orderSubmissionUncertain) return;

    const order = getOrderItems();
    if (!order) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();

    if (!name) return alert("Please enter your name.");
    if (!phone || !/^[0-9+\-\s()]{7,20}$/.test(phone)) return alert("Please enter a valid phone number.");

    const orderSnapshot = {
        room: order.room,
        items: order.items.map(item => ({ ...item })),
        total: order.total
    };

    const payload = {
        hotel: "Sailungswori Hotel and Lodge",
        name,
        customerName: name,
        phone,
        roomNumber: order.room,
        room: order.room,
        items: order.items,
        total: order.total
    };

    isSubmittingOrder = true;
    submitOnlineOrderButton.disabled = true;
    submitOnlineOrderButton.textContent = "Submitting...";

    try {
        const result = await submitOrderToGoogle(payload);
        showOrderConfirmation(orderSnapshot, name, result.orderId);

        cart = [];
        displayCart();
        document.getElementById("customerName").value = "";
        document.getElementById("customerPhone").value = "";
        customerForm.hidden = true;
        showOnlineFormButton.hidden = false;
        closeMobileCart();
        orderSubmissionUncertain = false;

        const notice = document.getElementById("orderStatusNotice");
        if (notice) notice.remove();
    } catch (error) {
        console.error("Order submission error:", error);
        orderSubmissionUncertain = true;
        submitOnlineOrderButton.disabled = true;
        submitOnlineOrderButton.textContent = "Contact Hotel";
        customerForm.hidden = false;

        let notice = document.getElementById("orderStatusNotice");
        if (!notice) {
            notice = document.createElement("p");
            notice.id = "orderStatusNotice";
            notice.setAttribute("role", "alert");
            notice.style.cssText = "padding:12px;margin-top:12px;border-radius:8px;background:#fff3cd;color:#664d03;";
            submitOnlineOrderButton.insertAdjacentElement("beforebegin", notice);
        }
        const reason = error && error.message && error.message !== "confirmation_not_received"
            ? error.message
            : `Sorry, kitchen closed or could not verify order. Contact: ${HOTEL_CONTACT_NUMBERS.join(" / ")}`;
        notice.textContent = reason;
        syncMenuAvailabilityFromSheet();
    } finally {
        isSubmittingOrder = false;
        if (!orderSubmissionUncertain) {
            submitOnlineOrderButton.disabled = false;
            submitOnlineOrderButton.textContent = "Submit Order";
        }
        updateKitchenStatusUI();
    }
});

document.getElementById("clearCart").addEventListener("click", () => {
    if (cart.length === 0) return;
    if (isSubmittingOrder || orderSubmissionUncertain) {
        alert(`Contact hotel: ${HOTEL_CONTACT_NUMBERS.join(" / ")}`);
        return;
    }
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
    dot.type = "button";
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
        slideTimer = setInterval(() => showSlide(currentSlide + 1), 4000);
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
// INIT & DEBUG PREVIEW TOGGLE
// ======================================

displayCategories();
displayMenu();
displayCart();
updateKitchenStatusUI();
startSlider();
syncMenuAvailabilityFromSheet();
setInterval(updateKitchenStatusUI, 60000);
setInterval(syncMenuAvailabilityFromSheet, 60000);

function toggleKitchenPreview() {
    previewKitchenClosed = !previewKitchenClosed;
    updateKitchenStatusUI();

    const btn = document.getElementById("kitchenPreviewToggle");
    if (btn) {
        btn.textContent = previewKitchenClosed
            ? "Closed Preview: ON (Click to Reset)"
            : "Closed Preview: OFF";
        btn.style.background = previewKitchenClosed ? "#7c2318" : "#3d291e";
    }
}

function mountKitchenPreviewToggle() {
    const showByQuery = new URLSearchParams(window.location.search).get("preview") === "1";
    if (!showByQuery || document.getElementById("kitchenPreviewToggle")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "kitchenPreviewToggle";
    btn.textContent = "Closed Preview: OFF";
    btn.style.cssText = [
        "position:fixed",
        "left:14px",
        "bottom:14px",
        "z-index:2000",
        "padding:9px 13px",
        "border:1px solid #e7d4bd",
        "border-radius:8px",
        "background:#3d291e",
        "color:#fff",
        "font-size:12px",
        "font-weight:bold",
        "cursor:pointer",
        "box-shadow:0 4px 14px rgba(0,0,0,0.25)"
    ].join(";");

    btn.addEventListener("click", toggleKitchenPreview);
    document.body.appendChild(btn);
}

document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!document.getElementById("kitchenPreviewToggle")) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.id = "kitchenPreviewToggle";
            btn.textContent = "Closed Preview: OFF";
            btn.style.cssText = [
                "position:fixed",
                "left:14px",
                "bottom:14px",
                "z-index:2000",
                "padding:9px 13px",
                "border:1px solid #e7d4bd",
                "border-radius:8px",
                "background:#3d291e",
                "color:#fff",
                "font-size:12px",
                "font-weight:bold",
                "cursor:pointer",
                "box-shadow:0 4px 14px rgba(0,0,0,0.25)"
            ].join(";");
            btn.addEventListener("click", toggleKitchenPreview);
            document.body.appendChild(btn);
        }
        toggleKitchenPreview();
    }
});

mountKitchenPreviewToggle();
