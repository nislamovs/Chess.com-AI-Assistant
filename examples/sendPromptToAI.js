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