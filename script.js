// ============================================
// CAMPUS CRAVINGS - FOOD COURT WEBSITE
// ============================================


// 1. FOOD MENU
// Only items with corresponding images are included.

const foodItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 120,
    image: "images/chicken-biryani.jpg",
    description: "Aromatic rice with spicy chicken.",
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Mutton Biryani",
    category: "Biryani",
    price: 160,
    image: "images/mutton-biryani.jpg",
    description: "Rich and flavourful mutton biryani.",
    tag: "Popular"
  },
  {
    id: 3,
    name: "Veg Biryani",
    category: "Biryani",
    price: 90,
    image: "images/veg-biryani.jpg",
    description: "Delicious vegetable dum biryani.",
    tag: "Veg"
  },
  {
    id: 4,
    name: "Egg Biryani",
    category: "Biryani",
    price: 100,
    image: "images/egg-biryani.jpg",
    description: "Spiced rice served with boiled eggs.",
    tag: "Favourite"
  },
  {
    id: 5,
    name: "Chicken Fried Rice",
    category: "Rice",
    price: 110,
    image: "images/chicken-fried-rice.jpg",
    description: "Wok-tossed rice with chicken.",
    tag: "Popular"
  },
  {
    id: 6,
    name: "Egg Fried Rice",
    category: "Rice",
    price: 90,
    image: "images/egg-fried-rice.jpg",
    description: "Classic fried rice with egg.",
    tag: "Favourite"
  },
  {
    id: 7,
    name: "Masala Dosa",
    category: "Breakfast",
    price: 50,
    image: "images/masala-dosa.jpg",
    description: "Crispy dosa with potato masala.",
    tag: "South Indian"
  },
  {
    id: 8,
    name: "Idly",
    category: "Breakfast",
    price: 30,
    image: "images/idly.jpg",
    description: "Soft idlis served with chutney.",
    tag: "Light Bite"
  },
  {
    id: 9,
    name: "Egg Puff",
    category: "Snacks",
    price: 25,
    image: "images/egg-puff.jpg",
    description: "Flaky pastry with spicy egg filling.",
    tag: "Snack"
  },
  {
    id: 10,
    name: "Pani Puri",
    category: "Snacks",
    price: 30,
    image: "images/pani-puri.jpg",
    description: "Crispy puris with tangy flavoured water.",
    tag: "Street Food"
  },
  {
    id: 11,
    name: "Mango Juice",
    category: "Drinks",
    price: 40,
    image: "images/mango-juice.jpg",
    description: "Refreshing seasonal mango juice.",
    tag: "Fresh"
  },
  {
    id: 12,
    name: "Orange Juice",
    category: "Drinks",
    price: 40,
    image: "images/orange-juice.jpg",
    description: "Fresh and citrusy orange juice.",
    tag: "Fresh"
  },
  {
    id: 13,
    name: "Cold Coffee",
    category: "Drinks",
    price: 60,
    image: "images/cold-coffee.jpg",
    description: "Chilled coffee with a creamy finish.",
    tag: "Chilled"
  },
  {
    id: 14,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 70,
    image: "images/chocolate-cake.jpg",
    description: "Rich and soft chocolate cake.",
    tag: "Sweet"
  },
  {
    id: 15,
    name: "Black Forest Cake",
    category: "Desserts",
    price: 80,
    image: "images/black-forest-cake.jpg",
    description: "Chocolate cake with cream and cherries.",
    tag: "Favourite"
  },
  {
    id: 16,
    name: "Red Velvet Cake",
    category: "Desserts",
    price: 90,
    image: "images/red-velvet-cake.jpg",
    description: "Soft red velvet with cream frosting.",
    tag: "Special"
  }
];


// 2. GET HTML ELEMENTS

const categoryList = document.getElementById("categoryList");
const foodContainer = document.getElementById("foodContainer");
const foodSearch = document.getElementById("foodSearch");
const menuResultCount = document.getElementById("menuResultCount");
const emptyMenu = document.getElementById("emptyMenu");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");

const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const discountElement = document.getElementById("discount");
const totalElement = document.getElementById("total");

const checkoutBtn = document.getElementById("checkoutBtn");

const checkoutDialog = document.getElementById("checkoutDialog");
const checkoutForm = document.getElementById("checkoutForm");
const closeDialog = document.getElementById("closeDialog");
const checkoutTotal = document.getElementById("checkoutTotal");

const successDialog = document.getElementById("successDialog");
const successMessage = document.getElementById("successMessage");
const orderNumber = document.getElementById("orderNumber");
const successTotal = document.getElementById("successTotal");
const doneBtn = document.getElementById("doneBtn");

const toast = document.getElementById("toast");


// 3. VARIABLES

let cart = [];

let selectedCategory = "All";

let currentTotal = 0;

let toastTimer;


// 4. FORMAT CURRENCY

function formatCurrency(amount) {
  return "₹" + amount.toFixed(2);
}


// 5. DISPLAY CATEGORIES

function displayCategories() {

  const categories = [
    "All",
    ...new Set(foodItems.map(item => item.category))
  ];

  categoryList.innerHTML = categories.map(category => {

    return `
      <button
        class="category-button ${selectedCategory === category ? "active" : ""}"
        data-category="${category}">
        ${category}
      </button>
    `;

  }).join("");

}


// 6. CATEGORY FILTER

categoryList.addEventListener("click", function(event) {

  const button = event.target.closest(".category-button");

  if (!button) return;

  selectedCategory = button.dataset.category;

  displayCategories();

  displayFood();

});


// 7. DISPLAY FOOD ITEMS

function displayFood() {

  const searchText = foodSearch.value.toLowerCase().trim();

  const filteredFood = foodItems.filter(item => {

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;

  });


  menuResultCount.textContent =
    `Showing ${filteredFood.length} delicious items`;


  if (filteredFood.length === 0) {

    foodContainer.innerHTML = "";

    emptyMenu.hidden = false;

    return;

  }

  emptyMenu.hidden = true;


  foodContainer.innerHTML = filteredFood.map(item => {

    return `

      <article class="food-card">

        <div class="food-image">

          <img
            src="${item.image}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.parentElement.style.background='#e9e6dc';">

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
              data-id="${item.id}">
              + Add
            </button>

          </div>

        </div>

      </article>

    `;

  }).join("");

}


// 8. SEARCH FOOD

foodSearch.addEventListener("input", function() {

  displayFood();

});


// 9. ADD FOOD TO CART

foodContainer.addEventListener("click", function(event) {

  const button = event.target.closest(".add-button");

  if (!button) return;

  const foodId = Number(button.dataset.id);

  addToCart(foodId);

});


function addToCart(foodId) {

  const selectedFood = foodItems.find(item => item.id === foodId);

  if (!selectedFood) return;


  const existingItem = cart.find(item => item.id === foodId);


  if (existingItem) {

    existingItem.quantity++;

  } else {

    cart.push({
      ...selectedFood,
      quantity: 1
    });

  }


  updateCart();

  showToast(`${selectedFood.name} added to your cart!`);

}


// 10. DISPLAY CART

function displayCart() {

  if (cart.length === 0) {

    cartItems.innerHTML = `

      <div class="cart-empty">

        <span>🥡</span>

        <h3>Your cart is looking hungry.</h3>

        <p>Add something delicious from the menu.</p>

      </div>

    `;

    return;

  }


  cartItems.innerHTML = cart.map(item => {

    return `

      <div class="cart-item">

        <img
          src="${item.image}"
          alt="${item.name}">

        <div>

          <h4>${item.name}</h4>

          <p class="cart-item-price">
            ${formatCurrency(item.price * item.quantity)}
          </p>


          <div class="quantity-controls">

            <button
              data-action="decrease"
              data-id="${item.id}">
              −
            </button>

            <span>${item.quantity}</span>

            <button
              data-action="increase"
              data-id="${item.id}">
              +
            </button>

          </div>

        </div>


        <button
          class="remove-button"
          data-action="remove"
          data-id="${item.id}">
          Remove
        </button>

      </div>

    `;

  }).join("");

}


// 11. INCREASE, DECREASE AND REMOVE ITEMS

cartItems.addEventListener("click", function(event) {

  const button = event.target.closest("button");

  if (!button) return;


  const foodId = Number(button.dataset.id);

  const action = button.dataset.action;

  const selectedItem = cart.find(item => item.id === foodId);

  if (!selectedItem) return;


  if (action === "increase") {

    selectedItem.quantity++;

  }


  else if (action === "decrease") {

    selectedItem.quantity--;

    if (selectedItem.quantity <= 0) {

      cart = cart.filter(item => item.id !== foodId);

    }

  }


  else if (action === "remove") {

    cart = cart.filter(item => item.id !== foodId);

    showToast("Item removed from cart.");

  }


  updateCart();

});


// 12. CALCULATE BILL

function calculateBill() {

  const subtotal = cart.reduce((sum, item) => {

    return sum + item.price * item.quantity;

  }, 0);


  const gst = subtotal * 0.05;


  const discount = subtotal >= 500
    ? subtotal * 0.10
    : 0;


  const total = subtotal + gst - discount;


  return {
    subtotal,
    gst,
    discount,
    total
  };

}


// 13. UPDATE BILLING

function updateBilling() {

  const bill = calculateBill();

  currentTotal = bill.total;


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


  checkoutBtn.disabled = cart.length === 0;


  const totalQuantity = cart.reduce((sum, item) => {

    return sum + item.quantity;

  }, 0);


  cartCount.textContent =
    `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

}


// 14. UPDATE EVERYTHING

function updateCart() {

  displayCart();

  updateBilling();

}


// 15. CHECKOUT BUTTON

checkoutBtn.addEventListener("click", function() {

  if (cart.length === 0) {

    showToast("Your cart is empty!");

    return;

  }

  checkoutTotal.textContent = formatCurrency(currentTotal);

  checkoutDialog.showModal();

});


// 16. CLOSE CHECKOUT DIALOG

closeDialog.addEventListener("click", function() {

  checkoutDialog.close();

});


// Close dialog when clicking outside

checkoutDialog.addEventListener("click", function(event) {

  if (event.target === checkoutDialog) {

    checkoutDialog.close();

  }

});


// 17. PLACE ORDER

checkoutForm.addEventListener("submit", function(event) {

  event.preventDefault();


  if (cart.length === 0) {

    showToast("Your cart is empty!");

    checkoutDialog.close();

    return;

  }


  const customerName =
    document.getElementById("customerName").value.trim();

  const studentId =
    document.getElementById("studentId").value.trim();

  const pickupLocation =
    document.getElementById("pickupLocation").value;

  const orderNote =
    document.getElementById("orderNote").value.trim();


  if (!customerName || !studentId || !pickupLocation) {

    showToast("Please fill in all required details.");

    return;

  }


  const bill = calculateBill();


  const orderId =
    "CC" + Date.now().toString().slice(-6);


  const order = {

    orderId: orderId,

    customerName: customerName,

    studentId: studentId,

    pickupLocation: pickupLocation,

    orderNote: orderNote,

    items: cart.map(item => ({

      id: item.id,

      name: item.name,

      price: item.price,

      quantity: item.quantity

    })),

    subtotal: bill.subtotal,

    gst: bill.gst,

    discount: bill.discount,

    total: bill.total,

    orderDate: new Date().toLocaleString()

  };


  // Save order in browser storage

  let previousOrders = [];

  try {

    previousOrders =
      JSON.parse(localStorage.getItem("campusFoodOrders")) || [];

  } catch (error) {

    previousOrders = [];

  }


  previousOrders.push(order);


  localStorage.setItem(
    "campusFoodOrders",
    JSON.stringify(previousOrders)
  );


  // Show confirmation

  orderNumber.textContent = orderId;

  successMessage.textContent =
    `Thank you, ${customerName}! Your order will be ready for pickup at ${pickupLocation}.`;

  successTotal.textContent =
    formatCurrency(bill.total);


  // Clear cart

  cart = [];

  updateCart();

  checkoutForm.reset();


  // Switch dialogs

  checkoutDialog.close();

  successDialog.showModal();

});


// 18. CLOSE SUCCESS DIALOG

doneBtn.addEventListener("click", function() {

  successDialog.close();

  showToast("Thanks for ordering with Campus Cravings!");

});


successDialog.addEventListener("click", function(event) {

  if (event.target === successDialog) {

    successDialog.close();

  }

});


// 19. TOAST NOTIFICATIONS

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");


  clearTimeout(toastTimer);


  toastTimer = setTimeout(function() {

    toast.classList.remove("show");

  }, 2500);

}


// 20. FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// 21. INITIALIZE WEBSITE

displayCategories();

displayFood();

updateCart();

console.log("Campus Cravings website loaded successfully!");