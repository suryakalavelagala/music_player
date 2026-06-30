const playIcon = document.getElementById("play")
const AudioFile= document.getElementById("audio")
const songh3=document.getElementById("songName")
const singerh2=document.getElementById("singerName")
const songImg=document.getElementById("image")
let audioFileplaying=false
function play()
{
    AudioFile.play()
    playIcon.classList.replace("fa-play","fa-pause")
}
function pause()
{
    AudioFile.pause()
    playIcon.classList.replace("fa-pause","fa-play")
}
playIcon.addEventListener("click",function()
{
    if (audioFileplaying)
    {
        pause()
        audioFileplaying=false
    }
    else
    {
        play()
        audioFileplaying=true
    }

})
const songsDetails = [ 
    {
        image: "IMAGE/image-2.jpg",
        songName: "DEF Song",
        singerName: "DEF Singer",
        audio: "AUDIOS/musics_music-2.mp3"
    },
    {
        image: "IMAGE/image-3.jpg",
        songName: "PQR Song",
        singerName: "PQR Singer",
        audio: "AUDIOS/musics_music-3.mp3"
    },
    {
        image: "IMAGE/image-4.jpg",
        songName: "XYZ Song",
        singerName: "XYZ Singer",
        audio: "AUDIOS/musics_music-4.mp3"
    }
]

let songIndex = 0;

function Forwardbutton()
{
    songImg.src = songsDetails[songIndex].image;
    songh3.textContent = songsDetails[songIndex].songName;
    singerh2.textContent = songsDetails[songIndex].singerName;
    AudioFile.src = songsDetails[songIndex].audio;
    play();

    songIndex++;

    if (songIndex > songsDetails.length - 1)
    {
        songIndex = 0;
    }
    HeartFile.style.color = "black"
    HeartFile.addEventListener("click", function()
    {
        HeartFile.style.color = "red"
    })
}

const forwardIcon = document.getElementById("forward");

forwardIcon.addEventListener("click", function() {
    Forwardbutton();
});
function Backwardbutton()
{
    songImg.src = songsDetails[songIndex].image;
    songh3.textContent = songsDetails[songIndex].songName;
    singerh2.textContent = songsDetails[songIndex].singerName;
    AudioFile.src = songsDetails[songIndex].audio;
    play();

    songIndex--;

    if (songIndex < 0)
    {
        songIndex = songsDetails.length - 1;
    }
    HeartFile.style.color = "black"
    HeartFile.addEventListener("click", function()
    {
        HeartFile.style.color = "red"
    })
}

const backwardIcon = document.getElementById("backward");

backwardIcon.addEventListener("click", function() {
    Backwardbutton();
});
const DurationEle  = document.getElementById("duration");
const CurrentTimeEle = document.getElementById("currentTime");
const MovableEle = document.getElementById("movable");

AudioFile.addEventListener("timeupdate", function(details)
{
    const audioCurrentTime = details.srcElement.currentTime
    const audioDuration = details.srcElement.duration
 const audioDurationInMinutes = Math.floor(audioDuration / 60)
    
    let audioDurationInSeconds = Math.floor(audioDuration % 60)

    if(audioDurationInSeconds < 10)
    {
        audioDurationInSeconds = `0${audioDurationInSeconds}`
    }

    DurationEle.textContent = `${audioDurationInMinutes}:${audioDurationInSeconds}`



    const audioCurrentTimeInMinutes = Math.floor(audioCurrentTime / 60)
    
    let audioCurrentTimeInSeconds = Math.floor(audioCurrentTime % 60)

    if(audioCurrentTimeInSeconds < 10)
    {
        audioCurrentTimeInSeconds = `0${audioCurrentTimeInSeconds}`
    }

    console.log(audioCurrentTimeInMinutes, audioCurrentTimeInSeconds)

    CurrentTimeEle.textContent = `${audioCurrentTimeInMinutes}:${audioCurrentTimeInSeconds}`

    let audioPlayedPercentage = audioCurrentTime / audioDuration * 100

    MovableEle.style.width = `${audioPlayedPercentage}%`
    

})
const HeartFile = document.getElementById("heart")


HeartFile.addEventListener("click", function()
{
    HeartFile.style.color = "red"
    HeartFile.addEventListener("click", function()
    {
        HeartFile.style.color = "black"
    })


    localStorage.setItem(songh3.textContent, singerh2.textContent)
})
const shuffleEle= document.getElementById("shuffle")
shuffleEle.addEventListener("click", function()
{
    let songInfo=Math.floor(Math.random() * songsDetails.length)
    songImg.src = songsDetails[songInfo].image;
    songh3.textContent = songsDetails[songInfo].songName;
    singerh2.textContent = songsDetails[songIndex].singerName;
    AudioFile.src = songsDetails[songIndex].audio;
    play();

    HeartFile.style.color = "black"
    HeartFile.addEventListener("click", function()
    {
        HeartFile.style.color = "red"
    })

    

})

