const uploadMusic=document.getElementById("uploadMusic");

const songs = [
{
title:"On Melancholy Hill",
artist:"Gorillaz",
src:"music/song1.mp3",
cover:"images/cover1.jpg"
},
{
title:"Moth To A Flame",
artist:"The Weeknd",
src:"music/song2.mp3",
cover:"images/cover2.jpg"
},
{
title:"Heat Waves",
artist:"Ed Sheeran",
src:"music/song3.mp3",
cover:"images/cover3.jpg"
},
{
title:"Sunflower",
artist:"Post Malone, Swae Lee",
src:"music/song4.mp3",
cover:"images/cover4.jpg"
},
{
title:"Peaches",
artist:"Justin Bieber",
src:"music/song5.mp3",
cover:"images/cover5.jpg"
}
];

const audio=document.getElementById("audio");
const cover=document.getElementById("cover");
const title=document.getElementById("title");
const artist=document.getElementById("artist");
const play=document.getElementById("play");
const prev=document.getElementById("prev");
const next=document.getElementById("next");
const progress=document.getElementById("progress");
const volume=document.getElementById("volume");
const current=document.getElementById("current");
const duration=document.getElementById("duration");
const songList=document.getElementById("songList");

let index=0;
let playing=false;

function loadSong(i){
    audio.src=songs[i].src;
    cover.src=songs[i].cover;
    title.innerText=songs[i].title;
    artist.innerText=songs[i].artist;
    updatePlaylist();
}

function playSong(){
    audio.play();
    playing=true;
    play.innerHTML='<i class="fa-solid fa-pause"></i>';
    cover.classList.add("playing");
}

function pauseSong(){
    audio.pause();
    playing=false;
    play.innerHTML='<i class="fa-solid fa-play"></i>';
    cover.classList.remove("playing");
}

play.onclick=()=>{
    playing ? pauseSong() : playSong();
};

next.onclick=()=>{
    index=(index+1)%songs.length;
    loadSong(index);
    playSong();
};

prev.onclick=()=>{
    index=(index-1+songs.length)%songs.length;
    loadSong(index);
    playSong();
};

audio.addEventListener("timeupdate",()=>{

    progress.value=(audio.currentTime/audio.duration)*100||0;

    current.innerText=format(audio.currentTime);

    duration.innerText=format(audio.duration);

});

progress.oninput=()=>{

    audio.currentTime=(progress.value/100)*audio.duration;

};

volume.oninput=()=>{

    audio.volume=volume.value;

};

audio.onended=()=>{

    next.click();

};

function format(time){

    if(isNaN(time)) return "0:00";

    let m=Math.floor(time/60);

    let s=Math.floor(time%60);

    if(s<10) s="0"+s;

    return `${m}:${s}`;

}

function createPlaylist(){

    songs.forEach((song,i)=>{

        let li=document.createElement("li");

        li.innerHTML=`

        <img src="${song.cover}">

        <div>

        <strong>${song.title}</strong><br>

        <small>${song.artist}</small>

        </div>

        `;

        li.onclick=()=>{

            index=i;

            loadSong(index);

            playSong();

        };

        songList.appendChild(li);

    });

}

function updatePlaylist(){

    document.querySelectorAll("#songList li").forEach((li,i)=>{

        li.classList.toggle("active",i===index);

    });

}

loadSong(index);

createPlaylist();


uploadMusic.addEventListener("change",function(){

    Array.from(this.files).forEach(file=>{

        songs.push({

            title:file.name.replace(".mp3",""),

            artist:"Local File",

            src:URL.createObjectURL(file),

            cover:"images/player.png"

        });

    });

    songList.innerHTML="";

    createPlaylist();

});