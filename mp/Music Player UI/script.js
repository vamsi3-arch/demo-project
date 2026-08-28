const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");

let isPlaying = false;

// Play / Pause
playBtn.addEventListener("click", () => {

    if(isPlaying){
        audio.pause();
        playBtn.textContent = "▶";
    }else{
        audio.play();
        playBtn.textContent = "⏸";
    }

    isPlaying = !isPlaying;
});

// Update Progress
audio.addEventListener("timeupdate", () => {

    if(audio.duration){
        progress.value = (audio.currentTime / audio.duration) * 100;
    }

});

// Seek
progress.addEventListener("input", () => {

    if(audio.duration){
        audio.currentTime = (progress.value / 100) * audio.duration;
    }

});

// Previous (10 sec back)
prevBtn.addEventListener("click", () => {
    audio.currentTime -= 10;
});

// Next (10 sec forward)
nextBtn.addEventListener("click", () => {
    audio.currentTime += 10;
});