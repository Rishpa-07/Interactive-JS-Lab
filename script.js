
/* =========================================
   1. FOOD MENU
========================================= */

const foodItems = [
    {
        id: 1,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 150,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 2,
        name: "Mutton Biryani",
        category: "Biryani",
        price: 200,
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 3,
        name: "Veg Biryani",
        category: "Biryani",
        price: 100,
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 4,
        name: "Egg Biryani",
        category: "Biryani",
        price: 120,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 5,
        name: "Chicken Fried Rice",
        category: "Fried Rice",
        price: 130,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 6,
        name: "Egg Fried Rice",
        category: "Fried Rice",
        price: 100,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 7,
        name: "Veg Fried Rice",
        category: "Fried Rice",
        price: 80,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 8,
        name: "Masala Dosa",
        category: "South Indian",
        price: 60,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 9,
        name: "Plain Dosa",
        category: "South Indian",
        price: 40,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979cbc?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 10,
        name: "Idly",
        category: "South Indian",
        price: 30,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979cbc?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 11,
        name: "Vada",
        category: "South Indian",
        price: 30,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 12,
        name: "Puri",
        category: "South Indian",
        price: 40,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 13,
        name: "Plain Parota",
        category: "Parota",
        price: 40,
        image: "https://images.unsplash.com/photo-1626500155537-93690c24099e?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 14,
        name: "Egg Parota",
        category: "Parota",
        price: 60,
        image: "https://images.unsplash.com/photo-1626500155537-93690c24099e?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 15,
        name: "Egg Puff",
        category: "Snacks",
        price: 25,
        image: "https://images.unsplash.com/photo-1608198093002-ad4e005484f1?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 16,
        name: "Veg Puff",
        category: "Snacks",
        price: 20,
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 17,
        name: "Sandwich",
        category: "Snacks",
        price: 50,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 18,
        name: "Pani Puri",
        category: "Street Food",
        price: 40,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 19,
        name: "Samosa",
        category: "Snacks",
        price: 20,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 20,
        name: "Orange Juice",
        category: "Cool Drinks",
        price: 40,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 21,
        name: "Mango Juice",
        category: "Cool Drinks",
        price: 50,
        image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 22,
        name: "Watermelon Juice",
        category: "Cool Drinks",
        price: 40,
        image: "https://images.unsplash.com/photo-1525385133512-2f3e0?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 23,
        name: "Cold Coffee",
        category: "Cool Drinks",
        price: 60,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 24,
        name: "Soft Drink",
        category: "Cool Drinks",
        price: 30,
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 25,
        name: "Chocolate Ice Cream",
        category: "Desserts",
        price: 50,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 26,
        name: "Vanilla Ice Cream",
        category: "Desserts",
        price: 40,
        image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 27,
        name: "Chocolate Cake",
        category: "Cakes",
        price: 60,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 28,
        name: "Black Forest Cake",
        category: "Cakes",
        price: 70,
        image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 29,
        name: "Red Velvet Cake",
        category: "Cakes",
        price: 80,
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 30,
        name: "Chocolate Pastry",
        category: "Cakes",
        price: 45,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=85"
    }
];


/* =========================================
   2. VARIABLES
========================================= */

const cart = new Map();

let selectedCategory = "All";
let toastTimer;

const foodContainer = document.getElementById("foodContainer");
const cartItemsContainer = document.getElementById("cartItems");
const searchInput = document.getElementById("foodSearch");
const categoryList = document.getElementById("categoryList");
const emptyMenu = document.getElementById("emptyMenu");

const checkoutDialog = document.getElementById("checkoutDialog");
const successDialog = document.getElementById("successDialog");

const money = amount => "₹" + amount.toFixed(2);


/* =========================================
   3. POPUP NOTIFICATION
========================================= */

// Creates a notification popup for button actions.

function showToast(message) {

    let toast = document.getElementById("toastMessage");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toastMessage";
        toast.className = "toast-message";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}


/* =========================================
   4. CREATE CATEGORY BUTTONS
========================================= */

function renderCategories() {

    const categories = [
        "All",
        ...new Set(foodItems.map(item => item.category))
    ];

    categoryList.innerHTML = categories.map(category => `
        <button
            type="button"
            class="category-chip ${category === "All" ? "active" : ""}"
            data-category="${category}">
            ${category === "All" ? "All Items" : category}
        </button>
    `).join("");
}


/* =========================================
   5. DISPLAY FOOD MENU
========================================= */

function renderMenu() {

    const query = searchInput.value.trim().toLowerCase();

    const filteredItems = foodItems.filter(item => {

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });


    if (filteredItems.length === 0) {

        foodContainer.innerHTML = "";
        emptyMenu.hidden = false;

        emptyMenu.textContent =
            "Sorry, this item is currently unavailable. Please try another item.";

    } else {

        emptyMenu.hidden = true;

        foodContainer.innerHTML = filteredItems.map(item => `

            <article class="food-card">

                <div class="food-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='https://placehold.co/600x400/f0f1e9/526b55?text=Food+Image';">

                </div>

                <div class="food-info">

                    <span class="food-category">
                        ${item.category}
                    </span>

                    <h3>${item.name}</h3>

                    <div class="food-bottom">

                        <span class="food-price">
                            ${money(item.price)}
                        </span>

                        <button
                            type="button"
                            class="add-button"
                            data-add="${item.id}">
                            + ADD
                        </button>

                    </div>

                </div>

            </article>

        `).join("");
    }

    document.getElementById("menuResultCount").textContent =
        `${filteredItems.length} ITEMS AVAILABLE`;
}
function showToast(message) {
    let toast = document.getElementById("toastMessage");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toastMessage";
        toast.className = "toast-message";
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

/* =========================================
  function addToCart(id) {
    const item = foodItems.find(food => food.id === id);

    if (!item) return;

    if (cart.has(id)) {
        cart.get(id).quantity++;
    } else {
        cart.set(id, {
            ...item,
            quantity: 1
        });
    }

    renderCart();

    showToast(`${item.name} added to cart!`);
}

/* =========================================
   7. CHANGE QUANTITY
========================================= */

function changeQuantity(id, change) {

    const item = cart.get(id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart.delete(id);

        showToast(item.name + " removed from your cart!");

    } else {

        cart.set(id, item);

        showToast(
            item.name + " quantity updated to " + item.quantity
        );
    }

    renderCart();
}


/* =========================================
   8. REMOVE ITEM
========================================= */

function removeFromCart(id) {

    const item = cart.get(id);

    if (!item) return;

    cart.delete(id);

    renderCart();

    showToast(item.name + " removed from your cart!");
}


/* =========================================
   9. BILL CALCULATION
========================================= */

function calculateBill() {

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    const gst = subtotal * 0.05;

    const discount =
        subtotal >= 500 ? subtotal * 0.10 : 0;

    const total = subtotal + gst - discount;

    return {
        subtotal,
        gst,
        discount,
        total
    };
}


/* =========================================
   10. DISPLAY CART AND BILL
========================================= */

function renderCart() {

    const items = [...cart.values()];

    
    const totalQuantity = [...cart.values()]
    .reduce((sum, item) => sum + item.quantity, 0);

cartCount.textContent = totalQuantity;

    document.getElementById("cartCount").textContent =
        totalQuantity;

    document.getElementById("cartItemLabel").textContent =
        totalQuantity + (totalQuantity === 1 ? " item" : " items");


    if (items.length === 0) {

        cartItemsContainer.innerHTML = `

            <div class="cart-empty">

                <span>✳</span>

                <h4>Your basket is empty.</h4>

                <p>Add something delicious from the menu.</p>

                <a href="#menu">Browse Menu</a>

            </div>

        `;

    } else {

        cartItemsContainer.innerHTML = items.map(item => `

            <div class="cart-row">

                <div>

                    <div class="cart-food-name">
                        ${item.name}
                    </div>

                    <div class="cart-food-price">
                        ${money(item.price)} × ${item.quantity}
                        = ${money(item.price * item.quantity)}
                    </div>

                </div>

                <div class="cart-actions">

                    <button
                        type="button"
                        class="qty-btn"
                        data-minus="${item.id}">
                        −
                    </button>

                    <span class="qty-number">
                        ${item.quantity}
                    </span>

                    <button
                        type="button"
                        class="qty-btn"
                        data-plus="${item.id}">
                        +
                    </button>

                    <button
                        type="button"
                        class="remove-btn"
                        data-remove="${item.id}">
                        ×
                    </button>

                </div>

            </div>

        `).join("");
    }


    const bill = calculateBill();

    document.getElementById("subtotal").textContent =
        money(bill.subtotal);

    document.getElementById("gst").textContent =
        money(bill.gst);

    document.getElementById("discount").textContent =
        "−" + money(bill.discount);

    document.getElementById("total").textContent =
        money(bill.total);

    document.getElementById("checkoutTotal").textContent =
        money(bill.total);

    document.getElementById("checkoutBtn").disabled =
        cart.size === 0;
}


/* =========================================
   11. FOOD BUTTON EVENTS
========================================= */

foodContainer.addEventListener("click", function(event) {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const id = Number(button.dataset.add);

    addToCart(id);
});


/* =========================================
   12. CART BUTTON EVENTS
========================================= */

cartItemsContainer.addEventListener("click", function(event) {

    const plusButton = event.target.closest("[data-plus]");
    const minusButton = event.target.closest("[data-minus]");
    const removeButton = event.target.closest("[data-remove]");

    if (plusButton) {
        changeQuantity(Number(plusButton.dataset.plus), 1);
    }

    if (minusButton) {
        changeQuantity(Number(minusButton.dataset.minus), -1);
    }

    if (removeButton) {
        removeFromCart(Number(removeButton.dataset.remove));
    }
});


/* =========================================
   13. CATEGORY FILTER
========================================= */

categoryList.addEventListener("click", function(event) {

    const button = event.target.closest("[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    document.querySelectorAll(".category-chip").forEach(chip => {
        chip.classList.toggle("active", chip === button);
    });

    renderMenu();

    showToast(
        selectedCategory === "All"
            ? "Showing all food items"
            : "Showing " + selectedCategory
    );
});


/* =========================================
   14. SEARCH FOOD
========================================= */

searchInput.addEventListener("input", function() {

    selectedCategory = "All";

    document.querySelectorAll(".category-chip").forEach(chip => {
        chip.classList.toggle(
            "active",
            chip.dataset.category === "All"
        );
    });

    renderMenu();
});


/* =========================================
   15. OPEN CHECKOUT
========================================= */

document.getElementById("checkoutBtn")
    .addEventListener("click", function() {

        if (cart.size === 0) {
            showToast("Please add food to your cart first.");
            return;
        }

        document.getElementById("checkoutTotal").textContent =
            money(calculateBill().total);

        checkoutDialog.showModal();
    });


/* =========================================
   16. CLOSE CHECKOUT
========================================= */

document.getElementById("closeDialog")
    .addEventListener("click", function() {

        checkoutDialog.close();

        showToast("Checkout closed.");
    });


/* =========================================
   17. PLACE ORDER
========================================= */

document.getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.size === 0) return;

        if (!this.reportValidity()) return;


        const customerName =
            document.getElementById("customerName").value.trim();

        const studentId =
            document.getElementById("studentId").value.trim();

        const pickupLocation =
            document.getElementById("pickupLocation").value;

        const orderNote =
            document.getElementById("orderNote").value.trim();

        const bill = calculateBill();

        const orderCode =
            "CFC-" + Date.now().toString().slice(-6);


        const receipt = {

            orderCode,
            customerName,
            studentId,
            pickupLocation,
            orderNote,

            items: [...cart.values()],

            bill,

            placedAt: new Date().toISOString()
        };


        // Save order receipt in browser.

        try {

            const oldOrders = JSON.parse(
                localStorage.getItem("campusFoodOrders") || "[]"
            );

            oldOrders.push(receipt);

            localStorage.setItem(
                "campusFoodOrders",
                JSON.stringify(oldOrders)
            );

        } catch (error) {

            console.error("Could not save order:", error);
        }


        // Display order confirmation.

        document.getElementById("orderNumber").textContent =
            orderCode;

        document.getElementById("successTotal").textContent =
            money(bill.total);

        document.getElementById("successMessage").textContent =
            "Thank you, " + customerName +
            "! Your order has been placed successfully. " +
            "Collect it from " + pickupLocation + ".";


        // Clear cart only after placing the order.

        cart.clear();

        renderCart();

        this.reset();

        checkoutDialog.close();

        successDialog.showModal();
    });


/* =========================================
   18. CLOSE SUCCESS POPUP
========================================= */

document.getElementById("doneBtn")
    .addEventListener("click", function() {

        successDialog.close();

        showToast("Thank you! Visit us again.");
    });


/* =========================================
   19. FOOTER YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   20. START WEBSITE
========================================= */

renderCategories();

renderMenu();

renderCart();
