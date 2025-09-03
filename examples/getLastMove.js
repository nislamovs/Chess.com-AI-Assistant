// Select the element by class

const selectors = '.mode-swap-move-list-wrapper-component.move-list.chessboard-pkg-move-list-component'
const target = document.querySelector(selectors);

if (target) {
    // Create a MutationObserver
    const observer = new MutationObserver(() => {
        console.log('Changed to:', target.textContent);
    });

    // Start observing for changes in text/children
    observer.observe(target, {childList: true, characterData: true, subtree: true});

    console.log('Now watching for changes...');
} else {
    console.log('Element not found');
}

// ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


document.querySelectorAll('div[data-whole-move-number]').forEach(el => console.log(el.textContent));

// ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


const selectors = '.mode-swap-move-list-wrapper-component.move-list.chessboard-pkg-move-list-component'
const target = document.querySelector(selectors);

if (target) {
    // Create a MutationObserver
    const observer = new MutationObserver(() => {

        const moves = document.querySelectorAll('div[data-whole-move-number]');

        console.log('Changed to:');
        moves.forEach(el => console.log(el.textContent));
    });

    // Start observing for changes in text/children
    observer.observe(target, {childList: true, characterData: true, subtree: true});

    console.log('Now watching for changes...');
} else {
    console.log('Element not found');
}


<div className="main-line-row move-list-row dark-row" data-whole-move-number="2">2. <div data-node="0-2"
                                                                                         className="node white-move main-line-ply">
    <span className="node-highlight-content offset-for-annotation-icon">e4 </span></div>
    <div data-node="0-3" className="node black-move main-line-ply"><span
        className="node-highlight-content offset-for-annotation-icon selected"><span
        className="icon-font-chess knight-black " data-figurine="N"></span> f6 </span></div>
    <div data-move-list-el="timestamp" data-ply="3" data-time="10" className="time-white" style="
    --timeValue: 10;
    --timeBarWidth: 0.6365150100283556px;
  ">1.0s
    </div>
    <div data-move-list-el="timestamp" data-ply="4" data-time="213" className="time-black" style="
    --timeValue: 213;
    --timeBarWidth: 12.664877054099719px;
  ">21.3s
    </div>
</div>