// let newArr=document.querySelector("ul")
// console.log(newArr)
// enterSongs.innerHTML = songHtml;
// document.querySelectorAll("audio").forEach((audio) => {
//   audio.addEventListener("loadeddata", () => {
//     let songCodedName = audio.currentSrc.split("/").pop();
//     let songUncodedName = decodeURIComponent(songCodedName);
//     console.log(songUncodedName);
//     let div1 = document.createElement("div");
//     div1.innerHTML =
//       `<img src="music.svg" alt="" class="color-reverse">` +
//       " " +
//       songUncodedName;
//     document.querySelector(".songStore").append(div1);
//     let pauseCont = `<img src="pause.svg" class="socialSize color-reverse" alt="pause">`;
//     let div2 = document.createElement("span");
//     div2.innerHTML = pauseCont;
//     div1.append(div2);
//     let playBtn= document.querySelector(".pauseNplay")
//     playBtn.addEventListener("click", () => {
//       if (audio.paused) {
//         audio.play();
//         playBtn.innerHTML = `<img src="play.svg" class="socialSize color-reverse" alt="pause">`;
//         div2.innerHTML = `<img src="play.svg" class="socialSize color-reverse" alt="pause">`;
//       } else if(audio.play) {
//         audio.pause();
//         playBtn.innerHTML = `<img src="pause.svg" class="socialSize color-reverse" alt="pause">`;
//         div2.innerHTML = `<img src="pause.svg" class="socialSize color-reverse" alt="pause">`;
//       }
//     });
//     div2.addEventListener("click", () => {
//       if (audio.paused) {
//         audio.play();
//         div2.innerHTML = `<img src="play.svg" class="socialSize color-reverse" alt="pause">`;
//         playBtn.innerHTML = `<img src="play.svg" class="socialSize color-reverse" alt="pause">`;
//       } else if(audio.play) {
//         audio.pause();
//         div2.innerHTML = `<img src="pause.svg" class="socialSize color-reverse" alt="pause">`;
//         playBtn.innerHTML = `<img src="pause.svg" class="socialSize color-reverse" alt="pause">`;
//       }
//     });
//   });
// });
// let enterSongs = document.querySelector(".songStore");
// let songHtml = `
// <audio src="songs/song1/Boom Kitty, TOKYO MACHINE, Warriyo - Mortals (TOKYO MACHINE & Boom Kitty Remix) [NCS Release].mp3" ></audio>
//           <audio src="songs/song1/Joyful, Фрози, Zachz Winner - Boogie [NCS Release].mp3"></audio>
//           <audio src="songs/song1/Maestro Chives, Egzod, Neoni - Royalty [NCS Release].mp3"></audio>
//           <audio src="songs/song2/Aspyer - Overdrive [NCS Release].mp3"></audio>
//           <audio src="songs/song2/Tobu - Funk It [NCS Release].mp3"></audio>
//           <audio src="songs/song3/Nordic Pulse, Kitty Florentine, Kristjan Järvi, Cartoon - On The Break Of Dawn [NCS Release].mp3"></audio>
//           <audio src="songs/song3/Rameses B - Asteroid II [NCS Release].mp3"></audio>
//           <audio src="songs/song3/Seanyy - Ocean [NCS Release].mp3"></audio>
//           <audio src="songs/song3/TOKYO MACHINE, NEFFEX - Desperate [NCS Release].mp3"></audio>
//           <audio src="songs/song3/Wwings, jeonghyeon - Feelings Fade [NCS Release].mp3"></audio>
// `;
// enterSongs.innerHTML = songHtml;
// songArr=Array.from(document.querySelectorAll("audio"))
// console.log(songArr)
// getSongName = () => {
//   let songDetails = document.querySelector("audio");
//   let songCodedName = songDetails.currentSrc.split("/").pop();
//   let songUncodedName = decodeURIComponent(songCodedName);
//   console.log(songUncodedName);
//   let div1=document.createElement("div");
//   div1.innerHTML=+
//   document.querySelector(".songStore").append(songUncodedName);
// };
// getSongName()

let songHtml = `
<ul class="songUl">
  <li class="songlist" id="song0"> <div><audio src="songs/song1/Boom Kitty, TOKYO MACHINE, Warriyo - Mortals (TOKYO MACHINE & Boom Kitty Remix) [NCS Release].mp3" ></audio></div></li>
  <li class="songlist" id="song1"> <div><audio src="songs/song1/Joyful, Фрози, Zachz Winner - Boogie [NCS Release].mp3"></audio> </div></li>
  <li class="songlist" id="song2"> <div><audio src="songs/song1/Maestro Chives, Egzod, Neoni - Royalty [NCS Release].mp3"></audio> </div></li>
  <li class="songlist" id="song3"> <div><audio src="songs/song2/Aspyer - Overdrive [NCS Release].mp3"></audio> </div></li>
  <li class="songlist" id="song4"> <div><audio src="songs/song2/Tobu - Funk It [NCS Release].mp3"></audio></div></li>
  <li class="songlist" id="song5"> <div><audio src="songs/song3/Nordic Pulse, Kitty Florentine, Kristjan Järvi, Cartoon - On The Break Of Dawn [NCS Release].mp3"></audio> </div></li>
  <li class="songlist" id="song6"> <div><audio src="songs/song3/Rameses B - Asteroid II [NCS Release].mp3"></audio> </div></li>
  <li class="songlist" id="song7"> <div><audio src="songs/song3/Seanyy - Ocean [NCS Release].mp3"></audio>> </div></li>
  <li class="songlist" id="song8"> <div><audio src="songs/song3/TOKYO MACHINE, NEFFEX - Desperate [NCS Release].mp3"></audio> </div></li>
  <li class="songlist" id="song9"> <div><audio src="songs/song3/Wwings, jeonghyeon - Feelings Fade [NCS Release].mp3"></audio> </div></li>
  </ul>  `;
let songCont = document.querySelector(".songStore");

songCont.innerHTML = songHtml;
let decodedName = Array.from(document.getElementsByClassName("songlist"));
decodedName.forEach((e) => {
  const audio = e.querySelector("audio");
  if (audio) {
    let audioSrc = audio.src;
    const fileName = audioSrc.split("/").pop();
    div1 = document.createElement("div");
    const finalName = decodeURIComponent(fileName);
    div1.innerHTML =
      finalName +
      `<img src="pause.svg" alt="" class="socialSize color-reverse">`;
    songCont.append(div1);
  }
});

musicPlayFunc = (audioEvent) => {
  let music= new Audio(audioEvent)
  music.play();
};

const parentTarget = document.body;
parentTarget.addEventListener("click", (event) => {
  if (event.target && event.target.nodeName === "DIV") {
    let audioEvent = event.target.querySelector("audio");
   console.log(audioEvent)
   if(audioEvent){
      musicPlayFunc(audioEvent);}
    
  }
});
