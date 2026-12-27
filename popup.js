const levelsdiv = document.getElementById('levels');
const message = document.getElementById('message');

const totallevels = 3;
let unlocked = 1;

function makeBox(n) {
    const box = document.createElement('button');
    const locked = n > unlocked;

    box.className = locked ? 'box locked' : 'box';
    box.textContent = locked ? 'locked' : n;


    box.onclick = () => {
        if (locked) return message.textContent = 'Finish the level before this';

        const term = words[Math.floor(Math.random() * words.length)];
        chrome.storage.local.set({ level: n, term: term, playing: true });
        chrome.tabs.create({ url: 'https://www.google.com/search?q=' + encodeURIComponent(term) });
        message.textContent = 'searching' + term;
        message.textContent = 'level ' + n + ' selected';
    };
    return box;

}

chrome.storage.local.get('unlocked', (data) => {
    unlocked = data.unlocked || 1;



    for (let i = 1; i <= totallevels; i++) {
        levelsdiv.appendChild(makeBox(i));
    }
});