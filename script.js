// ===== NITHISH'S ANIME HUB - script.js =====

// All Anime Data — Tamil Explain with working image URLs
const animes = [
  {
    name: "Jujutsu Kaisen",
    genre: "Action / Dark Fantasy",
    img: "https://e-shuushuu.net/images/1115906",
    desc: "Cursed energy use panni cursed spirits fight panra story. Yuji Itadori oru powerful curse swallow pannuvaan. Gojo GOAT da! 🔥",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Naruto",
    genre: "Action / Adventure",
    img: "https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg",
    desc: "Orphan ninja paiyan — village ah protect panni Hokage aagra journey. Never give up spirit maximum! 💪",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Attack on Titan",
    genre: "Action / Drama",
    img: "https://upload.wikimedia.org/wikipedia/en/d/d6/Shingeki_no_Kyojin_manga_volume_1.jpg",
    desc: "Giants manusana tinra world la — Eren freedom ku fight panran. Twist after twist — mind blown guaranteed! 🤯",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Dragon Ball Z",
    genre: "Action / Martial Arts",
    img: "https://upload.wikimedia.org/wikipedia/en/a/a7/Dragonball_Z_volume1_cover.jpg",
    desc: "Goku saiyans, villains ellara beat panni universe save panran. Power levels always breaking! KAMEHAMEHA! 🔥",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "One Piece",
    genre: "Action / Adventure",
    img: "https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece%2C_Volume_61_Cover_%28Japanese%29.jpg",
    desc: "Luffy Pirate King aaga — One Piece treasure thedhi kadal cross panran. Friendship power maximum! ☠️",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Death Note",
    genre: "Thriller / Mystery",
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Death_Note_Volume_1.jpg",
    desc: "Light genius student — supernatural notebook use panni world control pannuvaan. Light vs L — greatest mind battle! 🧠",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Demon Slayer",
    genre: "Action / Supernatural",
    img: "https://upload.wikimedia.org/wikipedia/en/9/9a/Demon_Slayer_-_Kimetsu_no_Yaiba%2C_volume_1.jpg",
    desc: "Tanjiro thanga ponnu demon aana — adha fix panna demons fight panran. Animation super beautiful da! ✨",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "My Hero Academia",
    genre: "Action / Superhero",
    img: "https://upload.wikimedia.org/wikipedia/en/4/45/MHA_volume_1_cover.png",
    desc: "Power illa paiyan — world's greatest hero aagra journey. Plus Ultra! Never stop dreaming! 🦸",
    rating: "⭐⭐⭐⭐"
  },
  {
    name: "Bleach",
    genre: "Action / Supernatural",
    img: "https://upload.wikimedia.org/wikipedia/en/5/5e/Bleach_volume_1_cover.jpg",
    desc: "Ichigo Soul Reaper powers paithu — hollows ellam fight panran. Bankai scenes fire da! 🔥",
    rating: "⭐⭐⭐⭐"
  },
  {
    name: "Fullmetal Alchemist",
    genre: "Action / Drama",
    img: "https://upload.wikimedia.org/wikipedia/en/4/4b/Fullmetal_Alchemist_manga_volume_1_cover.jpg",
    desc: "2 brothers amma thiruppa panna alchemy use panni — heavy sacrifice story. Emotional moments maximum! 😢",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Hunter x Hunter",
    genre: "Action / Adventure",
    img: "https://upload.wikimedia.org/wikipedia/en/3/33/Hunter_x_Hunter_manga_volume_1_cover.jpg",
    desc: "Gon thantha thedhi hunter exam — dangerous world explore panran. Nen system super interesting! 🔮",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Tokyo Revengers",
    genre: "Action / Time Travel",
    img: "https://upload.wikimedia.org/wikipedia/en/8/8a/Tokyo_Revengers_Volume_1_Cover.jpg",
    desc: "Time travel panni past change panra — gang fight heavy da! Draken and Mikey — best duo! 🤜",
    rating: "⭐⭐⭐⭐"
  },
  {
    name: "Black Clover",
    genre: "Action / Fantasy",
    img: "https://upload.wikimedia.org/wikipedia/en/c/c5/Black_Clover_Volume_1.jpg",
    desc: "Magic illa paiyan — magic emperor aagra dream. Asta's never give up attitude fire! 🔥",
    rating: "⭐⭐⭐⭐"
  },
  {
    name: "Vinland Saga",
    genre: "Action / Historical",
    img: "https://upload.wikimedia.org/wikipedia/en/8/8c/Vinland_Saga_volume_1_cover.jpg",
    desc: "Viking warrior revenge story — historical anime super heavy! Thorfinn's growth best character arc! ⚔️",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Chainsaw Man",
    genre: "Action / Dark",
    img: "https://upload.wikimedia.org/wikipedia/en/b/b5/Chainsaw_Man_Volume_1_cover.jpg",
    desc: "Chainsaw devil merge aana Denji — devils kill pannuvaan. Dark, funny, emotional — unique anime! 😈",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Spy x Family",
    genre: "Comedy / Action",
    img: "https://upload.wikimedia.org/wikipedia/en/6/6b/Spy_x_Family_volume_1_cover.jpg",
    desc: "Spy, assassin, psychic — oru fake family real feelings develop pannuvanga. Anya expressions hilarious! 😂",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Haikyuu",
    genre: "Sports / Drama",
    img: "https://upload.wikimedia.org/wikipedia/en/8/81/Haikyu%21%21_Volume_1.jpg",
    desc: "Short paiyan volleyball la top reach pannuvaan. Every match intense da — heart beating fast! 💓",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Blue Lock",
    genre: "Sports / Thriller",
    img: "https://upload.wikimedia.org/wikipedia/en/9/9e/Blue_Lock_Volume_1_cover.jpg",
    desc: "Japan best striker select panna — 300 players compete panranga. Football anime vera level da! ⚽",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Sword Art Online",
    genre: "Action / Sci-Fi",
    img: "https://upload.wikimedia.org/wikipedia/en/6/6a/SAO_light_novel_volume_1_cover.jpg",
    desc: "Virtual reality game la stuck — die in game = die real life! Kirito sword skills fire! 🗡️",
    rating: "⭐⭐⭐⭐"
  },
  {
    name: "Code Geass",
    genre: "Mecha / Drama",
    img: "https://upload.wikimedia.org/wikipedia/en/7/79/Code_Geass_manga_volume_1_cover.jpg",
    desc: "Lelouch oru power use panni empire against revolt pannuvaan. Best anime ending ever da! 👑",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Re:Zero",
    genre: "Isekai / Fantasy",
    img: "https://upload.wikimedia.org/wikipedia/en/b/b3/ReZero_light_novel_volume_1_cover.jpg",
    desc: "Die aachu? No problem — checkpoint la respawn! But pain ellam remember irukum. Super emotional! 😭",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Steins;Gate",
    genre: "Sci-Fi / Thriller",
    img: "https://upload.wikimedia.org/wikipedia/en/3/3e/Steins_Gate_volume_1_cover.jpg",
    desc: "Time machine invent panni — past change panra consequences heavy! Okabe's journey mind-blowing! 🧪",
    rating: "⭐⭐⭐⭐⭐"
  }
];

// ===== BUILD ANIME CARDS =====
function buildCards() {
  const grid = document.getElementById("animeGrid");

  animes.forEach((anime, index) => {
    const card = document.createElement("div");
    card.classList.add("anime-card");
    card.style.animationDelay = (index * 0.07) + "s";

    card.innerHTML = `
      <div class="card-img-wrapper">
        <img 
          src="${anime.img}" 
          alt="${anime.name}"
        />
      </div>
      <div class="card-body">
        <div class="card-name">${anime.name}</div>
        <div class="card-genre">${anime.genre}</div>
        <div class="card-desc">${anime.desc}</div>
        <div class="card-rating">${anime.rating}</div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ===== CONTACT BUTTONS =====
document.getElementById("githubBtn").addEventListener("click", function () {
  alert("🐙 GitHub profile coming soon da macha! Stay tuned! 🚀");
});

document.getElementById("instaBtn").addEventListener("click", function () {
  alert("📸 Instagram link coming soon! Follow panlam! 🔥");
});

// ===== RUN =====
buildCards();

console.log("🗡️ Nithish's Anime Hub loaded! Macha website ready da! 🔥");
