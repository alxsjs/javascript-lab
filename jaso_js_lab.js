//Activity 1
let name = "Alexis";   
let age = 21;         
function greetUser(name, age) {
  return `Hello, I am ${name} and I am ${age} years old.`;
}

console.log("%c" + greetUser(name, age), "font-style: italic;");


//Acticity 2 and 3
function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i=0; i<6; i++) {
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;
}

document.getElementById("colorBtn").addEventListener("click", function() {

  let randomColor = getRandomColor();
  console.log("New random color:", randomColor);

  document.body.style.backgroundColor = randomColor;

  console.log("New background color:", randomColor);
  console.log("Background updated successfully!");

  document.getElementById("colorCode").textContent = "Current Color: " + randomColor;
});