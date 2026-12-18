var CHARACTERS = {

  sephiroth: {
    name: "SEPHIROTH",
    epithet: "The One-Winged Angel",
    subtitle: "Former SOLDIER 1st Class &middot; Shinra",
    page: "sephiroth.html",
    blurb: "Masamune, Supernova, and the Nibelheim turning point.",
    portrait: { img: "../images/portrait.webp", alt: "Sephiroth portrait", ph: "images/portrait<br>(face close-up)", focus: "50% 30%" },
    fullArt:  { img: "../images/sephiroth-full-art.jpg", alt: "Sephiroth full art", ph: "images/full_art<br>(full body)" },
    role: {
      title: "Main Antagonist",
      list: "Final Fantasy VII (1997), Final Fantasy VII: Advent Children (2005), Final Fantasy VII: Last Order (2006), Final Fantasy VII: Rebirth (2024)"
    },
    weapon: { name: "Masamune", note: "An exceptionally long katana", img: "../images/masamune.png", alt: "Masamune", ph: "images/masamune", mediaClass: "sword" },
    stat: { label: "Rank", value: "1st Class", note: "Hero of the Wutai War" },
    move: {
      name: "Supernova",
      sub: "Final Fantasy VII &middot; Final Battle",
      text: "A world ending spell.",
      img: "../images/supernova.png"
    },
    landscape: { img: "../images/landscape-sephiroth.jpg", alt: "Landscape", ph: "images/landscape<br>(wide landscape image)", focus: "50% 35%" },
    favorites: {
      title: "Why He's My Favorite",
      items: [
        "Bro is just aura farming everywhere.",
        "Bro has his own theme song. It adds to his aura farming.",
        "Bro is a well-written character, well-developed, and very memorable for me."
      ]
    },
    location: { name: "Nibelheim", note: "The turning point", img: "../images/nibelheim.jpg", alt: "Nibelheim", ph: "images/location<br>(Nibelheim)", focus: "50% 45%" },
    units: [
      { label: "Character Designer", value: "Tetsuya Nomura", tone: "t-dark", valueClass: "fs-5 fw-bold accent serif" },
      { label: "Voice (JP)", value: "Toshiyuki Morikawa", tone: "t-mako", valueClass: "fw-bold serif" },
      { label: "First Appearance", value: "1997", note: "PlayStation", tone: "t-dark", valueClass: "fs-3 fw-bold accent serif" },
      { label: "Origin", value: "Jenova Project", tone: "t-mako", valueClass: "fs-5 fw-bold serif" }
    ]
  },

  cloud: {
    name: "CLOUD",
    epithet: "The Ex-SOLDIER",
    subtitle: "Mercenary &middot; AVALANCHE",
    page: "cloud.html",
    blurb: "The Buster Sword, Omnislash, and a journey that starts in Midgar.",
    portrait: { img: "../images/cloud-portrait.webp", alt: "Cloud portrait", ph: "images/cloud-portrait<br>(face close-up)", focus: "50% 35%" },
    fullArt:  { img: "../images/cloud-full-art.webp", alt: "Cloud full art", ph: "images/full_art<br>(full body)", focus: "50% 10%" },
    role: {
      title: "Protagonist",
      list: "Final Fantasy VII (1997), Final Fantasy VII: Advent Children (2005), Crisis Core: Final Fantasy VII (2007), Final Fantasy VII: Remake (2020), Final Fantasy VII: Rebirth (2024)"
    },
    weapon: { name: "Buster Sword", note: "A giant broadsword handed down to him", img: "../images/cloud-buster-sword.webp", alt: "Buster Sword", ph: "images/cloud-buster-sword", mediaClass: "buster-sword" },
    stat: { label: "Rank", value: "1st Class", note: "Claimed, never earned" },
    move: {
      name: "Omnislash",
      sub: "Final Fantasy VII &middot; Limit Break",
      text: "A storm of finishing strikes.",
      img: ""
    },
    landscape: { img: "../images/cloud-landscape.webp", alt: "Landscape", ph: "images/cloud-landscape<br>(wide landscape image)", focus: "50% 40%" },
    favorites: {
      title: "Why He's My Favorite",
      items: [
        "Bro swings a sword taller than he is and still makes it look weightless.",
        "Bro's whole arc is a guy slowly putting himself back together. That's the good stuff.",
        "Bro has the coldest Limit Breaks in the series."
      ]
    },
    location: { name: "Midgar", note: "Where the journey begins", img: "../images/midgar.webp", alt: "Midgar", ph: "images/location<br>(Midgar)", focus: "50% 45%" },
    units: [
      { label: "Character Designer", value: "Tetsuya Nomura", tone: "t-dark", valueClass: "fs-5 fw-bold accent serif" },
      { label: "Voice (JP)", value: "Takahiro Sakurai", tone: "t-mako", valueClass: "fw-bold serif" },
      { label: "First Appearance", value: "1997", note: "PlayStation", tone: "t-dark", valueClass: "fs-3 fw-bold accent serif" },
      { label: "Origin", value: "Hojo's Experiment", tone: "t-mako", valueClass: "fs-5 fw-bold serif" }
    ]
  },

  tifa: {
    name: "TIFA",
    epithet: "The Avalanche Brawler",
    subtitle: "Bartender &middot; Seventh Heaven",
    page: "tifa.html",
    blurb: "Premium Heart, Final Heaven, and a bar called Seventh Heaven.",
    portrait: { img: "../images/tifa-portrait.webp", alt: "Tifa portrait", ph: "images/tifa-portrait<br>(face close-up)", focus: "50% 30%" },
    fullArt:  { img: "../images/tifa-full-art.webp", alt: "Tifa full art", ph: "images/full_art<br>(full body)", focus: "50% 15%" },
    role: {
      title: "Core Party Member",
      list: "Final Fantasy VII (1997), Final Fantasy VII: Advent Children (2005), Crisis Core: Final Fantasy VII (2007), Final Fantasy VII: Remake (2020), Final Fantasy VII: Rebirth (2024)"
    },
    weapon: { name: "Premium Heart", note: "Knuckle gloves &mdash; her fists do the rest", img: "../images/tifa-premium-heart.webp", alt: "Premium Heart", ph: "images/tifa-premium-heart", mediaClass: "gloves" },
    stat: { label: "Fighting Style", value: "Zangan-style", note: "Trained by Master Zangan" },
    move: {
      name: "Final Heaven",
      sub: "Final Fantasy VII &middot; Limit Break",
      text: "One punch, saved for last.",
      img: ""
    },
    landscape: { img: "../images/tifa-landscape.jpg", alt: "Landscape", ph: "images/tifa-landscape<br>(wide landscape image)", focus: "50% 40%" },
    favorites: {
      title: "Why She's My Favorite",
      items: [
        "Tifa throws hands and keeps up with everyone without a sword.",
        "She's the heart of the party, and the reason Cloud doesn't fall apart.",
        "Her Limit Breaks hit like a truck, and the Remake trilogy did her justice."
      ]
    },
    location: { name: "Seventh Heaven", note: "Her bar, and AVALANCHE's base", img: "../images/seventh-heaven.webp", alt: "Seventh Heaven", ph: "images/location<br>(Seventh Heaven)", focus: "50% 45%" },
    units: [
      { label: "Character Designer", value: "Tetsuya Nomura", tone: "t-dark", valueClass: "fs-5 fw-bold accent serif" },
      { label: "Voice (JP)", value: "Ayumi Ito", tone: "t-mako", valueClass: "fw-bold serif" },
      { label: "First Appearance", value: "1997", note: "PlayStation", tone: "t-dark", valueClass: "fs-3 fw-bold accent serif" },
      { label: "Origin", value: "Nibelheim", tone: "t-mako", valueClass: "fs-5 fw-bold serif" }
    ]
  }

};

var IMG_EXTS = [".jpg", ".jpeg", ".png", ".webp"];

function arrowIcon() {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
}

function fileCode(key) {
  var idx = Object.keys(CHARACTERS).indexOf(key) + 1;
  return ("0" + idx).slice(-2);
}

function media(item) {
  return '<figure class="art">' +
    '<span class="img-ph">' + item.ph + '</span>' +
    '<img data-img="' + item.img + '" alt="' + (item.alt || "") + '">' +
  '</figure>';
}

function hero(c, key) {
  return '<section class="subject-hero" aria-labelledby="subject-name">' +
    '<div class="subject-copy">' +
      '<h1 class="subject-name" id="subject-name">' + c.name + '</h1>' +
      '<p class="subject-epithet">' + c.epithet + '</p>' +
      '<p class="subject-sub">' + c.subtitle + '</p>' +
      '<p class="subject-file"><span>File ' + fileCode(key) + '</span> ' + c.role.title + '</p>' +
    '</div>' +
    '<figure class="subject-portrait">' +
      '<span class="img-ph">' + c.portrait.ph + '</span>' +
      '<img data-img="' + c.portrait.img + '" alt="' + c.portrait.alt + '">' +
      '<figcaption>Portrait / ' + c.name + '</figcaption>' +
    '</figure>' +
  '</section>';
}

function fullArt(c) {
  return '<article class="piece piece--full-art" data-reveal>' +
    media(c.fullArt) +
    '<div class="piece-caption"><span>Full body</span><span>' + c.name + '</span></div>' +
  '</article>';
}

function rolePiece(c) {
  return '<article class="piece piece--role" data-reveal>' +
    '<h2 class="piece-title">Appearances</h2>' +
    '<p class="piece-value">' + c.role.title + '</p>' +
    '<p class="piece-copy">' + c.role.list + '</p>' +
  '</article>';
}

function statPiece(c) {
  return '<article class="piece piece--stat" data-reveal>' +
    '<h2 class="piece-title">' + c.stat.label + '</h2>' +
    '<p class="piece-value">' + c.stat.value + '</p>' +
    '<p class="piece-note">' + c.stat.note + '</p>' +
  '</article>';
}

function weaponPiece(c) {
  return '<article class="piece piece--weapon" data-reveal>' +
    '<h2 class="piece-title">Weapon</h2>' +
    '<p class="piece-value">' + c.weapon.name + '</p>' +
    '<p class="piece-note">' + c.weapon.note + '</p>' +
    media(c.weapon) +
  '</article>';
}

function movePiece(c) {
  var art = c.move.img
    ? '<div class="move-art" aria-hidden="true"><img data-img="' + c.move.img + '" alt=""></div>'
    : "";
  return '<article class="piece piece--move" data-reveal>' +
    '<h2 class="piece-title">Limit break</h2>' +
    '<p class="piece-value">' + c.move.name + '</p>' +
    '<p class="piece-note">' + c.move.sub + '</p>' +
    '<p class="piece-copy">' + c.move.text + '</p>' +
    art +
  '</article>';
}

function landscapePiece(c) {
  return '<article class="piece piece--landscape" data-reveal>' +
    media(c.landscape) +
    '<p class="piece-caption">Environment study</p>' +
  '</article>';
}

function favoritesPiece(c) {
  var quotes = c.favorites.items.map(function (text) {
    return '<li>' + text + '</li>';
  }).join("");
  return '<article class="piece piece--favorites" data-reveal>' +
    '<h2 class="piece-title">Analyst note</h2>' +
    '<p class="piece-value">' + c.favorites.title + '</p>' +
    '<ul class="favorite-list">' + quotes + '</ul>' +
  '</article>';
}

function locationPiece(c) {
  return '<article class="piece piece--location" data-reveal>' +
    '<h2 class="piece-title">Location</h2>' +
    '<p class="piece-value">' + c.location.name + '</p>' +
    '<p class="piece-note">' + c.location.note + '</p>' +
    media(c.location) +
  '</article>';
}

function unitsPiece(c) {
  var units = c.units.map(function (unit) {
    return '<div class="unit">' +
      '<dt>' + unit.label + '</dt>' +
      '<dd>' + unit.value + (unit.note ? '<small>' + unit.note + '</small>' : '') + '</dd>' +
    '</div>';
  }).join("");
  return '<article class="piece piece--units" data-reveal>' +
    '<h2 class="piece-title">File details</h2>' +
    '<dl class="unit-grid">' + units + '</dl>' +
  '</article>';
}

function bindImages(scope) {
  scope.querySelectorAll("img[data-img]").forEach(function (img) {
    var src = img.dataset.img;
    if (!src) return;

    img.loading = "lazy";
    img.decoding = "async";
    var ph = img.parentNode.querySelector(".img-ph");

    function fail() {
      img.remove();
      if (ph) {
        ph.textContent = "Artwork unavailable";
        ph.classList.add("is-missing");
      }
    }

    img.onload = function () {
      if (ph) ph.remove();
    };

    if (src.match(/\.(jpg|jpeg|png|webp|svg)$/i)) {
      img.onerror = fail;
      img.src = src;
    } else {
      var i = 0;
      img.onerror = function () {
        i += 1;
        if (i < IMG_EXTS.length) img.src = src + IMG_EXTS[i];
        else fail();
      };
      img.src = src + IMG_EXTS[0];
    }
  });
}

function renderProfile(characterKey, layoutName) {
  var character = CHARACTERS[characterKey];
  var parent = document.getElementById("parent");
  if (!character || !parent) return;

  document.body.dataset.character = characterKey;
  document.body.dataset.layout = layoutName || "alpha";

  parent.innerHTML = hero(character, characterKey) +
    '<section class="dossier-grid" aria-label="' + character.name + ' dossier">' +
      fullArt(character) +
      rolePiece(character) +
      statPiece(character) +
      weaponPiece(character) +
      movePiece(character) +
      landscapePiece(character) +
      favoritesPiece(character) +
      locationPiece(character) +
      unitsPiece(character) +
    '</section>';

  bindImages(parent);
  window.FRSMotion?.observe(parent);
}

function renderSelect(title, lead) {
  var parent = document.getElementById("parent");
  if (!parent) return;

  var accents = { sephiroth: "#e07a84", cloud: "#43f5c8", tifa: "#f2a65a" };

  var cards = Object.keys(CHARACTERS).map(function (key) {
    var c = CHARACTERS[key];
    return '<a class="character-card" href="' + c.page + '" style="--card-accent:' + accents[key] + '" data-reveal>' +
      '<figure class="character-media">' +
        '<span class="img-ph">' + c.portrait.ph + '</span>' +
        '<img data-img="' + c.portrait.img + '" alt="' + c.portrait.alt + '">' +
      '</figure>' +
      '<div class="character-copy">' +
        '<p class="character-file"><span>File ' + fileCode(key) + '</span> / ' + c.role.title + '</p>' +
        '<h2 class="character-name">' + c.name + '</h2>' +
        '<p class="character-epithet">' + c.epithet + '</p>' +
        '<p class="character-blurb">' + c.blurb + '</p>' +
        '<span class="character-open">Open dossier ' + arrowIcon() + '</span>' +
      '</div>' +
    '</a>';
  }).join("");

  parent.innerHTML = '<header class="picker-hero">' +
      '<h1 class="display picker-title">' + title + '</h1>' +
      '<p class="picker-lead">' + lead + '</p>' +
    '</header>' +
    '<div class="character-list">' + cards + '</div>';

  bindImages(parent);
  window.FRSMotion?.observe(parent);
}
