<<<<<<< HEAD
// ===================================
// 1. VARIABLES AND SCOPE
// ===================================

console.log("Welcome to Campus Food Court!");
    // Using var
var foodName = "Veg Fried Rice";
console.log(foodName);

// Using let
let foodPrice = 80;
console.log(foodPrice);

// Using const
const collegeName = "Campus Food Court";
=======
// ===================================
// 1. VARIABLES AND SCOPE
// ===================================

console.log("Welcome to Campus Food Court!");
    // Using var
var foodName = "Veg Fried Rice";
console.log(foodName);

// Using let
let foodPrice = 80;
console.log(foodPrice);

// Using const
const collegeName = "Campus Food Court";
>>>>>>> d7c1b44427e73480e012e516389cc1a48f57bba1
console.log(collegeName);
var food = "Dosa";
food = "Biryani";

let price = 60;
price = 150;

const gst = 5;

// This would cause an error:
// gst = 10;

console.log(food);
console.log(price);
console.log(gst);
document.getElementById("scopeBtn").addEventListener("click", function () {

    var food = "Pizza";
    let price = 100;
    const restaurant = "Campus Food Court";

    document.getElementById("scopeOutput").innerHTML =
        "Food: " + food + "<br>" +
        "Price: ₹" + price + "<br>" +
        "Restaurant: " + restaurant;

});
// Global scope
let college = "RGUKT";

function showCollege() {
    console.log(college);
}

showCollege();

console.log(college);
document.getElementById("scopeBtn").addEventListener("click", function () {

    // Global scope
    let college = "RGUKT";

    // Function scope
    function foodDetails() {

        var food = "Chicken Biryani";

        // Block scope
        if (true) {
            let price = 150;
            const gst = 5;

            console.log("Block Scope:");
            console.log("Price: ₹" + price);
            console.log("GST: " + gst + "%");
        }

        // Lexical scope
        function showFood() {
            console.log("Lexical Scope: " + food);
        }

        showFood();
    }

    foodDetails();

    document.getElementById("scopeOutput").innerHTML =
        "<strong>Global Scope:</strong> " + college +
        "<br><strong>Function Scope:</strong> Chicken Biryani" +
        "<br><strong>Block Scope:</strong> Price ₹150, GST 5%" +
        "<br><strong>Lexical Scope:</strong> Inner function accessed outer variable.";

});
// ===================================
// 2. JAVASCRIPT FUNCTIONS
// ===================================

// Function Declaration
function showDeclaration() {

    document.getElementById("functionOutput").innerHTML =
        "Function Declaration: Welcome to Campus Food Court!";

}

// Function Expression
let showExpression = function() {

    document.getElementById("functionOutput").innerHTML =
        "Function Expression: Enjoy your favourite food!";

};

// Arrow Function
let showArrow = () => {

    document.getElementById("functionOutput").innerHTML =
        "Arrow Function: Good food, great campus vibes!";

};

// Anonymous Function
let showAnonymous = function() {

    document.getElementById("functionOutput").innerHTML =
        "Anonymous Function: Thank you for visiting!";

};

// IIFE Function
(function() {

    console.log("IIFE executed automatically!");

})();
document.getElementById("declarationBtn").addEventListener("click", showDeclaration);

document.getElementById("expressionBtn").addEventListener("click", showExpression);

document.getElementById("arrowBtn").addEventListener("click", showArrow);

document.getElementById("anonymousBtn").addEventListener("click", showAnonymous);

document.getElementById("iifeBtn").addEventListener("click", function() {

    document.getElementById("functionOutput").innerHTML =
        "IIFE: Immediately Invoked Function Expression!";

});
// ===================================
// 3. JAVASCRIPT EVENTS
// ===================================

// MOUSE EVENTS

let mouseButton = document.getElementById("mouseBtn");
let mouseOutput = document.getElementById("mouseOutput");

// Click event
mouseButton.addEventListener("click", function() {
    mouseOutput.innerHTML = "You clicked the button!";
});

// Double click event
mouseButton.addEventListener("dblclick", function() {
    mouseOutput.innerHTML = "You double-clicked the button!";
});

// Mouse over event
mouseButton.addEventListener("mouseover", function() {
    mouseOutput.innerHTML = "Your mouse is over the button!";
});

// Mouse out event
mouseButton.addEventListener("mouseout", function() {
    mouseOutput.innerHTML = "Your mouse left the button!";
});

// Mouse down event
mouseButton.addEventListener("mousedown", function() {
    console.log("Mouse button pressed!");
});

// Mouse up event
mouseButton.addEventListener("mouseup", function() {
    console.log("Mouse button released!");
});

// Mouse move event
mouseButton.addEventListener("mousemove", function() {
    console.log("Mouse is moving!");
});
// KEYBOARD EVENTS

let keyboardInput = document.getElementById("keyboardInput");
let keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function(event) {

    keyboardOutput.innerHTML =
        "Key pressed: " + event.key;

});

keyboardInput.addEventListener("keyup", function(event) {

    keyboardOutput.innerHTML =
        "Key released: " + event.key;

});
// FORM EVENTS

let eventName = document.getElementById("eventName");
let formOutput = document.getElementById("formOutput");
let formButton = document.getElementById("formBtn");

// Input event
eventName.addEventListener("input", function() {

    formOutput.innerHTML =
        "You are typing: " + eventName.value;

});

// Change event
eventName.addEventListener("change", function() {

    console.log("Input value changed!");

});

// Focus event
eventName.addEventListener("focus", function() {

    formOutput.innerHTML = "Input field is active!";

});

// Blur event
eventName.addEventListener("blur", function() {

    formOutput.innerHTML = "You left the input field!";

});

// Click to submit the name
formButton.addEventListener("click", function() {

    let name = eventName.value;

    if (name === "") {
        formOutput.innerHTML = "Please enter your name!";
    } else {
        formOutput.innerHTML = "Welcome, " + name + "!";
    }

});
// ===================================
// 4. CAMPUS FOOD COURT FOOD MENU
// ===================================

const foodItems = [

    // BIRYANI
    { id: 1, name: "Chicken Biryani", category: "Biryani", price: 150, emoji: "🍗" },
    { id: 2, name: "Mutton Biryani", category: "Biryani", price: 200, emoji: "🍖" },
    { id: 3, name: "Veg Biryani", category: "Biryani", price: 100, emoji: "🍚" },
    { id: 4, name: "Egg Biryani", category: "Biryani", price: 120, emoji: "🥚" },

    // FRIED RICE
    { id: 5, name: "Chicken Fried Rice", category: "Fried Rice", price: 130, emoji: "🍛" },
    { id: 6, name: "Egg Fried Rice", category: "Fried Rice", price: 100, emoji: "🍳" },
    { id: 7, name: "Veg Fried Rice", category: "Fried Rice", price: 80, emoji: "🥗" },

    // SOUTH INDIAN
    { id: 8, name: "Masala Dosa", category: "South Indian", price: 60, emoji: "🥞" },
    { id: 9, name: "Plain Dosa", category: "South Indian", price: 40, emoji: "🥞" },
    { id: 10, name: "Idly", category: "South Indian", price: 30, emoji: "🍘" },
    { id: 11, name: "Vada", category: "South Indian", price: 30, emoji: "🍩" },
    { id: 12, name: "Puri", category: "South Indian", price: 40, emoji: "🫓" },

    // PAROTA
    { id: 13, name: "Plain Parota", category: "Parota", price: 40, emoji: "🫓" },
    { id: 14, name: "Egg Parota", category: "Parota", price: 60, emoji: "🍳" },

    // JUICES
    { id: 15, name: "Orange Juice", category: "Juices", price: 40, emoji: "🍊" },
    { id: 16, name: "Mango Juice", category: "Juices", price: 50, emoji: "🥭" },
    { id: 17, name: "Watermelon Juice", category: "Juices", price: 40, emoji: "🍉" },

    // DESSERTS
    { id: 18, name: "Chocolate Ice Cream", category: "Ice Cream", price: 50, emoji: "🍨" },
    { id: 19, name: "Vanilla Ice Cream", category: "Ice Cream", price: 40, emoji: "🍦" },
    { id: 20, name: "Chocolate", category: "Chocolates", price: 30, emoji: "🍫" },
    { id: 21, name: "Chocolate Cake", category: "Cakes", price: 60, emoji: "🍰" },
    { id: 22, name: "Black Forest Cake", category: "Cakes", price: 70, emoji: "🍰" }

];

// Select the food container
const foodContainer = document.getElementById("foodContainer");

// Display food items
function displayFoodItems(items) {

    foodContainer.innerHTML = "";

    items.forEach(function(item) {

        foodContainer.innerHTML += `
            <div class="food-card">
                <div class="food-emoji">${item.emoji}</div>
                <h3>${item.name}</h3>
                <p>${item.category}</p>
                <h4>₹${item.price}</h4>
                <button class="add-to-cart" data-id="${item.id}">
                    ADD TO CART
                </button>
            </div>
        `;

    });

}

// Display all food items when the page loads
displayFoodItems(foodItems);
// ===================================
// 5. EVENT HANDLING AND TRIGGERS
// ===================================

let triggerOutput = document.getElementById("triggerOutput");

// 1. DOM EVENT PROPERTY
document.getElementById("triggerBtn").onclick = function() {

    triggerOutput.innerHTML = "DOM event property executed!";

};


// 2. ADD EVENT LISTENER
let sampleButton = document.getElementById("cartBtn");

function sampleCartMessage() {

    triggerOutput.innerHTML = "Sample food item added successfully!";

}

sampleButton.addEventListener("click", sampleCartMessage);


// 3. CLICK() METHOD
document.getElementById("autoAddBtn").addEventListener("click", function() {

    sampleButton.click();

});


// 4. DISPATCHEVENT()
document.getElementById("cartBtn").addEventListener("dblclick", function() {

    triggerOutput.innerHTML = "Double-click event triggered!";

});

document.getElementById("triggerBtn").addEventListener("dblclick", function() {

    sampleButton.dispatchEvent(new Event("click"));

});


// 5. REMOVE EVENT LISTENER
document.getElementById("removeEventBtn").addEventListener("click", function() {

    sampleButton.removeEventListener("click", sampleCartMessage);

    triggerOutput.innerHTML = "Sample button event listener removed!";

});


// 6. CUSTOM EVENT
document.addEventListener("foodOrder", function(event) {

    triggerOutput.innerHTML =
        "Custom Event: " + event.detail.food +
        " | Price: ₹" + event.detail.price;

});

document.getElementById("customEventBtn").addEventListener("click", function() {

    let myEvent = new CustomEvent("foodOrder", {

        detail: {
            food: "Chicken Biryani",
            price: 150
        }

    });

    document.dispatchEvent(myEvent);

});