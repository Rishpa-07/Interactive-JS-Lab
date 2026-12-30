
/* =========================================
   CAMPUS CRAVINGS
   FOOD ORDERING SYSTEM
========================================= */


/* 1. FOOD DATA */

const foodItems = [

    {
        id: 1,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 140,
        image: "images/chicken-biryani.jpg",
        description: "Aromatic rice, tender chicken and bold spices.",
        tag: "Bestseller"
    },

    {
        id: 2,
        name: "Mutton Biryani",
        category: "Biryani",
        price: 180,
        image: "images/mutton-biryani.jpg",
        description: "Rich, flavour-packed biryani worth the wait.",
        tag: "Must try"
    },

    {
        id: 3,
        name: "Veg Biryani",
        category: "Biryani",
        price: 110,
        image: "images/veg-biryani.jpg",
        description: "A colourful mix of rice, vegetables and spices.",
        tag: "Veg pick"
    },

    {
        id: 4,
        name: "Egg Biryani",
        category: "Biryani",
        price: 120,
        image: "images/egg-biryani.jpg",
        description: "Spiced rice paired with perfectly cooked eggs.",
        tag: "Popular"
    },

    {
        id: 5,
        name: "Chicken Fried Rice",
        category: "Rice",
        price: 120,
        image: "images/chicken-fried-rice.jpg",
        description: "Wok-tossed rice with chicken and vegetables.",
        tag: "Crowd fav"
    },

    {
        id: 6,
        name: "Egg Fried Rice",
        category: "Rice",
        price: 90,
        image: "images/egg-fried-rice.jpg",
        description: "Simple, satisfying and full of flavour.",
        tag: "Quick bite"
    },

    {
        id: 7,
        name: "Masala Dosa",
        category: "Breakfast",
        price: 60,
        image: "images/masala-dosa.jpg",
        description: "Crispy dosa with a delicious potato filling.",
        tag: "Classic"
    },

    {
        id: 8,
        name: "Idly",
        category: "Breakfast",
        price: 40,
        image: "images/idly.jpg",
        description: "Soft idlies served with chutney and sambar.",
        tag: "Comfort food"
    },

    {
        id: 9,
        name: "Egg Puff",
        category: "Snacks",
        price: 25,
        image: "images/egg-puff.jpg",
        description: "Flaky pastry with a spicy egg filling.",
        tag: "Snack time"
    },

    {
        id: 10,
        name: "Pani Puri",
        category: "Snacks",
        price: 40,
        image: "images/pani-puri.jpg",
        description: "Crispy puris packed with tangy goodness.",
        tag: "Street fav"
    },

    {
        id: 11,
        name: "Mango Juice",
        category: "Drinks",
        price: 50,
        image: "images/mango-juice.jpg",
        description: "Sweet, refreshing mango goodness.",
        tag: "Refreshing"
    },

    {
        id: 12,
        name: "Orange Juice",
        category: "Drinks",
        price: 45,
        image: "images/orange-juice.jpg",
        description: "A refreshing glass of citrus happiness.",
        tag: "Fresh pick"
    },

    {
        id: 13,
        name: "Cold Coffee",
        category: "Drinks",
        price: 70,
        image: "images/cold-coffee.jpg",
        description: "Chilled coffee for your caffeine cravings.",
        tag: "Study fuel"
    },

    {
        id: 14,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 80,
        image: "images/chocolate-cake.jpg",
        description: "A rich chocolate treat for your sweet tooth.",
        tag: "Sweet fix"
    },

    {
        id: 15,
        name: "Black Forest Cake",
        category: "Desserts",
        price: 90,
        image: "images/black-forest-cake.jpg",
        description: "Chocolate, cream and cherry goodness.",
        tag: "Classic"
    },

    {
        id: 16,
        name: "Red Velvet Cake",
        category: "Desserts",
        price: 100,
        image: "images/red-velvet-cake.jpg",
        description: "Soft, velvety cake with creamy layers.",
        tag: "Treat yourself"
    }

];


/* 2. VARIABLES */

let cart = [];

let selectedCategory = "All";

let searchText = "";

let toastTimer;


/* 3. SELECT HTML ELEMENTS */

const foodContainer = document.getElementById("foodContainer");

const categoryList = document.getElementById("categoryList");

const foodSearch = document.getElementById("foodSearch");

const menuResultCount = document.getElementById("menuResultCount");

const emptyMenu = document.getElementById("emptyMenu");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartItemLabel = document.getElementById("cartItemLabel");

const subtotalElement = document.getElementById("subtotal");

const gstElement = document.getElementById("gst");

const discountElement = document.getElementById("discount");

const totalElement = document.getElementById("total");

const checkoutButton = document.getElementById("checkoutBtn");

const checkoutDialog = document.getElementById("checkoutDialog");

const checkoutForm = document.getElementById("checkoutForm");

const checkoutTotal = document.getElementById("checkoutTotal");

const closeDialog = document.getElementById("closeDialog");

const successDialog = document.getElementById("successDialog");

const successMessage = document.getElementById("successMessage");

const orderNumber = document.getElementById("orderNumber");

const successTotal = document.getElementById("successTotal");

const doneButton = document.getElementById("doneButton");

const doneBtn = document.getElementById("doneBtn");

const toast = document.getElementById("toast");


/* 4. FORMAT CURRENCY */

function formatCurrency(amount) {

    return "₹" + amount.toFixed(2);

}


/* 5. DISPLAY FOOD ITEMS */

function displayFoodItems() {

    const filteredItems = foodItems.filter(function(item) {

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.category.toLowerCase().includes(searchText.toLowerCase()) ||
            item.description.toLowerCase().includes(searchText.toLowerCase());

        return matchesCategory && matchesSearch;

    });


    foodContainer.innerHTML = "";


    filteredItems.forEach(function(item) {

        const foodCard = document.createElement("article");

        foodCard.className = "food-card";

        foodCard.innerHTML = `

            <div class="food-image-wrap">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="food-image"
                    loading="lazy"
                >

                <span class="food-tag">${item.tag}</span>

            </div>

            <div class="food-info">

                <h3>${item.name}</h3>

                <p class="food-description">
                    ${item.description}
                </p>

                <div class="food-bottom">

                    <span class="food-price">
                        ${formatCurrency(item.price)}
                    </span>

                    <button
                        class="add-button"
                        data-id="${item.id}"
                        type="button"
                    >
                        + Add
                    </button>

                </div>

            </div>

        `;


        foodContainer.appendChild(foodCard);

    });


    menuResultCount.textContent =
        filteredItems.length + " delicious things";


    emptyMenu.hidden = filteredItems.length !== 0;


    // Reapply Vanilla Tilt when we add that library.
}


/* 6. CATEGORY FILTER */

categoryList.addEventListener("click", function(event) {

    const button = event.target.closest(".category-button");

    if (!button) return;


    document.querySelectorAll(".category-button").forEach(function(btn) {

        btn.classList.remove("active");

    });


    button.classList.add("active");

    selectedCategory = button.dataset.category;

    displayFoodItems();

});


/* 7. SEARCH FUNCTION */

foodSearch.addEventListener("input", function() {

    searchText = foodSearch.value.trim();

    displayFoodItems();

});


/* 8. ADD FOOD TO CART */

foodContainer.addEventListener("click", function(event) {

    const button = event.target.closest(".add-button");

    if (!button) return;


    const foodId = Number(button.dataset.id);

    const selectedFood = foodItems.find(function(item) {

        return item.id === foodId;

    });


    if (!selectedFood) return;


    const existingItem = cart.find(function(item) {

        return item.id === foodId;

    });


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...selectedFood,

            quantity: 1

        });

    }


    updateCart();

    showToast(selectedFood.name + " added to your cart!");

});


/* 9. DISPLAY CART */

function displayCart() {

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="cart-empty">

                <span>🛒</span>

                <h3>Your cart is taking a nap.</h3>

                <p>Wake it up with something tasty.</p>

                <a href="#menu">Explore the menu ↗</a>

            </div>

        `;

        return;

    }


    cart.forEach(function(item) {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>${formatCurrency(item.price)} each</p>

                <div class="quantity-controls">

                    <button
                        type="button"
                        data-action="decrease"
                        data-id="${item.id}"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        data-action="increase"
                        data-id="${item.id}"
                    >+</button>

                </div>

            </div>

            <div class="cart-item-price">

                ${formatCurrency(item.price * item.quantity)}

                <button
                    type="button"
                    class="remove-button"
                    data-action="remove"
                    data-id="${item.id}"
                >
                    Remove
                </button>

            </div>

        `;


        cartItems.appendChild(cartItem);

    });

}


/* 10. CART QUANTITY AND REMOVE */

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;


    const foodId = Number(button.dataset.id);

    const action = button.dataset.action;


    const item = cart.find(function(cartItem) {

        return cartItem.id === foodId;

    });


    if (!item) return;


    if (action === "increase") {

        item.quantity++;

    }


    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(function(cartItem) {

                return cartItem.id !== foodId;

            });

        }

    }


    if (action === "remove") {

        cart = cart.filter(function(cartItem) {

            return cartItem.id !== foodId;

        });

        showToast("Item removed from your cart.");

    }


    updateCart();

});


/* 11. CALCULATE BILL */

function calculateBill() {

    const subtotal = cart.reduce(function(total, item) {

        return total + (item.price * item.quantity);

    }, 0);


    const gst = subtotal * 0.05;

    const discount = subtotal >= 500
        ? subtotal * 0.10
        : 0;

    const total = subtotal + gst - discount;


    return {

        subtotal: subtotal,

        gst: gst,

        discount: discount,

        total: total

    };

}


/* 12. UPDATE BILL */

function updateBill() {

    const bill = calculateBill();


    subtotalElement.textContent =
        formatCurrency(bill.subtotal);


    gstElement.textContent =
        formatCurrency(bill.gst);


    discountElement.textContent =
        "−" + formatCurrency(bill.discount);


    totalElement.textContent =
        formatCurrency(bill.total);


    checkoutTotal.textContent =
        formatCurrency(bill.total);


    checkoutButton.disabled = cart.length === 0;

}


/* 13. UPDATE COMPLETE CART */

function updateCart() {

    displayCart();


    const totalQuantity = cart.reduce(function(total, item) {

        return total + item.quantity;

    }, 0);


    cartCount.textContent = totalQuantity;

    cartItemLabel.textContent =
        totalQuantity + (totalQuantity === 1 ? " item" : " items");


    updateBill();

}


/* 14. CHECKOUT BUTTON */

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        showToast("Your cart is empty!");

        return;

    }


    checkoutTotal.textContent =
        formatCurrency(calculateBill().total);


    checkoutDialog.showModal();

});


/* 15. CLOSE CHECKOUT DIALOG */

closeDialog.addEventListener("click", function() {

    checkoutDialog.close();

});


checkoutDialog.addEventListener("click", function(event) {

    if (event.target === checkoutDialog) {

        checkoutDialog.close();

    }

});


/* 16. PLACE ORDER */

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();


    if (cart.length === 0) {

        showToast("Your cart is empty!");

        checkoutDialog.close();

        return;

    }


    const customer =
        document.getElementById("customerName").value.trim();

    const student =
        document.getElementById("studentId").value.trim();

    const pickup =
        document.getElementById("pickupLocation").value;

    const note =
        document.getElementById("orderNote").value.trim();


    if (!customer || !student || !pickup) {

        showToast("Please complete all required details.");

        return;

    }


    const bill = calculateBill();


    const newOrder = {

        orderId: "CC" + Date.now().toString().slice(-6),

        customerName: customer,

        studentId: student,

        pickupLocation: pickup,

        note: note,

        items: cart.map(function(item) {

            return {

                name: item.name,

                price: item.price,

                quantity: item.quantity

            };

        }),

        subtotal: bill.subtotal,

        gst: bill.gst,

        discount: bill.discount,

        total: bill.total,

        date: new Date().toLocaleString()

    };


    /* SAVE ORDER IN LOCAL STORAGE */

    let savedOrders = [];

    try {

        const storedOrders =
            localStorage.getItem("campusFoodOrders");

        savedOrders = storedOrders ? JSON.parse(storedOrders) : [];

        if (!Array.isArray(savedOrders)) {

            savedOrders = [];

        }

    } catch (error) {

        savedOrders = [];

    }


    savedOrders.push(newOrder);


    try {

        localStorage.setItem(
            "campusFoodOrders",
            JSON.stringify(savedOrders)
        );

    } catch (error) {

        console.error("Could not save order:", error);

        showToast("Order could not be saved in this browser.");

        return;

    }


    /* SHOW SUCCESS POPUP */

    orderNumber.textContent = newOrder.orderId;

    successTotal.textContent = formatCurrency(bill.total);


    successMessage.textContent =
        "Thanks, " + customer +
        "! Your order will be ready for pickup at " +
        pickup + ".";


    checkoutDialog.close();

    successDialog.showModal();


    /* CLEAR CART */

    cart = [];

    updateCart();

    checkoutForm.reset();

});


/* 17. CLOSE SUCCESS DIALOG */

function closeSuccessDialog() {

    successDialog.close();

    document.getElementById("menu").scrollIntoView({

        behavior: "smooth"

    });

}


doneButton.addEventListener("click", closeSuccessDialog);

doneBtn.addEventListener("click", closeSuccessDialog);


successDialog.addEventListener("click", function(event) {

    if (event.target === successDialog) {

        closeSuccessDialog();

    }

});


/* 18. TOAST NOTIFICATIONS */

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


/* 19. CURRENT YEAR */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   LIBRARY 1: TYPED.JS
========================================= */

if (typeof Typed !== "undefined") {

    const typedAnimation = new Typed("#typedText", {

        strings: [

            "Let's eat something amazing!",

            "Your favourite food is waiting.",

            "Good food. Better mood.",

            "One more bite? Absolutely!",

            "Study hard. Eat harder!"

        ],

        typeSpeed: 55,

        backSpeed: 30,

        backDelay: 1500,

        startDelay: 500,

        loop: true,

        showCursor: true,

        cursorChar: "|"

    });

} else {

    console.warn("Typed.js library could not be loaded.");

}


/* =========================================
   LIBRARY 2: PARTICLES.JS
========================================= */

if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {

            number: {

                value: 45,

                density: {

                    enable: true,

                    value_area: 800

                }

            },

            color: {

                value: [

                    "#E94F37",

                    "#F5D66B",

                    "#49283E"

                ]

            },

            shape: {

                type: "circle"

            },

            opacity: {

                value: 0.45,

                random: true,

                anim: {

                    enable: true,

                    speed: 0.8,

                    opacity_min: 0.15,

                    sync: false

                }

            },

            size: {

                value: 5,

                random: true

            },

            line_linked: {

                enable: true,

                distance: 140,

                color: "#E94F37",

                opacity: 0.18,

                width: 1

            },

            move: {

                enable: true,

                speed: 1.5,

                direction: "none",

                random: false,

                straight: false,

                out_mode: "out",

                bounce: false

            }

        },

        interactivity: {

            detect_on: "canvas",

            events: {

                onhover: {

                    enable: true,

                    mode: "grab"

                },

                onclick: {

                    enable: true,

                    mode: "push"

                },

                resize: true

            },

            modes: {

                grab: {

                    distance: 160,

                    line_linked: {

                        opacity: 0.5

                    }

                },

                push: {

                    particles_nb: 4

                }

            }

        },

        retina_detect: true

    });

} else {

    console.warn("Particles.js library could not be loaded.");

}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

displayFoodItems();

updateCart();
