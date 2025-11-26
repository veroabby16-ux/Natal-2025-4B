
const player = document.getElementById('player');

function toggleMusic() {
    if (player.paused) player.play();
    else player.pause();
}

function setVolume(v) {
    player.volume = v;
}
