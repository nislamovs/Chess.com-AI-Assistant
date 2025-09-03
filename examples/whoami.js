// clock-component clock-bottom clock-white clock-player-turn


const element = document.querySelector(".clock-component.clock-bottom");
userColor = ""

if (element) {
    // Check for either class
    if (element.classList.contains("clock-white")) {
        userColor = "white";
    } else if (element.classList.contains("clock-black"))  {
        userColor = "black";
    }
} else {
    console.log("Element not found!");
}

console.log("You are " + userColor + " !");