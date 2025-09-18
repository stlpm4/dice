var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomNumber2 = Math.floor(Math.random() * 6) + 1;

var randomImageSource1 = "images/" + "dice" + randomNumber1 + ".png";

var image1 = document.querySelectorAll("img")[0];
console.log("printing" + image1);
image1.setAttribute("src", randomImageSource1);

var randomImageSource2 = "images/" + "dice" + randomNumber2 + ".png";

var image2 = document.querySelectorAll("img")[1];
console.log("printing" + image2);
image2.setAttribute("src", randomImageSource2);

if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").textContent = "Player 1 wins";
} else if (randomNumber1 < randomNumber2) {
  document.querySelector("h1").textContent = "Player 2 wins";
} else document.querySelector("h1").textContent = "It's a tie";
