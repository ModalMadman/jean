/* Whose arcade this is. Everything personal is here and in the files named here; the icons and the two manifests are the only others that differ.
   Do not change store or cache: her saved games are kept under those names. */
self.WHO = {
  // the animal of Chacun son coin
  beast: { name: "Dora", she: true, face: "dora-tete.webp", whole: "dora.webp" },
  id: "jean",
  call: "mammy",
  title: "Jean's arcade",
  sign: "Jean’s arcade",
  hand: "left",
  lang: "fr",
  touch: "bâton",
  store: "",
  cache: "arcade-",
  mot: false,
  walk: false,
  shelf: ["Jean’s casse-têtes", "Jean’s puzzles"],
  news: ["Choisis ton jeu, mammy. Bon jeu !", "Choose your game, mammy. Have fun!"],
  icon: ["Dora", "Dora"],
  iconv: 3,
  files: ["wall-current.webp", "wall-road.webp", "wall-squares.webp", "dora.webp", "dora-cligne.webp", "dora-tete.webp"],
  // the colours to begin with: teal, with her wallpaper. The switch in Réglages also has Nord
  colours: "teal",
  // the wallpapers: file, size of the pattern. Another one every Monday
  walls: [["wall-road.webp", 960], ["wall-current.webp", 840], ["wall-squares.webp", 840]],
  // Dora, and what Pat says when she is there. every: days between two visits
  pet: { img: ["dora.webp", "dora-cligne.webp"], shape: 1.326, line: "Bonjour Dora.", every: 14 },
  // what Pat says, chosen by Patrick. g: only in card games (cards), Yum (yum) or word games (words). see: only where something is left to find
  lines: {
    open: ["Salut mammy !", "Allô mammy !", "Ah ben, d’la belle visite !", "Bon, à quoi on joue ?"],
    win: ["C’est beau mammy.", "T’es ben bonne !", "Une autre de faite !", "Bravo mammy, j’suis fier de toi.", "Ça, c’est ma mammy !"],
    loss: ["Essaye encore mammy.", { t: "Les cartes étaient mal brassées.", g: "cards" }, { t: "Les dés sont trichés !", g: "yum" }, { t: "Y manquait une lettre.", g: "words" }, "C’est pas grave, on recommence.", "T’étais proche en titi."],
    stuck: ["Lâche pas mammy.", "Prends ton temps, y a rien qui presse.", { t: "Regarde encore, tu vas le trouver.", see: 1 }, "Moi non plus, j’le vois pas."],
    long: ["Prends un break mammy.", "Repose tes yeux un peu."],
    love: ["Mammy je t’aime.", "Je pense à toi.", "Appelle-moi.", "J’m’ennuie de toi."]
  },
  // how many lines of each kind are in play in a week; day: most lines in a day; gap: minutes between two; after: minutes of play before a break
  rhythm: { open: 3, win: 3, loss: 2, stuck: 2, long: 1, love: 1, day: 5, gap: 10, after: 60 }
};
