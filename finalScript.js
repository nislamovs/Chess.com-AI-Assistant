divId = "moveIndicatorDiv";
var topDiv;

if (!document.getElementById(divId)) {
    topDiv = document.createElement("div");
    topDiv.id = divId;
    topDiv.style.width = "100%";
    topDiv.style.backgroundColor = "black";
    topDiv.style.color = "white";
    topDiv.style.textAlign = "center";
    topDiv.style.padding = "10px";
    topDiv.style.fontSize = "18px";
}

const selectors = '.mode-swap-move-list-wrapper-component.move-list.chessboard-pkg-move-list-component'
const target = document.querySelector(selectors);

if (target) {
    // Create a MutationObserver
    const observer = new MutationObserver(() => {

        const moves = document.querySelectorAll('div[data-whole-move-number]');

        console.log('Changed to:');
        // let text = moves[moves.length - 1].textContent;
        // console.log(text);
        let result = textWithoutTime(moves);
        let userColor = whoAmI();
        console.log(result);

        topDiv.innerText = "You are " + userColor + " !   --- " + result;
        document.documentElement.insertBefore(topDiv, document.body);
    });

    // Start observing for changes in text/children
    observer.observe(target, {childList: true, characterData: true, subtree: true});

    console.log('Now watching for changes...');
} else {
    console.log('Element not found');
}


function textWithoutTime(moves) {
    let text = moves[moves.length - 1].textContent;
    let wholeMoveTextArr = text.replace(/\s+/g, " ").split(" ");
    let retVal = "";
    let finalTxt = "";
    if (wholeMoveTextArr.length === 3) {
        finalTxt = wholeMoveTextArr.slice(0, 2);
    } else if (wholeMoveTextArr.length > 3) {
        finalTxt = wholeMoveTextArr.slice(0, 3);
    }
    retVal = finalTxt.join(" ");

    return retVal;
}

function whoAmI() {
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

    return userColor;
}
