const levels = {
    1: { Annie: 2, blue: 1, cecil: 0, size: 64, time: 20 },
    2: { Annie: 2, blue: 2, cecil: 1, size: 48, time: 50 },
    3: { Annie: 3, blue: 2, cecil: 2, size: 36, time: 40 },

};

let level = 1;
let found = 1;
let total = 0;
let timeleft = 0;
let timer;
let bar;
let stickers = [];

function makeBar() {
    bar = document.createElement('div');
    bar.style.cssText = 'position:fixed; top:0; left:0; right: 0; z-index: 10000000; padding: 10px; text-align:center; font: bold 18px sans-serif; background: #1e1b2e; color: white;';
    document.body.appendChild(bar);
}

function updatebar() {
    bar.textContent = 'found ' + found + ' / ' + total + '   |   ' + timeleft + 's';

}

function end(won) {
    clearInterval(timer);
    stickers.forEach((s) => s.remove());
    chrome.storage.local.set({ playing: false });

    if (!won) {
        bar.textContent = 'time up, no points';
        return;

    }

    const points = found * 10 + timeleft;
    bar.textContent = 'you won! +' + points + 'points';
    chrome.storage.local.get(['unlocked', 'score'], (data) => {
        chrome.storage.local.set({
            unlocked: Math.min(Math.max(data.unlocked || 1, level + 1), 3),
            score: (data.score || 0) + points
        });
    });
}

function place(name, size) {
    const img = document.createElement('img');
    const maxX = document.documentElement.clientWidth - size;
    const maxY = document.documentElement.scrollHeight - size;

    img.src = chrome.runtime.getURL('stickers/' + name + '.png');
    img.style.cssText = 'position:absolute; z-index:99999; width:' + size + 'px;' + 'left:' + Math.random() * maxX + 'px; top:' + Math.random() * maxY + 'px;';


    img.onclick = () => {
        img.remove();
        found++;
        updatebar();
        if (found === total) end(true);
    };

    document.body.appendChild(img);
    return img;
}

chrome.storage.local.get(['level', 'playing'], (data) => {
    if (!data.playing) return;

    level = data.level;
    const set = levels[level];
    timeleft = set.time;
    makeBar();

    ['Annie', 'blue', 'cecil'].forEach((name) => {
        for (let i = 0; i < set[name]; i++) {
            stickers.push(place(name, set.size));
            total++;
        }
    });

    updatebar();
    timer = setInterval(() => {
        timeleft--;
        updatebar();
        if (timeleft <= 0) end(false);
    }, 1000);
});