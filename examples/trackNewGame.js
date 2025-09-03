// clock-component clock-bottom clock-white clock-player-turn


const element = document.querySelector(".chat-room-chat");

console.log(element.innerText);


--------------------------------------------------------------------------------------------------------------

const chatRoomSelector = '.chat-room-chat'
const gameStatusClasses = 'div.game-start-message-component.game-over-message-component'
const tar1 = document.querySelector(chatRoomSelector);

if (tar1) {
    // Create a MutationObserver
    const observer = new MutationObserver(() => {

        const moves = document.querySelectorAll(gameStatusClasses);

        console.log('Game status  to:');
        // moves.forEach(el => console.log(el.textContent));
        console.log(moves.textContent);
        // moves.forEach(el => console.log(el.textContent));
        // console.log(tar1[moves.length - 1].textContent);
    });

    // Start observing for changes in text/children
    observer.observe(tar1, {childList: true, characterData: true, subtree: true});

    console.log('Now watching for changes...');
} else {
    console.log('Element not found');
}

--------------------------------------------------------------------------------------------------------------

const requiredClasses = ['.game-over-message-component', '.game-start-message-component'];

const divs = Array.from(document.querySelectorAll('div')).filter(div =>
    requiredClasses.every(cls => div.classList.contains(cls))
);
console.log(divs);



const divs = document.querySelectorAll('div.chat-room-chat div.game-over-message-component.game-start-message-component');
divs.forEach(el => console.log(el.textContent));
console.log(divs.textContent);
console.log(divs);

--------------------------------------------------------------------------------------------------------------

const element = document.querySelector(".chat-room-chat");
const divs = element.querySelectorAll('div.game-over-message-component');
// console.log(divs);
divs.forEach(div => console.log(div.innerText));

const element = document.querySelector(".chat-room-chat");
const divs = element.querySelectorAll('div.game-start-message-component');
// console.log(divs);
divs.forEach(div => console.log(div.innerText));

---------------------------------------------------------------------------------------------------------------------

class = game-over-modal-container