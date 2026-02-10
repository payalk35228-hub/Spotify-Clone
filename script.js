console.log("Welcome to Spotify");

let songIndex = 0;
let audioElement = new Audio('songs/0.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songInfo = document.querySelector('.songInfo');

let songItems = Array.from(document.getElementsByClassName('songItems'));
let songItemPlay = Array.from(document.getElementsByClassName('songItemPlay'));

let songs = [
    { songName: "Mast Magan", filePath: "songs/0.mp3" },
    { songName: "Gehra Hua", filePath: "songs/1.mp3" },
    { songName: "Jeene Laga Hoon", filePath: "songs/2.mp3" },
    { songName: "Bol Do Na Zara", filePath: "songs/3.mp3" },
    { songName: "Enna Sona", filePath: "songs/4.mp3" },
    { songName: "Kabhi Jo Badal Barse", filePath: "songs/5.mp3" },
    { songName: "Kaun Tujhe", filePath: "songs/6.mp3" },
    { songName: "Maan Meri Jaan", filePath: "songs/7.mp3" },
    { songName: "Zaroori Tha", filePath: "songs/8.mp3" },
];

// Fill song names
songItems.forEach((element, i) => {
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Update bottom song info
const updateSongInfo = () => {
    songInfo.innerHTML = `
        <img src="https://cdn.pixabay.com/animation/2023/10/22/03/31/03-31-40-761_512.gif" width="42" id="gif">
        ${songs[songIndex].songName}
    `;
};

// Master play/pause
masterPlay.addEventListener('click', () => {
    if(audioElement.paused){
        audioElement.play();
        masterPlay.classList.replace('fa-circle-play','fa-circle-pause');
        gif.style.opacity = 1;
        updateSongInfo();
    } else {
        audioElement.pause();
        masterPlay.classList.replace('fa-circle-pause','fa-circle-play');
        gif.style.opacity = 0;
    }
});

// Update progress bar
audioElement.addEventListener('timeupdate', ()=>{
    if(!isNaN(audioElement.duration)){
        let progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
        myProgressBar.value = progress;
    }
});

// Seek
myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

// Reset all play buttons
const makeAllPlays = () => {
    songItemPlay.forEach((element) => {
        element.classList.replace('fa-circle-pause','fa-circle-play');
    });
};

// Individual song play
songItemPlay.forEach((element) => {
    element.addEventListener('click', (e)=>{
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.replace('fa-circle-play','fa-circle-pause');
        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.replace('fa-circle-play','fa-circle-pause');
        gif.style.opacity = 1;
        updateSongInfo();
    });
});

// Next
document.getElementById('next').addEventListener('click',()=>{
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.replace('fa-circle-play','fa-circle-pause');
    updateSongInfo();
});

// Previous
document.getElementById('previous').addEventListener('click',()=>{
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.replace('fa-circle-play','fa-circle-pause');
    updateSongInfo();
});
