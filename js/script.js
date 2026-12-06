
// =================================
// DATA WEBSITE - EDIT DI SINI
// =================================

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

  musicFile: "lagu.mp3",
  musicTitle: "All I Need",
  musicArtist: "Lloyd"
};


// =================================
// MENAMPILKAN DATA WEBSITE
// =================================

document.getElementById("ownerName").textContent =
  WEBSITE_DATA.owner;

document.getElementById("ownerCaption").textContent =
  WEBSITE_DATA.caption;

document.getElementById("userAktif").textContent =
  WEBSITE_DATA.userAktif;

document.getElementById("totalFitur").textContent =
  WEBSITE_DATA.totalFitur;


// =================================
// MENGATUR LINK
// =================================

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


// =================================
// ROTATING DISC MP3 PLAYER
// =================================

const audio = document.getElementById("backgroundMusic");
const button = document.getElementById("musicButton");

const disc = document.getElementById("vinylDisc");

const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

const statusText = document.getElementById("musicStatus");

const titleText = document.querySelector(".music-title");
const artistText = document.querySelector(".music-artist");


// =================================
// PENGATURAN MUSIK
// =================================

if (audio) {
  audio.src = `assets/music/${WEBSITE_DATA.musicFile}`;
}

if (titleText) {
  titleText.textContent = WEBSITE_DATA.musicTitle;
}

if (artistText) {
  artistText.textContent = WEBSITE_DATA.musicArtist;
}


// =================================
// KONDISI MUSIK OFF
// =================================

function setMusicOff() {

  if (disc) {
    disc.classList.remove("is-playing");
  }

  if (playIcon) {
    playIcon.hidden = false;
  }

  if (pauseIcon) {
    pauseIcon.hidden = true;
  }

  if (statusText) {
    statusText.textContent = "OFF";
  }

  if (button) {
    button.setAttribute("aria-label", "Play music");
  }

}


// =================================
// KONDISI MUSIK ON
// =================================

function setMusicOn() {

  if (disc) {
    disc.classList.add("is-playing");
  }

  if (playIcon) {
    playIcon.hidden = true;
  }

  if (pauseIcon) {
    pauseIcon.hidden = false;
  }

  if (statusText) {
    statusText.textContent = "NOW PLAYING";
  }

  if (button) {
    button.setAttribute("aria-label", "Pause music");
  }

}


// =================================
// TOMBOL PLAY DAN PAUSE
// =================================

if (button && audio) {

  button.addEventListener("click", async () => {

    if (audio.paused) {

      try {

        await audio.play();
        setMusicOn();

      } catch (error) {

        console.error("Musik gagal diputar:", error);

        setMusicOff();

      }

    } else {

      audio.pause();
      setMusicOff();

    }

  });

}


// =================================
// EVENT AUDIO
// =================================

// Ketika musik mulai diputar
if (audio) {

  audio.addEventListener("play", () => {
    setMusicOn();
  });


  // Ketika musik dihentikan
  audio.addEventListener("pause", () => {
    setMusicOff();
  });


  // Ketika lagu selesai
  audio.addEventListener("ended", () => {
    setMusicOff();
  });

}


// =================================
// KONDISI AWAL WEBSITE
// =================================

setMusicOff();
