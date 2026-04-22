const myButton = document.querySelector('button');
const noteParagraph = document.querySelector('section:nth-child(2) p');

// 1. Create a variable to track the state
let isClicked = false;

myButton.addEventListener('click', function() {
    // 2. Check the current state
    if (isClicked === false) {
        // Change to "Clicked" state
        noteParagraph.textContent = "You clicked the button! Great job.";
        myButton.textContent = "Reset";
        myButton.style.backgroundColor = "#27ae60"; // Green
        
        // Update the variable
        
    } else {
        // Change back to "Original" state
        noteParagraph.textContent = "This is where I will track my progress.";
        myButton.textContent = "Click Me";
        myButton.style.backgroundColor = "#3498db"; // Blue
        
        // Update the variable
        isClicked = false;
    }
});