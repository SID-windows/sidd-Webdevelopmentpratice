// Get the input box where the result is displayed
let input = document.getElementById('inputBox');

// Select all button elements on the calculator
let buttons = document.querySelectorAll('button');

// Initialize an empty string to store the input expression
let string = "";

// Convert the NodeList of buttons to an array for easier iteration
let arr = Array.from(buttons);

// Add a click event listener to each button
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        // If '=' is clicked, evaluate the expression
        if(e.target.innerHTML == '='){
            string = eval(string); // Evaluate the mathematical expression
            input.value = string;  // Display the result in the input box
        }
        // If 'AC' is clicked, clear everything
        else if(e.target.innerHTML == 'AC'){
            string = "";           // Reset the string
            input.value = string;  // Clear the input box
        }
        // If 'DEL' is clicked, remove the last character
        else if(e.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length-1); // Remove last character
            input.value = string;                          // Update the input box
        }
        // For all other buttons (numbers/operators), append their value
        else{
            string += e.target.innerHTML; // Add the button's value to the string
            input.value = string;         // Update the input box
        }
     })
})