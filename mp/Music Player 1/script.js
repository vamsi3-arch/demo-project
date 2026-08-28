/* ==========================================
   SONG LIST
========================================== */

const songs = [
{
    title: "Dreams",
    artist: "Unknown Artist",
    src: "songs/song1.mp3",
    cover: "covers/cover1.jpg",
    lyrics: "lyrics/song1.lrc"
},
{
    title: "Night Sky",
    artist: "Unknown Artist",
    src: "songs/song2.mp3",
    cover: "covers/cover2.jpg",
    lyrics: "lyrics/song2.lrc"
},
{
    title: "Sunrise",
    artist: "Unknown Artist",
    src: "songs/song3.mp3",
    cover: "covers/cover3.jpg",
    lyrics: "lyrics/song3.lrc"
}
];

/* ==========================================
   ELEMENTS
========================================== */

const audio = document.getElementById("audio");
const playlist = document.getElementById("playlist");

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");

/* ==========================================
   PLAYER STATE
========================================== */

let currentSong = 0;
let playing = false;

loadSong(currentSong);

/* ==========================================
   LOAD SONG
========================================== */

function loadSong(index){

    const song = songs[index];

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;

    audio.src = song.src;

    highlightSong(index);

}

/* ==========================================
   PLAY
========================================== */

function playSong(){

    audio.play();

    playing = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

    cover.classList.add("playing");

}

/* ==========================================
   PAUSE
========================================== */

function pauseSong(){

    audio.pause();

    playing = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

    cover.classList.remove("playing");

}

/* ==========================================
   BUTTON
========================================== */

playBtn.addEventListener("click",()=>{

    if(playing){

        pauseSong();

    }else{

        playSong();

    }

});

/* ==========================================
   NEXT
========================================== */

nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong>=songs.length){

        currentSong=0;

    }

    loadSong(currentSong);

    playSong();

});

/* ==========================================
   PREVIOUS
========================================== */

prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong<0){

        currentSong=songs.length-1;

    }

    loadSong(currentSong);

    playSong();

});

/* ==========================================
   PLAYLIST
========================================== */

function renderPlaylist(){

    playlist.innerHTML="";

    songs.forEach((song,index)=>{

        const li=document.createElement("li");

        li.innerHTML=`

        <img src="${song.cover}">

        <div class="song-info">

            <h4>${song.title}</h4>

            <p>${song.artist}</p>

        </div>

        `;

        li.onclick=()=>{

            currentSong=index;

            loadSong(index);

            playSong();

        };

        playlist.appendChild(li);

    });

}

renderPlaylist();

/* ==========================================
   ACTIVE SONG
========================================== */

function highlightSong(index){

    document
    .querySelectorAll("#playlist li")
    .forEach((item,i)=>{

        item.classList.remove("active");

        if(i===index){

            item.classList.add("active");

        }

    });

}

/* ==========================================
   AUTO NEXT
========================================== */

audio.addEventListener("ended",()=>{

    nextBtn.click();

});

/* ==========================================
   EXTRA CONTROLS
========================================== */

const volume = document.getElementById("volume");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const favoriteBtn = document.getElementById("favorite");
const searchInput = document.getElementById("search");
const themeBtn = document.getElementById("themeBtn");

/* ==========================================
   PLAYER OPTIONS
========================================== */

let shuffle = false;
let repeat = false;

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

/* ==========================================
   PROGRESS BAR
========================================== */

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    progress.value =
    (audio.currentTime / audio.duration) * 100;

    currentTimeText.textContent =
    formatTime(audio.currentTime);

    durationText.textContent =
    formatTime(audio.duration);

});

/* ==========================================
   SEEK
========================================== */

progress.addEventListener("input", () => {

    if (!audio.duration) return;

    audio.currentTime =
    (progress.value / 100) * audio.duration;

});

/* ==========================================
   TIME FORMAT
========================================== */

function formatTime(time){

    if(isNaN(time)) return "0:00";

    const min = Math.floor(time / 60);

    let sec = Math.floor(time % 60);

    if(sec < 10){

        sec = "0" + sec;

    }

    return `${min}:${sec}`;

}

/* ==========================================
   VOLUME
========================================== */

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});

/* ==========================================
   SHUFFLE
========================================== */

shuffleBtn.addEventListener("click", () => {

    shuffle = !shuffle;

    shuffleBtn.classList.toggle("active");

});

/* ==========================================
   REPEAT
========================================== */

repeatBtn.addEventListener("click", () => {

    repeat = !repeat;

    repeatBtn.classList.toggle("active");

    audio.loop = repeat;

});

/* ==========================================
   NEXT SONG
========================================== */

function playNextSong(){

    if(shuffle){

        currentSong =
        Math.floor(Math.random()*songs.length);

    }

    else{

        currentSong++;

        if(currentSong >= songs.length){

            currentSong = 0;

        }

    }

    loadSong(currentSong);

    playSong();

}

/* Replace previous auto-next */

audio.removeEventListener("ended",()=>{});

audio.addEventListener("ended",()=>{

    if(repeat){

        playSong();

        return;

    }

    playNextSong();

});

/* ==========================================
   FAVORITES
========================================== */

favoriteBtn.addEventListener("click",()=>{

    if(favorites.includes(currentSong)){

        favorites =
        favorites.filter(id=>id!==currentSong);

        favoriteBtn.innerHTML =
        '<i class="fa-regular fa-heart"></i>';

    }

    else{

        favorites.push(currentSong);

        favoriteBtn.innerHTML =
        '<i class="fa-solid fa-heart"></i>';

    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

});

/* ==========================================
   FAVORITE ICON
========================================== */

function updateFavorite(){

    if(favorites.includes(currentSong)){

        favoriteBtn.innerHTML =
        '<i class="fa-solid fa-heart"></i>';

    }

    else{

        favoriteBtn.innerHTML =
        '<i class="fa-regular fa-heart"></i>';

    }

}

/* Update every load */

const originalLoad = loadSong;

loadSong = function(index){

    originalLoad(index);

    updateFavorite();

};

/* ==========================================
   SEARCH
========================================== */

searchInput.addEventListener("keyup",()=>{

    const value =
    searchInput.value.toLowerCase();

    const items =
    document.querySelectorAll("#playlist li");

    songs.forEach((song,index)=>{

        const visible =

            song.title.toLowerCase().includes(value) ||

            song.artist.toLowerCase().includes(value);

        items[index].style.display =
        visible ? "flex" : "none";

    });

});

/* ==========================================
   DARK / LIGHT MODE
========================================== */

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light");

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    localStorage.setItem(

        "theme",

        document.body.classList.contains("light")
        ? "light"
        : "dark"

    );

});

/* ==========================================
   UPDATE FAVORITE
========================================== */

updateFavorite();

/* ==========================================
   LYRICS
========================================== */

const lyricsBox = document.getElementById("lyricsText");

let lyrics = [];

async function loadLyrics(file){

    lyrics = [];

    lyricsBox.innerHTML = "Loading lyrics...";

    try{

        const text = await fetch(file).then(r=>r.text());

        lyrics = parseLRC(text);

    }catch{

        lyricsBox.innerHTML = "Lyrics not found.";

    }

}

function parseLRC(text){

    const lines = text.split("\n");

    const data = [];

    lines.forEach(line=>{

        const match =
        line.match(/\[(\d+):(\d+\.\d+)\](.*)/);

        if(!match) return;

        data.push({

            time:
            parseInt(match[1])*60+
            parseFloat(match[2]),

            text:match[3]

        });

    });

    return data;

}

audio.addEventListener("timeupdate",()=>{

    if(!lyrics.length) return;

    for(let i=lyrics.length-1;i>=0;i--){

        if(audio.currentTime>=lyrics[i].time){

            lyricsBox.innerHTML=lyrics[i].text;

            break;

        }

    }

});

/* Load lyrics whenever a song changes */

const previousLoadSong = loadSong;

loadSong = function(index){

    previousLoadSong(index);

    loadLyrics(songs[index].lyrics);

};

/* ==========================================
   WEB AUDIO VISUALIZER
========================================== */

const canvas = document.getElementById("visualizer");
const ctx = canvas.getContext("2d");

const audioContext =
new (window.AudioContext ||
window.webkitAudioContext)();

const source =
audioContext.createMediaElementSource(audio);

const analyser =
audioContext.createAnalyser();

source.connect(analyser);
analyser.connect(audioContext.destination);

analyser.fftSize = 256;

const bufferLength =
analyser.frequencyBinCount;

const dataArray =
new Uint8Array(bufferLength);

function drawVisualizer(){

    requestAnimationFrame(drawVisualizer);

    analyser.getByteFrequencyData(dataArray);

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const barWidth =
    canvas.width/bufferLength;

    let x=0;

    for(let i=0;i<bufferLength;i++){

        const h=dataArray[i];

        ctx.fillStyle=
        `hsl(${i*3},100%,50%)`;

        ctx.fillRect(

            x,

            canvas.height-h,

            barWidth-1,

            h

        );

        x+=barWidth;

    }

}

drawVisualizer();

/* Resume AudioContext */

playBtn.addEventListener("click",()=>{

    audioContext.resume();

});

/* ==========================================
   KEYBOARD SHORTCUTS
========================================== */

document.addEventListener("keydown",(e)=>{

    switch(e.code){

        case "Space":

            e.preventDefault();

            playBtn.click();

        break;

        case "ArrowRight":

            audio.currentTime+=5;

        break;

        case "ArrowLeft":

            audio.currentTime-=5;

        break;

        case "ArrowUp":

            audio.volume=
            Math.min(1,audio.volume+.1);

            volume.value=audio.volume;

        break;

        case "ArrowDown":

            audio.volume=
            Math.max(0,audio.volume-.1);

            volume.value=audio.volume;

        break;

        case "KeyN":

            nextBtn.click();

        break;

        case "KeyP":

            prevBtn.click();

        break;

        case "KeyS":

            shuffleBtn.click();

        break;

        case "KeyR":

            repeatBtn.click();

        break;

        case "KeyF":

            favoriteBtn.click();

        break;

        case "KeyD":

            themeBtn.click();

        break;

    }

});

/* ==========================================
   INITIALIZATION
========================================== */

audio.volume = 1;

volume.value = 1;

loadSong(currentSong);

renderPlaylist();

updateFavorite();

console.log("Advanced Music Player Ready!");