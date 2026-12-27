const levels = {
    1: { Annie: 2, blue: 1, cecil: 0, size: 64 },
    2: { Annie: 2, blue: 2, cecil: 1, size: 48 },
    3: { Annie: 3, blue: 2, cecil: 2, size: 36 },

};

function place(name, size) {
    const img = document.createElement('img');
    const maxX = document.documentElement.clientWidth - size;
    const maxY = document.documentElement.scrollHeight - size;

    img.src = chrome.runtime.getURL('stickers/' + name + '.png');
    img.style.cssText = 'position:absolute; z-index:99999; width:' + size + 'px;' + 'left:' + Math.random() * maxX + 'px; top:' + Math.random() * maxY + 'px;';

    document.body.appendChild(img);
}

chrome.storage.local.get(['level', 'playing'], (data) => {
    if (!data.playing) return;

    const set = levels[data.level];

    ['Annie', 'blue', 'cecil'].forEach((name) => {
        for (let i = 0; i < set[name]; i++) place(name, set.size);
    });
});