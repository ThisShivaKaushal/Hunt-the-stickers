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

        message.textContent = 'level ' + n + ' selected';
    };
    return box;

}

for (let i = 1; i <= totallevels; i++) {
    levelsdiv.appendChild(makeBox(i));
}