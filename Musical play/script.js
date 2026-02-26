const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const coverBox = document.querySelector(".cover");

let isPlaying = false;
let songIndex = 0;

const songs = [
    {
        title: "Despacito",
        artist: "Luis Fonsi",
        src: "songs/luis_fonsi_despacito.mp3",
        cover: "cover/despacito.jpg"
    },
    {
        title: "Shape of You",
        artist: "Ed Sheeran",
        src: "songs/shape_of_you (1).mp3",
        cover: "cover/shapeof you.jpg"
    },
    {
        title: "Believer",
        artist: "Imagine Dragons",
        src: "songs/believer.mp3",
        cover: "cover/believer.jpg"
    },
    {
        title: "Bloody Dance",
        artist: "Joe R. Lansdale",
        src: "songs/bloody_dance_wednesday.mp3",
        cover: "cover/bloody dance.jpg"
    }
];

// Load song with explicit source update
function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;
    
    // Forces the browser to reload the audio element with the new source
    audio.load(); 
    console.log("Attempting to load:", audio.src);
}

// Play with error handling
function playSong() {
    // Standard browsers require user interaction before playing
    audio.play().then(() => {
        isPlaying = true;
        playBtn.textContent = "⏸";
        coverBox.classList.add("playing");
    }).catch(err => {
        console.error("Playback failed. Check if file exists at:", audio.src, err);
    });
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
    coverBox.classList.remove("playing");
}

function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    if (isPlaying) playSong();
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    if (isPlaying) playSong();
}

// Progress Bar Logic
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }
});

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

audio.addEventListener("ended", nextSong);

// UI Controls
playBtn.addEventListener("click", () => isPlaying ? pauseSong() : playSong());
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Initialize
loadSong(songIndex);