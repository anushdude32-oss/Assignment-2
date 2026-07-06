
// Task 1: Select, Log, and Change Text
const mainHeading = document.getElementById('main-heading');
console.log(mainHeading.textContent); 
mainHeading.textContent = "Hello from JavaScript!";

const subText = document.getElementById('sub-text');
console.log(subText.textContent);
subText.textContent = "This information has been updated.";

const colorListItems = document.querySelectorAll('#color-list li');
console.log(colorListItems.length);