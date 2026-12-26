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