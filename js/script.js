
/* =================================
   RAYNA LIE - WEBSITE SCRIPT
================================= */

/* WEBSITE DATA */

const WEBSITE_DATA = {
  owner: "Rayna lie",
  caption: "WhatsApp Bot & Device Bot Developer",

  userAktif: "24k+",
  totalFitur: "1700+",

  links: {
    telegram: "https://t.me/Arxnzz",
    tiktok: "https://www.tiktok.com/@rayn1825",

    contactOwner: "https://wa.me/6285736151855",
    groupRayna1: "https://chat.whatsapp.com/DYlIrh27MO3K1UnozNBIr6",
    groupRayna2: "https://chat.whatsapp.com/LS4THcfy18L8JNzoxGcIzc",
    saluran: "https://whatsapp.com/channel/0029VbDA5xL2kNFl9dDEqm20"
  },

  musicFile: "assets/music/lagu.mp3",
  musicTitle: "All I Need",
  musicArtist: "Lloyd"
};


/* =================================
   DISPLAY WEBSITE DATA
================================= */

document.getElementById("ownerName").textContent =
  WEBSITE_DATA.owner;

document.getElementById("ownerCaption").textContent =
  WEBSITE_DATA.caption;

document.getElementById("userAktif").textContent =
  WEBSITE_DATA.userAktif;

document.getElementById("totalFitur").textContent =
  WEBSITE_DATA.totalFitur;


/* =================================
   SET WEBSITE LINKS
================================= */

const linkTargets = {
  telegramLink: WEBSITE_DATA.links.telegram,
  tiktokLink: WEBSITE_DATA.links.tiktok,

  contactLink: WEBSITE_DATA.links.contactOwner,
  group1Link: WEBSITE_DATA.links.groupRayna1,
  group2Link: WEBSITE_DATA.links.groupRayna2,
  channelLink: WEBSITE_DATA.links.saluran
};

Object.entries(linkTargets).forEach(([id, url]) => {
  const element = document.getElementById(id);

  if (element && url) {
    element.href = url;
  }
});


/* =================================
   MUSIC PLAYER
================================= */

const audio = document.getElementById("backgroundMusic");
const button = document.getElementById("musicButton");

const vinylDisc = document.getElementById("vinylDisc");

const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

const musicStatus = document.getElementById("musicStatus");

const titleText = document.querySelector(".music-title");
const artistText = document.querySelector(".music-artist");


/* MUSIC INFORMATION */

audio.src = WEBSITE_DATA.musicFile;

titleText.textContent = WEBSITE_DATA.musicTitle;
artistText.textContent = WEBSITE_DATA.musicArtist;


/* =================================
   MUSIC ON
================================= */

function setMusicOn() {

  playIcon.hidden = true;
  pauseIcon.hidden = false;

  musicStatus.textContent = "NOW PLAYING";

  vinylDisc.classList.add("is-playing");

  button.setAttribute("aria-label", "Pause music");
}


/* =================================
   MUSIC OFF / PAUSE
================================= */

function setMusicOff() {

  playIcon.hidden = false;
  pauseIcon.hidden = true;

  musicStatus.textContent = "OFF";

  vinylDisc.classList.remove("is-playing");

  button.setAttribute("aria-label", "Play music");
}


/* =================================
   PLAY / PAUSE BUTTON
================================= */

button.addEventListener("click", async () => {

  if (audio.paused) {

    try {

      await audio.play();

      setMusicOn();

    } catch (error) {

      setMusicOff();

      console.error("Musik gagal diputar:", error);

    }

  } else {

    audio.pause();

    setMusicOff();

  }

});


/* =================================
   AUDIO EVENTS
================================= */

audio.addEventListener("play", () => {
  setMusicOn();
});

audio.addEventListener("pause", () => {
  setMusicOff();
});

audio.addEventListener("ended", () => {
  setMusicOff();
});


/* =================================
   INITIAL STATE
================================= */

setMusicOff();
