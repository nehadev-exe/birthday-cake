let isLit = false;
const song = document.getElementById("song");

function toggleCandles() {
    const flames = document.querySelectorAll(".flame");

    flames.forEach(flame => {
        flame.style.display = isLit ? "none" : "block";
    });

    if (!isLit) {
        song.currentTime = 0;
        song.play(); // plays only after tap (mobile-safe)
    } else {
        song.pause();
    }

    isLit = !isLit;
}
