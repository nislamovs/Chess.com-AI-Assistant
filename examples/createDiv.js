// Create the div
const topDiv = document.createElement("div");

// Add text
topDiv.innerText = "🚀 Hello from the console!";

// Style it so it shows at the top
topDiv.style.position = "fixed";
topDiv.style.top = "0";
topDiv.style.left = "0";
topDiv.style.width = "100%";
topDiv.style.backgroundColor = "black";
topDiv.style.color = "white";
topDiv.style.textAlign = "center";
topDiv.style.padding = "10px";
topDiv.style.zIndex = "9999";
topDiv.classList.add("board-layout-nav");

// Add it to the page
document.body.prepend(topDiv);



------------------------------------------------------------------------------------------------------------------

const topDiv = document.createElement("div");
topDiv.innerText = "🚀 This div is before the body!";

// Style it
topDiv.style.width = "100%";
topDiv.style.backgroundColor = "black";
topDiv.style.color = "white";
topDiv.style.textAlign = "center";
topDiv.style.padding = "10px";
topDiv.style.fontSize = "18px";

// Insert it before the <body>
document.documentElement.insertBefore(topDiv, document.body);