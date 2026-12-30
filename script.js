
/* =========================================
   1. FOOD MENU DATA
========================================= */

// Each food item has an ID, name, category,
// price, description and image.

const foodItems = [

    {
        id: 1,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 150,
        description: "Aromatic rice layered with tender chicken.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 2,
        name: "Mutton Biryani",
        category: "Biryani",
        price: 200,
        description: "Rich, slow-cooked biryani with bold spices.",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 3,
        name: "Veg Biryani",
        category: "Biryani",
        price: 100,
        description: "Fragrant basmati rice with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 4,
        name: "Egg Biryani",
        category: "Biryani",
        price: 120,
        description: "Spiced rice served with a perfectly cooked egg.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 5,
        name: "Chicken Fried Rice",
        category: "Fried Rice",
        price: 130,
        description: "Wok-tossed rice with chicken and vegetables.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 6,
        name: "Egg Fried Rice",
        category: "Fried Rice",
        price: 100,
        description: "A campus classic with egg and spring onion.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 7,
        name: "Veg Fried Rice",
        category: "Fried Rice",
        price: 80,
        description: "Simple, satisfying rice with crunchy vegetables.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 8,
        name: "Masala Dosa",
        category: "South Indian",
        price: 60,
        description: "Crisp dosa with a warm potato masala filling.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 9,
        name: "Plain Dosa",
        category: "South Indian",
        price: 40,
        description: "Golden, crisp and delicious with chutney.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979cbc?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 10,
        name: "Idly",
        category: "South Indian",
        price: 30,
        description: "Soft steamed idlis served with chutney.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979cbc?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 11,
        name: "Vada",
        category: "South Indian",
        price: 30,
        description: "Crispy on the outside, soft in the middle.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 12,
        name: "Puri",
        category: "South Indian",
        price: 40,
        description: "Fluffy puris with a comforting curry.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 13,
        name: "Plain Parota",
        category: "Parota",
        price: 40,
        description: "Flaky layered parota, freshly prepared.",
        image: "https://images.unsplash.com/photo-1626500155537-93690c24099e?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 14,
        name: "Egg Parota",
        category: "Parota",
        price: 60,
        description: "A hearty parota with a delicious egg layer.",
        image: "https://images.unsplash.com/photo-1626500155537-93690c24099e?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 15,
        name: "Orange Juice",
        category: "Juices",
        price: 40,
        description: "Bright, refreshing orange juice.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 16,
        name: "Mango Juice",
        category: "Juices",
        price: 50,
        description: "Sweet mango goodness in every sip.",
        image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 17,
        name: "Watermelon Juice",
        category: "Juices",
        price: 40,
        description: "A cool and refreshing summer favourite.",
        image: "https://images.unsplash.com/photo-1525385133512-2f3e0?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 18,
        name: "Fresh Juice",
        category: "Juices",
        price: 40,
        description: "Freshly made juice to brighten your day.",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 19,
        name: "Sandwich",
        category: "Snacks",
        price: 50,
        description: "Toasted, cheesy and perfect between classes.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 20,
        name: "Chocolate Ice Cream",
        category: "Desserts",
        price: 50,
        description: "A scoop of rich chocolate happiness.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 21,
        name: "Vanilla Ice Cream",
        category: "Desserts",
        price: 40,
        description: "Cool, creamy and timeless.",
        image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 22,
        name: "Chocolate Bar",
        category: "Desserts",
        price: 30,
        description: "A little chocolate break for your day.",
        image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 23,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 60,
        description: "Soft chocolate cake for sweet cravings.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 24,
        name: "Black Forest Cake",
        category: "Desserts",
        price: 70,
        description: "Chocolate, cream and cherry in every bite.",
        image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=80"
    }

];



/* =========================================
   2. CART AND GLOBAL VARIABLES
========================================= */

// Map stores the food items added to the cart.
// Each item is stored using its unique ID.

const cart = new Map();

// Initially, All categories are selected.

let selectedCategory = "All";


// Getting HTML elements using their IDs.

const foodContainer =
    document.getElementById("foodContainer");

const cartItemsContainer =
    document.getElementById("cartItems");

const searchInput =
    document.getElementById("foodSearch");

const emptyMenu =
    document.getElementById("emptyMenu");


// Function to display prices in Indian currency.

const money = amount => `₹${amount.toFixed(2)}`;



/* =========================================
   3. DISPLAY FOOD MENU
========================================= */

function renderMenu() {

    // Get the search text entered by the user.

    const query = searchInput.value.trim().toLowerCase();


    // Filter food based on category and search.

    const filtered = foodItems.filter(item => {

        const categoryMatch =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const searchMatch =
            `${item.name} ${item.category} ${item.description}`
                .toLowerCase()
                .includes(query);

        return categoryMatch && searchMatch;

    });


    // Generate food cards dynamically.

    foodContainer.innerHTML = filtered.map(item => `

        <article class="food-card">

            <div class="food-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/400x400/e7dfbd/073f31?text=Fresh+Food';">

            </div>


            <div class="food-info">

                <span class="food-category">
                    ${item.category}
                </span>

                <h3>${item.name}</h3>

                <p>${item.description}</p>


                <div class="food-bottom">

                    <span class="food-price">
                        ${money(item.price)}
                    </span>

                    <button
                        class="add-button"
                        type="button"
                        data-add="${item.id}">

                        ＋ ADD

                    </button>

                </div>

            </div>

        </article>

    `).join("");


    // Show a message if no food matches.

    emptyMenu.hidden = filtered.length !== 0;


    // Display the number of available dishes.

    document.getElementById("menuResultCount").textContent =
        `${filtered.length} ${filtered.length === 1 ? "DISH" : "DISHES"} TO MAKE YOUR DAY`;

}



/* =========================================
   4. ADD FOOD TO CART
========================================= */

function addToCart(id) {

    // Find the selected food item.

    const item = foodItems.find(food => food.id === id);

    if (!item) return;


    // Check whether the item already exists in cart.

    const current = cart.get(id);


    if (current) {

        // If it exists, increase quantity.

        cart.set(id, {
            ...current,
            quantity: current.quantity + 1
        });

    } else {

        // Otherwise, add a new item.

        cart.set(id, {
            ...item,
            quantity: 1
        });

    }


    // Refresh the cart and bill.

    renderCart();

}



/* =========================================
   5. INCREASE OR DECREASE QUANTITY
========================================= */

function changeQuantity(id, change) {

    const item = cart.get(id);

    if (!item) return;


    const nextQuantity = item.quantity + change;


    if (nextQuantity <= 0) {

        // Remove item if quantity becomes zero.

        cart.delete(id);

    } else {

        // Update the quantity.

        cart.set(id, {
            ...item,
            quantity: nextQuantity
        });

    }


    renderCart();

}



/* =========================================
   6. REMOVE ITEM FROM CART
========================================= */

function removeFromCart(id) {

    // Delete the selected food item.

    cart.delete(id);


    // Update cart and billing.

    renderCart();

}



/* =========================================
   7. CALCULATE BILL
========================================= */

function calculateBill() {

    // Calculate subtotal.

    const subtotal = [...cart.values()].reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );


    // Calculate 5% GST.

    const gst = subtotal * 0.05;


    // Apply 10% discount if subtotal is ₹500 or more.

    const discount =
        subtotal >= 500 ? subtotal * 0.10 : 0;


    // Calculate final amount.

    const total = subtotal + gst - discount;


    return {
        subtotal,
        gst,
        discount,
        total
    };

}



/* =========================================
   8. DISPLAY CART AND UPDATE BILL
========================================= */

function renderCart() {

    // Convert cart values into an array.

    const items = [...cart.values()];


    // Calculate total number of food items.

    const totalQuantity = items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );


    // Update cart count in header.

    document.getElementById("cartCount").textContent =
        totalQuantity;


    // Update item count in cart section.

    document.getElementById("cartItemLabel").textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;



    // Check whether the cart is empty.

    if (items.length === 0) {

        cartItemsContainer.innerHTML = `

            <div class="cart-empty">

                <span>✳</span>

                <h4>Your basket is waiting.</h4>

                <p>
                    Add something delicious from the menu.
                </p>

                <a href="#menu">Browse Menu ↗</a>

            </div>

        `;

    } else {

        // Display all items in the cart.

        cartItemsContainer.innerHTML = items.map(item => `

            <div class="cart-row">

                <div>

                    <div class="cart-food-name">
                        ${item.name}
                    </div>

                    <div class="cart-food-price">

                        ${money(item.price)} each ·
                        ${money(item.price * item.quantity)}

                    </div>

                </div>


                <div class="cart-actions">

                    <button
                        class="qty-btn"
                        type="button"
                        data-minus="${item.id}"
                        aria-label="Decrease ${item.name}">

                        −

                    </button>


                    <span class="qty-number">
                        ${item.quantity}
                    </span>


                    <button
                        class="qty-btn"
                        type="button"
                        data-plus="${item.id}"
                        aria-label="Increase ${item.name}">

                        ＋

                    </button>


                    <button
                        class="remove-btn"
                        type="button"
                        data-remove="${item.id}"
                        aria-label="Remove ${item.name}">

                        ×

                    </button>

                </div>

            </div>

        `).join("");

    }



    // Calculate the latest bill.

    const bill = calculateBill();


    // Update all billing values.

    document.getElementById("subtotal").textContent =
        money(bill.subtotal);

    document.getElementById("gst").textContent =
        money(bill.gst);

    document.getElementById("discount").textContent =
        `−${money(bill.discount)}`;

    document.getElementById("total").textContent =
        money(bill.total);


    // Enable checkout only when cart contains items.

    document.getElementById("checkoutBtn").disabled =
        items.length === 0;


    // Update checkout popup total.

    document.getElementById("checkoutTotal").textContent =
        money(bill.total);

}



/* =========================================
   9. ADD TO CART BUTTON EVENT
========================================= */

// Event delegation:
// One event listener handles all dynamically
// generated Add buttons.

foodContainer.addEventListener("click", function(event) {

    const button = event.target.closest("[data-add]");

    if (button) {

        const id = Number(button.dataset.add);

        addToCart(id);

    }

});



/* =========================================
   10. CART BUTTON EVENTS
========================================= */

// Handle increase, decrease and remove buttons.

cartItemsContainer.addEventListener("click", function(event) {

    const plus = event.target.closest("[data-plus]");

    const minus = event.target.closest("[data-minus]");

    const remove = event.target.closest("[data-remove]");


    if (plus) {

        changeQuantity(Number(plus.dataset.plus), 1);

    }


    if (minus) {

        changeQuantity(Number(minus.dataset.minus), -1);

    }


    if (remove) {

        removeFromCart(Number(remove.dataset.remove));

    }

});



/* =========================================
   11. CATEGORY FILTER
========================================= */

document.getElementById("categoryList")
    .addEventListener("click", function(event) {

        const button = event.target.closest("[data-category]");

        if (!button) return;


        // Get selected category.

        selectedCategory = button.dataset.category;


        // Highlight the active category button.

        document.querySelectorAll(".category-chip")
            .forEach(chip => {

                chip.classList.toggle(
                    "active",
                    chip === button
                );

            });


        // Refresh menu.

        renderMenu();

    });



/* =========================================
   12. SEARCH FOOD
========================================= */

// Update menu whenever user types.

searchInput.addEventListener("input", renderMenu);



/* =========================================
   13. CHECKOUT POPUP
========================================= */

const checkoutDialog =
    document.getElementById("checkoutDialog");

const successDialog =
    document.getElementById("successDialog");


// Open checkout popup.

document.getElementById("checkoutBtn")
    .addEventListener("click", function() {

        // Do not open checkout if cart is empty.

        if (cart.size === 0) return;


        // Update final amount.

        document.getElementById("checkoutTotal").textContent =
            money(calculateBill().total);


        checkoutDialog.showModal();

    });


// Close checkout popup.

document.getElementById("closeDialog")
    .addEventListener("click", function() {

        checkoutDialog.close();

    });



/* =========================================
   14. PLACE ORDER
========================================= */

document.getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        // Prevent page refresh.

        event.preventDefault();


        // Check cart.

        if (cart.size === 0) return;


        const form = event.currentTarget;


        // Validate required form fields.

        if (!form.reportValidity()) return;


        // Get customer information.

        const customerName =
            document.getElementById("customerName").value.trim();

        const studentId =
            document.getElementById("studentId").value.trim();

        const pickupLocation =
            document.getElementById("pickupLocation").value;

        const orderNote =
            document.getElementById("orderNote").value.trim();


        // Calculate final bill.

        const bill = calculateBill();


        // Generate a unique order number.

        const orderCode =
            `CFC-${Date.now().toString().slice(-6)}`;



        // Display order number.

        document.getElementById("orderNumber").textContent =
            orderCode;


        // Display total amount.

        document.getElementById("successTotal").textContent =
            money(bill.total);


        // Display confirmation message.

        document.getElementById("successMessage").textContent =
            `Thank you, ${customerName}! Your order has been placed for pickup at ${pickupLocation}. Please show your order number at the counter.`;



        // Create order receipt.

        const receipt = {

            orderCode: orderCode,

            customerName: customerName,

            studentId: studentId,

            pickupLocation: pickupLocation,

            note: orderNote,

            items: [...cart.values()],

            bill: bill,

            placedAt: new Date().toISOString()

        };


        // Save order in browser local storage.

        try {

            const previousOrders = JSON.parse(
                localStorage.getItem("campusFoodOrders") || "[]"
            );

            previousOrders.push(receipt);

            localStorage.setItem(
                "campusFoodOrders",
                JSON.stringify(previousOrders)
            );

        } catch (error) {

            console.warn(
                "Order could not be saved to browser storage.",
                error
            );

        }



        // Close checkout popup.

        checkoutDialog.close();


        // Open success popup.

        successDialog.showModal();


        // Empty cart after successful order.

        cart.clear();


        // Update cart and billing.

        renderCart();


        // Reset checkout form.

        form.reset();

    });



/* =========================================
   15. CLOSE SUCCESS POPUP
========================================= */

document.getElementById("doneBtn")
    .addEventListener("click", function() {

        successDialog.close();

    });



/* =========================================
   16. DISPLAY CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();



/* =========================================
   17. INITIALIZE WEBSITE
========================================= */

// Display food menu when website loads.

renderMenu();


// Display empty cart and initial bill.

renderCart();
