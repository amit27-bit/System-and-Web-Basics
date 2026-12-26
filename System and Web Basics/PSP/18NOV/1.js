/* 1.js */
const instrumentPads = document.querySelectorAll(".instrument-pad");

for (let i = 0; i < instrumentPads.length; i++) {
    instrumentPads[i].addEventListener("click", function () {
        const keyLabel = instrumentPads[i].innerHTML.toLowerCase();
        const audioTrack = document.querySelector("#" + keyLabel);
        if (audioTrack !== null) {
            audioTrack.currentTime = 0;
            audioTrack.play();
        }
    });
}

document.addEventListener("keydown", function (event) {
    const keyPressed = event.key.toLowerCase();
    const audioTrack = document.querySelector("#" + keyPressed);
    if (audioTrack !== null) {
        audioTrack.currentTime = 0;
        audioTrack.play();
    }
});