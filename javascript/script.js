let hasKey = false;
let isShadowWorld = false;

// ক্লিক করলে ক্যারেক্টার হাঁটার লজিক
document.getElementById('room').onclick = function(e) {
    if(e.target.id !== 'room') return; // আইটেমে ক্লিক করলে যেন না হাঁটে
    
    const char = document.getElementById('player-character');
    const clickX = e.offsetX - 50; // ক্যারেক্টারের মাঝখানে ক্লিক পজিশন

    // হাঁটা শুরু
    char.classList.remove('character-idle');
    char.classList.add('character-walk');
    
    // মুভমেন্ট (ডানে বা বামে ফেস করা)
    if(clickX < parseInt(char.style.left || 50)) {
        char.style.transform = "scaleX(-1)";
    } else {
        char.style.transform = "scaleX(1)";
    }
    
    char.style.left = clickX + "px";

    // হাঁটা শেষ হওয়ার পর স্থির হওয়া
    setTimeout(() => {
        char.classList.remove('character-walk');
        char.classList.add('character-idle');
    }, 1500);
};

// জগত পরিবর্তন
function switchWorld() {
    const room = document.getElementById('room');
    const key = document.getElementById('key-item');
    isShadowWorld = !isShadowWorld;

    if(isShadowWorld) {
        room.classList.replace('real-world', 'shadow-world');
        if(!hasKey) key.style.display = 'block';
    } else {
        room.classList.replace('shadow-world', 'real-world');
        key.style.display = 'none';
    }
}

// আইটেম সংগ্রহ
function collectKey() {
    hasKey = true;
    document.getElementById('key-item').style.display = 'none';
    document.getElementById('inv-slot').innerHTML = '<img src="key.png" width="40">';
    alert("You found a mysterious key in the shadow world!");
}

// দরজা খোলা
function tryDoor() {
    if(hasKey) {
        alert("The door opens... You escaped!");
    } else {
        alert("The door is locked firmly.");
    }
}