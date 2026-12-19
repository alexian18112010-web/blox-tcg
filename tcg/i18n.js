/* Blox TCG — langue du site : français (défaut) ou anglais.
   Le bouton FR/EN de l'en-tête change la langue et la garde dans le navigateur.
   Les textes français du DOM sont traduits sur place (dictionnaire + règles),
   puis le navigateur observe les nouveaux textes affichés par le jeu. */

(function () {
  "use strict";

  const KEY = "blox-tcg-lang";
  const root = document.documentElement;
  let lang = "fr";
  try {
    lang = localStorage.getItem(KEY) === "en" ? "en" : "fr";
  } catch (error) {
    lang = "fr";
  }

  const DICT = {
    /* --- site, en-tête, pied de page --- */
    "Aller au contenu": "Skip to content",
    "Blox TCG — le TCG des jeux Roblox": "Blox TCG — the Roblox games TCG",
    "Blox TCG, accueil": "Blox TCG, home",
    "Navigation principale": "Main navigation",
    "Navigation rapide": "Quick navigation",
    "Accueil": "Home",
    "Combat": "Battle",
    "Cartes": "Cards",
    "Boutique": "Shop",
    "Équipe": "Team",
    "Classement": "Leaderboard",
    "Règles": "Rules",
    "Jouer": "Play",
    "Connexion": "Log in",
    "Se connecter": "Log in",
    "Se déconnecter": "Log out",
    "Créer un compte": "Create an account",
    "Créer mon compte": "Create my account",
    "Mon compte": "My account",
    "Administration": "Admin",
    "Cadeaux": "Gifts",
    "Plus": "More",
    "Plus de pages": "More pages",
    "Fermer": "Close",
    "Fermer la fenêtre": "Close window",
    "Retour à l'accueil": "Back to home",
    "Activer le mode sombre": "Turn on dark mode",
    "Passer en mode sombre": "Switch to dark mode",
    "Passer en mode clair": "Switch to light mode",
    "Mode sombre": "Dark mode",
    "Mode clair": "Light mode",
    "Le jeu de cartes fan-made des univers Roblox. 432 cartes, des boosters à ouvrir, une équipe à composer et des duels entre joueurs.": "The fan-made card game of Roblox universes. 432 cards, boosters to open, a team to build and duels between players.",
    "Pied de page": "Footer",
    "Les cartes": "The cards",
    "Projet de fan, non affilié à Roblox Corporation. Les noms et vignettes des jeux appartiennent à leurs créateurs. Cartes et illustrations de secours originales.": "Fan project, not affiliated with Roblox Corporation. Game names and thumbnails belong to their creators. Original fallback cards and art.",
    "Détail de la carte": "Card details",
    "Ouverture du booster": "Booster opening",
    "Mise à jour disponible": "Update available",
    "Nouvelle version disponible": "New version available",
    "La page va s'actualiser…": "The page will refresh…",
    "Actualiser": "Refresh",
    "Réessayer": "Retry",
    "Annuler": "Cancel",
    "Continuer": "Continue",
    "Modifier": "Edit",
    "Gérer": "Manage",
    "Choisir": "Choose",

    /* --- familles, raretés, séries, finitions --- */
    "Aventure": "Adventure",
    "Survie": "Survival",
    "Horreur": "Horror",
    "Créatif": "Creative",
    "Simulateur": "Simulator",
    "Commune": "Common",
    "Épique": "Epic",
    "Légendaire": "Legendary",
    "Mythique": "Mythic",
    "Promo OG": "Promo OG",
    "Série 1": "Series 1",
    "Série 2": "Series 2",
    "Série 1 · Lobby": "Series 1 · Lobby",
    "Série 2 · Nouvelle vague": "Series 2 · New Wave",
    "Soigne 4 PV à la fin de ton tour.": "Heals 4 HP at the end of your turn.",
    "+5 dégâts sur chaque attaque.": "+5 damage on each attack.",
    "Commence le combat avec 12 de bouclier.": "Starts the battle with 12 shield.",
    "+3 dégâts sur chaque attaque et soigne 3 PV par tour.": "+3 damage on each attack and heals 3 HP per turn.",
    "Finitions possibles": "Possible finishes",
    "Une finition change l'aspect de la carte, pas ses statistiques.": "A finish changes the look of the card, not its stats.",

    /* --- titres de profil --- */
    "Aucun titre": "No title",
    "Rester discret": "Stay low-key",
    "Nouveau joueur": "New player",
    "Crée ton compte": "Create your account",
    "Collectionneur": "Collector",
    "Possède 50 cartes": "Own 50 cards",
    "Duelliste": "Duelist",
    "Gagne 10 duels": "Win 10 duels",
    "Gladiateur": "Gladiator",
    "Gagne 25 duels": "Win 25 duels",
    "Vétéran": "Veteran",
    "Gagne 50 combats solo": "Win 50 solo battles",
    "Chasseur de mythes": "Myth Hunter",
    "Possède 5 cartes mythiques": "Own 5 Mythic cards",
    "Banquier": "Banker",
    "Garde 2 000 tix": "Hold 2 000 tix",
    "Fidèle": "Loyal",
    "Ouvre 30 boosters": "Open 30 boosters",
    "Curieux": "Curious",
    "Possède 10 cartes": "Own 10 cards",
    "Explorateur": "Explorer",
    "Possède 25 cartes": "Own 25 cards",
    "Archiviste": "Archivist",
    "Possède 75 cartes": "Own 75 cards",
    "Centurion": "Centurion",
    "Possède 100 cartes": "Own 100 cards",
    "Quasi complet": "Almost complete",
    "Possède 120 cartes": "Own 120 cards",
    "Chasseur de rares": "Rare Hunter",
    "Possède 20 cartes rares": "Own 20 Rare cards",
    "Collectionneur épique": "Epic Collector",
    "Possède 10 cartes épiques": "Own 10 Epic cards",
    "Chasseur de légendes": "Legend Hunter",
    "Possède 10 cartes légendaires": "Own 10 Legendary cards",
    "Tueur de mythes": "Myth Slayer",
    "Possède 1 carte mythique": "Own 1 Mythic card",
    "Titan": "Titan",
    "Possède 10 cartes mythiques": "Own 10 Mythic cards",
    "Légende des séries": "Series Legend",
    "Possède toutes les cartes des Séries 1 et 2 (182 + 250)": "Own all cards from Series 1 and 2 (182 + 250)",
    "Gardien des promos": "Promo Keeper",
    "Possède les 6 cartes promo OG": "Own all 6 Promo OG cards",
    "Premier sang": "First blood",
    "Gagne 1 duel": "Win 1 duel",
    "Bretteur": "Swordsman",
    "Gagne 5 duels": "Win 5 duels",
    "Champion": "Champion",
    "Gagne 50 duels": "Win 50 duels",
    "Invaincu": "Unbeaten",
    "Gagne 10 duels sans en perdre un": "Win 10 duels without losing one",
    "Bats kaboubois en duel en ligne": "Beat kaboubois in an online duel",
    "Combattant": "Fighter",
    "Gagne 10 combats solo": "Win 10 solo battles",
    "Soldat": "Soldier",
    "Gagne 25 combats solo": "Win 25 solo battles",
    "Marathonien": "Marathoner",
    "Termine 200 combats solo": "Finish 200 solo battles",
    "Économe": "Thrifty",
    "Garde 500 tix": "Hold 500 tix",
    "Fortuné": "Wealthy",
    "Garde 5 000 tix": "Hold 5 000 tix",
    "Magnat": "Tycoon",
    "Garde 10 000 tix": "Hold 10 000 tix",
    "Ouvreur": "Opener",
    "Ouvre 1 booster": "Open 1 booster",
    "Habitué": "Regular",
    "Ouvre 10 boosters": "Open 10 boosters",
    "Accro aux boosters": "Booster Addict",
    "Ouvre 50 boosters": "Open 50 boosters",
    "Réserve pleine": "Reserve full",
    "Garde 6 boosters prêts": "Hold 6 ready boosters",
    "Vétéran du lobby": "Lobby Veteran",
    "Compte créé depuis 7 jours": "Account at least 7 days old",
    "Modérateur": "Moderator",
    "Fondateur": "Founder",
    "Architecte": "Architect",
    "Réservé au staff": "Staff only",

    /* --- quêtes du jour --- */
    "Ouvre 2 boosters": "Open 2 boosters",
    "Gagne 1 combat (solo ou duel)": "Win 1 battle (solo or duel)",
    "Ouvre 1 booster Série 2": "Open 1 Series 2 booster",

    /* --- accueil visiteur --- */
    "Les jeux que tu connais deviennent des cartes. Crée ton compte, reçois six cartes et six boosters, compose ton équipe de trois jeux et défie l'IA ou un autre joueur.": "The games you know become cards. Create your account, get six cards and six boosters, build your team of three games and challenge the AI or another player.",
    "Explorer les cartes": "Explore the cards",
    "Déjà un compte ?": "Already have an account?",
    "Duels privés entre comptes": "Private duels between accounts",
    "Duels privés": "Private duels",
    "6 cartes offertes": "6 free cards",
    "6 boosters offerts": "6 free boosters",
    "Quelques jeux présents": "A few featured games",
    "cartes à collectionner": "collectible cards",
    "familles de jeu": "game families",
    "raretés": "rarities",
    "cartes par booster": "cards per booster",
    "Un duel en trois temps": "A duel in three steps",
    "Deux équipes de trois jeux. Une carte active de chaque côté. Le premier qui met les trois cartes adverses KO gagne.": "Two teams of three games. One active card per side. The first to KO all three opposing cards wins.",
    "Lire les règles": "Read the rules",
    "Ouvre des boosters": "Open boosters",
    "Chaque compte démarre avec six cartes et six boosters. Un nouveau booster arrive chaque heure, jusqu'à six en réserve.": "Every account starts with six cards and six boosters. A new booster arrives every hour, up to six in reserve.",
    "Compose ton équipe": "Build your team",
    "Choisis trois jeux parmi les cartes de ta collection. Chaque carte a ses PV, son passif et deux attaques.": "Pick three games from your cards. Each card has HP, a passive and two attacks.",
    "Défie un joueur": "Challenge a player",
    "Affronte l'IA pour gagner des tix, ou défie un joueur connecté.": "Fight the AI to earn tix, or challenge a connected player.",
    "Trois cartes pour commencer": "Three cards to start",
    "Des attaques simples, un passif solide, et assez de PV pour tenir un tour.": "Simple attacks, a solid passive, and enough HP to survive a turn.",

    /* --- accueil connecté --- */
    "Content de te revoir": "Welcome back",
    "Combat solo": "Solo battle",
    "Duel en ligne": "Online duel",
    "Collection": "Collection",
    "Voir les rangs": "View ranks",
    "Ton équipe": "Your team",
    "Trois cartes prêtes pour le prochain combat.": "Three cards ready for the next battle.",
    "Choisis trois jeux pour combattre.": "Pick three games to fight.",
    "Ta collection": "Your collection",
    "Tu as toutes les cartes !": "You have every card!",
    "Voir ma collection": "View my collection",
    "Chaque jour": "Every day",
    "Quêtes du jour": "Daily quests",
    "Nouvelles quêtes chaque jour à minuit (heure de Paris). Les combats solo et les duels gagnés comptent.": "New quests every day at midnight (Paris time). Solo wins and duels won count.",
    "Toutes les récompenses du jour sont récupérées, bravo !": "All of today's rewards are claimed, well done!",
    "Tes boosters": "Your boosters",
    "Choisis ton booster": "Choose your booster",
    "Booster": "Booster",
    "Prochain dans": "Next in",
    "Réserve pleine. Ouvre un booster.": "Reserve full. Open a booster.",
    "Un nouveau booster chaque heure.": "A new booster every hour.",
    "Recharge en cours, ou achète-en un avec tes tix.": "Recharging, or buy one with your tix.",
    "Réserve vide": "Reserve empty",
    "Réserve gratuite pleine": "Free reserve full",
    "bientôt": "soon",
    "Ouvrir un booster": "Open a booster",
    "Ouvre des boosters pour trouver les": "Open boosters to find the",

    /* --- connexion / compte --- */
    "Entre dans": "Enter",
    "l'arène.": "the arena.",
    "Crée ton compte, reçois six cartes et six boosters, puis compose ton équipe de trois jeux. Gagne des tix et défie d'autres joueurs.": "Create your account, get six cards and six boosters, then build your team of three games. Earn tix and challenge other players.",
    "Projet de fan, non affilié à Roblox. Pas d'email, pas de publicité.": "Fan project, not affiliated with Roblox. No email, no ads.",
    "Connexion ou création de compte": "Log in or create an account",
    "Bon retour": "Welcome back",
    "Choisis un pseudo et un mot de passe. C'est tout.": "Pick a username and a password. That's it.",
    "Retrouve ta collection, ton équipe et tes tix.": "Find your collection, team and tix again.",
    "Pseudo": "Username",
    "Mot de passe": "Password",
    "Ex. BloxFan": "Ex. BloxFan",
    "4 caractères minimum": "At least 4 characters",
    "Pas encore de compte ?": "No account yet?",
    "Compte local": "Local account",
    "Création…": "Creating…",
    "Connexion…": "Connecting…",
    "Remplis ton pseudo et ton mot de passe.": "Fill in your username and password.",
    "Le mot de passe doit faire au moins 4 caractères.": "The password must be at least 4 characters long.",
    "Le serveur de comptes n'est pas disponible.": "The accounts server is not available.",
    "Impossible de créer ce compte.": "Could not create this account.",
    "Compte créé · 6 cartes + 6 boosters offerts !": "Account created · 6 cards + 6 free boosters!",
    "Tu es déconnecté. À bientôt !": "You are logged out. See you soon!",
    "Joueur": "Player",
    "Profil": "Profile",
    "Progression": "Progression",
    "Titre affiché": "Displayed title",
    "Titre enregistré.": "Title saved.",
    "Titre retiré.": "Title removed.",
    "Impossible de changer de titre.": "Could not change the title.",
    "Débloqué": "Unlocked",
    "Débloqué :": "Unlocked:",
    "Ton titre apparaît sous ton pseudo, ici et dans le classement.": "Your title appears under your name, here and on the leaderboard.",
    "Choisis un titre : les autres joueurs le verront dans le classement et sur ton profil.": "Pick a title: other players will see it on the leaderboard and on your profile.",
    "Voir mon profil": "View my profile",
    "Ta collection, tes tix et tes résultats, au même endroit.": "Your collection, tix and results, all in one place.",
    "Cartes possédées": "Owned cards",
    "Boosters ouverts": "Boosters opened",
    "Victoires solo": "Solo wins",
    "Défaites solo": "Solo losses",
    "Duels gagnés": "Duels won",
    "Duels perdus": "Duels lost",
    "Combats solo": "Solo battles",
    "Collection complète, bravo !": "Collection complete, well done!",
    "Astuce": "Tip",
    "Tu possèdes les": "You own all",
    "cartes des deux séries. Bien joué !": "cards from both series. Well done!",
    "cartes manquantes.": "missing cards.",
    "Pense aux quêtes du jour sur l'accueil : jusqu'à 300 tix à récupérer.": "Remember the daily quests on the home page: up to 300 tix to claim.",
    "solo terminé": "solo battle finished",
    "solo terminés": "solo battles finished",
    "Membre depuis le": "Member since",
    "compte local": "local account",
    "depuis le": "since",

    /* --- page Cartes --- */
    "Ta collection et le catalogue complet, séparés en deux séries. Les cartes grisées se trouvent dans les boosters.": "Your collection and the full catalog, split into two series. Greyed-out cards are found in boosters.",
    "Deux séries, six familles, cinq raretés. Clique sur une carte pour lire son passif et ses attaques complètes.": "Two series, six families, five rarities. Click a card to read its passive and full attacks.",
    "Vendre tous les doublons": "Sell all duplicates",
    "Rechercher un jeu": "Search for a game",
    "Rechercher un jeu…": "Search for a game…",
    "Trier par": "Sort by",
    "Rareté": "Rarity",
    "Numéro de carte": "Card number",
    "Nom du jeu": "Game name",
    "Série": "Series",
    "Famille": "Family",
    "Toutes": "All",
    "Possédées": "Owned",
    "À trouver": "To find",
    "Aucune carte ne correspond. Essaie un autre mot ou efface les filtres.": "No card matches. Try another word or clear the filters.",
    "Effacer les filtres": "Clear filters",
    "Dans un booster": "In a booster",
    "cartes": "cards",
    "carte": "card",

    /* --- cartes et fiche de carte --- */
    "Passif": "Passive",
    "Points de vie": "Health",
    "Dégâts purs": "Pure damage",
    "Dégâts purs.": "Pure damage.",
    "Soin": "Heal",
    "Numéro": "Number",
    "Ce jeu": "This game",
    "Tes versions": "Your versions",
    "Versions possédées": "Owned versions",
    "Vendre un doublon": "Sell a duplicate",
    "Une seule copie de cette version. La vente garde toujours un exemplaire.": "Only one copy of this version. Selling always keeps one copy.",
    "Créer un compte pour jouer": "Create an account to play",
    "Cette carte n'est pas encore dans ta collection.": "This card is not in your collection yet.",
    "Ouvrir des boosters": "Open boosters",
    "Retirer de l'équipe": "Remove from team",
    "Voir mon équipe": "View my team",
    "Gérer mon équipe": "Manage my team",
    "Équipe complète (3/3)": "Team full (3/3)",
    "Retiré de l'équipe.": "Removed from team.",
    "Retirer": "Remove",
    "Changer": "Swap",
    "Changement impossible.": "Change failed.",
    "Vente impossible.": "Sale failed.",
    "Vendre 1 doublon de": "Sell 1 duplicate:",

    /* --- équipe --- */
    "Choisis trois cartes de ta collection, avec trois noms de jeu différents. Ton équipe est enregistrée sur ton compte.": "Pick three cards from your collection with three different game names. Your team is saved to your account.",
    "Choisis un jeu": "Pick a game",
    "Équipe aléatoire": "Random team",
    "Commencer le combat": "Start battle",
    "Clique sur une carte possédée pour l'ajouter ou la retirer. Une seule carte par nom de jeu dans l'équipe : la version promo et la version de base ne peuvent pas être alignées ensemble.": "Click an owned card to add or remove it. Only one card per game name in the team: the promo version and the base version cannot be fielded together.",
    "Débloquer des cartes": "Unlock cards",
    "Tu n'as pas encore de carte.": "You don't have any cards yet.",
    "Ton équipe est complète (3/3). Retire une carte d'abord.": "Your team is full (3/3). Remove a card first.",
    "Ton équipe est complète. Retire une carte d'abord.": "Your team is full. Remove a card first.",
    "Équipe aléatoire prête.": "Random team ready.",
    "Tu n'as pas assez de cartes pour une équipe complète.": "You don't have enough cards for a full team.",
    "Choisis trois cartes dans ton équipe.": "Pick three cards for your team.",
    "Connecte-toi pour jouer.": "Log in to play.",
    "Carte retirée de l'équipe.": "Card removed from the team.",
    "L'équipe n'a pas pu être enregistrée.": "The team could not be saved.",
    "Choisis trois cartes possédées.": "Pick three owned cards.",

    /* --- page Jouer / duel en ligne --- */
    "Ton équipe, un adversaire, et des tix à gagner. Choisis ton mode.": "Your team, an opponent, and tix to win. Pick your mode.",
    "Règles du jeu": "Game rules",
    "Il te manque des cartes dans ton équipe.": "You are missing cards in your team.",
    "Complète-la": "Complete it",
    "avant de jouer.": "before you play.",
    "Solo": "Solo",
    "Affronte une IA. Une victoire rapporte 40 tix, une défaite 12. Idéal pour tester ton équipe.": "Fight an AI. A win gives 40 tix, a loss 12. Ideal to test your team.",
    "2 points d'énergie au départ": "2 energy at the start",
    "Bouclier, brûlure et passifs": "Shield, burn and passives",
    "+40 tix par victoire": "+40 tix per win",
    "Lancer un combat": "Start a battle",
    "Compléter mon équipe": "Complete my team",
    "Comment jouer": "How to play",
    "Victoire solo": "Solo win",
    "Duel gagné": "Duel won",
    "Duel perdu": "Duel lost",
    "Variantes": "Variants",
    "Défie quelqu'un": "Challenge someone",
    "Un clic : le serveur te met face à un autre joueur connecté. Chacun joue avec sa collection et son compte.": "One click: the server matches you with another connected player. Each plays with their own collection and account.",
    "Voir le classement": "View the leaderboard",
    "Complète ton équipe de 3 cartes": "Complete your team of 3 cards",
    "pour lancer un duel.": "to start a duel.",
    "Recherche d'un adversaire": "Searching for an opponent",
    "On cherche un joueur connecté…": "Looking for a connected player…",
    "Garde cette page ouverte. Le duel démarre dès qu'un joueur arrive.": "Keep this page open. The duel starts as soon as a player arrives.",
    "Annuler la recherche": "Cancel search",
    "Le serveur de duels est indisponible.": "The duels server is unavailable.",
    "La connexion au serveur a été perdue.": "Connection to the server was lost.",
    "Connexion perdue. Clique sur Réessayer.": "Connection lost. Click Retry.",
    "La connexion n'est pas encore prête. Réessaie dans un instant.": "The connection is not ready yet. Try again in a moment.",
    "Le duel est terminé.": "The duel is over.",
    "L'écran de combat n'est pas disponible.": "The battle screen is unavailable.",
    "Choisis d'abord trois cartes possédées.": "First pick three owned cards.",
    "Le serveur ne répond pas. Vérifie qu'il est bien lancé.": "The server does not respond. Check that it is running.",
    "Une erreur est survenue.": "Something went wrong.",

    /* --- règles --- */
    "Les règles": "The rules",
    "Un duel de trois cartes contre trois. Simple à lire, assez profond pour ne pas toujours faire la même chose.": "A duel of three cards against three. Easy to read, deep enough to never play the same way twice.",
    "Le but": "The goal",
    "Mets les trois jeux adverses KO": "KO all three opposing games",
    "Chaque équipe aligne trois cartes, mais une seule se bat à la fois. Quand une carte tombe à 0 PV, la suivante entre automatiquement. Le premier camp qui n'a plus de carte vivante perd.": "Each team fields three cards, but only one fights at a time. When a card drops to 0 HP, the next one enters automatically. The first side with no living card left loses.",
    "Trois noms différents par équipe : la carte de base et la carte promo d'un même jeu ne peuvent pas être alignées ensemble.": "Three different names per team: the base card and the promo card of the same game cannot be fielded together.",
    "Énergie": "Energy",
    "2 au départ, 6 au maximum": "2 at the start, 6 max",
    "Tu gagnes 2 points d'énergie au début de chacun de tes tours. L'énergie non dépensée reste. Une attaque coûte entre 1 et 4 points.": "You gain 2 energy at the start of each of your turns. Unspent energy stays. An attack costs between 1 and 4 points.",
    "Un tour, une action": "One turn, one action",
    "Attaquer, changer ou attendre": "Attack, swap or wait",
    "Une seule chose par tour. Changer de carte coûte ton action. Attendre donne 1 point d'énergie de plus.": "Only one thing per turn. Swapping cards costs your action. Waiting gives 1 extra energy point.",
    "Bouclier": "Shield",
    "Une réserve qui encaisse": "A reserve that absorbs hits",
    "Le bouclier absorbe les dégâts avant les PV. Il reste jusqu'à être épuisé. Certaines attaques l'ignorent.": "Shield absorbs damage before HP. It stays until it is used up. Some attacks ignore it.",
    "Brûlure": "Burn",
    "Des dégâts qui reviennent": "Damage that comes back",
    "La brûlure touche les PV directement au début des tours de la carte touchée, pendant 2 tours.": "Burn hits HP directly at the start of the burned card's turns, for 2 turns.",
    "Passifs": "Passives",
    "Quatre styles de carte": "Four card styles",
    "Puissance": "Power",
    "armure": "armor",
    "régénération": "regeneration",
    "bouclier de départ": "starting shield",
    "ajoute des dégâts,": "adds damage,",
    "en retire,": "reduces it,",
    "soigne et": "heals and",
    "protège dès le premier tour.": "protects from the first turn.",
    "La lave": "Lava",
    "Le terrain se referme": "The arena closes in",
    "À partir du tour 20, la carte active perd 5 PV au début de son tour. Au tour 30, 10 PV. Au tour 40, 18 PV. Personne ne joue éternellement.": "From turn 20, the active card loses 5 HP at the start of its turn. At turn 30, 10 HP. At turn 40, 18 HP. Nobody plays forever.",
    "Boosters": "Boosters",
    "Agrandis ta collection": "Grow your collection",
    "Les cartes sont rangées en deux séries séparées : la Série 1 (Lobby, 182 cartes) et la Série 2 (250 cartes). Deux boosters existent : le booster Série 1 et le booster Série 2, chacun avec sa propre liste de cartes. Chaque booster donne 6 cartes de sa série, dont une rare minimum, et chaque booster ouvert a 1 chance sur 3 500 d'être un god pack : 5 cartes légendaires ou mythiques et 1 carte promo en Série 1, ou 1 carte mythique en Série 2. Les 6 cartes promo OG (Pizza Place, Natural Disaster Survival, Murder Mystery 2, MeepCity, Epic Minigames, Jailbreak) existent en plus de leur carte de base et sortent dans les boosters de la Série 1. Un doublon reste dans ta collection : tu peux le vendre depuis la fiche de la carte ou avec « Vendre tous les doublons ». Chaque version garde toujours un exemplaire, et le prix dépend de la rareté et de la finition. Tu disposes de six boosters à la création, puis d'un nouveau toutes les heures, avec six en réserve maximum. Avec des tix, tu peux aussi acheter un booster en plus (200 tix), tant que ta réserve n'est pas pleine (six boosters maximum), ou ouvrir le pack ×10 (3 000 tix) d'une série qui ouvre 10 boosters d'un coup. Les boosters reçus en cadeau respectent aussi la limite de six : le reste est gardé dans le cadeau. « Tout ouvrir » ouvre toute ta réserve d'un coup dans la série choisie, sans tix (30 boosters maximum par clic). Trois quêtes du jour donnent jusqu'à 300 tix par jour, à récupérer sur l'accueil : ouvrir 2 boosters (80 tix), gagner 1 combat solo ou un duel (100 tix) et ouvrir 1 booster Série 2 (120 tix). Un titre spécial, Légende des séries, se débloque quand tu possèdes toutes les cartes des Séries 1 et 2 (432 cartes). Le titre Gardien des promos récompense les 6 cartes promo OG. La boutique permet de passer l'attente d'un booster pour 200 tix.": "Cards are split into two separate series: Series 1 (Lobby, 182 cards) and Series 2 (250 cards). Two boosters exist: the Series 1 booster and the Series 2 booster, each with its own card list. Each booster gives 6 cards from its series, including at least one Rare, and every booster opened has a 1 in 3,500 chance to be a god pack: 5 Legendary or Mythic cards and 1 promo card in Series 1, or 1 Mythic card in Series 2. The 6 Promo OG cards (Pizza Place, Natural Disaster Survival, Murder Mystery 2, MeepCity, Epic Minigames, Jailbreak) exist in addition to their base card and drop from Series 1 boosters. A duplicate stays in your collection: you can sell it from the card sheet or with « Sell all duplicates ». Each version always keeps one copy, and the price depends on rarity and finish. You start with six boosters, then get a new one every hour, with six in reserve maximum. With tix, you can also buy one extra booster (200 tix) as long as your reserve is not full (six boosters maximum), or open the ×10 pack (3,000 tix) of a series that opens 10 boosters at once. Boosters received as gifts also follow the six limit: the rest is kept in the gift. « Open all » opens your whole reserve at once in the chosen series, without tix (30 boosters maximum per click). Three daily quests give up to 300 tix per day, to claim on the home page: open 2 boosters (80 tix), win 1 solo battle or duel (100 tix) and open 1 Series 2 booster (120 tix). A special title, Series Legend, unlocks when you own every card from Series 1 and 2 (432 cards). The Promo Keeper title rewards the 6 Promo OG cards. The shop lets you skip the wait for a booster for 200 tix.",
    "Duels": "Duels",
    "Défie un joueur en ligne": "Challenge a player online",
    "Appuie sur Défier quelqu'un : le serveur te met face à un autre joueur connecté. Chacun joue avec sa propre équipe. Un duel gagné rapporte 75 tix, un duel perdu 25.": "Press Challenge someone: the server matches you with another connected player. Each plays with their own team. A duel won gives 75 tix, a duel lost 25.",
    "Trois conseils": "Three tips",
    "Garde de l'énergie.": "Save your energy.",
    "Une attaque à 4 peut faire plus que deux petites attaques.": "One 4-cost attack can do more than two small ones.",
    "Change avant le KO.": "Swap before the KO.",
    "Une carte à 10 PV ne sert plus à grand-chose.": "A card at 10 HP is not much use.",
    "Regarde le bouclier.": "Watch the shield.",
    "Une grosse attaque sans perce-bouclier peut être gaspillée.": "A big attack without shield pierce can be wasted.",

    /* --- écran de combat --- */
    "Aucun combat en cours": "No battle in progress",
    "Choisis ton équipe pour entrer dans l'arène.": "Pick your team to enter the arena.",
    "Aller jouer": "Go play",
    "Toi": "You",
    "Adv.": "Opp.",
    "IA": "AI",
    "Attendre": "Wait",
    "1 point d'énergie, passe le tour": "1 energy point, ends turn",
    "Changer de carte": "Swap card",
    "Aucune carte de rechange.": "No backup card.",
    "Journal du combat": "Battle log",
    "Combat fini": "Battle over",
    "À toi": "Your turn",
    "Adversaire": "Opponent",
    "Combat terminé": "Battle over",
    "Ton tour": "Your turn",
    "Quitter": "Leave",
    "Terrain de combat": "Battlefield",
    "Tes actions": "Your actions",
    "Duel terminé. Retourne au lobby pour une nouvelle partie.": "Duel over. Return to the lobby for a new game.",
    "Combat terminé. Relance ou change d'équipe.": "Battle over. Replay or change your team.",
    "Une action par tour. Les attaques coûtent de l'énergie.": "One action per turn. Attacks cost energy.",
    "Retour au lobby": "Back to lobby",
    "Retour au jeu": "Back to play",
    "Changer d'équipe": "Change team",
    "Revanche": "Rematch",
    "Voir les règles": "View the rules",
    "Victoire": "Victory",
    "Défaite": "Defeat",
    "Les trois jeux sont KO.": "All three games are KO.",
    "Ton équipe est à terre.": "Your team is down.",
    "Dégâts infligés": "Damage dealt",
    "Tours": "Turns",
    "Récompense": "Reward",
    "Récompense déjà reçue": "Reward already claimed",
    "Récompense déjà reçue · rejoue dans quelques secondes": "Reward already claimed · play again in a few seconds",
    "Récompense déjà reçue. Rejoue dans quelques secondes.": "Reward already claimed. Play again in a few seconds.",
    "Titre débloqué :": "Title unlocked:",
    "BLOQUÉ": "BLOCKED",
    "Bouclier : absorbe les dégâts": "Shield: absorbs damage",
    "Rage : dégâts bonus": "Rage: bonus damage",
    "Affaibli": "Weakened",

    /* --- boosters, boutique, ouverture --- */
    "Ta réserve": "Your reserve",
    "Ma collection": "My collection",
    "Compte": "Account",
    "Ouvrir ce booster": "Open this booster",
    "Comment ça marche ?": "How does it work?",
    "Les boosters sont indisponibles. Recharge la page.": "Boosters are unavailable. Reload the page.",
    "Prochain gratuit dans": "Next free in",
    "Prochain booster dans": "Next booster in",
    "prêts": "ready",
    "prêt": "ready",
    "Booster Série 1 · Lobby": "Booster Series 1 · Lobby",
    "Booster Série 2": "Booster Series 2",
    "Booster Série 1": "Booster Series 1",
    "Six cartes de la Série 1 (avec les promos OG), une rare minimum, et une chance de god pack.": "Six Series 1 cards (with the Promo OG cards), at least one Rare, and a chance of a god pack.",
    "Six cartes de la Série 2 (250 nouvelles cartes), une rare minimum, et une chance de god pack.": "Six Series 2 cards (250 new cards), at least one Rare, and a chance of a god pack.",
    "5 légendaires ou mythiques + 1 carte promo": "5 Legendary or Mythic + 1 promo card",
    "5 légendaires ou mythiques + 1 carte mythique": "5 Legendary or Mythic + 1 Mythic card",
    "God pack ! 5 légendaires ou mythiques + 1 carte promo": "God pack! 5 Legendary or Mythic + 1 promo card",
    "Rare minimum": "Rare minimum",
    "God pack !": "God pack!",
    "Booster impossible": "Booster failed",
    "Ouverture impossible": "Opening failed",
    "Réessaie dans un instant.": "Try again in a moment.",
    "Les cartes arrivent.": "Cards incoming.",
    "Réserve ouverte d'un coup · les cartes arrivent.": "Reserve opened at once · cards incoming.",
    "Nouvelle": "New",
    "Nouvelle version": "New version",
    "Clique ou glisse pour voir la suivante": "Click or swipe to see the next one",
    "Voir la carte suivante": "See the next card",
    "Tout révéler": "Reveal all",
    "Toutes les cartes rejoignent ta collection.": "All cards join your collection.",
    "Ta réserve est vide : le prochain booster gratuit arrive bientôt.": "Your reserve is empty: the next free booster arrives soon.",
    "Réserve pleine.": "Reserve full.",
    "Chaque booster garde sa chance de god pack.": "Each booster keeps its chance of a god pack.",
    "Réserve pleine : ouvre un booster avant d'en acheter un autre.": "Reserve full: open a booster before buying another one.",
    "Ouvre toute ta réserve d'un coup dans cette série, sans tix.": "Opens your whole reserve at once in this series, without tix.",
    "Dépense tes tix pour gagner du temps.": "Spend your tix to save time.",
    "Passer le temps d'un booster": "Skip a booster wait",
    "Passer le temps": "Skip the wait",
    "Ton prochain booster arrive tout de suite. Tu gardes ta réserve de six.": "Your next booster arrives right away. You keep your reserve of six.",
    "Les tix se gagnent en combat solo et en duel. Aucun achat réel.": "Tix are earned in solo battles and duels. No real purchases.",
    "Ouvre un booster pour libérer une place : la réserve est limitée à six boosters.": "Open a booster to free a slot: the reserve is limited to six boosters.",
    "Booster prêt ! Il t'attend sur l'accueil.": "Booster ready! It is waiting on the home page.",
    "Impossible de passer le temps.": "Could not skip the wait.",
    "Ton prochain booster n'est pas encore prêt.": "Your next booster is not ready yet.",
    "Booster acheté ! Ouvre-le quand tu veux.": "Booster bought! Open it whenever you want.",
    "Impossible d'acheter un booster.": "Could not buy a booster.",
    "Pas assez de tix": "Not enough tix",
    "Ouvrir": "Open",
    "Acheter un booster": "Buy a booster",

    /* --- classement et profil --- */
    "Classement général": "Overall leaderboard",
    "Les meilleurs joueurs": "Top players",
    "Chargement du classement…": "Loading leaderboard…",
    "Chargement du profil…": "Loading profile…",
    "Chargement des cadeaux…": "Loading gifts…",
    "Chargement des comptes…": "Loading accounts…",
    "Personne au classement pour le moment.": "Nobody on the leaderboard yet.",
    "Le classement est indisponible.": "The leaderboard is unavailable.",
    "Impossible de charger le classement.": "Could not load the leaderboard.",
    "Joueurs": "Players",
    "Duels joués": "Duels played",
    "Cartes en jeu": "Cards in play",
    "Tous les comptes apparaissent. Le classement se fait sur le nombre de cartes : les tix ne comptent pas.": "Every account appears. Ranking is based on the number of cards: tix do not count.",
    "Le nombre de cartes possédées fait monter. Les duels gagnés puis les victoires solo départagent les égalités. L'argent ne compte pas.": "The number of owned cards moves you up. Duels won, then solo wins, break ties. Money does not count.",
    "Podium": "Podium",
    "toi": "you",
    "Profil du joueur": "Player profile",
    "Le profil est indisponible.": "The profile is unavailable.",
    "Ce profil est introuvable.": "This profile could not be found.",
    "Choisis un joueur dans le classement.": "Pick a player from the leaderboard.",
    "Aucun titre choisi": "No title chosen",
    "Ce joueur n'a pas encore choisi de titre.": "This player has not chosen a title yet.",
    "Titre :": "Title:",
    "Son équipe": "Their team",
    "Équipe non définie.": "No team set.",
    "Sa collection": "Their collection",
    "Aucune carte pour le moment.": "No cards yet.",
    "Taux de victoire": "Win rate",
    "date inconnue": "unknown date",
    "Retour au classement": "Back to leaderboard",

    /* --- cadeaux --- */
    "Les tix et les boosters envoyés par l'admin. Ouvre-les pour les recevoir.": "Tix and boosters sent by the admin. Open them to receive them.",
    "Envoyer des tix": "Send tix",
    "Envoie des tix à un autre joueur. Il les reçoit tout de suite, sans cadeau à ouvrir.": "Send tix to another player. They get them right away, with no gift to open.",
    "Solde :": "Balance:",
    "Pseudo du joueur": "Player username",
    "Montant": "Amount",
    "Envoyer": "Send",
    "Impossible d'envoyer les tix.": "Could not send the tix.",
    "Aucun cadeau pour l'instant": "No gifts yet",
    "L'admin peut t'envoyer des tix ou des boosters. Ils apparaîtront ici.": "The admin can send you tix or boosters. They will appear here.",
    "Impossible de charger les cadeaux.": "Could not load gifts.",
    "Impossible d'ouvrir le cadeau.": "Could not open the gift.",
    "Impossible d'ouvrir les cadeaux.": "Could not open the gifts.",
    "Cadeau ouvert.": "Gift opened.",
    "Tout ouvrir": "Open all",
    "Rien": "Nothing",
    "à ouvrir": "to open",

    /* --- administration --- */
    "Accès réservé": "Restricted access",
    "Cette page est privée. Seul l'administrateur du jeu peut l'ouvrir.": "This page is private. Only the game administrator can open it.",
    "Connexion requise": "Login required",
    "Connecte-toi pour ouvrir cette page.": "Log in to open this page.",
    "Accès admin": "Admin access",
    "Les comptes, les tix et les boosters. Page réservée à kaboubois.": "Accounts, tix and boosters. Page reserved for kaboubois.",
    "Mode maintenance": "Maintenance mode",
    "Maintenance active": "Maintenance on",
    "Site ouvert": "Site open",
    "Le site est fermé aux joueurs : ils voient une page de maintenance et ne peuvent plus jouer. Toi, tu gardes accès au site et au bouton ci-dessous.": "The site is closed to players: they see a maintenance page and cannot play. You keep access to the site and the button below.",
    "Ferme le site aux joueurs le temps de faire des changements. Toi, tu gardes accès au site.": "Close the site to players while you make changes. You keep access to the site.",
    "Activer la maintenance": "Turn on maintenance",
    "Désactiver la maintenance": "Turn off maintenance",
    "Données": "Data",
    "Sauvegardes et export": "Backups and export",
    "Le serveur enregistre une copie de secours des comptes toutes les heures (72 gardées) et à chaque redémarrage. Tu peux aussi télécharger un fichier JSON complet.": "The server saves a backup of the accounts every hour (72 kept) and on every restart. You can also download a full JSON file.",
    "Exporter les comptes (JSON)": "Export accounts (JSON)",
    "Créditer": "Credit",
    "Donner des tix ou des boosters": "Give tix or boosters",
    "Message (optionnel)": "Message (optional)",
    "Un petit mot pour le joueur": "A little note for the player",
    "Tous les joueurs": "All players",
    "Tous les comptes": "All accounts",
    "Les comptes": "Accounts",
    "Le serveur vérifie le compte à chaque requête : les autres joueurs reçoivent un refus.": "The server checks the account on every request: other players get a refusal.",
    "Aucune sauvegarde": "No backup",
    "Aucun compte.": "No accounts.",
    "Donner": "Give",
    "Cadeaux en attente": "Pending gifts",
    "Impossible de charger les comptes.": "Could not load accounts.",
    "Impossible de créditer.": "Could not credit.",
    "Choisis un joueur.": "Pick a player.",
    "Indique des tix ou des boosters.": "Enter tix or boosters.",
    "Export impossible.": "Export failed.",
    "Reconnecte-toi pour exporter les comptes.": "Log in again to export accounts.",
    "Maintenance activée : le site est fermé aux joueurs.": "Maintenance on: the site is closed to players.",
    "Maintenance désactivée : le site est ouvert.": "Maintenance off: the site is open.",
    "Impossible de changer la maintenance.": "Could not change maintenance.",
    "Export téléchargé.": "Export downloaded.",
    "Maintenance active : les joueurs voient la page de maintenance.": "Maintenance on: players see the maintenance page.",
    "Le site est en maintenance": "The site is under maintenance",
    "Blox TCG revient très bientôt. Merci de ta patience !": "Blox TCG is coming back very soon. Thanks for your patience!",

    /* --- erreurs du serveur --- */
    "Requête invalide.": "Invalid request.",
    "Connecte-toi pour envoyer des tix.": "Log in to send tix.",
    "Indique un montant positif.": "Enter a positive amount.",
    "Maximum 1 000 000 tix par envoi.": "Maximum 1,000,000 tix per send.",
    "Tu ne peux pas t'envoyer des tix.": "You cannot send tix to yourself.",
    "Tu n'as pas assez de tix.": "You do not have enough tix.",
    "Le pseudo doit faire 3 à 16 lettres, chiffres ou _": "Username must be 3 to 16 letters, digits or _",
    "Le mot de passe doit faire 4 à 72 caractères.": "Password must be 4 to 72 characters.",
    "Ce pseudo est déjà pris.": "This username is already taken.",
    "Pseudo ou mot de passe incorrect.": "Wrong username or password.",
    "Le site est en maintenance. Reviens bientôt !": "The site is under maintenance. Come back soon!",
    "Session expirée. Reconnecte-toi.": "Session expired. Log in again.",
    "Connecte-toi pour changer d'équipe.": "Log in to change your team.",
    "Une équipe, c'est exactement trois cartes.": "A team is exactly three cards.",
    "Tu ne possèdes pas toutes ces cartes.": "You do not own all these cards.",
    "Une équipe ne peut pas avoir deux cartes avec le même nom.": "A team cannot have two cards with the same name.",
    "Connecte-toi pour utiliser la boutique.": "Log in to use the shop.",
    "Connecte-toi pour ouvrir un booster.": "Log in to open a booster.",
    "Connecte-toi pour ouvrir tes boosters.": "Log in to open your boosters.",
    "Connecte-toi pour acheter un booster.": "Log in to buy a booster.",
    "Connecte-toi pour ouvrir le pack ×10.": "Log in to open the ×10 pack.",
    "Résultat invalide.": "Invalid result.",
    "Connecte-toi pour récupérer ta récompense.": "Log in to claim your reward.",
    "Quête inconnue.": "Unknown quest.",
    "Cette quête n'est pas encore terminée.": "This quest is not finished yet.",
    "Récompense déjà récupérée.": "Reward already claimed.",
    "Connecte-toi pour choisir un titre.": "Log in to pick a title.",
    "Ce titre n'existe pas.": "This title does not exist.",
    "Ce titre n'est pas encore débloqué.": "This title is not unlocked yet.",
    "Connecte-toi pour changer de version.": "Log in to change version.",
    "Carte inconnue.": "Unknown card.",
    "Finition inconnue.": "Unknown finish.",
    "Tu ne possèdes pas cette version.": "You do not own this version.",
    "Connecte-toi pour vendre une carte.": "Log in to sell a card.",
    "Cette version n'a pas de doublon à vendre.": "This version has no duplicate to sell.",
    "Aucun doublon à vendre.": "No duplicate to sell.",
    "Joueur introuvable.": "Player not found.",
    "Connecte-toi.": "Log in.",
    "Cadeau introuvable.": "Gift not found.",
    "Accès réservé à l'administrateur.": "Admin access only.",
    "Indique des nombres positifs.": "Enter positive numbers.",
    "Choisis des tix ou des boosters.": "Choose tix or boosters.",
    "Route inconnue.": "Unknown route.",
    "Erreur du serveur.": "Server error.",
    "Ta réserve de boosters est déjà pleine.": "Your booster reserve is already full.",
    "Maximum 100 000 tix par envoi.": "Maximum 100,000 tix per send.",
    "Maximum 100 boosters par envoi.": "Maximum 100 boosters per send.",

    "+75 tix par duel": "+75 tix per duel",
    "Nouvelle vague": "New Wave",
    "Ouvre-les depuis l'accueil ou la page Boosters.": "Open them from the home page or the Boosters page.",
    "Ta réserve se recharge : un booster gratuit arrive chaque heure, six maximum.": "Your reserve recharges: a free booster arrives every hour, six maximum.",
    "Défier quelqu'un": "Challenge someone",
    "Les deux équipes commencent avec 2 points d'énergie.": "Both teams start with 2 energy.",
    "Tix en circulation": "Tix in circulation",
    "Prêts à jouer": "Ready to play",
    "Choisis ton booster ci-dessous puis appuie sur « Ouvrir ce booster ».": "Pick your booster below, then press « Open this booster ».",
    "Ta réserve est commune : un booster gratuit toutes les heures, six maximum.": "Your reserve is shared: one free booster every hour, six maximum.",
    "Choisis le booster que tu veux ouvrir : chaque carte a son bouton « Ouvrir ce booster ».": "Pick the booster you want to open: each card has its own « Open this booster » button.",
    "Les 6 cartes promo OG (Pizza Place, Natural Disaster Survival, Murder Mystery 2…) sortent dans les boosters de la Série 1.": "The 6 Promo OG cards (Pizza Place, Natural Disaster Survival, Murder Mystery 2…) drop from Series 1 boosters.",
    "Un doublon reste dans ta collection : il se revend depuis la fiche de la carte ou avec « Vendre tous les doublons ».": "A duplicate stays in your collection: sell it from the card sheet or with « Sell all duplicates ».",
    "Une version garde toujours un exemplaire, et le prix dépend de la rareté et de la finition.": "Each version always keeps one copy, and the price depends on rarity and finish.",
    "Un booster gratuit est ajouté chaque heure tant que ta réserve n'est pas pleine.": "A free booster is added every hour while your reserve is not full.",
    "Ouvre-le ici ou directement depuis l'accueil, en choisissant la série.": "Open it here or directly from the home page, choosing the series.",
    "Avec des tix, « Acheter un booster » ajoute un booster à ta réserve s'il reste de la place (six boosters maximum) : il s'ouvre quand tu veux, et le minuteur du booster gratuit ne bouge pas.": "With tix, « Buy a booster » adds a booster to your reserve if there is room (six boosters maximum): open it whenever you want, and the free booster timer does not move.",

    "+40 tix par victoire solo · +75 par duel gagné": "+40 tix per solo win · +75 per duel won",
    "Tu gagnes le combat !": "You win the battle!",
    "Le bouclier est ignoré.": "The shield is ignored.",
    "Change d'équipe et prends ta revanche.": "Change your team and get your revenge.",
    "Retourne au lobby pour relancer un duel.": "Return to the lobby to start a new duel.",
    "Action impossible.": "Action not possible.",
    "Impossible de récupérer la récompense.": "Could not claim the reward.",
    "Crée un compte pour jouer.": "Create an account to play.",
    "Lance un combat depuis l'écran Jouer.": "Start a battle from the Play screen.",
    "Filtrer par possession": "Filter by ownership",
    "Filtrer par série": "Filter by series",
    "Filtrer par famille": "Filter by family",
    "Filtrer par rareté": "Filter by rarity",
    "Ton équipe doit contenir trois cartes que tu possèdes, avec trois noms différents.": "Your team must contain three cards you own, with three different names.",
    "Tu as déjà un duel en cours.": "You already have a duel in progress.",
    "Trop de recherches ouvertes. Réessaie.": "Too many open searches. Try again.",
    "Le duel n'est plus en cours.": "The duel is no longer in progress.",
    "Ce n'est pas ton tour.": "It is not your turn.",
    "Cette action n'est pas possible.": "This action is not possible.",
    "L'adversaire a quitté le duel.": "The opponent left the duel.",
    "L'adversaire a annulé la recherche.": "The opponent cancelled the search.",
    "Garde ce fichier privé (il contient les comptes et les mots de passe chiffrés).": "Keep this file private (it contains the accounts and encrypted passwords).",
    "Il l'ouvrira dans Cadeaux.": "They can open it in Gifts.",
    "Gagne-en en combat.": "Win some in battle.",
    "un jour": "one day",

  };

  /* Règles pour les textes avec des nombres, des noms ou des morceaux
     ajoutés par le jeu (ex. « 3 boosters prêts »). */
  const RULES = [
    /* --- nombres et pluriels --- */
    [/^(\d+) cartes?$/, (m) => m[1] + " card" + (m[1] === "1" ? "" : "s")],
    [/^(\d+) cartes? sur (\d+)$/, (m) => m[1] + " of " + m[2] + " cards"],
    [/^(\d+) \/ (\d+) cartes$/, "$1 / $2 cards"],
    [/^\/ (\d+) cartes$/, "/ $1 cards"],
    [/^\/ (\d+) prêts$/, "/ $1 ready"],
    [/^\/ (\d+) possédées$/, "/ $1 owned"],
    [/^(\d+) boosters? prêts?$/, (m) => m[1] + " booster" + (m[1] === "1" ? "" : "s") + " ready"],
    [/^(\d+) boosters?$/, (m) => m[1] + " booster" + (m[1] === "1" ? "" : "s")],
    [/^(\d+) cartes? à trouver$/, (m) => m[1] + " card" + (m[1] === "1" ? "" : "s") + " to find"],
    [/^(\d+) à trouver$/, "$1 to find"],
    [/^(\d+) victoires?$/, (m) => m[1] + " win" + (m[1] === "1" ? "" : "s")],
    [/^(\d+) gagnés?$/, (m) => m[1] + " won"],
    [/^(\d+) perdus?$/, (m) => m[1] + " lost"],
    [/^(\d+) défaites?$/, (m) => m[1] + " defeat" + (m[1] === "1" ? "" : "s")],
    [/^(\d+) connectés?$/, "$1 online"],
    [/^(\d+) joueurs?$/, (m) => m[1] + " player" + (m[1] === "1" ? "" : "s")],
    [/^(\d+) comptes?$/, (m) => m[1] + " account" + (m[1] === "1" ? "" : "s")],
    [/^(\d+) cadeaux$/, "$1 gifts"],
    [/^(\d+) cadeau$/, "$1 gift"],
    [/^(\d+) \/ (\d+) récupérées?$/, "$1 / $2 claimed"],
    [/^Réclamer \+(\d+) tix$/, "Claim +$1 tix"],
    [/^\+(\d+) tix récupérés$/, "+$1 tix claimed"],
    [/^\+(\d+) tix$/, (m) => "+" + m[1] + " tix"],
    [/^\+(\d+) tix\.$/, (m) => "+" + m[1] + " tix."],
    [/^\+(\d+) boosters?\.$/, (m) => "+" + m[1] + " booster" + (m[1] === "1" ? "" : "s") + "."],
    [/^\+(\d+) boosters?$/, (m) => "+" + m[1] + " booster" + (m[1] === "1" ? "" : "s")],
    [/^\+(\d+) tix et \+(\d+) boosters?\.$/, (m) => "+" + m[1] + " tix and +" + m[2] + " booster" + (m[2] === "1" ? "" : "s") + "."],
    [/^\+(\d+) tix et \+(\d+) boosters?$/, (m) => "+" + m[1] + " tix and +" + m[2] + " booster" + (m[2] === "1" ? "" : "s")],
    [/^rien$/, "nothing"],
    [/^(\d+) h (\d+) min$/, "$1 h $2 min"],
    [/^(\d+) min (\d+) s$/, "$1 min $2 s"],
    [/^(\d+) min$/, "$1 min"],

    /* --- accueil, collection, boosters --- */
    [/^Série (\d+) \+ Série (\d+) · (\d+) cartes$/, "Series $1 + Series $2 · $3 cards"],
    [/^2 séries · (\d+) cartes$/, "2 series · $1 cards"],
    [/^Voir les (\d+) cartes$/, "See all $1 cards"],
    [/^Les (\d+) cartes$/, "$1 cards"],
    [/^\+ (\d+) autres$/, "+ $1 more"],
    [/^(.+) · (\d+) cartes$/, (m) => tr(m[1]) + " · " + m[2] + " cards"],
    [/^Choisir la Série (\d+)$/, "Select Series $1"],
    [/^Ta collection · (\d+) cartes$/, "Your collection · $1 cards"],
    [/^Ouvrir 1 booster · Série (\d+)$/, "Open 1 booster · Series $1"],
    [/^Tout ouvrir · (\d+) \/ (\d+) boosters$/, "Open all · $1 / $2 boosters"],
    [/^Tout ouvrir · (\d+) boosters? sur (\d+)$/, "Open all · $1 of $2 boosters"],
    [/^Tout ouvrir · (\d+) boosters?$/, "Open all · $1 boosters"],
    [/^Pack ×(\d+) Série (\d+) · ([\d ]+) tix manquants$/, "Pack ×$1 Series $2 · $3 tix missing"],
    [/^Pack ×(\d+) Série (\d+) · ([\d ]+) tix$/, "Pack ×$1 Series $2 · $3 tix"],
    [/^Pack ×(\d+) · ([\d ]+) tix manquants$/, "Pack ×$1 · $2 tix missing"],
    [/^Pack ×(\d+) · ([\d ]+) tix$/, "Pack ×$1 · $2 tix"],
    [/^Acheter un booster · (\d+) tix$/, "Buy a booster · $1 tix"],
    [/^Pas assez de tix · (\d+) tix$/, "Not enough tix · $1 tix"],
    [/^Réserve pleine · (\d+) boosters$/, "Reserve full · $1 boosters"],
    [/^Réserve pleine \((\d+) boosters?\)$/, "Reserve full ($1 boosters)"],
    [/^Il te manque (\d+) tix$/, "You need $1 more tix"],
    [/^Réserve gratuite pleine, (\d+) en plus\.$/, "Free reserve full, $1 extra."],
    [/^Ouvre toute ta réserve dans la Série (\d+), sans tix\.$/, "Opens your whole reserve in Series $1, without tix."],
    [/^Un nouveau booster chaque heure\.$/, "A new booster every hour."],
    [/^Prochain gratuit dans$/, "Next free in"],
    [/^Choisis ton booster ci-dessous : Série 1 en bleu, Série 2 en violet\.$/, "Pick your booster below: Series 1 in blue, Series 2 in purple."],
    [/^Boosters prêts : (\d+)$/, "Boosters ready: $1"],
    [/^([\d ]+) tix · (\d+) boosters?$/, (m) => m[1] + " tix · " + m[2] + " booster" + (m[2] === "1" ? "" : "s")],
    [/^Choisis ton booster$/, "Choose your booster"],
    [/^Ouvre des boosters pour trouver les (\d+) cartes manquantes\.$/, "Open boosters to find the $1 missing cards."],
    [/^Tu possèdes les (\d+) cartes des deux séries\. Bien joué !$/, "You own all $1 cards from both series. Well done!"],
    [/^(\d+) combats? solo terminés?\.$/, (m) => m[1] + " solo battle" + (m[1] === "1" ? "" : "s") + " finished."],
    [/^Tu as (\d+) boosters? prêts?\.$/, (m) => "You have " + m[1] + " ready booster" + (m[1] === "1" ? "" : "s") + "."],
    [/^Tu n'as plus rien à jouer\.$/, "You have nothing left to play."],
    [/^(.+) garde (\d+) jeux? debout\.$/, (m) => m[1] + " keeps " + m[2] + " game" + (m[2] === "1" ? "" : "s") + " left standing."],
    [/^\((\d+) bloqués par le bouclier\)$/, "($1 blocked by the shield)"],
    [/^Récompense · \+([\d ]+) tix(?: · Titre débloqué : (.+))?$/, (m) => "Reward · +" + m[1] + " tix" + (m[2] ? " · Title unlocked: " + tr(m[2]) : "")],
    [/^\+([\d ]+) tix récupérés !$/, "+$1 tix claimed!"],
    [/^Export téléchargé : (\S+)\. Garde ce fichier privé \(il contient les comptes et les mots de passe chiffrés\)\.$/, "Export downloaded: $1. Keep this file private (it contains the accounts and encrypted passwords)."],
    [/^Export téléchargé : (\S+)\.$/, "Export downloaded: $1."],
    [/^(.+ tix) et (\+[\d ]+ boosters?)$/, "$1 and $2"],
    [/^Il te manque ([\d ]+) tix\.?$/, (m) => "You are " + m[1] + " tix short" + (/tix\.$/.test(m[0]) ? "." : "")],
    [/^Réserve pleine · (\d+) boosters?$/, (m) => "Reserve full · " + m[1] + " booster" + (m[1] === "1" ? "" : "s")],
    [/^Pas assez de tix · ([\d ]+) tix$/, "Not enough tix · $1 tix"],
    [/^(Pack ×\d+ .+) · ([\d ]+) tix manquants$/, (m) => tr(m[1]) + " · " + m[2] + " tix missing"],
    [/^Bouclier : (\d+)$/, "Shield: $1"],
    [/^Brûlure : (\d+) dégâts$/, "Burn: $1 damage"],
    [/^Rage : plus (\d+) dégâts$/, "Rage: +$1 damage"],
    [/^Affaibli : moins (\d+) dégâts$/, "Weakened: −$1 damage"],
    [/^Boosters prêts : (\d+) sur (\d+)$/, "Boosters ready: $1 of $2"],
    [/^Il te reste (\d+) cartes? à trouver\.$/, (m) => "You have " + m[1] + " card" + (m[1] === "1" ? "" : "s") + " left to find."],
    [/^Débloqué : (.+)$/, (m) => "Unlocked: " + tr(m[1])],
    [/^(.+) · (\d+) \/ (\d+)$/, (m) => tr(m[1]) + " · " + m[2] + " / " + m[3]],
    [/^depuis le (.+)$/, (m) => "since " + tr(m[1])],
    [/^· Série (\d+)$/, "· Series $1"],
    [/^· 1 booster sur ([\d ]+) : 5 légendaires ou mythiques \+ 1 carte (promo|mythique)\.$/, (m) => "· 1 in " + m[1] + " boosters: 5 Legendary or Mythic + 1 " + (m[2] === "promo" ? "promo card" : "Mythic card") + "."],
    [/^Deux boosters : la Série 1 en bleu \(Lobby, (\d+) cartes\) et la Série 2 en violet \((\d+) cartes\)\.$/, "Two boosters: Series 1 in blue (Lobby, $1 cards) and Series 2 in purple ($2 cards)."],
    [/^Avec des tix : un booster en plus \((\d+) tix\) s'il reste de la place, ou le pack ×(\d+) \(([\d ]+) tix\) de la série choisie\.$/, "With tix: one extra booster ($1 tix) if there is room, or the ×$2 pack ($3 tix) of the chosen series."],
    [/^Deux boosters séparent les séries : la Série 1 en bleu \(Lobby, (\d+) cartes dont les 6 promos OG\) et la Série 2 en violet \((\d+) cartes\)\.$/, "Two boosters split the series: Series 1 in blue (Lobby, $1 cards including the 6 Promo OG cards) and Series 2 in purple ($2 cards)."],
    [/^Chaque booster contient 6 cartes de sa série, dont une rare minimum, avec 1 chance sur ([\d ]+) d'être un god pack : 5 légendaires ou mythiques \+ 1 carte promo en Série 1, ou \+ 1 carte mythique en Série 2\.$/, "Each booster contains 6 cards from its series, including at least one Rare, with a 1 in $1 chance to be a god pack: 5 Legendary or Mythic + 1 promo card in Series 1, or + 1 Mythic card in Series 2."],
    [/^« Tout ouvrir » ouvre toute ta réserve d'un coup dans la série choisie, sans tix \((\d+) boosters maximum par clic\)\.$/, "« Open all » opens your whole reserve at once in the chosen series, without tix ($1 boosters maximum per click)."],
    [/^« Pack ×(\d+) » ouvre (\d+) boosters d'une série tout de suite pour ([\d ]+) tix, chacun avec sa chance de god pack\.$/, "« Pack ×$1 » opens $2 boosters from one series right away for $3 tix, each with its chance of a god pack."],
    [/^La boutique permet aussi de passer l'attente du prochain booster gratuit pour (\d+) tix\.$/, "The shop also lets you skip the wait for the next free booster for $1 tix."],
    [/^(\d{1,2}) (janv\.|févr\.|mars|avr\.|mai|juin|juil\.|août|sept\.|oct\.|nov\.|déc\.) (\d{4})$/, (m) => m[1] + " " + ({ "janv.": "Jan", "févr.": "Feb", mars: "Mar", "avr.": "Apr", mai: "May", juin: "Jun", "juil.": "Jul", "août": "Aug", "sept.": "Sep", "oct.": "Oct", "nov.": "Nov", "déc.": "Dec" }[m[2]] || m[2]) + " " + m[3]],

    /* --- ouverture, résumé de boosters --- */
    [/^Ouverture du (.+)…$/, (m) => "Opening " + tr(m[1]) + "…"],
    [/^Ouverture de (\d+) boosters? · (.+)…$/, (m) => "Opening " + m[1] + " boosters · " + tr(m[2]) + "…"],
    [/^Pack ×(\d+) impossible$/, "×$1 pack failed"],
    [/^(.+) · god pack$/, (m) => tr(m[1]) + " · God pack"],
    [/^(.+) · ouvert$/, (m) => tr(m[1]) + " · opened"],
    [/^God pack ! (.+)$/, (m) => "God pack! " + tr(m[1])],
    [/^Doublon ×(\d+)$/, "Duplicate ×$1"],
    [/^(\d+) nouvelle(?:s)? cartes?$/, (m) => m[1] + " new card" + (m[1] === "1" ? "" : "s")],
    [/^(\d+) doublons? gardés? dans ta collection\.$/, (m) => m[1] + " duplicate" + (m[1] === "1" ? "" : "s") + " kept in your collection."],
    [/^(\d+) nouvelles? finitions?\.$/, (m) => m[1] + " new finish" + (m[1] === "1" ? "" : "es") + "."],
    [/^(\d+) variantes? dans ce booster\.$/, (m) => m[1] + " variant" + (m[1] === "1" ? "" : "s") + " in this booster."],
    [/^Réserve ouverte · (\d+) boosters?(?: · (.+))?$/, (m) => "Reserve opened · " + m[1] + " booster" + (m[1] === "1" ? "" : "s") + (m[2] ? " · " + tr(m[2]) : "")],
    [/^Pack ×(\d+)(?: · (.+))? · ouvert$/, (m) => "Pack ×" + m[1] + (m[2] ? " · " + tr(m[2]) : "") + " · opened"],
    [/^(\d+) cartes ouvertes dans (\d+) boosters?\.$/, (m) => m[1] + " cards opened in " + m[2] + " booster" + (m[2] === "1" ? "" : "s") + "."],
    [/^Il reste (\d+) boosters? dans ta réserve\.$/, (m) => "You have " + m[1] + " booster" + (m[1] === "1" ? "" : "s") + " left in your reserve."],
    [/^God pack(s?) : booster(s?) (.+) \((.+)\)$/, (m) => "God pack" + m[1] + ": booster" + m[2] + " " + m[3] + " (" + tr(m[4]) + ")"],
    [/^God pack(s?) : booster(s?) (.+)$/, (m) => "God pack" + m[1] + ": booster" + m[2] + " " + m[3]],
    [/^Prochain booster dans$/, "Next booster in"],

    /* --- profil, compte, cadeaux, admin --- */
    [/^Content de te revoir, (.+) !$/, "Welcome back, $1!"],
    [/^Vendre 1 doublon de (.+) :$/, (m) => "Sell 1 duplicate (" + tr(m[1]) + "):"],
    [/^Passif · (.+)$/, (m) => "Passive · " + m[1]],
    [/^Finition · (.+)$/, (m) => "Finish · " + tr(m[1])],
    [/^(\d+) dégâts$/, "$1 damage"],
    [/^(.+) · (\d+) PV$/, (m) => tr(m[1]) + " · " + m[2] + " HP"],
    [/^(\d+) \/ (\d+) PV$/, "$1 / $2 HP"],
    [/^(\d+) PV$/, "$1 HP"],
    [/^Ajouter à mon équipe \((\d+)\/3\)$/, "Add to my team ($1/3)"],
    [/^Déjà un « (.+) » dans l'équipe$/, "Already a « $1 » in the team"],
    [/^Une seule carte « (.+) » par équipe\. Retire l'autre d'abord\.$/, "Only one « $1 » card per team. Remove the other one first."],
    [/^Une seule carte « (.+) » par équipe$/, "Only one « $1 » card per team"],
    [/^(.+) rejoint ton équipe\.$/, "$1 joins your team."],
    [/^(.+) retiré de l'équipe\.$/, "$1 removed from the team."],
    [/^(.+) — détail de la carte$/, "$1 — card details"],
    [/^Voir la carte (.+)$/, "View card $1"],
    [/^Choisir (.+)$/, "Choose $1"],
    [/^Retirer (.+)$/, "Remove $1"],
    [/^Mon compte : (.+)$/, "My account: $1"],
    [/^(\d+) tix · ouvrir la boutique$/, "$1 tix · open the shop"],
    [/^(\d+) cadeaux? à ouvrir$/, (m) => m[1] + " gift" + (m[1] === "1" ? "" : "s") + " to open"],
    [/^Coût : (\d+) points? d'énergie$/, "Cost: $1 energy"],
    [/^Énergie : (\d+) sur (\d+)$/, "Energy: $1 of $2"],
    [/^(\d+) exemplaires$/, "$1 copies"],
    [/^Confirmer · \+([\d ]+) tix$/, "Confirm · +$1 tix"],
    [/^Confirmer · ([\d ]+) tix$/, "Confirm · $1 tix"],
    [/^Doublon vendu · \+(\d+) tix$/, "Duplicate sold · +$1 tix"],
    [/^(\d+) doublons? vendus? · \+(\d+) tix$/, (m) => m[1] + " duplicate" + (m[1] === "1" ? "" : "s") + " sold · +" + m[2] + " tix"],
    [/^Titre : (.+)$/, (m) => "Title: " + tr(m[1])],
    [/^Rang #(\d+) sur (\d+) · membre depuis le (.+)$/, (m) => "Rank #" + m[1] + " of " + m[2] + " · member since " + tr(m[3])],
    [/^Membre depuis le (.+) · compte local$/, (m) => "Member since " + tr(m[1]) + " · local account"],
    [/^(\d+) sauvegardes? · dernière (.+)$/, (m) => m[1] + " backup" + (m[1] === "1" ? "" : "s") + " · last " + m[2]],
    [/^Ta réserve est pleine \((\d+) boosters\)\. Ouvre-en un avant d'en acheter un autre\.$/, "Your reserve is full ($1 boosters). Open one before buying another."],
    [/^Ta réserve est pleine \((\d+) boosters\)\. Ouvre-en un pour recevoir les boosters en cadeau\.$/, "Your reserve is full ($1 boosters). Open one to receive gift boosters."],
    [/^Il te faut (\d+) tix pour acheter un booster\.$/, "You need $1 tix to buy a booster."],
    [/^Il te faut (\d+) tix pour passer le temps\.$/, "You need $1 tix to skip the wait."],
    [/^Il te faut ([\d ]+) tix pour ouvrir (\d+) boosters?\.$/, "You need $1 tix to open $2 boosters."],
    [/^Ton prochain booster arrive dans (.+)\.$/, "Your next booster arrives in $1."],
    [/^Un clic demande une confirmation avant de payer (\d+) tix\.$/, "One click asks for confirmation before paying $1 tix."],
    [/^Il te manque (\d+) tix\. Gagne-en en combat\.$/, "You need $1 more tix. Earn some in battle."],
    [/^de (admin|kaboubois)(?: · (.+))?$/, (m) => "from " + m[1] + (m[2] ? " · " + tr(m[2]) : "")],
    [/^de ([A-Za-z0-9_]{3,16})(?: · (.+))?$/, (m) => "from " + m[1] + (m[2] ? " · " + tr(m[2]) : "")],
    [/^(\d+) tix envoyés à (.+)\.$/, "$1 tix sent to $2."],
    [/^Cadeaux envoyés à (\d+) joueurs?\.$/, (m) => "Gifts sent to " + m[1] + " player" + (m[1] === "1" ? "" : "s") + "."],
    [/^Cadeau envoyé à (\d+) joueurs? : (.+?)\.(?: Il l'ouvrira dans Cadeaux\.)?$/, (m) => "Gift sent to " + m[1] + " player" + (m[1] === "1" ? "" : "s") + ": " + tr(m[2]) + "." + (/Il l'ouvrira/.test(m[0]) ? " They can open it in Gifts." : "")],
    [/^Cadeau envoyé à (.+?) : (.+?)\.(?: Il l'ouvrira dans Cadeaux\.)?$/, (m) => "Gift sent to " + m[1] + ": " + tr(m[2]) + "." + (/Il l'ouvrira/.test(m[0]) ? " They can open it in Gifts." : "")],
    [/^Cadeau envoyé à (.+)\.$/, "Gift sent to $1."],

    /* --- dates --- */
    [/^(\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})$/, (m) => m[1] + " " + ({ janvier: "January", février: "February", mars: "March", avril: "April", mai: "May", juin: "June", juillet: "July", août: "August", septembre: "September", octobre: "October", novembre: "November", décembre: "December" }[m[2]] || m[2]) + " " + m[3]],
    [/^(\d{1,2}) (janv\.|févr\.|mars|avr\.|mai|juin|juil\.|août|sept\.|oct\.|nov\.|déc\.)$/, (m) => m[1] + " " + ({ "janv.": "Jan", "févr.": "Feb", mars: "Mar", "avr.": "Apr", mai: "May", juin: "Jun", "juil.": "Jul", "août": "Aug", "sept.": "Sep", "oct.": "Oct", "nov.": "Nov", "déc.": "Dec" }[m[2]] || m[2])],

    /* --- effets des cartes (tags et textes) --- */
    [/^\+(\d+) PV$/, "+$1 HP"],
    [/^Bouclier (\d+)$/, "Shield $1"],
    [/^Brûlure (\d+)×(\d+)$/, "Burn $1×$2"],
    [/^−(\d+) ATQ$/, "−$1 ATK"],
    [/^\+(\d+) rage$/, "+$1 rage"],
    [/^Vole 50 %$/, "Drain 50%"],
    [/^Perce-bouclier$/, "Shield pierce"],
    [/^Soigne (\d+) PV\.$/, "Heals $1 HP."],
    [/^Gagne (\d+) de bouclier\.$/, "Gains $1 shield."],
    [/^Brûle la cible : (\d+) dégâts pendant (\d+) tours\.$/, "Burns the target: $1 damage for $2 turns."],
    [/^Affaiblit la cible : −(\d+) dégâts pendant (\d+) tours\.$/, "Weakens the target: −$1 damage for $2 turns."],
    [/^Gagne \+(\d+) dégâts pour le reste du combat\.$/, "Gains +$1 damage for the rest of the battle."],
    [/^Récupère la moitié des dégâts infligés\.$/, "Heals for half the damage dealt."],
    [/^Ignore le bouclier de la cible\.$/, "Ignores the target's shield."],
    [/^Aucun dégât direct\.$/, "No direct damage."],
    [/^Commence le combat avec (\d+) de bouclier\.$/, "Starts the battle with $1 shield."],
    [/^Subit (\d+) dégâts de moins sur chaque attaque\.$/, "Takes $1 less damage from each attack."],
    [/^Soigne (\d+) PV à la fin de ton tour\.$/, "Heals $1 HP at the end of your turn."],
    [/^\+(\d+) dégâts sur chaque attaque et soigne (\d+) PV par tour\.$/, "+$1 damage on each attack and heals $2 HP per turn."],
    [/^\+(\d+) dégâts sur chaque attaque\.$/, "+$1 damage on each attack."],

    /* --- journal du combat --- */
    [/^(.+) entre dans l'arène avec 3 jeux\.$/, "$1 enters the arena with 3 games."],
    [/^(.+) entre dans l'arène\.$/, "$1 enters the arena."],
    [/^(.+) récupère (\d+) PV\.$/, "$1 recovers $2 HP."],
    [/^(.+) est KO\.$/, "$1 is KO."],
    [/^(.+) gagne le combat !$/, "$1 wins the battle!"],
    [/^(.+) gagne le combat\.$/, "$1 wins the battle."],
    [/^La lave monte : (.+) perd (\d+) PV\.$/, "Lava rises: $1 loses $2 HP."],
    [/^(\d+) dégâts de brûlure sur (.+)\.$/, "$1 burn damage on $2."],
    [/^Tour (\d+) — à toi de jouer\.$/, "Turn $1 — your move."],
    [/^Tour (\d+) — (.+) réfléchit\.$/, "Turn $1 — $2 is thinking."],
    [/^Tour (\d+) — (.+) joue\.$/, "Turn $1 — $2 is playing."],
    [/^(.+) gagne \+(\d+) rage\.$/, "$1 gains +$2 rage."],
    [/^(.+?) utilise (.+?) et inflige (\d+) dégâts à ([^.]+?)\.( \((\d+) bloqués par le bouclier\))?( Le bouclier est ignoré\.)?$/, (m) => m[1] + " uses " + m[2] + " and deals " + m[3] + " damage to " + m[4] + "." + (m[5] ? " (" + m[6] + " blocked by shield)" : "") + (m[7] ? " Shield ignored." : "")],
    [/^(.+?) utilise (.+?) et attaque ([^.]+?)\.( \((\d+) bloqués par le bouclier\))?( Le bouclier est ignoré\.)?$/, (m) => m[1] + " uses " + m[2] + " and attacks " + m[3] + "." + (m[4] ? " (" + m[5] + " blocked by shield)" : "") + (m[6] ? " Shield ignored." : "")],
    [/^(.+) laisse sa place à (.+)\.$/, "$1 swaps out for $2."],
    [/^(.+) laisse passer son tour et gagne 1 point d'énergie\.$/, "$1 waits and gains 1 energy."],
    [/^Tu laisses passer ton tour et gagnes 1 point d'énergie\.$/, "You wait and gain 1 energy."],
    [/^(.+) choisit son attaque…$/, "$1 is choosing an attack…"],
    [/^(.+) joue…$/, "$1 is playing…"],
    [/^Tour (\d+) · Ton tour$/, "Turn $1 · Your turn"],
    [/^Tour (\d+) · (.+) réfléchit$/, "Turn $1 · $2 is thinking"],
    [/^Tour (\d+) · (.+) joue$/, "Turn $1 · $2 is playing"],
    [/^Tour (\d+)$/, "Turn $1"],
    [/^Il te reste (\d+) jeux? debout\. (.+) n'a plus rien à jouer\.$/, (m) => "You have " + m[1] + " game" + (m[1] === "1" ? "" : "s") + " left standing. " + m[2] + " has nothing left to play."],
    [/^(Victoire|Défaite) · \+(\d+) tix$/, (m) => (m[1] === "Victoire" ? "Victory" : "Defeat") + " · +" + m[2] + " tix"],
    [/^Duel (gagné|perdu) · \+(\d+) tix(?: · Titre débloqué : (.+))?$/, (m) => (m[1] === "gagné" ? "Duel won" : "Duel lost") + " · +" + m[2] + " tix" + (m[3] ? " · Title unlocked: " + tr(m[3]) : "")],
    [/^Réserve pleine : (\d+) boosters? gardés? dans le cadeau\.$/, (m) => "Reserve full: " + m[1] + " booster" + (m[1] === "1" ? "" : "s") + " kept in the gift."],
    [/^(.+) · (.+) PV$/, (m) => tr(m[1]) + " · " + m[2] + " HP"],

    /* --- titres des pages --- */
    [/^Les (\d+) cartes — Blox TCG$/, "$1 cards — Blox TCG"],
    [/^Ton équipe — Blox TCG$/, "Your team — Blox TCG"],
    [/^Connexion — Blox TCG$/, "Log in — Blox TCG"],
    [/^Combat — Blox TCG$/, "Battle — Blox TCG"],
    [/^Boutique — Blox TCG$/, "Shop — Blox TCG"],
    [/^Mon compte — Blox TCG$/, "My account — Blox TCG"],
    [/^Classement — Blox TCG$/, "Leaderboard — Blox TCG"],
    [/^Profil — Blox TCG$/, "Profile — Blox TCG"],
    [/^Cadeaux — Blox TCG$/, "Gifts — Blox TCG"],
    [/^Administration — Blox TCG$/, "Admin — Blox TCG"],
    [/^Règles — Blox TCG$/, "Rules — Blox TCG"],
  ];

  /* Index par première lettre pour éviter de tester toutes les règles
     sur chaque texte (les règles génériques restent testées en dernier). */
  const RULE_BUCKETS = {};
  const RULE_GENERIC = [];
  RULES.forEach((rule) => {
    const id = String(rule[0].source || rule[0]).match(/^\^([A-Za-zÀ-ÿ0-9«+])/);
    if (id) {
      const key = id[1].toLowerCase();
      (RULE_BUCKETS[key] || (RULE_BUCKETS[key] = [])).push(rule);
    } else {
      RULE_GENERIC.push(rule);
    }
  });

  function matchRule(body, rule) {
    const m = body.match(rule[0]);
    if (!m) return null;
    const out = typeof rule[1] === "function" ? rule[1](m) : body.replace(rule[0], rule[1]);
    return out != null ? out : null;
  }

  function exact(body) {
    if (Object.prototype.hasOwnProperty.call(DICT, body)) return DICT[body];
    const first = body.charAt(0).toLowerCase();
    const bucket = RULE_BUCKETS[first];
    if (bucket) {
      for (let i = 0; i < bucket.length; i += 1) {
        const out = matchRule(body, bucket[i]);
        if (out != null) return out;
      }
    }
    for (let i = 0; i < RULE_GENERIC.length; i += 1) {
      const out = matchRule(body, RULE_GENERIC[i]);
      if (out != null) return out;
    }
    return null;
  }

  /* Paragraphe fait de plusieurs phrases : on traduit chaque phrase seulement
     si toutes sont connues, sinon on garde le texte d'origine. */
  const transCache = new Map();

  function computeBody(body) {
    const first = exact(body);
    if (first != null && first !== body) return first;
    if (first != null) return null;
    if (!/[.!?]\s/.test(body)) return null;
    const parts = body.replace(/([.!?])\s+/g, "$1\u0001").split("\u0001");
    if (parts.length < 2) return null;
    let changed = false;
    const out = [];
    for (let i = 0; i < parts.length; i += 1) {
      const t = exact(parts[i]);
      if (t == null) return null;
      if (t !== parts[i]) changed = true;
      out.push(t);
    }
    return changed ? out.join(" ") : null;
  }

  /* Les textes répétés (labels, effets, nombres) sont mémorisés : les
     re-rendus de la collection ne retestent pas toutes les règles. */
  function translateBody(body) {
    if (!/[A-Za-zÀ-ÿ]/.test(body)) return null;
    if (transCache.has(body)) return transCache.get(body);
    const result = computeBody(body);
    if (transCache.size >= 8000) transCache.clear();
    transCache.set(body, result);
    return result;
  }

  function translate(raw) {
    if (!raw) return null;
    const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m || !m[2]) return null;
    const out = translateBody(m[2]);
    if (out == null || out === m[2]) return null;
    return m[1] + out + m[3];
  }

  function tr(text) {
    const value = String(text == null ? "" : text);
    const out = translateBody(value);
    return out == null ? value : out;
  }

  const SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, TEXTAREA: 1, CODE: 1 };
  const ATTRS = ["title", "aria-label", "placeholder", "alt"];

  function isSkipped(el) {
    for (let node = el; node && node.nodeType === 1; node = node.parentNode) {
      const tag = node.tagName ? String(node.tagName).toUpperCase() : "";
      if (SKIP[tag]) return true;
      if (node.hasAttribute && node.hasAttribute("data-no-i18n")) return true;
    }
    return false;
  }

  const textState = new WeakMap();
  const attrState = new WeakMap();

  function processText(node) {
    if (!node || node.nodeType !== 3) return;
    const parent = node.parentElement;
    if (!parent || isSkipped(parent)) return;
    const current = node.nodeValue;
    if (!current || !/\S/.test(current)) return;
    const st = textState.get(node);
    if (st && st.out === current) return;
    const out = translate(current);
    if (out != null) {
      textState.set(node, { src: current, out });
      node.nodeValue = out;
    } else {
      textState.set(node, { src: current, out: current });
    }
  }

  function processAttr(el, name) {
    if (!el || el.nodeType !== 1 || isSkipped(el)) return;
    const current = el.getAttribute(name);
    if (current == null || !current.trim()) return;
    let map = attrState.get(el);
    const st = map && map.get(name);
    if (st && st.out === current) return;
    const out = translate(current);
    if (!map) {
      map = new Map();
      attrState.set(el, map);
    }
    if (out != null) {
      map.set(name, { src: current, out });
      el.setAttribute(name, out);
    } else {
      map.set(name, { src: current, out: current });
    }
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      processText(node);
      return;
    }
    if (node.nodeType !== 1) return;
    if (isSkipped(node)) return;
    for (let i = 0; i < ATTRS.length; i += 1) processAttr(node, ATTRS[i]);
    for (let child = node.firstChild; child; child = child.nextSibling) walk(child);
  }

  function restoreAttrs(node) {
    if (!node || node.nodeType !== 1) return;
    const map = attrState.get(node);
    if (map) {
      map.forEach((st, name) => {
        if (st.src !== st.out && node.getAttribute(name) === st.out) node.setAttribute(name, st.src);
      });
    }
    for (let child = node.firstChild; child; child = child.nextSibling) restoreAttrs(child);
  }

  function restoreTexts(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const st = textState.get(node);
      if (st && st.src !== st.out && node.nodeValue === st.out) node.nodeValue = st.src;
      return;
    }
    if (node.nodeType !== 1) return;
    for (let child = node.firstChild; child; child = child.nextSibling) restoreTexts(child);
  }

  let observer = null;
  const OBS_CONFIG = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS };

  function stopObserving() {
    if (observer) observer.disconnect();
  }

  function startObserving() {
    if (!observer && typeof MutationObserver === "function") observer = new MutationObserver(onMutations);
    if (observer) observer.observe(root, OBS_CONFIG);
  }

  function onMutations(mutations) {
    if (lang !== "en" || !mutations.length) return;
    stopObserving();
    for (let i = 0; i < mutations.length; i += 1) {
      const m = mutations[i];
      if (m.type === "childList") {
        for (let j = 0; j < m.addedNodes.length; j += 1) walk(m.addedNodes[j]);
      } else if (m.type === "characterData") {
        processText(m.target);
      } else if (m.type === "attributes") {
        processAttr(m.target, m.attributeName);
      }
    }
    startObserving();
  }

  const FR_DESC = "Blox TCG : un jeu de cartes fan-made où plus de 400 jeux Roblox s'affrontent. Compte, équipe, boosters, collection et duels en ligne.";
  const EN_DESC = "Blox TCG: a fan-made card game where 400+ Roblox games battle it out. Account, team, boosters, collection and online duels.";

  function syncMeta() {
    const meta = document.querySelector('meta[name="description"]');
    if (!meta) return;
    if (!meta.dataset.frDesc) meta.dataset.frDesc = meta.getAttribute("content") || FR_DESC;
    meta.setAttribute("content", lang === "en" ? EN_DESC : meta.dataset.frDesc);
  }

  function syncButton() {
    const english = lang === "en";
    const label = english ? "Switch the site to French" : "Passer le site en anglais";
    document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
      button.querySelectorAll("[data-lang-opt]").forEach((opt) => {
        const on = opt.dataset.langOpt === lang;
        opt.classList.toggle("is-on", on);
        opt.setAttribute("aria-hidden", "true");
      });
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", english ? "true" : "false");
    });
  }

  function apply(next, persist) {
    const value = next === "en" ? "en" : "fr";
    if (value === lang) {
      syncButton();
      return;
    }
    stopObserving();
    if (lang === "en") {
      restoreTexts(root);
      restoreAttrs(root);
    }
    lang = value;
    if (persist) {
      try {
        localStorage.setItem(KEY, lang);
      } catch (error) {
        /* stockage indisponible : la langue reste pour cette page */
      }
    }
    root.lang = lang === "en" ? "en" : "fr";
    syncButton();
    syncMeta();
    if (lang === "en") {
      walk(root);
      startObserving();
    }
    try {
      window.dispatchEvent(new CustomEvent("tcg:lang", { detail: { lang: lang } }));
    } catch (error) {
      /* navigateur ancien */
    }
  }

  document.addEventListener("click", (event) => {
    const button = event.target && event.target.closest ? event.target.closest("[data-lang-toggle]") : null;
    if (!button) return;
    apply(lang === "en" ? "fr" : "en", true);
  });

  root.lang = lang === "en" ? "en" : "fr";
  syncButton();
  syncMeta();
  if (lang === "en") {
    walk(root);
    startObserving();
  }

  window.TCGI18N = {
    lang: () => lang,
    setLang: (value) => apply(value === "en" ? "en" : "fr", true),
    toggle: () => apply(lang === "en" ? "fr" : "en", true),
    t: (fr) => {
      const text = String(fr == null ? "" : fr);
      return lang === "en" ? translateBody(text) || text : text;
    },
    translate: (text) => translate(String(text == null ? "" : text)) || String(text == null ? "" : text)
  };
})();
