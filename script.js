
// ============================================
// CAMPUS FOOD COURT - JAVASCRIPT
// ============================================


// ============================================
// 1. VARIABLES AND SCOPE
// ============================================

console.log("Welcome to Campus Food Court!");

// var
var foodName = "Veg Fried Rice";
console.log(foodName);

// let
let foodPrice = 80;
console.log(foodPrice);

// const
const collegeName = "Campus Food Court";
console.log(collegeName);

var food = "Dosa";
food = "Biryani";

let price = 60;
price = 150;

const taxPercentage = 5;

console.log(food);
console.log(price);
console.log(taxPercentage);

// Global scope
let college = "RGUKT";

function showCollege() {
    console.log(college);
}

showCollege();


// Scope demonstration
const scopeBtn = document.getElementById("scopeBtn");
const scopeOutput = document.getElementById("scopeOutput");

if (scopeBtn && scopeOutput) {
    scopeBtn.addEventListener("click", function () {

        let college = "RGUKT";

        function foodDetails() {

            var food = "Chicken Biryani";

            if (true) {
                let price = 150;
                const gst = 5;

                console.log("Block Scope:");
                console.log("Price: ₹" + price);
                console.log("GST: " + gst + "%");
            }

            function showFood() {
                console.log("Lexical Scope: " + food);
            }

            showFood();
        }

        foodDetails();

        scopeOutput.innerHTML =
            "<strong>Global Scope:</strong> " + college +
            "<br><strong>Function Scope:</strong> Chicken Biryani" +
            "<br><strong>Block Scope:</strong> Price ₹150, GST 5%" +
            "<br><strong>Lexical Scope:</strong> Inner function accessed outer variable.";

    });
}


// ============================================
// 2. JAVASCRIPT FUNCTIONS
// ============================================


// Function Declaration
function showDeclaration() {
    document.getElementById("functionOutput").innerHTML =
        "Function Declaration: Welcome to Campus Food Court!";
}


// Function Expression
const showExpression = function () {
    document.getElementById("functionOutput").innerHTML =
        "Function Expression: Enjoy your favourite food!";
};


// Arrow Function
const showArrow = () => {
    document.getElementById("functionOutput").innerHTML =
        "Arrow Function: Good food, great campus vibes!";
};


// Anonymous Function
const showAnonymous = function () {
    document.getElementById("functionOutput").innerHTML =
        "Anonymous Function: Thank you for visiting!";
};


// IIFE
(function () {
    console.log("IIFE executed automatically!");
})();


// Function button events
document.getElementById("declarationBtn")?.addEventListener(
    "click",
    showDeclaration
);

document.getElementById("expressionBtn")?.addEventListener(
    "click",
    showExpression
);

document.getElementById("arrowBtn")?.addEventListener(
    "click",
    showArrow
);

document.getElementById("anonymousBtn")?.addEventListener(
    "click",
    showAnonymous
);

document.getElementById("iifeBtn")?.addEventListener(
    "click",
    function () {
        document.getElementById("functionOutput").innerHTML =
            "IIFE: Immediately Invoked Function Expression!";
    }
);


// ============================================
// 3. JAVASCRIPT EVENTS
// ============================================


// MOUSE EVENTS

const mouseButton = document.getElementById("mouseBtn");
const mouseOutput = document.getElementById("mouseOutput");

if (mouseButton && mouseOutput) {

    mouseButton.addEventListener("click", function () {
        mouseOutput.innerHTML = "You clicked the button!";
    });

    mouseButton.addEventListener("dblclick", function () {
        mouseOutput.innerHTML = "You double-clicked the button!";
    });

    mouseButton.addEventListener("mouseover", function () {
        mouseOutput.innerHTML = "Your mouse is over the button!";
    });

    mouseButton.addEventListener("mouseout", function () {
        mouseOutput.innerHTML = "Your mouse left the button!";
    });

    mouseButton.addEventListener("mousedown", function () {
        console.log("Mouse button pressed!");
    });

    mouseButton.addEventListener("mouseup", function () {
        console.log("Mouse button released!");
    });

    mouseButton.addEventListener("mousemove", function () {
        // Mouse movement demonstration
    });
}


// KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

if (keyboardInput && keyboardOutput) {

    keyboardInput.addEventListener("keydown", function (event) {
        keyboardOutput.innerHTML =
            "Key pressed: " + event.key;
    });

    keyboardInput.addEventListener("keyup", function (event) {
        keyboardOutput.innerHTML =
            "Key released: " + event.key;
    });
}


// FORM EVENTS

const eventName = document.getElementById("eventName");
const formOutput = document.getElementById("formOutput");
const formButton = document.getElementById("formBtn");

if (eventName && formOutput) {

    // Input event
    eventName.addEventListener("input", function () {
        formOutput.innerHTML =
            "You are typing: " + eventName.value;
    });

    // Change event
    eventName.addEventListener("change", function () {
        console.log("Input value changed!");
    });

    // Focus event
    eventName.addEventListener("focus", function () {
        formOutput.innerHTML = "Input field is active!";
    });

    // Blur event
    eventName.addEventListener("blur", function () {
        formOutput.innerHTML = "You left the input field!";
    });
}


// Submit-like button demonstration
if (formButton && eventName && formOutput) {

    formButton.addEventListener("click", function () {

        const name = eventName.value.trim();

        if (name === "") {
            formOutput.innerHTML = "Please enter your name!";
        } else {
            formOutput.innerHTML = "Welcome, " + name + "!";
        }

    });
}


// ============================================
// 4. EVENT HANDLING AND EVENT TRIGGERS
// ============================================

const triggerOutput = document.getElementById("triggerOutput");


// DOM EVENT PROPERTY
const triggerBtn = document.getElementById("triggerBtn");

if (triggerBtn && triggerOutput) {

    triggerBtn.onclick = function () {
        triggerOutput.innerHTML =
            "DOM event property executed!";
    };

}


// ADD EVENT LISTENER

const sampleButton = document.getElementById("cartBtn");

function sampleCartMessage() {

    if (triggerOutput) {
        triggerOutput.innerHTML =
            "Sample food item added successfully!";
    }

}

if (sampleButton) {
    sampleButton.addEventListener("click", sampleCartMessage);
}


// CLICK() METHOD

const autoAddBtn = document.getElementById("autoAddBtn");

if (autoAddBtn && sampleButton) {

    autoAddBtn.addEventListener("click", function () {
        sampleButton.click();
    });

}


// DISPATCHEVENT()

if (sampleButton && triggerOutput) {

    sampleButton.addEventListener("dblclick", function () {
        triggerOutput.innerHTML =
            "Double-click event triggered!";
    });

}

if (triggerBtn && sampleButton) {

    triggerBtn.addEventListener("dblclick", function () {
        sampleButton.dispatchEvent(new Event("click"));
    });

}


// REMOVE EVENT LISTENER

const removeEventBtn = document.getElementById("removeEventBtn");

if (removeEventBtn && sampleButton) {

    removeEventBtn.addEventListener("click", function () {

        sampleButton.removeEventListener(
            "click",
            sampleCartMessage
        );

        triggerOutput.innerHTML =
            "Sample button event listener removed!";

    });

}


// CUSTOM EVENT

document.addEventListener("foodOrder", function (event) {

    if (triggerOutput) {
        triggerOutput.innerHTML =
            "Custom Event: " + event.detail.food +
            " | Price: ₹" + event.detail.price;
    }

});


const customEventBtn = document.getElementById("customEventBtn");

if (customEventBtn) {

    customEventBtn.addEventListener("click", function () {

        const myEvent = new CustomEvent("foodOrder", {

            detail: {
                food: "Chicken Biryani",
                price: 150
            }

        });

        document.dispatchEvent(myEvent);

    });

}


// ============================================
// 5. POPUP BOXES
// ============================================


// ALERT
const alertBtn = document.getElementById("alertBtn");

if (alertBtn) {

    alertBtn.addEventListener("click", function () {

        alert("Welcome to Campus Food Court!");

        document.getElementById("popupOutput").innerHTML =
            "Alert box demonstrated successfully.";

    });

}


// CONFIRM
const confirmBtn = document.getElementById("confirmBtn");

if (confirmBtn) {

    confirmBtn.addEventListener("click", function () {

        const answer = confirm("Do you like Campus Food Court?");

        document.getElementById("popupOutput").innerHTML =
            answer
                ? "You selected OK!"
                : "You selected Cancel!";

    });

}


// PROMPT
const promptBtn = document.getElementById("promptBtn");

if (promptBtn) {

    promptBtn.addEventListener("click", function () {

        const name = prompt("Please enter your name:");

        if (name === null) {
            document.getElementById("popupOutput").innerHTML =
                "You cancelled the prompt.";
        } else if (name.trim() === "") {
            document.getElementById("popupOutput").innerHTML =
                "You did not enter a name.";
        } else {
            document.getElementById("popupOutput").innerHTML =
                "Hello, " + name + "! Welcome!";
        }

    });

}


// ============================================
// 6. CAMPUS FOOD COURT MENU
// ============================================

const foodItems = [

    // BIRYANI
    {
        id: 1,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 150,
        emoji: "🍗",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 2,
        name: "Mutton Biryani",
        category: "Biryani",
        price: 200,
        emoji: "🍖",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500"
    },
    {
        id: 3,
        name: "Veg Biryani",
        category: "Biryani",
        price: 100,
        emoji: "🍚",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500"
    },
    {
        id: 4,
        name: "Egg Biryani",
        category: "Biryani",
        price: 120,
        emoji: "🥚",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },

    // FRIED RICE
    {
        id: 5,
        name: "Chicken Fried Rice",
        category: "Fried Rice",
        price: 130,
        emoji: "🍛",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
        id: 6,
        name: "Egg Fried Rice",
        category: "Fried Rice",
        price: 100,
        emoji: "🍳",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },
    {
        id: 7,
        name: "Veg Fried Rice",
        category: "Fried Rice",
        price: 80,
        emoji: "🥗",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },

    // SOUTH INDIAN
    {
        id: 8,
        name: "Masala Dosa",
        category: "South Indian",
        price: 60,
        emoji: "🥞",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },
    {
        id: 9,
        name: "Plain Dosa",
        category: "South Indian",
        price: 40,
        emoji: "🥞",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },
    {
        id: 10,
        name: "Idly",
        category: "South Indian",
        price: 30,
        emoji: "🍘",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },
    {
        id: 11,
        name: "Vada",
        category: "South Indian",
        price: 30,
        emoji: "🍩",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
    },
    {
        id: 12,
        name: "Puri",
        category: "South Indian",
        price: 40,
        emoji: "🫓",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500"
    },

    // PAROTA
    {
        id: 13,
        name: "Plain Parota",
        category: "Parota",
        price: 40,
        emoji: "🫓",
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500"
    },
    {
        id: 14,
        name: "Egg Parota",
        category: "Parota",
        price: 60,
        emoji: "🍳",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
    },

    // JUICES
    {
        id: 15,
        name: "Orange Juice",
        category: "Juices",
        price: 40,
        emoji: "🍊",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
        id: 16,
        name: "Mango Juice",
        category: "Juices",
        price: 50,
        emoji: "🥭",
        image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=500"
    },
    {
        id: 17,
        name: "Watermelon Juice",
        category: "Juices",
        price: 40,
        emoji: "🍉",
        image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=500"
    },
    {
        id: 18,
        name: "Fresh Juice",
        category: "Juices",
        price: 40,
        emoji: "🥤",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500"
    },

    // ADDITIONAL FOOD
    {
        id: 19,
        name: "Sandwich",
        category: "South Indian",
        price: 50,
        emoji: "🥪",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },

    // ICE CREAM
    {
        id: 20,
        name: "Chocolate Ice Cream",
        category: "Ice Cream",
        price: 50,
        emoji: "🍨",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
        id: 21,
        name: "Vanilla Ice Cream",
        category: "Ice Cream",
        price: 40,
        emoji: "🍦",
        image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500"
    },

    // CHOCOLATES
    {
        id: 22,
        name: "Chocolate Bar",
        category: "Chocolates",
        price: 30,
        emoji: "🍫",
        image: "https://images.unsplash.com/photo-1548907040-4d42f7e9a4a3?w=500"
    },

    // CAKES
    {
        id: 23,
        name: "Chocolate Cake",
        category: "Cakes",
        price: 60,
        emoji: "🍰",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 24,
        name: "Black Forest Cake",
        category: "Cakes",
        price: 70,
        emoji: "🎂",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    }

];


// ============================================
// 7. DISPLAY FOOD ITEMS
// ============================================

const foodContainer = document.getElementById("foodContainer");
const foodSearch = document.getElementById("foodSearch");

let selectedCategory = "All";

function displayFoodItems(items) {

    if (!foodContainer) return;

    foodContainer.innerHTML = "";

    if (items.length === 0) {
        foodContainer.innerHTML =
            '<p class="no-food">No food items found. Try another search!</p>';
        return;
    }

    items.forEach(function (item) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
                class="food-image"
                loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
            >

            <div class="food-emoji" style="display:none;">
                ${item.emoji}
            </div>

            <div class="food-info">

                <span class="food-category">
                    ${item.category}
                </span>

                <h3>${item.name}</h3>

                <div class="food-card-bottom">

                    <h4>₹${item.price}</h4>

                    <button
                        class="add-to-cart"
                        data-id="${item.id}"
                        type="button">
                        + ADD TO CART
                    </button>

                </div>

            </div>
        `;

        foodContainer.appendChild(foodCard);

    });

}


// ============================================
// 8. CATEGORY FILTER AND SEARCH
// ============================================

function filterFoodItems() {

    const searchText = foodSearch
        ? foodSearch.value.toLowerCase().trim()
        : "";

    const filteredItems = foodItems.filter(function (item) {

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;

    });

    displayFoodItems(filteredItems);

}


// Category buttons
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterFoodItems();

    });

});


// Search
if (foodSearch) {

    foodSearch.addEventListener("input", function () {
        filterFoodItems();
    });

}


// Show all food when page loads
filterFoodItems();


// ============================================
// 9. SHOPPING CART
// ============================================

let cart = [];

const cartItems = document.getElementById("cartItems");

const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const discountElement = document.getElementById("discount");
const totalElement = document.getElementById("total");

const placeOrderBtn = document.getElementById("placeOrderBtn");

const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;
const DISCOUNT_LIMIT = 500;


// ADD FOOD TO CART

function addToCart(id) {

    const selectedFood = foodItems.find(function (item) {
        return item.id === id;
    });

    if (!selectedFood) return;

    const existingItem = cart.find(function (item) {
        return item.id === id;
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

}


// FOOD CARD BUTTON CLICK

if (foodContainer) {

    foodContainer.addEventListener("click", function (event) {

        const button = event.target.closest(".add-to-cart");

        if (!button) return;

        const id = Number(button.dataset.id);

        addToCart(id);

    });

}


// INCREASE / DECREASE / REMOVE ITEMS

if (cartItems) {

    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const id = Number(button.dataset.id);

        if (button.classList.contains("increase-btn")) {

            const item = cart.find(function (food) {
                return food.id === id;
            });

            if (item) {
                item.quantity++;
            }

        }

        else if (button.classList.contains("decrease-btn")) {

            const item = cart.find(function (food) {
                return food.id === id;
            });

            if (item) {

                item.quantity--;

                if (item.quantity <= 0) {
                    cart = cart.filter(function (food) {
                        return food.id !== id;
                    });
                }

            }

        }

        else if (button.classList.contains("remove-btn")) {

            cart = cart.filter(function (food) {
                return food.id !== id;
            });

        }

        updateCart();

    });

}


// ============================================
// 10. CALCULATE BILL
// ============================================

function calculateSubtotal() {

    return cart.reduce(function (total, item) {

        return total + item.price * item.quantity;

    }, 0);

}


// Arrow function for discount calculation
const calculateDiscount = (amount) => {

    return amount >= DISCOUNT_LIMIT
        ? amount * DISCOUNT_RATE
        : 0;

};


// UPDATE CART AND BILL

function updateCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty. Add some delicious food!</p>';

    } else {

        cart.forEach(function (item) {

            const itemSubtotal = item.price * item.quantity;

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `

                <div class="cart-item-info">

                    <strong>${item.name}</strong>

                    <p>
                        ₹${item.price} × ${item.quantity}
                        = ₹${itemSubtotal.toFixed(2)}
                    </p>

                </div>

                <div class="quantity-controls">

                    <button
                        type="button"
                        class="quantity-btn decrease-btn"
                        data-id="${item.id}">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        class="quantity-btn increase-btn"
                        data-id="${item.id}">
                        +
                    </button>

                    <button
                        type="button"
                        class="remove-btn"
                        data-id="${item.id}">
                        Remove
                    </button>

                </div>

            `;

            cartItems.appendChild(cartItem);

        });

    }


    // Calculate subtotal
    const subtotalAmount = calculateSubtotal();

    // Calculate GST
    const gstAmount = subtotalAmount * GST_RATE;

    // Calculate discount
    const discountAmount = calculateDiscount(subtotalAmount);

    // Calculate final total
    const finalAmount =
        subtotalAmount + gstAmount - discountAmount;


    // Display bill
    if (subtotalElement) {
        subtotalElement.textContent =
            "₹" + subtotalAmount.toFixed(2);
    }

    if (gstElement) {
        gstElement.textContent =
            "₹" + gstAmount.toFixed(2);
    }

    if (discountElement) {
        discountElement.textContent =
            "₹" + discountAmount.toFixed(2);
    }

    if (totalElement) {
        totalElement.textContent =
            "₹" + finalAmount.toFixed(2);
    }

}


// ============================================
// 11. PLACE ORDER
// ============================================

if (placeOrderBtn) {

    placeOrderBtn.addEventListener("click", function () {

        if (cart.length === 0) {

            alert("Your cart is empty! Please add food items first.");
            return;

        }


        const subtotalAmount = calculateSubtotal();

        const gstAmount = subtotalAmount * GST_RATE;

        const discountAmount =
            calculateDiscount(subtotalAmount);

        const finalAmount =
            subtotalAmount + gstAmount - discountAmount;


        // Confirm order
        const confirmation = confirm(
            "Are you sure you want to place your order?\n\n" +
            "Total amount: ₹" + finalAmount.toFixed(2)
        );

        if (!confirmation) {
            alert("Your order was cancelled.");
            return;
        }


        // Ask customer name
        const customerName = prompt(
            "Please enter your name:"
        );

        if (customerName === null || customerName.trim() === "") {

            alert("Order cancelled. Please enter a valid name.");
            return;

        }


        // Create order summary
        const orderSummary = cart.map(function (item) {

            return item.name + " × " + item.quantity;

        }).join("\n");


        alert(
            "Thank you, " + customerName.trim() + "!\n\n" +
            "Your order has been placed successfully!\n\n" +
            orderSummary + "\n\n" +
            "Final Bill: ₹" + finalAmount.toFixed(2)
        );


        // Clear cart after successful order
        cart = [];

        updateCart();

    });

}


// ============================================
// 12. WINDOW AND DOCUMENT EVENTS
// ============================================

// DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
    console.log("HTML document has been loaded and parsed.");
});

// Window load
window.addEventListener("load", function () {
    console.log("All page resources have loaded.");
});

// Resize
window.addEventListener("resize", function () {
    console.log("Window size changed.");
});

// Scroll
window.addEventListener("scroll", function () {
    // Scroll event demonstration
});


// Initial cart display
updateCart();

console.log("Campus Food Court JavaScript loaded successfully!");
