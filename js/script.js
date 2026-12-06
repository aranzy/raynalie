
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
  musicTitle: "Music"
};

// MENAMPILKAN DATA
document.getElementById("ownerName").textContent = WEBSITE_DATA.owner;
document.getElementById("ownerCaption").textContent = WEBSITE_DATA.caption;
document.getElementById("userAktif").textContent = WEBSITE_DATA.userAktif;
document.getElementById("totalFitur").textContent = WEBSITE_DATA.totalFitur;

// MENGATUR LINK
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
  if (element && url) element.href = url;
});

// PEMUTAR MUSIK
const audio = document.getElementById("backgroundMusic");
const button = document.getElementById("musicButton");
const label = document.getElementById("musicLabel");
const state = document.getElementById("musicState");
const icon = document.getElementById("musicIcon");

audio.src = `assets/music/${WEBSITE_DATA.musicFile}`;

button.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      label.textContent = WEBSITE_DATA.musicTitle;
      state.textContent = "♫";
      icon.textContent = "♪";
    } catch (error) {
      label.textContent = "Tambahkan lagu.mp3";
      state.textContent = "!";
    }
  } else {
    audio.pause();
    label.textContent = "Music";
    state.textContent = "◌";
    icon.textContent = "♫";
  }
});

audio.addEventListener("ended", () => {
  label.textContent = "Music";
  state.textContent = "◌";
  icon.textContent = "♫";
});
