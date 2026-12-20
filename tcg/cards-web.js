/* Blox TCG — cartes générées depuis l'API publique de Roblox (150 jeux).
   Fichier produit par tcg/tools/make-cards.mjs et tcg/tools/add-cards.mjs. Ne pas modifier à la main.
   Les statistiques (PV, attaques, passifs) sont rééquilibrées par tcg/tools/rebalance-cards.mjs.
   Les images restent sur le CDN de Roblox : rien n'est stocké ici. */
(function (root, list) {
  if (typeof module === "object" && module.exports) {
    module.exports = { TCG_WEB_CARDS: list };
  } else {
    root.TCG_WEB_CARDS = list;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, [
  {
    "no": "027",
    "id": "steal-an-egg-14921",
    "name": "Steal An Egg",
    "family": "simu",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Une récolte, un empire.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 7,
      "name": "Rendement",
      "text": "Soigne 7 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Automatisation",
        "cost": 1,
        "power": 27
      },
      {
        "name": "Achat en gros",
        "cost": 3,
        "power": 31,
        "pierce": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "crown",
      "prop": "bee",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10563114921,
      "players": 570541
    },
    "shot": "https://tr.rbxcdn.com/180DAY-875b2a6dc156ce6dd64eb637e73238ce/480/270/Image/Png/noFilter"
  },
  {
    "no": "028",
    "id": "99-nights-in-the-forest-34954",
    "name": "99 Nights in the Forest",
    "family": "survie",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Le refuge est loin.",
    "quote": "Le dernier round est le plus long.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Abri",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Signal de détresse",
        "cost": 1,
        "power": 19,
        "shield": 8
      },
      {
        "name": "Dernier souffle",
        "cost": 3,
        "power": 32,
        "shield": 11
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "ears",
      "prop": "pet",
      "face": "monster"
    },
    "roblox": {
      "universeId": 7326934954,
      "players": 172794
    },
    "shot": "https://tr.rbxcdn.com/180DAY-ee923b1e9ac5564624ee9c484006166c/480/270/Image/Png/noFilter"
  },
  {
    "no": "029",
    "id": "rivals-72082",
    "name": "RIVALS",
    "family": "combat",
    "rarity": "commune",
    "hp": 101,
    "tagline": "La pression monte vite ici.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 3,
      "name": "Acharnement",
      "text": "+3 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Assaut",
        "cost": 1,
        "power": 17,
        "heal": 4
      },
      {
        "name": "Lame croisée",
        "cost": 3,
        "power": 25,
        "rage": 4
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "hood",
      "prop": "rod",
      "face": "glow"
    },
    "roblox": {
      "universeId": 6035872082,
      "players": 145025
    },
    "shot": "https://tr.rbxcdn.com/180DAY-d5afde5495056f523329ae96479de426/480/270/Image/Png/noFilter"
  },
  {
    "no": "030",
    "id": "hyper-realistic-ragdoll-18503",
    "name": "Hyper Realistic Ragdoll",
    "family": "combat",
    "rarity": "commune",
    "hp": 92,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 3,
      "name": "Acharnement",
      "text": "+3 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Contre-attaque",
        "cost": 1,
        "power": 11,
        "heal": 6
      },
      {
        "name": "Blocage",
        "cost": 2,
        "power": 24,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#A855F7",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "antennae",
      "prop": "bee",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10773618503,
      "players": 121976
    },
    "shot": "https://tr.rbxcdn.com/180DAY-bf5a4f4843329351a933dea1dec1031f/480/270/Image/Png/noFilter"
  },
  {
    "no": "031",
    "id": "jujutsu-shenanigans-22461",
    "name": "Jujutsu Shenanigans",
    "family": "combat",
    "rarity": "commune",
    "hp": 92,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 2,
      "name": "Acharnement",
      "text": "+2 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Frappe rapide",
        "cost": 1,
        "power": 15,
        "shield": 7
      },
      {
        "name": "Coup critique",
        "cost": 2,
        "power": 21,
        "rage": 3
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "party",
      "prop": "pizza",
      "face": "monster"
    },
    "roblox": {
      "universeId": 3508322461,
      "players": 96215
    },
    "shot": "https://tr.rbxcdn.com/180DAY-decec85a41b80e4ac0beca8bc2952a7f/480/270/Image/Png/noFilter"
  },
  {
    "no": "032",
    "id": "toilet-tower-defense-45442",
    "name": "Toilet Tower Defense",
    "family": "simu",
    "rarity": "commune",
    "hp": 105,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 4,
      "name": "Rendement",
      "text": "Soigne 4 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Coffre",
        "cost": 1,
        "power": 13
      },
      {
        "name": "Boost",
        "cost": 2,
        "power": 21,
        "shield": 10
      }
    ],
    "art": {
      "scene": "city",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "helmet",
      "prop": "orb",
      "face": "scared"
    },
    "roblox": {
      "universeId": 4778845442,
      "players": 71120
    },
    "shot": "https://tr.rbxcdn.com/180DAY-aea8c29a54e13da38a9d2637b8e10057/480/270/Image/Png/noFilter"
  },
  {
    "no": "033",
    "id": "throw-food-for-animals-72131",
    "name": "Throw Food For Animals",
    "family": "simu",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Automatisation",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Coffre",
        "cost": 3,
        "power": 25,
        "life": true
      }
    ],
    "art": {
      "scene": "portal",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "hood",
      "prop": "sword",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10766972131,
      "players": 61358
    },
    "shot": "https://tr.rbxcdn.com/180DAY-e8b4deada30535db18163fe79a016492/480/270/Image/Png/noFilter"
  },
  {
    "no": "034",
    "id": "catalog-avatar-creator-75305",
    "name": "Catalog Avatar Creator",
    "family": "creatif",
    "rarity": "commune",
    "hp": 105,
    "tagline": "Ta maison, ton style.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 13,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 13 de bouclier."
    },
    "attacks": [
      {
        "name": "Toit solide",
        "cost": 1,
        "power": 24
      },
      {
        "name": "Clôture",
        "cost": 2,
        "power": 27,
        "pierce": true
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "bunny",
      "prop": "orb",
      "face": "angry"
    },
    "roblox": {
      "universeId": 2711375305,
      "players": 56361
    },
    "shot": "https://tr.rbxcdn.com/180DAY-22c1dc925ae96a79a1b1e242c6b0d0fe/480/270/Image/Png/noFilter"
  },
  {
    "no": "035",
    "id": "half-punch-49360",
    "name": "Half Punch",
    "family": "combat",
    "rarity": "commune",
    "hp": 93,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Lame croisée",
        "cost": 1,
        "power": 15
      },
      {
        "name": "Contre-attaque",
        "cost": 2,
        "power": 22,
        "shield": 9
      }
    ],
    "art": {
      "scene": "temple",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "none",
      "prop": "pizza",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10773149360,
      "players": 52633
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c762e5541b1e7d20d018a04195713929/480/270/Image/Png/noFilter"
  },
  {
    "no": "036",
    "id": "horror-stories-54920",
    "name": "Horror Stories",
    "family": "horreur",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Le bruit vient de ta gauche.",
    "quote": "La lampe ne suffit pas.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Sang-froid",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Sursaut",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Traque",
        "cost": 2,
        "power": 25,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "beanie",
      "prop": "flower",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10774954920,
      "players": 52183
    },
    "shot": "https://tr.rbxcdn.com/180DAY-2dde0360a7797e5d20374a6edf26c3cf/480/270/Image/Png/noFilter"
  },
  {
    "no": "037",
    "id": "the-strongest-battleground-81382",
    "name": "The Strongest Battlegrounds",
    "family": "combat",
    "rarity": "commune",
    "hp": 100,
    "tagline": "La pression monte vite ici.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 12
      },
      {
        "name": "Frappe rapide",
        "cost": 2,
        "power": 22,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "city",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "straw",
      "prop": "coin",
      "face": "angry"
    },
    "roblox": {
      "universeId": 3808081382,
      "players": 50202
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c947df5b221c30672c3591247a8c6495/480/270/Image/Png/noFilter"
  },
  {
    "no": "038",
    "id": "build-an-ai-05075",
    "name": "Build an AI",
    "family": "creatif",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Ici, tout se construit.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Plan de la ville",
        "cost": 1,
        "power": 18,
        "shield": 6
      },
      {
        "name": "Décoration",
        "cost": 3,
        "power": 28,
        "burn": [
          6,
          2
        ]
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "cap",
      "prop": "key",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10776505075,
      "players": 46519
    },
    "shot": "https://tr.rbxcdn.com/180DAY-ebbf9fa6b310c70f44c0b89dfccffd3e/480/270/Image/Png/noFilter"
  },
  {
    "no": "039",
    "id": "berry-avenue-rp-75297",
    "name": "Berry Avenue RP",
    "family": "creatif",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Ta ville, tes règles.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Clôture",
        "cost": 1,
        "power": 20,
        "shield": 9
      },
      {
        "name": "Plan de la ville",
        "cost": 3,
        "power": 24,
        "life": true
      }
    ],
    "art": {
      "scene": "garden",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "party",
      "prop": "key",
      "face": "glow"
    },
    "roblox": {
      "universeId": 3240075297,
      "players": 46263
    },
    "shot": "https://tr.rbxcdn.com/180DAY-08ad7e7e52128a99f9e75b584a8159a7/480/270/Image/Png/noFilter"
  },
  {
    "no": "040",
    "id": "murderers-vs-sheriffs-54364",
    "name": "Murderers VS Sheriffs",
    "family": "combat",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Vise juste avant l'autre.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 6,
      "name": "Acharnement",
      "text": "+6 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Assaut",
        "cost": 1,
        "power": 19
      },
      {
        "name": "Charge",
        "cost": 3,
        "power": 28,
        "pierce": true
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "ears",
      "prop": "none",
      "face": "scared"
    },
    "roblox": {
      "universeId": 7219654364,
      "players": 45253
    },
    "shot": "https://tr.rbxcdn.com/180DAY-72ca132d7d76c81fcce50d8fba46343b/480/270/Image/Png/noFilter"
  },
  {
    "no": "041",
    "id": "grow-wings-33577",
    "name": "Grow Wings!",
    "family": "simu",
    "rarity": "commune",
    "hp": 92,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 10,
        "heal": 5
      },
      {
        "name": "Boost",
        "cost": 2,
        "power": 23,
        "burn": [
          5,
          2
        ]
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "hood",
      "prop": "key",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10775233577,
      "players": 37103
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b2547a1e26e68fa89d131ac3106b9066/480/270/Image/Png/noFilter"
  },
  {
    "no": "042",
    "id": "100-miles-down-the-river-26777",
    "name": "100 Miles Down the River",
    "family": "aventure",
    "rarity": "commune",
    "hp": 105,
    "tagline": "Un saut de plus et tu y es.",
    "quote": "Un saut raté et tout s'arrête.",
    "passive": {
      "key": "armor",
      "value": 3,
      "name": "Agilité",
      "text": "Subit 3 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ascension",
        "cost": 1,
        "power": 20
      },
      {
        "name": "Rebond",
        "cost": 2,
        "power": 28,
        "pierce": true
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#A855F7",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "chef",
      "prop": "rod",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10770526777,
      "players": 36699
    },
    "shot": "https://tr.rbxcdn.com/180DAY-27010dc33a7416263064d08e8c0376e7/480/270/Image/Png/noFilter"
  },
  {
    "no": "043",
    "id": "driving-empire-96104",
    "name": "Driving Empire",
    "family": "creatif",
    "rarity": "commune",
    "hp": 105,
    "tagline": "Un bloc après l'autre.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 10,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 10 de bouclier."
    },
    "attacks": [
      {
        "name": "Mobilier",
        "cost": 1,
        "power": 17,
        "shield": 7
      },
      {
        "name": "Plan de la ville",
        "cost": 3,
        "power": 25,
        "rage": 4
      }
    ],
    "art": {
      "scene": "garden",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "beanie",
      "prop": "sword",
      "face": "happy"
    },
    "roblox": {
      "universeId": 1202096104,
      "players": 26756
    },
    "shot": "https://tr.rbxcdn.com/180DAY-69a62c0602ce44c0ef8b8d945b07c9b1/480/270/Image/Png/noFilter"
  },
  {
    "no": "044",
    "id": "lifetogether-rp-02560",
    "name": "LifeTogether RP",
    "family": "creatif",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Ta maison, ton style.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 12,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 12 de bouclier."
    },
    "attacks": [
      {
        "name": "Clôture",
        "cost": 1,
        "power": 12,
        "shield": 7
      },
      {
        "name": "Toit solide",
        "cost": 3,
        "power": 22,
        "rage": 5
      }
    ],
    "art": {
      "scene": "runway",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "straw",
      "prop": "none",
      "face": "monster"
    },
    "roblox": {
      "universeId": 4839802560,
      "players": 26189
    },
    "shot": "https://tr.rbxcdn.com/180DAY-abf0cfd56a0c2520f2bb7397e2042ce4/480/270/Image/Png/noFilter"
  },
  {
    "no": "045",
    "id": "voxel-wars-16193",
    "name": "Voxel Wars",
    "family": "combat",
    "rarity": "commune",
    "hp": 92,
    "tagline": "Le dernier debout gagne.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 1,
      "name": "Acharnement",
      "text": "+1 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Blocage",
        "cost": 1,
        "power": 11,
        "heal": 4
      },
      {
        "name": "Frappe rapide",
        "cost": 2,
        "power": 18,
        "rage": 4
      }
    ],
    "art": {
      "scene": "portal",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "none",
      "prop": "pet",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10773416193,
      "players": 24605
    },
    "shot": "https://tr.rbxcdn.com/180DAY-d6e17c0ae92619ca325fe7d78d17b28b/480/270/Image/Png/noFilter"
  },
  {
    "no": "046",
    "id": "silent-killer-simulator-53641",
    "name": "Silent Killer Simulator",
    "family": "simu",
    "rarity": "commune",
    "hp": 99,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Mutation",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Boost",
        "cost": 2,
        "power": 21,
        "burn": [
          5,
          2
        ]
      }
    ],
    "art": {
      "scene": "city",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "none",
      "prop": "balloon",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10774753641,
      "players": 23889
    },
    "shot": "https://tr.rbxcdn.com/180DAY-dd6ccccf29260f98d8a52edbbb8b1568/480/270/Image/Png/noFilter"
  },
  {
    "no": "047",
    "id": "huss-valley-27709",
    "name": "Huss Valley",
    "family": "combat",
    "rarity": "commune",
    "hp": 103,
    "tagline": "Vise juste avant l'autre.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Blocage",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Combo",
        "cost": 3,
        "power": 23,
        "life": true
      }
    ],
    "art": {
      "scene": "portal",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "hood",
      "prop": "pet",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10764627709,
      "players": 23355
    },
    "shot": "https://tr.rbxcdn.com/180DAY-72d8a4976409a7fdb6e1f8dbcea8f3d6/480/270/Image/Png/noFilter"
  },
  {
    "no": "048",
    "id": "stay-the-night-33429",
    "name": "Stay the Night",
    "family": "survie",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Cours, il arrive.",
    "quote": "Le dernier round est le plus long.",
    "passive": {
      "key": "shieldStart",
      "value": 13,
      "name": "Abri",
      "text": "Commence le combat avec 13 de bouclier."
    },
    "attacks": [
      {
        "name": "Appel à l'aide",
        "cost": 1,
        "power": 22
      },
      {
        "name": "Barricade",
        "cost": 3,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "none",
      "prop": "pet",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10771533429,
      "players": 23266
    },
    "shot": "https://tr.rbxcdn.com/180DAY-10fd798f867fe3eb8d60d8c82b481536/480/270/Image/Png/noFilter"
  },
  {
    "no": "049",
    "id": "hideout-17307",
    "name": "Hideout",
    "family": "aventure",
    "rarity": "commune",
    "hp": 103,
    "tagline": "Chaque plateforme est un piège.",
    "quote": "Un saut raté et tout s'arrête.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Agilité",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Saut périlleux",
        "cost": 1,
        "power": 19,
        "heal": 5
      },
      {
        "name": "Rebond",
        "cost": 3,
        "power": 27,
        "life": true
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "hood",
      "prop": "key",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10774617307,
      "players": 22029
    },
    "shot": "https://tr.rbxcdn.com/180DAY-e7eb6f7e6df6bb3903b9e5bc2f65d75a/480/270/Image/Png/noFilter"
  },
  {
    "no": "050",
    "id": "block-building-sandbox-04377",
    "name": "Block Building Sandbox",
    "family": "creatif",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Construis, décore, recommence.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 12,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 12 de bouclier."
    },
    "attacks": [
      {
        "name": "Mur de briques",
        "cost": 1,
        "power": 17,
        "heal": 7
      },
      {
        "name": "Décoration",
        "cost": 2,
        "power": 29,
        "pierce": true
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "helmet",
      "prop": "flower",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10776404377,
      "players": 20819
    },
    "shot": "https://tr.rbxcdn.com/180DAY-83721f771c8d9df12dc170305de7de18/480/270/Image/Png/noFilter"
  },
  {
    "no": "051",
    "id": "cross-country-75337",
    "name": "Cross Country",
    "family": "aventure",
    "rarity": "commune",
    "hp": 99,
    "tagline": "Chaque plateforme est un piège.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 3,
      "name": "Agilité",
      "text": "Subit 3 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Plateforme piégée",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Chute contrôlée",
        "cost": 2,
        "power": 22,
        "life": true
      }
    ],
    "art": {
      "scene": "runway",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "cap",
      "prop": "coin",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10777975337,
      "players": 20423
    },
    "shot": "https://tr.rbxcdn.com/180DAY-9fbe30a6f50807523e5e16f467ce74cf/480/270/Image/Png/noFilter"
  },
  {
    "no": "052",
    "id": "lifeguard-sim-49452",
    "name": "Lifeguard Sim",
    "family": "simu",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Les chiffres montent vite.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 8,
      "name": "Rendement",
      "text": "Soigne 8 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 20
      },
      {
        "name": "Coffre",
        "cost": 3,
        "power": 34,
        "pierce": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "chef",
      "prop": "orb",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10776249452,
      "players": 20189
    },
    "shot": "https://tr.rbxcdn.com/180DAY-adc06cc4c4dfa6b2117c269080c51f14/480/270/Image/Png/noFilter"
  },
  {
    "no": "053",
    "id": "speed-keyboard-escape-cand-52943",
    "name": "Speed Keyboard Escape Candy",
    "family": "simu",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Le compteur ne s'arrête jamais.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 15,
        "shield": 8
      },
      {
        "name": "Coffre",
        "cost": 2,
        "power": 27,
        "pierce": true
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "crown",
      "prop": "coin",
      "face": "glow"
    },
    "roblox": {
      "universeId": 9584852943,
      "players": 18525
    },
    "shot": "https://tr.rbxcdn.com/180DAY-9c367a6529b84f4f199fd85dd8ad83bd/480/270/Image/Png/noFilter"
  },
  {
    "no": "054",
    "id": "build-outdoor-houses-39959",
    "name": "Build Outdoor Houses!",
    "family": "simu",
    "rarity": "commune",
    "hp": 103,
    "tagline": "Le compteur ne s'arrête jamais.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Mutation",
        "cost": 1,
        "power": 11
      },
      {
        "name": "Boost",
        "cost": 3,
        "power": 26,
        "shield": 12
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "crown",
      "prop": "coin",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10777339959,
      "players": 18148
    },
    "shot": "https://tr.rbxcdn.com/180DAY-1beedde2c2d418162ab6e1f34ee87f86/480/270/Image/Png/noFilter"
  },
  {
    "no": "055",
    "id": "blade-ball-17887",
    "name": "Blade Ball",
    "family": "combat",
    "rarity": "commune",
    "hp": 99,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 14
      },
      {
        "name": "Contre-attaque",
        "cost": 3,
        "power": 22,
        "life": true
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "bunny",
      "prop": "orb",
      "face": "scared"
    },
    "roblox": {
      "universeId": 4777817887,
      "players": 17870
    },
    "shot": "https://tr.rbxcdn.com/180DAY-be150ba07c74cd57deb31791c2675323/480/270/Image/Png/noFilter"
  },
  {
    "no": "056",
    "id": "block-pvp-86015",
    "name": "Block PVP",
    "family": "combat",
    "rarity": "commune",
    "hp": 92,
    "tagline": "Vise juste avant l'autre.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Frappe rapide",
        "cost": 1,
        "power": 12
      },
      {
        "name": "Combo",
        "cost": 3,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "straw",
      "prop": "balloon",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10777186015,
      "players": 17842
    },
    "shot": "https://tr.rbxcdn.com/180DAY-dcfad15355617ed58448591cd8feeb2d/480/270/Image/Png/noFilter"
  },
  {
    "no": "057",
    "id": "dubai-rp-20049",
    "name": "Dubai RP",
    "family": "creatif",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Un bloc après l'autre.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Toit solide",
        "cost": 1,
        "power": 19
      },
      {
        "name": "Plan de la ville",
        "cost": 3,
        "power": 35,
        "shield": 15
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#A855F7",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "chef",
      "prop": "pet",
      "face": "monster"
    },
    "roblox": {
      "universeId": 6774320049,
      "players": 17763
    },
    "shot": "https://tr.rbxcdn.com/180DAY-03341327d83e98398b0489176228b1fa/480/270/Image/Png/noFilter"
  },
  {
    "no": "058",
    "id": "one-tap-74907",
    "name": "One Tap",
    "family": "combat",
    "rarity": "rare",
    "hp": 100,
    "tagline": "Le dernier debout gagne.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 3,
      "name": "Acharnement",
      "text": "+3 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Lame croisée",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Coup critique",
        "cost": 2,
        "power": 24,
        "shield": 11
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "beanie",
      "prop": "sword",
      "face": "glow"
    },
    "roblox": {
      "universeId": 9294074907,
      "players": 17603
    },
    "shot": "https://tr.rbxcdn.com/180DAY-a3b7486513c2f5f78c14a24efd5d6c35/480/270/Image/Png/noFilter"
  },
  {
    "no": "059",
    "id": "the-forge-49560",
    "name": "The Forge",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Assaut",
        "cost": 2,
        "power": 25,
        "life": true
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "beanie",
      "prop": "key",
      "face": "glow"
    },
    "roblox": {
      "universeId": 7671049560,
      "players": 16337
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7298f5d11270787ef30acfea9a2bbb3b/480/270/Image/Png/noFilter"
  },
  {
    "no": "060",
    "id": "feral-animal-survival-81861",
    "name": "FERAL Animal Survival",
    "family": "simu",
    "rarity": "rare",
    "hp": 99,
    "tagline": "Le compteur ne s'arrête jamais.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Mutation",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Bonus d'xp",
        "cost": 2,
        "power": 22,
        "life": true
      }
    ],
    "art": {
      "scene": "runway",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "ears",
      "prop": "pizza",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10771881861,
      "players": 16088
    },
    "shot": "https://tr.rbxcdn.com/180DAY-9e41de23468fc87d4675a36b427f82d0/480/270/Image/Png/noFilter"
  },
  {
    "no": "061",
    "id": "hypershot-70825",
    "name": "Hypershot",
    "family": "combat",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 3,
      "name": "Acharnement",
      "text": "+3 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 12,
        "shield": 6
      },
      {
        "name": "Lame croisée",
        "cost": 2,
        "power": 22,
        "life": true
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "antennae",
      "prop": "coin",
      "face": "scared"
    },
    "roblox": {
      "universeId": 5995470825,
      "players": 15965
    },
    "shot": "https://tr.rbxcdn.com/180DAY-bf818d5b8232bede0aae4e25b2344154/480/270/Image/Png/noFilter"
  },
  {
    "no": "062",
    "id": "a-dusty-trip-96773",
    "name": "a dusty trip",
    "family": "aventure",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Le parcours ne pardonne pas.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Agilité",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Glissade",
        "cost": 1,
        "power": 17,
        "heal": 5
      },
      {
        "name": "Ascension",
        "cost": 2,
        "power": 29,
        "pierce": true
      }
    ],
    "art": {
      "scene": "garden",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "straw",
      "prop": "orb",
      "face": "grin"
    },
    "roblox": {
      "universeId": 5650396773,
      "players": 15836
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c7bb56c7b813baf35d1a7335ec3e48fd/480/270/Image/Png/noFilter"
  },
  {
    "no": "063",
    "id": "my-avatar-19808",
    "name": "My Avatar!",
    "family": "creatif",
    "rarity": "rare",
    "hp": 99,
    "tagline": "Un bloc après l'autre.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 8,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 8 de bouclier."
    },
    "attacks": [
      {
        "name": "Décoration",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Plan de la ville",
        "cost": 2,
        "power": 27,
        "shield": 11
      }
    ],
    "art": {
      "scene": "temple",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "party",
      "prop": "rod",
      "face": "angry"
    },
    "roblox": {
      "universeId": 7554119808,
      "players": 15532
    },
    "shot": "https://tr.rbxcdn.com/180DAY-2af6661b5320ac42c9a33bb91559dc04/480/270/Image/Png/noFilter"
  },
  {
    "no": "064",
    "id": "cheat-during-the-test-11103",
    "name": "Cheat During The Test",
    "family": "aventure",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Le bout du chemin se mérite.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Agilité",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Chute contrôlée",
        "cost": 1,
        "power": 21
      },
      {
        "name": "Rebond",
        "cost": 3,
        "power": 37,
        "shield": 11
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "none",
      "prop": "pet",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10773311103,
      "players": 15365
    },
    "shot": "https://tr.rbxcdn.com/180DAY-0f9d8921d8414fa59e299f13f24b112b/480/270/Image/Png/noFilter"
  },
  {
    "no": "065",
    "id": "barry-s-prison-run-60039",
    "name": "BARRY'S PRISON RUN!",
    "family": "aventure",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Le bout du chemin se mérite.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Agilité",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Glissade",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Plateforme piégée",
        "cost": 3,
        "power": 29,
        "life": true
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "chef",
      "prop": "sword",
      "face": "happy"
    },
    "roblox": {
      "universeId": 3310460039,
      "players": 15317
    },
    "shot": "https://tr.rbxcdn.com/180DAY-4b0894d8d13e8b3db2a3bba658e29d91/480/270/Image/Png/noFilter"
  },
  {
    "no": "066",
    "id": "mm2-of-the-monsters-08570",
    "name": "MM2 of The Monsters",
    "family": "horreur",
    "rarity": "rare",
    "hp": 108,
    "tagline": "Il connaît le chemin.",
    "quote": "La lampe ne suffit pas.",
    "passive": {
      "key": "armor",
      "value": 3,
      "name": "Sang-froid",
      "text": "Subit 3 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Couloir sombre",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Rire lointain",
        "cost": 2,
        "power": 31,
        "pierce": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "hood",
      "prop": "key",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10764208570,
      "players": 14923
    },
    "shot": "https://tr.rbxcdn.com/180DAY-3ee33d9d30b29607c2b643068519725a/480/270/Image/Png/noFilter"
  },
  {
    "no": "067",
    "id": "slay-or-nay-ai-fashion-jud-71673",
    "name": "Slay or Nay AI Fashion Judges",
    "family": "creatif",
    "rarity": "rare",
    "hp": 111,
    "tagline": "Construis, décore, recommence.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 15,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 15 de bouclier."
    },
    "attacks": [
      {
        "name": "Construction",
        "cost": 1,
        "power": 23
      },
      {
        "name": "Toit solide",
        "cost": 3,
        "power": 37,
        "shield": 15
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "cap",
      "prop": "sword",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10772471673,
      "players": 14737
    },
    "shot": "https://tr.rbxcdn.com/180DAY-d6cc0d3c9d82de222e48f23e41b99605/480/270/Image/Png/noFilter"
  },
  {
    "no": "068",
    "id": "can-you-pass-a-driving-tes-80162",
    "name": "Can You Pass A Driving Test?",
    "family": "simu",
    "rarity": "rare",
    "hp": 111,
    "tagline": "Les chiffres montent vite.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 7,
      "name": "Rendement",
      "text": "Soigne 7 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Coffre",
        "cost": 1,
        "power": 15
      },
      {
        "name": "Click rapide",
        "cost": 3,
        "power": 27,
        "shield": 14
      }
    ],
    "art": {
      "scene": "garden",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "beanie",
      "prop": "bee",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10771680162,
      "players": 14492
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b53f5a98c2d9c1cc9de6e96340200cc0/480/270/Image/Png/noFilter"
  },
  {
    "no": "069",
    "id": "ragdoll-mma-club-22599",
    "name": "Ragdoll MMA Club",
    "family": "combat",
    "rarity": "rare",
    "hp": 98,
    "tagline": "La pression monte vite ici.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 3,
      "name": "Acharnement",
      "text": "+3 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 9,
        "heal": 4
      },
      {
        "name": "Frappe rapide",
        "cost": 2,
        "power": 21,
        "life": true
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "helmet",
      "prop": "none",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10777522599,
      "players": 14001
    },
    "shot": "https://tr.rbxcdn.com/180DAY-d34379a6368655bc7331e0246dd4f148/480/270/Image/Png/noFilter"
  },
  {
    "no": "070",
    "id": "raise-a-baby-family-rp-12978",
    "name": "Raise a Baby Family RP",
    "family": "creatif",
    "rarity": "rare",
    "hp": 102,
    "tagline": "Ta maison, ton style.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 11,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 11 de bouclier."
    },
    "attacks": [
      {
        "name": "Toit solide",
        "cost": 1,
        "power": 13
      },
      {
        "name": "Coup de peinture",
        "cost": 3,
        "power": 30,
        "life": true
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "halo",
      "prop": "none",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10774112978,
      "players": 13968
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7037c27a5a9afd7bd338c29e481631de/480/270/Image/Png/noFilter"
  },
  {
    "no": "071",
    "id": "horror-one-block-95983",
    "name": "Horror One Block",
    "family": "combat",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 2,
      "name": "Acharnement",
      "text": "+2 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Assaut",
        "cost": 1,
        "power": 13,
        "heal": 6
      },
      {
        "name": "Lame croisée",
        "cost": 3,
        "power": 27,
        "life": true
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "cap",
      "prop": "none",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10780095983,
      "players": 13946
    },
    "shot": "https://tr.rbxcdn.com/180DAY-9a7b48456982504ae42abee6bd3367fa/480/270/Image/Png/noFilter"
  },
  {
    "no": "072",
    "id": "animal-hospital-49921",
    "name": "Animal Hospital",
    "family": "simu",
    "rarity": "rare",
    "hp": 111,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 23,
        "heal": 8
      },
      {
        "name": "Coffre",
        "cost": 3,
        "power": 39,
        "pierce": true
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "none",
      "prop": "coin",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10148749921,
      "players": 13930
    },
    "shot": "https://tr.rbxcdn.com/180DAY-db27bdc698b088f2d8352327f7dc64f6/480/270/Image/Png/noFilter"
  },
  {
    "no": "073",
    "id": "fatal-baboons-17110",
    "name": "Fatal Baboons",
    "family": "survie",
    "rarity": "rare",
    "hp": 99,
    "tagline": "Le refuge est loin.",
    "quote": "Survivre, c'est déjà gagner.",
    "passive": {
      "key": "shieldStart",
      "value": 10,
      "name": "Abri",
      "text": "Commence le combat avec 10 de bouclier."
    },
    "attacks": [
      {
        "name": "Dernier souffle",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Abri de fortune",
        "cost": 2,
        "power": 30,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "ears",
      "prop": "flower",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10733617110,
      "players": 13530
    },
    "shot": "https://tr.rbxcdn.com/180DAY-23e824370eee27fd096b2a225f0ff6a7/480/270/Image/Png/noFilter"
  },
  {
    "no": "074",
    "id": "dreamville-rp-00398",
    "name": "Dreamville RP",
    "family": "creatif",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Ta ville, tes règles.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Toit solide",
        "cost": 1,
        "power": 15,
        "heal": 6
      },
      {
        "name": "Mobilier",
        "cost": 2,
        "power": 26,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "bunny",
      "prop": "orb",
      "face": "grin"
    },
    "roblox": {
      "universeId": 6521100398,
      "players": 13522
    },
    "shot": "https://tr.rbxcdn.com/180DAY-72c824e98f4747692fbe91e57d6bfb67/480/270/Image/Png/noFilter"
  },
  {
    "no": "075",
    "id": "mouse-20234",
    "name": "MOUSE",
    "family": "horreur",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Il connaît le chemin.",
    "quote": "Il te suit depuis le début.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Sang-froid",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Sursaut",
        "cost": 1,
        "power": 13
      },
      {
        "name": "Couloir sombre",
        "cost": 2,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "crown",
      "prop": "balloon",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10769420234,
      "players": 13355
    },
    "shot": "https://tr.rbxcdn.com/180DAY-fa3ffe65700f516bc00bff425ba6111c/480/270/Image/Png/noFilter"
  },
  {
    "no": "076",
    "id": "tower-defense-simulator-84616",
    "name": "Tower Defense Simulator",
    "family": "simu",
    "rarity": "rare",
    "hp": 99,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 4,
      "name": "Rendement",
      "text": "Soigne 4 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Boost",
        "cost": 1,
        "power": 17
      },
      {
        "name": "Click rapide",
        "cost": 2,
        "power": 27,
        "shield": 9
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "cap",
      "prop": "none",
      "face": "happy"
    },
    "roblox": {
      "universeId": 1176784616,
      "players": 13165
    },
    "shot": "https://tr.rbxcdn.com/180DAY-99dce55d454aeb913492a730bf974eea/480/270/Image/Png/noFilter"
  },
  {
    "no": "077",
    "id": "farm-egg-evolution-40283",
    "name": "Farm Egg Evolution",
    "family": "simu",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 17,
        "shield": 7
      },
      {
        "name": "Récolte",
        "cost": 2,
        "power": 27,
        "shield": 9
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "bunny",
      "prop": "orb",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10767440283,
      "players": 12984
    },
    "shot": "https://tr.rbxcdn.com/180DAY-5d3405fe06733f6778f3d7768ade8c9b/480/270/Image/Png/noFilter"
  },
  {
    "no": "078",
    "id": "be-a-sniper-16779",
    "name": "Be a Sniper!",
    "family": "combat",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Vise juste avant l'autre.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Frappe rapide",
        "cost": 1,
        "power": 18,
        "shield": 8
      },
      {
        "name": "Lame croisée",
        "cost": 3,
        "power": 28,
        "shield": 10
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "party",
      "prop": "sword",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10776916779,
      "players": 12720
    },
    "shot": "https://tr.rbxcdn.com/180DAY-9167ff04b78a0eb30e0fa00e4d2f818f/480/270/Image/Png/noFilter"
  },
  {
    "no": "079",
    "id": "100-days-at-sea-77564",
    "name": "100 Days at Sea",
    "family": "aventure",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Chaque plateforme est un piège.",
    "quote": "Un saut raté et tout s'arrête.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Agilité",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Glissade",
        "cost": 1,
        "power": 17
      },
      {
        "name": "Rebond",
        "cost": 2,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "ears",
      "prop": "pet",
      "face": "monster"
    },
    "roblox": {
      "universeId": 9167377564,
      "players": 12668
    },
    "shot": "https://tr.rbxcdn.com/180DAY-59561ce01bc1ebaffa01b7739feca185/480/270/Image/Png/noFilter"
  },
  {
    "no": "080",
    "id": "in-this-world-25421",
    "name": "In This World",
    "family": "aventure",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Le parcours ne pardonne pas.",
    "quote": "Un saut raté et tout s'arrête.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Agilité",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ligne d'arrivée",
        "cost": 1,
        "power": 18,
        "heal": 6
      },
      {
        "name": "Glissade",
        "cost": 3,
        "power": 26,
        "rage": 4
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "none",
      "prop": "flower",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10774725421,
      "players": 12494
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b5ad54b2438b18c4bcce1c2fb8fb0047/480/270/Image/Png/noFilter"
  },
  {
    "no": "081",
    "id": "gacha-online-rp-26622",
    "name": "Gacha Online RP",
    "family": "creatif",
    "rarity": "rare",
    "hp": 99,
    "tagline": "Ta maison, ton style.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 9,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 9 de bouclier."
    },
    "attacks": [
      {
        "name": "Plan de la ville",
        "cost": 1,
        "power": 16,
        "shield": 8
      },
      {
        "name": "Construction",
        "cost": 2,
        "power": 28,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "lab",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "none",
      "prop": "pet",
      "face": "happy"
    },
    "roblox": {
      "universeId": 1852226622,
      "players": 12308
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7504ff35c498d0fe27e48d629ef79906/480/270/Image/Png/noFilter"
  },
  {
    "no": "082",
    "id": "build-a-boat-for-treasure-51291",
    "name": "Build A Boat For Treasure",
    "family": "creatif",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Ta maison, ton style.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 11,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 11 de bouclier."
    },
    "attacks": [
      {
        "name": "Mur de briques",
        "cost": 1,
        "power": 21,
        "heal": 6
      },
      {
        "name": "Construction",
        "cost": 3,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "crown",
      "prop": "balloon",
      "face": "glow"
    },
    "roblox": {
      "universeId": 210851291,
      "players": 12197
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b83341c8eb8ca0288d8757b7a84d6683/480/270/Image/Png/noFilter"
  },
  {
    "no": "083",
    "id": "build-your-pixel-world-20406",
    "name": "Build Your Pixel World!",
    "family": "creatif",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Ta maison, ton style.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 12,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 12 de bouclier."
    },
    "attacks": [
      {
        "name": "Construction",
        "cost": 1,
        "power": 23
      },
      {
        "name": "Toit solide",
        "cost": 3,
        "power": 37,
        "shield": 12
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "helmet",
      "prop": "sword",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10107420406,
      "players": 12197
    },
    "shot": "https://tr.rbxcdn.com/180DAY-8b8bb13ccbb94c86642d187f1175208f/480/270/Image/Png/noFilter"
  },
  {
    "no": "084",
    "id": "catalog-avatar-runway-76236",
    "name": "Catalog Avatar Runway",
    "family": "creatif",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Ta ville, tes règles.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Plan de la ville",
        "cost": 1,
        "power": 23
      },
      {
        "name": "Toit solide",
        "cost": 3,
        "power": 34,
        "burn": [
          5,
          2
        ]
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "chef",
      "prop": "rod",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10222476236,
      "players": 12086
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b9d1a2a28ccec3210360abfe345f6232/480/270/Image/Png/noFilter"
  },
  {
    "no": "085",
    "id": "my-cookie-factory-09529",
    "name": "My Cookie Factory",
    "family": "simu",
    "rarity": "rare",
    "hp": 105,
    "tagline": "Les chiffres montent vite.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Automatisation",
        "cost": 1,
        "power": 19
      },
      {
        "name": "Click rapide",
        "cost": 3,
        "power": 25,
        "life": true
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "halo",
      "prop": "sword",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10435409529,
      "players": 12012
    },
    "shot": "https://tr.rbxcdn.com/180DAY-8254af2ccedaadd7a7ad57d5798e0cb0/480/270/Image/Png/noFilter"
  },
  {
    "no": "086",
    "id": "jupiter-incident-2011-50266",
    "name": "Jupiter Incident: 2011",
    "family": "survie",
    "rarity": "rare",
    "hp": 103,
    "tagline": "Un abri, et tu survis.",
    "quote": "Le danger ne dort jamais.",
    "passive": {
      "key": "shieldStart",
      "value": 9,
      "name": "Abri",
      "text": "Commence le combat avec 9 de bouclier."
    },
    "attacks": [
      {
        "name": "Signal de détresse",
        "cost": 1,
        "power": 22
      },
      {
        "name": "Barricade",
        "cost": 3,
        "power": 30,
        "life": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "halo",
      "prop": "pizza",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10778750266,
      "players": 10960
    },
    "shot": "https://tr.rbxcdn.com/180DAY-10a3587e616132bf492bfc2e97bcb90b/480/270/Image/Png/noFilter"
  },
  {
    "no": "087",
    "id": "tap-simulator-reborn-95169",
    "name": "Tap Simulator REBORN",
    "family": "simu",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Une récolte, un empire.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 7,
      "name": "Rendement",
      "text": "Soigne 7 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Coffre",
        "cost": 1,
        "power": 19,
        "heal": 4
      },
      {
        "name": "Achat en gros",
        "cost": 2,
        "power": 24,
        "life": true
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "straw",
      "prop": "key",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10629695169,
      "players": 10851
    },
    "shot": "https://tr.rbxcdn.com/180DAY-891c6d14c8b630ca1ea9c976e7781f16/480/270/Image/Png/noFilter"
  },
  {
    "no": "088",
    "id": "newsmith-rp-53711",
    "name": "NewSmith RP",
    "family": "creatif",
    "rarity": "epique",
    "hp": 110,
    "tagline": "Construis, décore, recommence.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 12,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 12 de bouclier."
    },
    "attacks": [
      {
        "name": "Coup de peinture",
        "cost": 1,
        "power": 23,
        "shield": 7
      },
      {
        "name": "Plan de la ville",
        "cost": 3,
        "power": 36,
        "rage": 3
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "none",
      "prop": "sword",
      "face": "glow"
    },
    "roblox": {
      "universeId": 5720553711,
      "players": 10660
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7873ec68b090058e95c153d563afb209/480/270/Image/Png/noFilter"
  },
  {
    "no": "089",
    "id": "dont-splash-21858",
    "name": "DONT SPLASH",
    "family": "horreur",
    "rarity": "epique",
    "hp": 117,
    "tagline": "Le bruit vient de ta gauche.",
    "quote": "La lampe ne suffit pas.",
    "passive": {
      "key": "armor",
      "value": 5,
      "name": "Sang-froid",
      "text": "Subit 5 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Cri dans le noir",
        "cost": 1,
        "power": 24
      },
      {
        "name": "Porte claquée",
        "cost": 2,
        "power": 31,
        "pierce": true
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "straw",
      "prop": "pet",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10771421858,
      "players": 9910
    },
    "shot": "https://tr.rbxcdn.com/180DAY-0689ccb932043bd8b4456ed1a7eb5d53/480/270/Image/Png/noFilter"
  },
  {
    "no": "090",
    "id": "survive-your-ideas-71316",
    "name": "Survive Your Ideas",
    "family": "survie",
    "rarity": "epique",
    "hp": 112,
    "tagline": "Cours, il arrive.",
    "quote": "Le dernier round est le plus long.",
    "passive": {
      "key": "shieldStart",
      "value": 13,
      "name": "Abri",
      "text": "Commence le combat avec 13 de bouclier."
    },
    "attacks": [
      {
        "name": "Ration",
        "cost": 1,
        "power": 25
      },
      {
        "name": "Signal de détresse",
        "cost": 3,
        "power": 35,
        "rage": 4
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "none",
      "prop": "rod",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10769671316,
      "players": 9898
    },
    "shot": "https://tr.rbxcdn.com/180DAY-fc014bef2f271f5c034e8aedb76b328a/480/270/Image/Png/noFilter"
  },
  {
    "no": "091",
    "id": "fight-in-a-town-09580",
    "name": "fight in a town",
    "family": "combat",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Frappe rapide",
        "cost": 1,
        "power": 19,
        "heal": 6
      },
      {
        "name": "Blocage",
        "cost": 3,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "bunny",
      "prop": "orb",
      "face": "monster"
    },
    "roblox": {
      "universeId": 3347009580,
      "players": 9878
    },
    "shot": "https://tr.rbxcdn.com/180DAY-37075b4454bda93a55f6f8cb1de1394c/480/270/Image/Png/noFilter"
  },
  {
    "no": "092",
    "id": "cameraman-tower-defense-36904",
    "name": "Cameraman Tower Defense",
    "family": "simu",
    "rarity": "epique",
    "hp": 118,
    "tagline": "Les chiffres montent vite.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 9,
      "name": "Rendement",
      "text": "Soigne 9 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Récolte",
        "cost": 1,
        "power": 30
      },
      {
        "name": "Achat en gros",
        "cost": 3,
        "power": 37,
        "pierce": true
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "hood",
      "prop": "key",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10762636904,
      "players": 9594
    },
    "shot": "https://tr.rbxcdn.com/180DAY-5b68ca8fc38d2046d3bfec4be722c7c6/480/270/Image/Png/noFilter"
  },
  {
    "no": "093",
    "id": "san-diego-roleplay-61734",
    "name": "San Diego Roleplay",
    "family": "creatif",
    "rarity": "epique",
    "hp": 118,
    "tagline": "Ta maison, ton style.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Mobilier",
        "cost": 1,
        "power": 20
      },
      {
        "name": "Plan de la ville",
        "cost": 3,
        "power": 41,
        "shield": 13
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "hood",
      "prop": "none",
      "face": "angry"
    },
    "roblox": {
      "universeId": 9855761734,
      "players": 9167
    },
    "shot": "https://tr.rbxcdn.com/180DAY-9e6ea62175f104ff85ac9fb07e52131c/480/270/Image/Png/noFilter"
  },
  {
    "no": "094",
    "id": "troll-grab-tower-73483",
    "name": "Troll Grab Tower",
    "family": "simu",
    "rarity": "epique",
    "hp": 105,
    "tagline": "Les chiffres montent vite.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Mutation",
        "cost": 1,
        "power": 18,
        "shield": 7
      },
      {
        "name": "Automatisation",
        "cost": 3,
        "power": 27,
        "life": true
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "none",
      "prop": "orb",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10766373483,
      "players": 9026
    },
    "shot": "https://tr.rbxcdn.com/180DAY-61ba51fef7e1994c8b548e7a254d75bd/480/270/Image/Png/noFilter"
  },
  {
    "no": "095",
    "id": "killstreak-19404",
    "name": "KILLSTREAK",
    "family": "combat",
    "rarity": "epique",
    "hp": 112,
    "tagline": "La pression monte vite ici.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Coup critique",
        "cost": 1,
        "power": 20,
        "shield": 6
      },
      {
        "name": "Combo",
        "cost": 3,
        "power": 28,
        "rage": 4
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "helmet",
      "prop": "orb",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10112019404,
      "players": 8968
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c7483c7bc6d676bdc7c1e001867a5510/480/270/Image/Png/noFilter"
  },
  {
    "no": "096",
    "id": "knife-duels-02068",
    "name": "KNIFE DUELS",
    "family": "combat",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 15,
        "shield": 5
      },
      {
        "name": "Coup critique",
        "cost": 2,
        "power": 23,
        "rage": 3
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "party",
      "prop": "balloon",
      "face": "glow"
    },
    "roblox": {
      "universeId": 9641502068,
      "players": 8930
    },
    "shot": "https://tr.rbxcdn.com/180DAY-f91a9544a56c6a9b3934486da995d5b8/480/270/Image/Png/noFilter"
  },
  {
    "no": "097",
    "id": "war-tycoon-14825",
    "name": "War Tycoon",
    "family": "simu",
    "rarity": "epique",
    "hp": 118,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 7,
      "name": "Rendement",
      "text": "Soigne 7 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Click rapide",
        "cost": 1,
        "power": 22
      },
      {
        "name": "Boost",
        "cost": 3,
        "power": 44,
        "pierce": true
      }
    ],
    "art": {
      "scene": "temple",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "antennae",
      "prop": "pet",
      "face": "grin"
    },
    "roblox": {
      "universeId": 1526814825,
      "players": 8599
    },
    "shot": "https://tr.rbxcdn.com/180DAY-1fc355fe3756f187df9d728285813151/480/270/Image/Png/noFilter"
  },
  {
    "no": "098",
    "id": "deagle-arena-03337",
    "name": "Deagle Arena",
    "family": "combat",
    "rarity": "epique",
    "hp": 108,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Charge",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Frappe rapide",
        "cost": 3,
        "power": 27,
        "life": true
      }
    ],
    "art": {
      "scene": "city",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "beanie",
      "prop": "pizza",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10057403337,
      "players": 8507
    },
    "shot": "https://tr.rbxcdn.com/180DAY-f06c6314b3b7edc8219c857654e8f2de/480/270/Image/Png/noFilter"
  },
  {
    "no": "099",
    "id": "metro-life-city-rp-38978",
    "name": "Metro Life City RP",
    "family": "creatif",
    "rarity": "epique",
    "hp": 111,
    "tagline": "Un bloc après l'autre.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 13,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 13 de bouclier."
    },
    "attacks": [
      {
        "name": "Toit solide",
        "cost": 1,
        "power": 25,
        "heal": 4
      },
      {
        "name": "Clôture",
        "cost": 3,
        "power": 39,
        "shield": 11
      }
    ],
    "art": {
      "scene": "garden",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "straw",
      "prop": "flower",
      "face": "happy"
    },
    "roblox": {
      "universeId": 4540138978,
      "players": 8123
    },
    "shot": "https://tr.rbxcdn.com/180DAY-503f0beeca297f754a17b446bea3875e/480/270/Image/Png/noFilter"
  },
  {
    "no": "100",
    "id": "gym-star-simulator-67640",
    "name": "Gym Star Simulator",
    "family": "simu",
    "rarity": "epique",
    "hp": 105,
    "tagline": "Les chiffres montent vite.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Mutation",
        "cost": 1,
        "power": 19
      },
      {
        "name": "Coffre",
        "cost": 3,
        "power": 32,
        "life": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "hood",
      "prop": "pet",
      "face": "chill"
    },
    "roblox": {
      "universeId": 6443367640,
      "players": 8100
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b3ddca833d62ea3389a5362a6bd93e29/480/270/Image/Png/noFilter"
  },
  {
    "no": "101",
    "id": "my-gun-store-05468",
    "name": "My Gun Store",
    "family": "combat",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 3,
      "name": "Acharnement",
      "text": "+3 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Coup critique",
        "cost": 1,
        "power": 13
      },
      {
        "name": "Lame croisée",
        "cost": 2,
        "power": 23,
        "life": true
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F43F5E",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "crown",
      "prop": "orb",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10772605468,
      "players": 8049
    },
    "shot": "https://tr.rbxcdn.com/180DAY-5183318d60e15492963bf136b37e5a18/480/270/Image/Png/noFilter"
  },
  {
    "no": "102",
    "id": "lifesteal-pvp-63602",
    "name": "LifeSteal PVP!",
    "family": "combat",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Blocage",
        "cost": 1,
        "power": 16,
        "shield": 7
      },
      {
        "name": "Coup critique",
        "cost": 2,
        "power": 28,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "bunny",
      "prop": "key",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10779163602,
      "players": 8040
    },
    "shot": "https://tr.rbxcdn.com/180DAY-cff35f226476ef5c3a20d1771065fcdf/480/270/Image/Png/noFilter"
  },
  {
    "no": "103",
    "id": "fake-sick-41519",
    "name": "Fake Sick!",
    "family": "survie",
    "rarity": "epique",
    "hp": 114,
    "tagline": "Le refuge est loin.",
    "quote": "Survivre, c'est déjà gagner.",
    "passive": {
      "key": "shieldStart",
      "value": 10,
      "name": "Abri",
      "text": "Commence le combat avec 10 de bouclier."
    },
    "attacks": [
      {
        "name": "Abri de fortune",
        "cost": 1,
        "power": 23
      },
      {
        "name": "Ration",
        "cost": 3,
        "power": 33,
        "rage": 5
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "bunny",
      "prop": "coin",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10773741519,
      "players": 7969
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7aea5f1f81cfa1900e51e134cadf4f3a/480/270/Image/Png/noFilter"
  },
  {
    "no": "104",
    "id": "realistic-climbing-game-87375",
    "name": "Realistic Climbing Game",
    "family": "aventure",
    "rarity": "epique",
    "hp": 118,
    "tagline": "Le parcours ne pardonne pas.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 6,
      "name": "Agilité",
      "text": "Subit 6 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Saut périlleux",
        "cost": 1,
        "power": 21
      },
      {
        "name": "Glissade",
        "cost": 3,
        "power": 32,
        "burn": [
          6,
          2
        ]
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "none",
      "prop": "orb",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10774087375,
      "players": 7887
    },
    "shot": "https://tr.rbxcdn.com/180DAY-27f00d6ef0ba64e7472b2863007a236c/480/270/Image/Png/noFilter"
  },
  {
    "no": "105",
    "id": "pixel-arena-24512",
    "name": "Pixel Arena",
    "family": "combat",
    "rarity": "epique",
    "hp": 118,
    "tagline": "La pression monte vite ici.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 6,
      "name": "Acharnement",
      "text": "+6 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Blocage",
        "cost": 1,
        "power": 22,
        "heal": 7
      },
      {
        "name": "Charge",
        "cost": 3,
        "power": 30,
        "pierce": true
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "hood",
      "prop": "pizza",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10769024512,
      "players": 7631
    },
    "shot": "https://tr.rbxcdn.com/180DAY-84e9bf23c9e86340a16eb3222ec5076b/480/270/Image/Png/noFilter"
  },
  {
    "no": "106",
    "id": "southern-mudding-offroadin-55347",
    "name": "Southern Mudding OffRoading",
    "family": "simu",
    "rarity": "epique",
    "hp": 106,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 4,
      "name": "Rendement",
      "text": "Soigne 4 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Automatisation",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Récolte",
        "cost": 2,
        "power": 29,
        "shield": 10
      }
    ],
    "art": {
      "scene": "lab",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "cap",
      "prop": "coin",
      "face": "glow"
    },
    "roblox": {
      "universeId": 8719555347,
      "players": 7572
    },
    "shot": "https://tr.rbxcdn.com/180DAY-5d51563c348de1a6f444f584d8447bf8/480/270/Image/Png/noFilter"
  },
  {
    "no": "107",
    "id": "ragdoll-city-85000",
    "name": "Ragdoll City",
    "family": "creatif",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Ici, tout se construit.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 15,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 15 de bouclier."
    },
    "attacks": [
      {
        "name": "Construction",
        "cost": 1,
        "power": 26,
        "shield": 8
      },
      {
        "name": "Plan de la ville",
        "cost": 2,
        "power": 34,
        "shield": 9
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "ears",
      "prop": "coin",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10773785000,
      "players": 7538
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7caac5ac74c5169a837e55d0de8aab8c/480/270/Image/Png/noFilter"
  },
  {
    "no": "108",
    "id": "kitten-game-22433",
    "name": "Kitten Game",
    "family": "simu",
    "rarity": "legendaire",
    "hp": 119,
    "tagline": "Les chiffres montent vite.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 9,
      "name": "Rendement",
      "text": "Soigne 9 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Mutation",
        "cost": 1,
        "power": 21,
        "shield": 7
      },
      {
        "name": "Click rapide",
        "cost": 3,
        "power": 38,
        "shield": 12
      }
    ],
    "art": {
      "scene": "runway",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "beanie",
      "prop": "balloon",
      "face": "monster"
    },
    "roblox": {
      "universeId": 4689722433,
      "players": 7063
    },
    "shot": "https://tr.rbxcdn.com/180DAY-eed00cb9a1ced8b18b3f16d6429057c5/480/270/Image/Png/noFilter"
  },
  {
    "no": "109",
    "id": "greenville-rp-63894",
    "name": "Greenville RP",
    "family": "creatif",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Un bloc après l'autre.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 8,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 8 de bouclier."
    },
    "attacks": [
      {
        "name": "Décoration",
        "cost": 1,
        "power": 18,
        "heal": 3
      },
      {
        "name": "Construction",
        "cost": 2,
        "power": 33,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "straw",
      "prop": "sword",
      "face": "angry"
    },
    "roblox": {
      "universeId": 371263894,
      "players": 7027
    },
    "shot": "https://tr.rbxcdn.com/180DAY-bb467e7dfe1701017690c2a9684b6772/480/270/Image/Png/noFilter"
  },
  {
    "no": "110",
    "id": "realistic-ragdoll-mma-10800",
    "name": "Realistic Ragdoll MMA",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 111,
    "tagline": "Le dernier debout gagne.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 6,
      "name": "Acharnement",
      "text": "+6 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 21
      },
      {
        "name": "Coup critique",
        "cost": 3,
        "power": 37,
        "rage": 4
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "none",
      "prop": "orb",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10774810800,
      "players": 6994
    },
    "shot": "https://tr.rbxcdn.com/180DAY-e7194fe53e88bbaf6dab58d86c5010f5/480/270/Image/Png/noFilter"
  },
  {
    "no": "111",
    "id": "fist-fight-arena-11355",
    "name": "Fist Fight Arena",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 111,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Coup critique",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Contre-attaque",
        "cost": 2,
        "power": 30,
        "shield": 8
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "beanie",
      "prop": "balloon",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10770911355,
      "players": 6987
    },
    "shot": "https://tr.rbxcdn.com/180DAY-147cfc2f1a74b765747a46575b29719b/480/270/Image/Png/noFilter"
  },
  {
    "no": "112",
    "id": "button-battles-11717",
    "name": "Button Battles",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 111,
    "tagline": "Un seul tour peut tout changer.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 6,
      "name": "Acharnement",
      "text": "+6 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Charge",
        "cost": 1,
        "power": 25,
        "heal": 4
      },
      {
        "name": "Lame croisée",
        "cost": 2,
        "power": 32,
        "pierce": true
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "ears",
      "prop": "balloon",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10771111717,
      "players": 6955
    },
    "shot": "https://tr.rbxcdn.com/180DAY-1c7dd834bd85f323ff6e32a94eb1f294/480/270/Image/Png/noFilter"
  },
  {
    "no": "113",
    "id": "jutsu-evolution-42575",
    "name": "Jutsu Evolution",
    "family": "simu",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Une récolte, un empire.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Bonus d'xp",
        "cost": 1,
        "power": 14,
        "shield": 4
      },
      {
        "name": "Achat en gros",
        "cost": 2,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "ears",
      "prop": "pizza",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10772942575,
      "players": 6947
    },
    "shot": "https://tr.rbxcdn.com/180DAY-08c55d27bd8cd82e046a2fa3ea79b955/480/270/Image/Png/noFilter"
  },
  {
    "no": "114",
    "id": "fatal-apes-19861",
    "name": "Fatal Apes",
    "family": "survie",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Tiens bon quand tout tombe.",
    "quote": "Le dernier round est le plus long.",
    "passive": {
      "key": "shieldStart",
      "value": 12,
      "name": "Abri",
      "text": "Commence le combat avec 12 de bouclier."
    },
    "attacks": [
      {
        "name": "Dernier souffle",
        "cost": 1,
        "power": 19,
        "shield": 6
      },
      {
        "name": "Signal de détresse",
        "cost": 3,
        "power": 35,
        "life": true
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "beanie",
      "prop": "coin",
      "face": "scared"
    },
    "roblox": {
      "universeId": 5283219861,
      "players": 6814
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7512d06eece8d9764740f875e5d9bb4a/480/270/Image/Png/noFilter"
  },
  {
    "no": "115",
    "id": "ability-arena-42274",
    "name": "Ability Arena",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 111,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Frappe rapide",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Lame croisée",
        "cost": 3,
        "power": 39,
        "rage": 4
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "halo",
      "prop": "none",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10230942274,
      "players": 6784
    },
    "shot": "https://tr.rbxcdn.com/180DAY-dbe5b94c06e3201c9cb6563d958ee7dd/480/270/Image/Png/noFilter"
  },
  {
    "no": "116",
    "id": "escape-running-head-30359",
    "name": "Escape Running Head",
    "family": "aventure",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Chaque plateforme est un piège.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 5,
      "name": "Agilité",
      "text": "Subit 5 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Rebond",
        "cost": 1,
        "power": 19,
        "heal": 6
      },
      {
        "name": "Course en avant",
        "cost": 3,
        "power": 32,
        "life": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "crown",
      "prop": "flower",
      "face": "scared"
    },
    "roblox": {
      "universeId": 2274830359,
      "players": 6613
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b48b3f65884958eed40fe91b38ead319/480/270/Image/Png/noFilter"
  },
  {
    "no": "117",
    "id": "destroy-scp-monsters-94844",
    "name": "Destroy SCP Monsters",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Le dernier debout gagne.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Coup critique",
        "cost": 1,
        "power": 19
      },
      {
        "name": "Assaut",
        "cost": 2,
        "power": 30,
        "shield": 9
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "party",
      "prop": "orb",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10775594844,
      "players": 6468
    },
    "shot": "https://tr.rbxcdn.com/180DAY-5a8dd9df593ea847ed7a2ec55388f170/480/270/Image/Png/noFilter"
  },
  {
    "no": "118",
    "id": "survive-the-apocalypse-70654",
    "name": "Survive the Apocalypse",
    "family": "survie",
    "rarity": "legendaire",
    "hp": 120,
    "tagline": "Cours, il arrive.",
    "quote": "Le dernier round est le plus long.",
    "passive": {
      "key": "shieldStart",
      "value": 13,
      "name": "Abri",
      "text": "Commence le combat avec 13 de bouclier."
    },
    "attacks": [
      {
        "name": "Ration",
        "cost": 1,
        "power": 29
      },
      {
        "name": "Abri de fortune",
        "cost": 3,
        "power": 45,
        "burn": [
          4,
          2
        ]
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#0EA5E9",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "hood",
      "prop": "flower",
      "face": "glow"
    },
    "roblox": {
      "universeId": 9098570654,
      "players": 6412
    },
    "shot": "https://tr.rbxcdn.com/180DAY-2a3547be02224b0e81154fb1e3bc465d/480/270/Image/Png/noFilter"
  },
  {
    "no": "119",
    "id": "unseen-liminality-72266",
    "name": "Unseen Liminality",
    "family": "horreur",
    "rarity": "legendaire",
    "hp": 121,
    "tagline": "Le bruit vient de ta gauche.",
    "quote": "La lampe ne suffit pas.",
    "passive": {
      "key": "armor",
      "value": 6,
      "name": "Sang-froid",
      "text": "Subit 6 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Cri dans le noir",
        "cost": 1,
        "power": 25
      },
      {
        "name": "Sursaut",
        "cost": 3,
        "power": 36,
        "rage": 3
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "halo",
      "prop": "none",
      "face": "grin"
    },
    "roblox": {
      "universeId": 9885372266,
      "players": 6224
    },
    "shot": "https://tr.rbxcdn.com/180DAY-e03f0d65e44b88e5f37d01ed12d0da6f/480/270/Image/Png/noFilter"
  },
  {
    "no": "120",
    "id": "phonk-edit-tower-52245",
    "name": "Phonk Edit Tower",
    "family": "aventure",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Un saut de plus et tu y es.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 5,
      "name": "Agilité",
      "text": "Subit 5 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Rebond",
        "cost": 1,
        "power": 26,
        "shield": 6
      },
      {
        "name": "Chute contrôlée",
        "cost": 3,
        "power": 42,
        "burn": [
          4,
          2
        ]
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "beanie",
      "prop": "rod",
      "face": "chill"
    },
    "roblox": {
      "universeId": 9296252245,
      "players": 6223
    },
    "shot": "https://tr.rbxcdn.com/180DAY-6301f83660409b3409cbb074f88ca3d8/480/270/Image/Png/noFilter"
  },
  {
    "no": "121",
    "id": "climb-scary-santa-tower-69215",
    "name": "Climb Scary Santa Tower",
    "family": "horreur",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "Le bruit vient de ta gauche.",
    "quote": "Il te suit depuis le début.",
    "passive": {
      "key": "armor",
      "value": 6,
      "name": "Sang-froid",
      "text": "Subit 6 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Cri dans le noir",
        "cost": 1,
        "power": 23
      },
      {
        "name": "Sursaut",
        "cost": 3,
        "power": 37,
        "rage": 5
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "halo",
      "prop": "bee",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10776969215,
      "players": 6129
    },
    "shot": "https://tr.rbxcdn.com/180DAY-a871b64e185686eb961ed2da9594222d/480/270/Image/Png/noFilter"
  },
  {
    "no": "122",
    "id": "anime-ability-arena-36326",
    "name": "Anime Ability Arena",
    "family": "combat",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "La pression monte vite ici.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Assaut",
        "cost": 1,
        "power": 18,
        "heal": 5
      },
      {
        "name": "Combo",
        "cost": 3,
        "power": 32,
        "life": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "none",
      "prop": "balloon",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10399136326,
      "players": 6105
    },
    "shot": "https://tr.rbxcdn.com/180DAY-96a8c5109162b595d19d550c69f6aaf1/480/270/Image/Png/noFilter"
  },
  {
    "no": "123",
    "id": "would-you-rather-boys-97448",
    "name": "Would You Rather: Boys",
    "family": "creatif",
    "rarity": "mythique",
    "hp": 128,
    "tagline": "Un bloc après l'autre.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 16,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 16 de bouclier."
    },
    "attacks": [
      {
        "name": "Plan de la ville",
        "cost": 1,
        "power": 36
      },
      {
        "name": "Mur de briques",
        "cost": 3,
        "power": 50,
        "pierce": true
      }
    ],
    "art": {
      "scene": "portal",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "ears",
      "prop": "coin",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10127797448,
      "players": 6047
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c50a68634e19eaf664dbb4a3ffee2d2e/480/270/Image/Png/noFilter"
  },
  {
    "no": "124",
    "id": "toilet-world-roleplay-2-44096",
    "name": "Toilet World Roleplay 2",
    "family": "creatif",
    "rarity": "mythique",
    "hp": 117,
    "tagline": "Ta ville, tes règles.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 14,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 14 de bouclier."
    },
    "attacks": [
      {
        "name": "Mobilier",
        "cost": 1,
        "power": 23,
        "heal": 6
      },
      {
        "name": "Plan de la ville",
        "cost": 3,
        "power": 38,
        "life": true
      }
    ],
    "art": {
      "scene": "city",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "halo",
      "prop": "pizza",
      "face": "grin"
    },
    "roblox": {
      "universeId": 7274244096,
      "players": 5934
    },
    "shot": "https://tr.rbxcdn.com/180DAY-46d58f6df7ef86d6e6e735e7cdfe8760/480/270/Image/Png/noFilter"
  },
  {
    "no": "125",
    "id": "team-school-breakout-84948",
    "name": "Team School Breakout!",
    "family": "aventure",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "Le parcours ne pardonne pas.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 6,
      "name": "Agilité",
      "text": "Subit 6 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Course en avant",
        "cost": 1,
        "power": 24
      },
      {
        "name": "Rebond",
        "cost": 2,
        "power": 36,
        "shield": 7
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "chef",
      "prop": "sword",
      "face": "happy"
    },
    "roblox": {
      "universeId": 4944984948,
      "players": 5753
    },
    "shot": "https://tr.rbxcdn.com/180DAY-45756dc18450a8cc1172145aa618a85d/480/270/Image/Png/noFilter"
  },
  {
    "no": "126",
    "id": "build-and-survive-79990",
    "name": "Build and Survive",
    "family": "creatif",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "Construis, décore, recommence.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 13,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 13 de bouclier."
    },
    "attacks": [
      {
        "name": "Mobilier",
        "cost": 1,
        "power": 25
      },
      {
        "name": "Clôture",
        "cost": 3,
        "power": 39,
        "life": true
      }
    ],
    "art": {
      "scene": "temple",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "halo",
      "prop": "coin",
      "face": "angry"
    },
    "roblox": {
      "universeId": 7434179990,
      "players": 5738
    },
    "shot": "https://tr.rbxcdn.com/180DAY-dc8a27d9d121d9fc5505af304186c732/480/270/Image/Png/noFilter"
  },
  {
    "no": "127",
    "id": "vox-seas-73198",
    "name": "Vox Seas",
    "family": "aventure",
    "rarity": "legendaire",
    "hp": 124,
    "tagline": "Prends le large, deviens une légende.",
    "quote": "Chaque légende commence en mer.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Lame des mers",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Sabre de bord",
        "cost": 1,
        "power": 19,
        "heal": 7
      },
      {
        "name": "Bordée de canon",
        "cost": 3,
        "power": 47,
        "shield": 9
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#0EA5E9",
        "#0C4A6E"
      ],
      "accent": "#FBBF24",
      "skin": "#C98B62",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "pirate",
      "prop": "sword",
      "face": "grin"
    },
    "roblox": {
      "universeId": 7174773198,
      "players": 4649
    },
    "shot": "https://tr.rbxcdn.com/180DAY-2d491bf257f923703099ed0f486753c7/480/270/Image/Png/noFilter"
  },
  {
    "no": "128",
    "id": "the-corner-89376",
    "name": "The Corner",
    "family": "creatif",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Pose-toi, discute, refais le monde.",
    "quote": "Le coin des bonnes soirées.",
    "passive": {
      "key": "shieldStart",
      "value": 11,
      "name": "Coin à l'abri",
      "text": "Commence le combat avec 11 de bouclier."
    },
    "attacks": [
      {
        "name": "Potins",
        "cost": 1,
        "power": 14,
        "weaken": [
          3,
          2
        ]
      },
      {
        "name": "Soirée au corner",
        "cost": 2,
        "power": 28,
        "heal": 9
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#F3E8FF",
        "#C084FC"
      ],
      "accent": "#F472B6",
      "skin": "#8D5524",
      "shirt": "#EC4899",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "beanie",
      "prop": "coin",
      "face": "happy"
    },
    "roblox": {
      "universeId": 5903289376,
      "players": 1203
    },
    "shot": "https://tr.rbxcdn.com/180DAY-f3ddd9274601924c0e2ee3c9ecf05369/480/270/Image/Png/noFilter"
  },
  {
    "no": "129",
    "id": "akayuki-76061",
    "name": "Akayuki",
    "family": "combat",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "Une seule frappe suffit.",
    "quote": "La lame ne pardonne pas.",
    "passive": {
      "key": "power",
      "value": 9,
      "name": "Sang d'acier",
      "text": "+9 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Tranche éclair",
        "cost": 1,
        "power": 25
      },
      {
        "name": "Floraison d'acier",
        "cost": 3,
        "power": 49,
        "pierce": true
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#E0F2FE",
        "#94A3B8"
      ],
      "accent": "#EF4444",
      "skin": "#F3C29B",
      "shirt": "#991B1B",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "hood",
      "prop": "sword",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10771760061,
      "players": 1351
    },
    "shot": "https://tr.rbxcdn.com/180DAY-a7136e4faaba28e64f25ad3f63a8c43f/480/270/Image/Png/noFilter"
  },
  {
    "no": "130",
    "id": "anime-pixel-legends-64208",
    "name": "Anime Pixel Legends",
    "family": "aventure",
    "rarity": "commune",
    "hp": 98,
    "tagline": "Cours, saute, recommence.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Agilité",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Plateforme piégée",
        "cost": 1,
        "power": 15
      },
      {
        "name": "Chute contrôlée",
        "cost": 2,
        "power": 21,
        "life": true
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "helmet",
      "prop": "balloon",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10774764208,
      "players": 793337
    },
    "shot": "https://tr.rbxcdn.com/180DAY-77fbc13317bffbd53bca574d6e0ad42f/480/270/Image/Png/noFilter"
  },
  {
    "no": "131",
    "id": "snipe-for-animals-92342",
    "name": "Snipe For Animals",
    "family": "simu",
    "rarity": "commune",
    "hp": 92,
    "tagline": "Le compteur ne s'arrête jamais.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 4,
      "name": "Rendement",
      "text": "Soigne 4 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Click rapide",
        "cost": 1,
        "power": 10,
        "heal": 4
      },
      {
        "name": "Bonus d'xp",
        "cost": 2,
        "power": 20,
        "life": true
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "hood",
      "prop": "sword",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10776692342,
      "players": 186872
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c80b41dd2de15da63acde7543fc39762/480/270/Image/Png/noFilter"
  },
  {
    "no": "132",
    "id": "chop-a-tree-and-grow-an-eg-49708",
    "name": "Chop a Tree and Grow an Egg",
    "family": "simu",
    "rarity": "commune",
    "hp": 105,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 4,
      "name": "Rendement",
      "text": "Soigne 4 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Récolte",
        "cost": 1,
        "power": 14
      },
      {
        "name": "Click rapide",
        "cost": 3,
        "power": 30,
        "shield": 12
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "chef",
      "prop": "bee",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10774649708,
      "players": 121456
    },
    "shot": "https://tr.rbxcdn.com/180DAY-eb18083315bb73ba27feac30f776db66/480/270/Image/Png/noFilter"
  },
  {
    "no": "133",
    "id": "road-to-area-51-16185",
    "name": "Road to Area 51",
    "family": "aventure",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Le parcours ne pardonne pas.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Agilité",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Chute contrôlée",
        "cost": 1,
        "power": 19
      },
      {
        "name": "Plateforme piégée",
        "cost": 3,
        "power": 27,
        "rage": 3
      }
    ],
    "art": {
      "scene": "lab",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "antennae",
      "prop": "sword",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10776816185,
      "players": 99468
    },
    "shot": "https://tr.rbxcdn.com/180DAY-2d69c28c8129e3052bda57dd0ca65c9c/480/270/Image/Png/noFilter"
  },
  {
    "no": "134",
    "id": "anime-adventures-03065",
    "name": "Anime Adventures",
    "family": "simu",
    "rarity": "commune",
    "hp": 98,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Automatisation",
        "cost": 1,
        "power": 19,
        "shield": 6
      },
      {
        "name": "Click rapide",
        "cost": 3,
        "power": 26,
        "rage": 3
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "beanie",
      "prop": "key",
      "face": "happy"
    },
    "roblox": {
      "universeId": 3183403065,
      "players": 69767
    },
    "shot": "https://tr.rbxcdn.com/180DAY-bd4fbfaf530e5a1f2f4a053791448977/480/270/Image/Png/noFilter"
  },
  {
    "no": "135",
    "id": "anime-crusaders-x-36108",
    "name": "Anime Crusaders X",
    "family": "simu",
    "rarity": "commune",
    "hp": 105,
    "tagline": "Le compteur ne s'arrête jamais.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Automatisation",
        "cost": 1,
        "power": 18,
        "shield": 9
      },
      {
        "name": "Boost",
        "cost": 3,
        "power": 21,
        "life": true
      }
    ],
    "art": {
      "scene": "sea",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "halo",
      "prop": "sword",
      "face": "chill"
    },
    "roblox": {
      "universeId": 7660436108,
      "players": 56515
    },
    "shot": "https://tr.rbxcdn.com/180DAY-a9bfb55aa6d92ddab0cc800f342c35da/480/270/Image/Png/noFilter"
  },
  {
    "no": "136",
    "id": "obby-but-you-shrink-every-09361",
    "name": "Obby but You Shrink",
    "family": "aventure",
    "rarity": "commune",
    "hp": 94,
    "tagline": "Chaque plateforme est un piège.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 3,
      "name": "Agilité",
      "text": "Subit 3 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ascension",
        "cost": 1,
        "power": 12,
        "heal": 6
      },
      {
        "name": "Course en avant",
        "cost": 2,
        "power": 23,
        "life": true
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "bunny",
      "prop": "bee",
      "face": "happy"
    },
    "roblox": {
      "universeId": 4227209361,
      "players": 51665
    },
    "shot": "https://tr.rbxcdn.com/180DAY-bd235201e32560bcec57e66b47fa945f/480/270/Image/Png/noFilter"
  },
  {
    "no": "137",
    "id": "steal-an-anime-pack-22575",
    "name": "Steal an Anime Pack",
    "family": "combat",
    "rarity": "commune",
    "hp": 92,
    "tagline": "Le dernier debout gagne.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Combo",
        "cost": 1,
        "power": 12
      },
      {
        "name": "Lame croisée",
        "cost": 3,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#111827",
      "hat": "straw",
      "prop": "pizza",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10701622575,
      "players": 50809
    },
    "shot": "https://tr.rbxcdn.com/180DAY-9a8a5bb93a032b7610d07c94d141c839/480/270/Image/Png/noFilter"
  },
  {
    "no": "138",
    "id": "patrol-sim-72261",
    "name": "Patrol Sim",
    "family": "simu",
    "rarity": "commune",
    "hp": 96,
    "tagline": "Une récolte, un empire.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 5,
      "name": "Rendement",
      "text": "Soigne 5 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Bonus d'xp",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Mutation",
        "cost": 3,
        "power": 26,
        "rage": 4
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "bunny",
      "prop": "bee",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10768372261,
      "players": 40164
    },
    "shot": "https://tr.rbxcdn.com/180DAY-7b8a5edebe166259aa2d910d9c419a36/480/270/Image/Png/noFilter"
  },
  {
    "no": "139",
    "id": "dead-rails-90066",
    "name": "Dead Rails",
    "family": "aventure",
    "rarity": "commune",
    "hp": 106,
    "tagline": "Cours, saute, recommence.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Agilité",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ligne d'arrivée",
        "cost": 1,
        "power": 18,
        "shield": 6
      },
      {
        "name": "Saut périlleux",
        "cost": 3,
        "power": 23,
        "rage": 4
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F97316",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "cap",
      "prop": "balloon",
      "face": "monster"
    },
    "roblox": {
      "universeId": 7018190066,
      "players": 39081
    },
    "shot": "https://tr.rbxcdn.com/180DAY-ffa0a3617465f28976b9b18485e0ac50/480/270/Image/Png/noFilter"
  },
  {
    "no": "140",
    "id": "don-t-trust-your-friends-98062",
    "name": "DON'T TRUST YOUR FRIENDS",
    "family": "horreur",
    "rarity": "rare",
    "hp": 104,
    "tagline": "Le bruit vient de ta gauche.",
    "quote": "Le silence n'est pas bon signe.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Sang-froid",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Traque",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Cri dans le noir",
        "cost": 3,
        "power": 24,
        "rage": 5
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "crown",
      "prop": "none",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10773898062,
      "players": 37792
    },
    "shot": "https://tr.rbxcdn.com/180DAY-a49195f5253a59ee7952d3169a200e72/480/270/Image/Png/noFilter"
  },
  {
    "no": "141",
    "id": "build-a-bakery-09118",
    "name": "Build a Bakery",
    "family": "creatif",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Ta ville, tes règles.",
    "quote": "Ma base, ma loi.",
    "passive": {
      "key": "shieldStart",
      "value": 9,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 9 de bouclier."
    },
    "attacks": [
      {
        "name": "Mur de briques",
        "cost": 1,
        "power": 14
      },
      {
        "name": "Décoration",
        "cost": 2,
        "power": 28,
        "shield": 10
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#10B981",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "ears",
      "prop": "none",
      "face": "chill"
    },
    "roblox": {
      "universeId": 9469309118,
      "players": 35848
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b53b028e26aff2e465c3c13061cee13c/480/270/Image/Png/noFilter"
  },
  {
    "no": "142",
    "id": "creatures-of-sonaria-survi-50657",
    "name": "Creatures of Sonaria Survive",
    "family": "aventure",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Le parcours ne pardonne pas.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Agilité",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Chute contrôlée",
        "cost": 1,
        "power": 19,
        "shield": 7
      },
      {
        "name": "Glissade",
        "cost": 3,
        "power": 35,
        "shield": 14
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "hood",
      "prop": "pizza",
      "face": "happy"
    },
    "roblox": {
      "universeId": 1831550657,
      "players": 33822
    },
    "shot": "https://tr.rbxcdn.com/180DAY-37000ca43841859fbae7f4acbf82643a/480/270/Image/Png/noFilter"
  },
  {
    "no": "143",
    "id": "attack-on-titan-revolution-98196",
    "name": "Attack on Titan Revolution",
    "family": "aventure",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Le parcours ne pardonne pas.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 2,
      "name": "Agilité",
      "text": "Subit 2 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Chute contrôlée",
        "cost": 1,
        "power": 26
      },
      {
        "name": "Rebond",
        "cost": 3,
        "power": 32,
        "burn": [
          4,
          2
        ]
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "halo",
      "prop": "coin",
      "face": "grin"
    },
    "roblox": {
      "universeId": 4658598196,
      "players": 28915
    },
    "shot": "https://tr.rbxcdn.com/180DAY-6a2a36f35cf94b12d236192099d1ad6e/480/270/Image/Png/noFilter"
  },
  {
    "no": "144",
    "id": "13-days-to-escape-41703",
    "name": "13 Days to Escape",
    "family": "aventure",
    "rarity": "rare",
    "hp": 99,
    "tagline": "Chaque plateforme est un piège.",
    "quote": "Le temps est ton seul ennemi.",
    "passive": {
      "key": "armor",
      "value": 3,
      "name": "Agilité",
      "text": "Subit 3 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ascension",
        "cost": 1,
        "power": 15,
        "heal": 4
      },
      {
        "name": "Chute contrôlée",
        "cost": 2,
        "power": 26,
        "shield": 10
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "ears",
      "prop": "flower",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10769941703,
      "players": 27573
    },
    "shot": "https://tr.rbxcdn.com/180DAY-abd70b0d95088dfccb602e6693929c1e/480/270/Image/Png/noFilter"
  },
  {
    "no": "145",
    "id": "reverse-tower-defense-37328",
    "name": "Reverse Tower Defense",
    "family": "simu",
    "rarity": "rare",
    "hp": 99,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 13
      },
      {
        "name": "Bonus d'xp",
        "cost": 2,
        "power": 24,
        "burn": [
          5,
          2
        ]
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "helmet",
      "prop": "flower",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10780237328,
      "players": 27560
    },
    "shot": "https://tr.rbxcdn.com/180DAY-aa068e35805056000ba40494787f9718/480/270/Image/Png/noFilter"
  },
  {
    "no": "146",
    "id": "dont-slip-20353",
    "name": "DONT SLIP",
    "family": "aventure",
    "rarity": "rare",
    "hp": 111,
    "tagline": "Le bout du chemin se mérite.",
    "quote": "Un saut raté et tout s'arrête.",
    "passive": {
      "key": "armor",
      "value": 3,
      "name": "Agilité",
      "text": "Subit 3 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ascension",
        "cost": 1,
        "power": 20
      },
      {
        "name": "Saut périlleux",
        "cost": 3,
        "power": 33,
        "shield": 15
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "party",
      "prop": "pet",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10776720353,
      "players": 21842
    },
    "shot": "https://tr.rbxcdn.com/180DAY-6f75cb9bc51955c03e2ac7ec23659dae/480/270/Image/Png/noFilter"
  },
  {
    "no": "147",
    "id": "ability-craft-19495",
    "name": "Ability Craft",
    "family": "aventure",
    "rarity": "rare",
    "hp": 101,
    "tagline": "Chaque plateforme est un piège.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Agilité",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Glissade",
        "cost": 1,
        "power": 15
      },
      {
        "name": "Plateforme piégée",
        "cost": 2,
        "power": 27,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F43F5E",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "cap",
      "prop": "pet",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10769419495,
      "players": 20125
    },
    "shot": "https://tr.rbxcdn.com/180DAY-36850eaa8c223e097a3a9bdfc38318c4/480/270/Image/Png/noFilter"
  },
  {
    "no": "148",
    "id": "build-your-dreams-56389",
    "name": "Build Your Dreams",
    "family": "creatif",
    "rarity": "rare",
    "hp": 110,
    "tagline": "Ta maison, ton style.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 11,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 11 de bouclier."
    },
    "attacks": [
      {
        "name": "Coup de peinture",
        "cost": 1,
        "power": 19
      },
      {
        "name": "Mur de briques",
        "cost": 2,
        "power": 27,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "helmet",
      "prop": "none",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10778556389,
      "players": 19813
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c1bd59f2dc483217638aaac53dc948d5/480/270/Image/Png/noFilter"
  },
  {
    "no": "149",
    "id": "emergency-hamburg-73140",
    "name": "Emergency Hamburg",
    "family": "creatif",
    "rarity": "rare",
    "hp": 106,
    "tagline": "Un bloc après l'autre.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 10,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 10 de bouclier."
    },
    "attacks": [
      {
        "name": "Clôture",
        "cost": 1,
        "power": 17
      },
      {
        "name": "Mur de briques",
        "cost": 3,
        "power": 29,
        "life": true
      }
    ],
    "art": {
      "scene": "portal",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "party",
      "prop": "sword",
      "face": "happy"
    },
    "roblox": {
      "universeId": 2992873140,
      "players": 18026
    },
    "shot": "https://tr.rbxcdn.com/180DAY-635748d360408ddccc31b3db32c1d085/480/270/Image/Png/noFilter"
  },
  {
    "no": "150",
    "id": "ragdoll-restaurant-94138",
    "name": "Ragdoll Restaurant",
    "family": "simu",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Les chiffres montent vite.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Coffre",
        "cost": 1,
        "power": 23
      },
      {
        "name": "Mutation",
        "cost": 3,
        "power": 31,
        "shield": 10
      }
    ],
    "art": {
      "scene": "runway",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "cap",
      "prop": "pet",
      "face": "monster"
    },
    "roblox": {
      "universeId": 10779094138,
      "players": 17833
    },
    "shot": "https://tr.rbxcdn.com/180DAY-40c11fab02a5d5fb70953c3beaf54699/480/270/Image/Png/noFilter"
  },
  {
    "no": "151",
    "id": "anime-pixel-defense-93015",
    "name": "Anime Pixel Defense",
    "family": "simu",
    "rarity": "rare",
    "hp": 98,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Boost",
        "cost": 1,
        "power": 16
      },
      {
        "name": "Bonus d'xp",
        "cost": 2,
        "power": 26,
        "burn": [
          4,
          2
        ]
      }
    ],
    "art": {
      "scene": "space",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#5B3A2E",
      "hat": "straw",
      "prop": "pet",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10776693015,
      "players": 16026
    },
    "shot": "https://tr.rbxcdn.com/180DAY-040e03ce51b53654d6dfa5cfb91064e2/480/270/Image/Png/noFilter"
  },
  {
    "no": "152",
    "id": "realistic-bike-crashes-87318",
    "name": "Realistic Bike Crashes",
    "family": "simu",
    "rarity": "rare",
    "hp": 107,
    "tagline": "Une récolte, un empire.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 20
      },
      {
        "name": "Mutation",
        "cost": 3,
        "power": 36,
        "burn": [
          5,
          2
        ]
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "straw",
      "prop": "bee",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10778887318,
      "players": 15259
    },
    "shot": "https://tr.rbxcdn.com/180DAY-2852083c8e1767888f1c7c8aada9b30b/480/270/Image/Png/noFilter"
  },
  {
    "no": "153",
    "id": "mukbang-game-29815",
    "name": "Mukbang Game",
    "family": "creatif",
    "rarity": "rare",
    "hp": 112,
    "tagline": "Un bloc après l'autre.",
    "quote": "Une ville ne se construit pas seule.",
    "passive": {
      "key": "shieldStart",
      "value": 10,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 10 de bouclier."
    },
    "attacks": [
      {
        "name": "Coup de peinture",
        "cost": 1,
        "power": 17,
        "shield": 9
      },
      {
        "name": "Clôture",
        "cost": 3,
        "power": 28,
        "rage": 4
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#1E1B4B",
        "#4F46E5"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "crown",
      "prop": "rod",
      "face": "happy"
    },
    "roblox": {
      "universeId": 9978329815,
      "players": 14328
    },
    "shot": "https://tr.rbxcdn.com/180DAY-901642d717d36398b1295fd5c92d09b2/480/270/Image/Png/noFilter"
  },
  {
    "no": "154",
    "id": "advanced-engine-simulator-09311",
    "name": "Advanced Engine Simulator",
    "family": "simu",
    "rarity": "epique",
    "hp": 118,
    "tagline": "Farm, farm, encore farm.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 17,
        "heal": 5
      },
      {
        "name": "Récolte",
        "cost": 3,
        "power": 35,
        "shield": 13
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F43F5E",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "hood",
      "prop": "bee",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10779609311,
      "players": 12402
    },
    "shot": "https://tr.rbxcdn.com/180DAY-c6bc96b619e6c879784d256a6a3eaf59/480/270/Image/Png/noFilter"
  },
  {
    "no": "155",
    "id": "flood-a-house-45867",
    "name": "Flood a House",
    "family": "survie",
    "rarity": "epique",
    "hp": 111,
    "tagline": "Le refuge est loin.",
    "quote": "Survivre, c'est déjà gagner.",
    "passive": {
      "key": "shieldStart",
      "value": 12,
      "name": "Abri",
      "text": "Commence le combat avec 12 de bouclier."
    },
    "attacks": [
      {
        "name": "Barricade",
        "cost": 1,
        "power": 21,
        "shield": 6
      },
      {
        "name": "Dernier souffle",
        "cost": 3,
        "power": 40,
        "shield": 14
      }
    ],
    "art": {
      "scene": "lab",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "antennae",
      "prop": "balloon",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10774945867,
      "players": 12325
    },
    "shot": "https://tr.rbxcdn.com/180DAY-899c49e3bf68714d7101bdbdfa38178b/480/270/Image/Png/noFilter"
  },
  {
    "no": "156",
    "id": "bloxstrike-26880",
    "name": "BloxStrike",
    "family": "combat",
    "rarity": "epique",
    "hp": 105,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Lame croisée",
        "cost": 1,
        "power": 16,
        "heal": 3
      },
      {
        "name": "Contre-attaque",
        "cost": 3,
        "power": 28,
        "life": true
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "chef",
      "prop": "pizza",
      "face": "happy"
    },
    "roblox": {
      "universeId": 7633926880,
      "players": 12284
    },
    "shot": "https://tr.rbxcdn.com/180DAY-5de034057184c82666b530ef54e2898e/480/270/Image/Png/noFilter"
  },
  {
    "no": "157",
    "id": "king-legacy-39645",
    "name": "King Legacy",
    "family": "aventure",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Cours, saute, recommence.",
    "quote": "Personne ne t'attend en haut.",
    "passive": {
      "key": "armor",
      "value": 3,
      "name": "Agilité",
      "text": "Subit 3 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ligne d'arrivée",
        "cost": 1,
        "power": 20
      },
      {
        "name": "Course en avant",
        "cost": 2,
        "power": 27,
        "life": true
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "cap",
      "prop": "coin",
      "face": "grin"
    },
    "roblox": {
      "universeId": 1451439645,
      "players": 12018
    },
    "shot": "https://tr.rbxcdn.com/180DAY-967e24842bbdeee4dc6f12d418e02826/480/270/Image/Png/noFilter"
  },
  {
    "no": "158",
    "id": "heat-a-knife-96835",
    "name": "Heat a Knife",
    "family": "simu",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Le compteur ne s'arrête jamais.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Boost",
        "cost": 1,
        "power": 18,
        "heal": 5
      },
      {
        "name": "Achat en gros",
        "cost": 3,
        "power": 32,
        "rage": 4
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#0EA5E9",
      "pants": "#312E81",
      "hair": "#B45309",
      "hat": "ears",
      "prop": "none",
      "face": "scared"
    },
    "roblox": {
      "universeId": 10775296835,
      "players": 11947
    },
    "shot": "https://tr.rbxcdn.com/180DAY-1ed06888d9870671c8a31e85af508c29/480/270/Image/Png/noFilter"
  },
  {
    "no": "159",
    "id": "cat-evolution-19911",
    "name": "Cat Evolution",
    "family": "simu",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Une récolte, un empire.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 6,
      "name": "Rendement",
      "text": "Soigne 6 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 15,
        "heal": 5
      },
      {
        "name": "Click rapide",
        "cost": 2,
        "power": 33,
        "pierce": true
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "hood",
      "prop": "key",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10772419911,
      "players": 11655
    },
    "shot": "https://tr.rbxcdn.com/180DAY-1415be8c2038b109b961df918a2026b4/480/270/Image/Png/noFilter"
  },
  {
    "no": "160",
    "id": "survive-your-drawing-in-ar-22682",
    "name": "Survive Your Drawing",
    "family": "survie",
    "rarity": "epique",
    "hp": 118,
    "tagline": "Un abri, et tu survis.",
    "quote": "Le dernier round est le plus long.",
    "passive": {
      "key": "shieldStart",
      "value": 12,
      "name": "Abri",
      "text": "Commence le combat avec 12 de bouclier."
    },
    "attacks": [
      {
        "name": "Dernier souffle",
        "cost": 1,
        "power": 26
      },
      {
        "name": "Campement",
        "cost": 3,
        "power": 42,
        "shield": 12
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#F97316",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "bunny",
      "prop": "coin",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10781922682,
      "players": 11564
    },
    "shot": "https://tr.rbxcdn.com/180DAY-e5230ce4b363a9c980d196f6ef3d9f62/480/270/Image/Png/noFilter"
  },
  {
    "no": "161",
    "id": "bubble-gum-simulator-infin-86360",
    "name": "Bubble Gum Simulator INFINITY",
    "family": "simu",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 7,
      "name": "Rendement",
      "text": "Soigne 7 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Bonus d'xp",
        "cost": 1,
        "power": 20,
        "shield": 7
      },
      {
        "name": "Click rapide",
        "cost": 2,
        "power": 30,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "crown",
      "prop": "balloon",
      "face": "chill"
    },
    "roblox": {
      "universeId": 6504986360,
      "players": 11116
    },
    "shot": "https://tr.rbxcdn.com/180DAY-3d6b67750a2637148e831732e75f7ba0/480/270/Image/Png/noFilter"
  },
  {
    "no": "162",
    "id": "untitled-boxing-game-78139",
    "name": "untitled boxing game",
    "family": "combat",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Vise juste avant l'autre.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 4,
      "name": "Acharnement",
      "text": "+4 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Frappe rapide",
        "cost": 1,
        "power": 19,
        "heal": 6
      },
      {
        "name": "Coup critique",
        "cost": 3,
        "power": 26,
        "life": true
      }
    ],
    "art": {
      "scene": "pizza",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "chef",
      "prop": "coin",
      "face": "glow"
    },
    "roblox": {
      "universeId": 4730278139,
      "players": 10814
    },
    "shot": "https://tr.rbxcdn.com/180DAY-007e4875cfc7faf3333eb23e924fda7f/480/270/Image/Png/noFilter"
  },
  {
    "no": "163",
    "id": "kamehameha-simulator-18804",
    "name": "Kamehameha Simulator",
    "family": "simu",
    "rarity": "epique",
    "hp": 104,
    "tagline": "Une récolte, un empire.",
    "quote": "Encore une seconde de farm.",
    "passive": {
      "key": "regen",
      "value": 3,
      "name": "Rendement",
      "text": "Soigne 3 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 18
      },
      {
        "name": "Coffre",
        "cost": 2,
        "power": 25,
        "life": true
      }
    ],
    "art": {
      "scene": "town",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#A855F7",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "hood",
      "prop": "pet",
      "face": "angry"
    },
    "roblox": {
      "universeId": 2310818804,
      "players": 10659
    },
    "shot": "https://tr.rbxcdn.com/180DAY-a43f9dc099fbe46e79388e68e3a9561b/480/270/Image/Png/noFilter"
  },
  {
    "no": "164",
    "id": "a-desrt-52394",
    "name": "A desrt",
    "family": "aventure",
    "rarity": "legendaire",
    "hp": 118,
    "tagline": "Cours, saute, recommence.",
    "quote": "Un saut raté et tout s'arrête.",
    "passive": {
      "key": "armor",
      "value": 8,
      "name": "Agilité",
      "text": "Subit 8 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Ligne d'arrivée",
        "cost": 1,
        "power": 24
      },
      {
        "name": "Saut périlleux",
        "cost": 3,
        "power": 37,
        "burn": [
          5,
          2
        ]
      }
    ],
    "art": {
      "scene": "storm",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#0EA5E9",
      "pants": "#1E293B",
      "hair": "#7C3AED",
      "hat": "party",
      "prop": "balloon",
      "face": "happy"
    },
    "roblox": {
      "universeId": 7398552394,
      "players": 10624
    },
    "shot": "https://tr.rbxcdn.com/180DAY-1bf56e4d796a7eee974d71bbfe3b68b2/480/270/Image/Png/noFilter"
  },
  {
    "no": "165",
    "id": "catalog-emote-tester-82381",
    "name": "Catalog Emote Tester",
    "family": "creatif",
    "rarity": "legendaire",
    "hp": 124,
    "tagline": "Construis, décore, recommence.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 18,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 18 de bouclier."
    },
    "attacks": [
      {
        "name": "Construction",
        "cost": 1,
        "power": 28,
        "heal": 9
      },
      {
        "name": "Mobilier",
        "cost": 3,
        "power": 43,
        "shield": 11
      }
    ],
    "art": {
      "scene": "obby",
      "bg": [
        "#FCE7F3",
        "#F9A8D4"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F43F5E",
      "pants": "#164E63",
      "hair": "#7C3AED",
      "hat": "halo",
      "prop": "pet",
      "face": "glow"
    },
    "roblox": {
      "universeId": 9903482381,
      "players": 9430
    },
    "shot": "https://tr.rbxcdn.com/180DAY-e67fa955157d683058fdcedd46f265c5/480/270/Image/Png/noFilter"
  },
  {
    "no": "166",
    "id": "chicken-farm-34490",
    "name": "Chicken Farm",
    "family": "simu",
    "rarity": "legendaire",
    "hp": 123,
    "tagline": "Une récolte, un empire.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 8,
      "name": "Rendement",
      "text": "Soigne 8 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Boost",
        "cost": 1,
        "power": 25,
        "shield": 7
      },
      {
        "name": "Coffre",
        "cost": 3,
        "power": 48,
        "pierce": true
      }
    ],
    "art": {
      "scene": "runway",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#0EA5E9",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "crown",
      "prop": "sword",
      "face": "glow"
    },
    "roblox": {
      "universeId": 10209534490,
      "players": 9406
    },
    "shot": "https://tr.rbxcdn.com/180DAY-1581b6fb4e3abcfcaf9fa6c01d66a63a/480/270/Image/Png/noFilter"
  },
  {
    "no": "167",
    "id": "ghost-driver-11467",
    "name": "Ghost Driver",
    "family": "simu",
    "rarity": "legendaire",
    "hp": 121,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Un de plus et j'arrête.",
    "passive": {
      "key": "regen",
      "value": 7,
      "name": "Rendement",
      "text": "Soigne 7 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Achat en gros",
        "cost": 1,
        "power": 22,
        "heal": 4
      },
      {
        "name": "Automatisation",
        "cost": 3,
        "power": 41,
        "shield": 13
      }
    ],
    "art": {
      "scene": "runway",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "none",
      "prop": "balloon",
      "face": "chill"
    },
    "roblox": {
      "universeId": 10173311467,
      "players": 9237
    },
    "shot": "https://tr.rbxcdn.com/180DAY-88a9f1b41d301d3cd5e8ea2b96bcf796/480/270/Image/Png/noFilter"
  },
  {
    "no": "168",
    "id": "survive-the-liminal-train-08357",
    "name": "Survive the Liminal Train",
    "family": "horreur",
    "rarity": "legendaire",
    "hp": 112,
    "tagline": "Il connaît le chemin.",
    "quote": "Le silence n'est pas bon signe.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Sang-froid",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Couloir sombre",
        "cost": 1,
        "power": 17,
        "shield": 5
      },
      {
        "name": "Sursaut",
        "cost": 2,
        "power": 29,
        "burn": [
          4,
          2
        ]
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#E0F2FE",
        "#A5DDFC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#1E293B",
      "hair": "#B45309",
      "hat": "crown",
      "prop": "coin",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10777508357,
      "players": 9160
    },
    "shot": "https://tr.rbxcdn.com/180DAY-0914b41accc84266ad7b96fba225de30/480/270/Image/Png/noFilter"
  },
  {
    "no": "169",
    "id": "anime-dimensions-11011",
    "name": "Anime Dimensions",
    "family": "aventure",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Le bout du chemin se mérite.",
    "quote": "Un saut raté et tout s'arrête.",
    "passive": {
      "key": "armor",
      "value": 4,
      "name": "Agilité",
      "text": "Subit 4 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Course en avant",
        "cost": 1,
        "power": 18,
        "shield": 6
      },
      {
        "name": "Chute contrôlée",
        "cost": 2,
        "power": 24,
        "rage": 4
      }
    ],
    "art": {
      "scene": "lab",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#7C3AED",
      "hat": "crown",
      "prop": "flower",
      "face": "scared"
    },
    "roblox": {
      "universeId": 2655311011,
      "players": 8551
    },
    "shot": "https://tr.rbxcdn.com/180DAY-513bc7dafd946b9c34a60e87b0893fd5/480/270/Image/Png/noFilter"
  },
  {
    "no": "170",
    "id": "unstable-smp-ffa-23589",
    "name": "Unstable SMP FFA",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 113,
    "tagline": "Vise juste avant l'autre.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 7,
      "name": "Acharnement",
      "text": "+7 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Coup critique",
        "cost": 1,
        "power": 21,
        "heal": 4
      },
      {
        "name": "Charge",
        "cost": 3,
        "power": 40,
        "shield": 8
      }
    ],
    "art": {
      "scene": "pool",
      "bg": [
        "#FEF3C7",
        "#FBD34D"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#F43F5E",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "halo",
      "prop": "key",
      "face": "grin"
    },
    "roblox": {
      "universeId": 10777723589,
      "players": 8523
    },
    "shot": "https://tr.rbxcdn.com/180DAY-40c549cf2c2fa46d2e69c0a11ce05825/480/270/Image/Png/noFilter"
  },
  {
    "no": "171",
    "id": "bed-brawl-03394",
    "name": "Bed Brawl",
    "family": "combat",
    "rarity": "legendaire",
    "hp": 110,
    "tagline": "Vise juste avant l'autre.",
    "quote": "Frappe le premier, frappe fort.",
    "passive": {
      "key": "power",
      "value": 5,
      "name": "Acharnement",
      "text": "+5 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Contre-attaque",
        "cost": 1,
        "power": 22
      },
      {
        "name": "Blocage",
        "cost": 3,
        "power": 39,
        "rage": 4
      }
    ],
    "art": {
      "scene": "lab",
      "bg": [
        "#EDE9FE",
        "#C4B5FD"
      ],
      "accent": "#38BDF8",
      "skin": "#C98B62",
      "shirt": "#0EA5E9",
      "pants": "#164E63",
      "hair": "#111827",
      "hat": "cap",
      "prop": "orb",
      "face": "angry"
    },
    "roblox": {
      "universeId": 10775003394,
      "players": 8378
    },
    "shot": "https://tr.rbxcdn.com/180DAY-81a4ffab241912fc9bb687b1c702faec/480/270/Image/Png/noFilter"
  },
  {
    "no": "172",
    "id": "ride-storm-62665",
    "name": "Ride Storm",
    "family": "simu",
    "rarity": "legendaire",
    "hp": 119,
    "tagline": "Encore un coup, tu es riche.",
    "quote": "Le temps, c'est de l'argent.",
    "passive": {
      "key": "regen",
      "value": 7,
      "name": "Rendement",
      "text": "Soigne 7 PV à la fin de ton tour."
    },
    "attacks": [
      {
        "name": "Bonus d'xp",
        "cost": 1,
        "power": 26
      },
      {
        "name": "Mutation",
        "cost": 3,
        "power": 39,
        "rage": 3
      }
    ],
    "art": {
      "scene": "confetti",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#10B981",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "halo",
      "prop": "flower",
      "face": "angry"
    },
    "roblox": {
      "universeId": 4420562665,
      "players": 8258
    },
    "shot": "https://tr.rbxcdn.com/180DAY-53eecbcfd0bb1fbdd0d6e2b35bf9bf70/480/270/Image/Png/noFilter"
  },
  {
    "no": "173",
    "id": "baddies-06548",
    "name": "Baddies",
    "family": "combat",
    "rarity": "mythique",
    "hp": 122,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "Chaque duel laisse une marque.",
    "passive": {
      "key": "power",
      "value": 8,
      "name": "Acharnement",
      "text": "+8 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Coup critique",
        "cost": 1,
        "power": 28,
        "heal": 4
      },
      {
        "name": "Contre-attaque",
        "cost": 3,
        "power": 41,
        "pierce": true
      }
    ],
    "art": {
      "scene": "temple",
      "bg": [
        "#E0F7FA",
        "#7DD3FC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#10B981",
      "pants": "#164E63",
      "hair": "#B45309",
      "hat": "beanie",
      "prop": "bee",
      "face": "glow"
    },
    "roblox": {
      "universeId": 3990106548,
      "players": 8257
    },
    "shot": "https://tr.rbxcdn.com/180DAY-d83f75d25760bedb17e49801157e3ed8/480/270/Image/Png/noFilter"
  },
  {
    "no": "174",
    "id": "gyeonil-school-49359",
    "name": "Gyeonil School",
    "family": "creatif",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "Un bloc après l'autre.",
    "quote": "Ici, je décide de tout.",
    "passive": {
      "key": "shieldStart",
      "value": 15,
      "name": "Bâtisseur",
      "text": "Commence le combat avec 15 de bouclier."
    },
    "attacks": [
      {
        "name": "Construction",
        "cost": 1,
        "power": 27
      },
      {
        "name": "Toit solide",
        "cost": 2,
        "power": 40,
        "pierce": true
      }
    ],
    "art": {
      "scene": "lab",
      "bg": [
        "#FFE4D6",
        "#FFAE93"
      ],
      "accent": "#38BDF8",
      "skin": "#F3C29B",
      "shirt": "#F97316",
      "pants": "#312E81",
      "hair": "#5B3A2E",
      "hat": "hood",
      "prop": "coin",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10597249359,
      "players": 8224
    },
    "shot": "https://tr.rbxcdn.com/180DAY-5366ac46d65dc3825a78b283d1aba44a/480/270/Image/Png/noFilter"
  },
  {
    "no": "175",
    "id": "coverfall-10421",
    "name": "COVERFALL",
    "family": "combat",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "Ta lame ne tremble pas.",
    "quote": "La victoire ne se partage pas.",
    "passive": {
      "key": "power",
      "value": 8,
      "name": "Acharnement",
      "text": "+8 dégâts sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Coup critique",
        "cost": 1,
        "power": 23,
        "shield": 7
      },
      {
        "name": "Frappe rapide",
        "cost": 3,
        "power": 43,
        "burn": [
          3,
          2
        ]
      }
    ],
    "art": {
      "scene": "horror",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#F9D5B5",
      "shirt": "#F43F5E",
      "pants": "#164E63",
      "hair": "#5B3A2E",
      "hat": "chef",
      "prop": "coin",
      "face": "happy"
    },
    "roblox": {
      "universeId": 10775510421,
      "players": 8063
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b15c34a4a12d64fe6162aa804105fb8c/480/270/Image/Png/noFilter"
  },
  {
    "no": "176",
    "id": "scary-shawarma-kiosk-the-98853",
    "name": "Scary Shawarma Kiosk",
    "family": "horreur",
    "rarity": "mythique",
    "hp": 116,
    "tagline": "Il connaît le chemin.",
    "quote": "Il te suit depuis le début.",
    "passive": {
      "key": "armor",
      "value": 8,
      "name": "Sang-froid",
      "text": "Subit 8 dégâts de moins sur chaque attaque."
    },
    "attacks": [
      {
        "name": "Cache-cache",
        "cost": 1,
        "power": 28,
        "heal": 7
      },
      {
        "name": "Ombre",
        "cost": 3,
        "power": 40,
        "shield": 12
      }
    ],
    "art": {
      "scene": "neon",
      "bg": [
        "#D1FAE5",
        "#86EFAC"
      ],
      "accent": "#38BDF8",
      "skin": "#8D5524",
      "shirt": "#A855F7",
      "pants": "#312E81",
      "hair": "#111827",
      "hat": "straw",
      "prop": "bee",
      "face": "chill"
    },
    "roblox": {
      "universeId": 8539298853,
      "players": 8011
    },
    "shot": "https://tr.rbxcdn.com/180DAY-b9265248fa335dda9d3bd33ff42fbce6/480/270/Image/Png/noFilter"
  }
]);
