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