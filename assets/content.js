/* Contenu du portfolio.
   Tout est modifiable ici : titres, textes et pages. */

const SITE = {
  name: "Mon portfolio",
  subtitle: "Bac Pro CIEL",
  home: {
    kicker: "page d'accueil",
    title: "Mon parcours, en cinq branches.",
    lede: "Bienvenue dans mon portfolio de Bac Pro CIEL. Cinq branches, seize pages : ma présentation, ma formation, mes passions, mes projets et mes coordonnées.",
    aside: "Ce site me sert de dossier de présentation pour mes PFMP et mes oraux. Il rassemble ce que je sais faire, ce que j'aime et comment me joindre.",
    ctaLabel: "Commencer par ma présentation",
    ctaHref: "#/page/presentation/qui-suis-je"
  },
  pillars: [
    {
      id: "presentation",
      num: "01",
      name: "Présentation personnelle",
      short: "Présentation",
      icon: "user",
      c1: "#5B21B6",
      c2: "#7C3AED",
      accent: "#A78BFA",
      ink: "#ffffff",
      tagline: "Qui je suis, d'où je viens, ce qui me définit.",
      intro: "Quelques pages pour faire connaissance : mon profil, mon parcours et les qualités sur lesquelles je m'appuie en atelier.",
      pages: [
        {
          slug: "qui-suis-je",
          title: "Qui suis-je ?",
          icon: "user",
          lede: "Élève en Bac Pro CIEL, je démonte, je câble et je cherche la panne. Voici l'essentiel en quelques lignes.",
          body: `
            <p>Mon intérêt pour l'informatique est venu d'un ordinateur familial qui démarrait une fois sur deux. Je l'ai ouvert, j'ai cherché, et j'ai fini par comprendre qu'un mauvais contact suffisait à tout bloquer. Depuis, je veux savoir comment les choses fonctionnent, du câble au logiciel.</p>
            <p>Le Bac Pro CIEL me donne un cadre concret pour le faire : des ateliers, des mesures, des réseaux à configurer et des documents à rédiger. J'apprécie les travaux où l'on voit le résultat : un poste qui démarre, un lien qui revient, un service qui répond.</p>
            <h2>En bref</h2>
            <dl class="facts">
              <dt>Formation</dt><dd>Bac Pro CIEL, en trois ans</dd>
              <dt>Ce que je préfère</dt><dd>Les réseaux et la maintenance</dd>
              <dt>Hors du lycée</dt><dd>Football, jeux vidéo, bricolage</dd>
              <dt>Objectif</dt><dd>Un BTS CIEL, puis technicien</dd>
            </dl>
            <p>Ce portfolio sert de dossier de présentation pour mes stages, mes projets et mes oraux. Les pages sont courtes : chacune répond à une question précise.</p>
          `
        },
        {
          slug: "mon-parcours",
          title: "Mon parcours",
          icon: "pin",
          lede: "Un goût pour la technique qui commence au collège et devient un choix de formation.",
          body: `
            <p>Je n'ai pas découvert l'informatique en cours. Au collège, je réparais déjà les ordinateurs de la famille. Ce qui me plaisait n'était pas seulement de remettre en marche : comprendre pourquoi l'appareil avait lâché.</p>
            <h2>Les étapes</h2>
            <ol class="steps">
              <li>
                <span class="steps__k">Au collège</span>
                <h3>Premiers démontages</h3>
                <p>Changement de disque, réinstallation de système, câbles et poussière. J'apprends en essayant et en notant ce que je casse.</p>
              </li>
              <li>
                <span class="steps__k">Le choix du lycée</span>
                <h3>Le Bac Pro CIEL</h3>
                <p>Je choisis une voie professionnelle avec de la pratique. L'électricité, l'électronique et les réseaux me donnent une vision complète d'une installation.</p>
              </li>
              <li>
                <span class="steps__k">Aujourd'hui</span>
                <h3>La technique au quotidien</h3>
                <p>Ateliers, stages et projets : je passe de la théorie au travail en équipe. Je documente ce que je fais pour pouvoir le refaire.</p>
              </li>
            </ol>
            <h2>Et la suite ?</h2>
            <p>Mon objectif est de continuer en BTS CIEL. Je veux travailler sur des réseaux et de la cybersécurité, dans un métier où l'on touche à la fois le matériel et les logiciels.</p>
          `
        },
        {
          slug: "mes-qualites",
          title: "Mes qualités",
          icon: "star",
          lede: "Quatre qualités qui reviennent souvent quand on travaille avec moi.",
          body: `
            <p>Je les cite parce qu'elles se voient en atelier et en stage, pas parce qu'elles sont inscrites sur un bulletin.</p>
            <h3>Curieux</h3>
            <p>Quand un système fonctionne, je regarde le journal pour comprendre comment. C'est comme ça que j'ai appris à lire une erreur réseau au lieu d'appuyer au hasard sur « redémarrer ».</p>
            <h3>Rigoureux</h3>
            <p>Je repère mes câbles, je note les adresses et je range mes outils. Une installation propre se dépanne trois mois plus tard. Un câble sans étiquette ne me sert à rien.</p>
            <h3>Patient</h3>
            <p>Une panne ne se règle pas en un clic. Je teste une hypothèse à la fois et je recommence. Cela m'aide aussi quand j'explique un logiciel à quelqu'un qui le découvre.</p>
            <h3>Esprit d'équipe</h3>
            <p>En atelier, on partage les postes et les mesures. Dire clairement où l'on en est évite de refaire deux fois le même travail.</p>
            <p>Ces qualités ne sont pas des acquis définitifs. La rigueur, par exemple, se travaille encore à chaque nouveau matériel.</p>
          `
        }
      ]
    },
    {
      id: "bac-pro",
      num: "02",
      name: "Présentation Bac Pro",
      short: "Bac Pro",
      icon: "book",
      c1: "#1E40AF",
      c2: "#2563EB",
      accent: "#60A5FA",
      ink: "#ffffff",
      tagline: "La formation, les compétences et le terrain.",
      intro: "CIEL signifie cybersécurité, informatique et réseaux, électronique. Cette branche présente la formation, ce que j'y apprends et ce que j'en fais.",
      pages: [
        {
          slug: "le-bac-pro",
          title: "Le Bac Pro CIEL",
          icon: "book",
          lede: "Un diplôme professionnel qui relie l'électricité, l'électronique, l'informatique et les réseaux.",
          body: `
            <p>Le Bac Pro CIEL prépare aux métiers de l'installation, de la maintenance et du support : postes de travail, réseaux, équipements électroniques et objets connectés. La formation garde un tronc commun et ajoute un gros volume d'ateliers.</p>
            <p>On y apprend des gestes, mais aussi des règles de sécurité, la lecture de schémas et la rédaction de comptes rendus. C'est cette partie écrite qui fait la différence le jour d'un oral.</p>
            <h2>Les grands chapitres</h2>
            <ul>
              <li><strong>Électricité et électronique :</strong> circuits, mesure, soudure, composants.</li>
              <li><strong>Informatique :</strong> systèmes d'exploitation, maintenance, sauvegarde.</li>
              <li><strong>Réseaux :</strong> câblage, adressage IP, VLAN, équipements.</li>
              <li><strong>Cybersécurité :</strong> mots de passe, mises à jour, droits, sauvegardes.</li>
            </ul>
            <h2>Les temps forts</h2>
            <dl class="facts">
              <dt>Durée</dt><dd>3 ans, dont des PFMP</dd>
              <dt>Pratique</dt><dd>Un atelier et un plateau réseau</dd>
              <dt>PFMP</dt><dd>22 semaines en entreprise</dd>
              <dt>Après le bac</dt><dd>BTS CIEL, BTS SIO, vie active</dd>
            </dl>
            <p>Le diplôme se prépare en contrôle continu et en épreuves finales. Le chef-d'œuvre et les PFMP comptent autant que les notes : il faut savoir expliquer ce qu'on a fait et pourquoi.</p>
          `
        },
        {
          slug: "mes-competences",
          title: "Mes compétences",
          icon: "chip",
          lede: "Ce que je sais faire aujourd'hui, et ce que je continue d'apprendre.",
          body: `
            <p>Je distingue ce que je fais seul, ce qui demande encore un mode opératoire, et ce que je découvre. C'est plus honnête qu'une barre pleine partout.</p>
            <h2>Techniques</h2>
            <ul class="skills">
              <li><span>Câblage réseau et brassage</span><span class="lvl lvl--3">autonome</span></li>
              <li><span>Montage et maintenance de PC</span><span class="lvl lvl--3">autonome</span></li>
              <li><span>Adressage IP et VLAN</span><span class="lvl lvl--2">en progrès</span></li>
              <li><span>Configuration de switch</span><span class="lvl lvl--2">en progrès</span></li>
              <li><span>Soudure et mesure électronique</span><span class="lvl lvl--2">en progrès</span></li>
              <li><span>Linux en ligne de commande</span><span class="lvl lvl--1">découverte</span></li>
              <li><span>Bonnes pratiques de sécurité</span><span class="lvl lvl--1">découverte</span></li>
            </ul>
            <h2>Savoir-être</h2>
            <ul>
              <li>Respecter une procédure et vérifier avant de brancher.</li>
              <li>Travailler proprement et ranger le poste.</li>
              <li>Dire où j'en suis, demander quand je bloque.</li>
              <li>Écouter une consigne jusqu'au bout avant de commencer.</li>
            </ul>
            <p>Le reste s'apprend en stage. Je note à chaque période ce que je sais faire seul et ce que je dois encore travailler.</p>
          `
        },
        {
          slug: "mes-motivations",
          title: "Mes motivations",
          icon: "flag",
          lede: "Pourquoi je choisis une voie technique, et ce que je veux en faire.",
          body: `
            <p>Ce qui me motive, c'est le moment où un système se remet à fonctionner. Un poste qui a perdu son réseau, une salle qui ne peut plus imprimer : il y a un problème concret, des hypothèses, puis une solution. Je trouve ça plus satisfaisant qu'un exercice sur papier.</p>
            <p>J'aime aussi que la formation soit utile. Une entreprise, un lycée ou une association ont besoin de réseaux qui tiennent. Un technicien qui comprend et répare vite apporte quelque chose de mesurable.</p>
            <h2>Mes objectifs</h2>
            <ol class="steps">
              <li>
                <span class="steps__k">Étape 1</span>
                <h3>Obtenir le Bac Pro CIEL</h3>
                <p>Valider les compétences, réussir les PFMP et présenter un chef-d'œuvre dont je peux parler.</p>
              </li>
              <li>
                <span class="steps__k">Étape 2</span>
                <h3>Entrer en BTS CIEL</h3>
                <p>Approfondir les réseaux et la cybersécurité, en gardant une part de pratique.</p>
              </li>
              <li>
                <span class="steps__k">Étape 3</span>
                <h3>Devenir technicien</h3>
                <p>Travailler dans un service informatique ou chez un prestataire, sur le réseau et le support.</p>
              </li>
            </ol>
            <p>La cybersécurité m'attire pour la même raison : il faut comprendre un système normal pour repérer ce qui ne l'est pas. C'est un domaine où l'on apprend toute sa vie.</p>
          `
        },
        {
          slug: "mes-stages",
          title: "Mes stages",
          icon: "building",
          lede: "Deux périodes en entreprise pour voir le métier en vrai, et pas seulement en atelier.",
          body: `
            <p>Les PFMP sont obligatoires : 22 semaines sur les trois ans. J'ai choisi des structures où l'on touche au réseau et au support, pas seulement à la vente de matériel.</p>
            <h2>Ce que j'ai fait</h2>
            <ul>
              <li>Préparer et configurer des postes de travail avant leur mise en service.</li>
              <li>Tirer et repérer des câbles, puis vérifier les prises avec un testeur.</li>
              <li>Répondre à des tickets simples : connexion, imprimante, messagerie.</li>
              <li>Faire l'inventaire du matériel et mettre à jour un tableau de suivi.</li>
              <li>Ranger l'atelier et respecter les consignes de sécurité.</li>
            </ul>
            <h2>Ce que j'en retiens</h2>
            <p>La méthode avant la vitesse. En entreprise, un bricolage rapide peut bloquer une équipe entière. J'ai aussi appris à expliquer simplement ce que je fais à quelqu'un qui n'est pas technicien.</p>
            <p>Le stage m'a montré qu'un réseau ne s'arrête jamais vraiment : il faut prévoir une panne, une sauvegarde et un plan B. C'est ce qui me donne envie de continuer dans ce domaine.</p>
            <dl class="facts">
              <dt>Recherche</dt><dd>Prochaine PFMP à préparer</dd>
              <dt>Domaines visés</dt><dd>Réseau, maintenance, support</dd>
              <dt>Savoir-faire clés</dt><dd>Câblage, diagnostic, méthode</dd>
            </dl>
          `
        }
      ]
    },
    {
      id: "passion",
      num: "03",
      name: "Passion",
      short: "Passion",
      icon: "gamepad",
      c1: "#0B7F76",
      c2: "#0D9488",
      accent: "#2DD4BF",
      ink: "#ffffff",
      tagline: "Ce que je fais quand je ne suis pas en cours.",
      intro: "Trois activités qui occupent mon temps libre et nourrissent ma pratique. Elles ne sont pas là pour remplir une page : chacune m'apprend quelque chose.",
      pages: [
        {
          slug: "informatique",
          title: "Informatique",
          icon: "monitor",
          lede: "Mon terrain de jeu : les machines, les systèmes et le réseau de la maison.",
          body: `
            <p>Chez moi, j'ai monté un petit laboratoire : un serveur récupéré, un switch, quelques machines virtuelles. Je m'en sers pour tester des installations avant de les reproduire en atelier.</p>
            <p>J'aime l'idée de réutiliser du matériel. Une machine un peu ancienne, un disque et un système libre suffisent pour héberger un site ou sauvegarder des fichiers. Cela demande de la patience et beaucoup de lecture de messages d'erreur.</p>
            <h2>Ce que je pratique</h2>
            <ul>
              <li>Installation de Linux et découverte du terminal.</li>
              <li>Montage, nettoyage et diagnostic de PC.</li>
              <li>Petit réseau local : adresses, partages, sauvegardes.</li>
              <li>Quelques pages web en HTML et CSS.</li>
            </ul>
            <p>Ce laboratoire me sert aussi en cours : quand un service ne démarre pas, j'ai déjà une raison et un moyen de vérifier. Je note mes essais pour ne pas perdre une soirée sur la même erreur.</p>
          `
        },
        {
          slug: "jeux-video",
          title: "Jeux vidéo",
          icon: "gamepad",
          lede: "Jouer, mais aussi comprendre comment un jeu est construit.",
          body: `
            <p>Je joue surtout à des jeux de gestion, de stratégie et de construction. Ce qui me plaît, c'est d'optimiser : une chaîne de production, un itinéraire, une équipe. Un bon jeu est un système de règles qu'on apprend en jouant.</p>
            <p>Minecraft occupe une place à part. J'ai appris la redstone pour automatiser des portes et des circuits, puis j'ai aidé à installer un serveur pour des amis. C'est souvent là que mes questions de réseau ont commencé.</p>
            <h2>Ce que j'en retire</h2>
            <ul>
              <li>Lire une documentation pour progresser, en français ou en anglais.</li>
              <li>Tester une idée, échouer, corriger et recommencer.</li>
              <li>Jouer en équipe et communiquer proprement.</li>
              <li>Un peu de vocabulaire technique en anglais.</li>
            </ul>
            <p>Je garde un temps limité pour les jeux : en semaine, les cours et les entraînements passent avant. Un jeu doit rester un plaisir, pas un second travail.</p>
          `
        },
        {
          slug: "sport",
          title: "Sport",
          icon: "ball",
          lede: "Le sport, c'est mon autre école de la rigueur.",
          body: `
            <p>Je pratique le football en club depuis plusieurs années et je cours un peu en complément. Deux entraînements et un match par semaine, avec les déplacements et la préparation du matériel.</p>
            <p>Le football m'a appris deux choses utiles en atelier : on dépend des autres, et une erreur se paie. Un joueur qui ne suit pas sa consigne laisse un espace. Un câble mal repéré peut faire tomber un service.</p>
            <h2>Ce que le sport m'apporte</h2>
            <ul>
              <li>De l'endurance pour rester concentré en cours et en atelier.</li>
              <li>L'habitude de s'échauffer et de respecter les consignes de sécurité.</li>
              <li>La communication : dire où l'on est et ce que l'on va faire.</li>
              <li>La gestion d'un résultat : on gagne, on perd, on recommence.</li>
            </ul>
            <p>Après le lycée, je veux garder une activité régulière. Un technicien passe beaucoup de temps devant un écran ; bouger fait partie du métier.</p>
          `
        }
      ]
    },
    {
      id: "projets",
      num: "04",
      name: "Mes projets",
      short: "Projets",
      icon: "bulb",
      c1: "#92400E",
      c2: "#B45309",
      accent: "#FBBF24",
      ink: "#ffffff",
      tagline: "Des idées, du câble et de la méthode.",
      intro: "Trois réalisations de la classe, du laboratoire ou de ma chambre. Pour chacune : le besoin, les étapes et ce que j'ai appris.",
      pages: [
        {
          slug: "lampe-connectee",
          title: "Lampe connectée",
          icon: "bulb",
          lede: "Une lampe pilotée depuis le téléphone, montée de A à Z en atelier.",
          body: `
            <p>Le projet est né d'un exercice d'électronique : une carte ESP32, un ruban de LED et un capteur. Nous voulions une lampe qui change de couleur et s'éteint à distance, sans application propriétaire.</p>
            <p>J'ai réalisé le schéma, câblé les composants sur une plaque, puis écrit une petite page web servie par la carte. Le boîtier a été découpé dans du contreplaqué et percé à la scie cloche. L'ensemble fonctionne sur le Wi-Fi de la salle.</p>
            <h2>Les étapes</h2>
            <ol class="steps">
              <li>
                <span class="steps__k">Conception</span>
                <h3>Le schéma</h3>
                <p>Choix de la carte, du capteur et de l'alimentation. Vérification des tensions avant de brancher quoi que ce soit.</p>
              </li>
              <li>
                <span class="steps__k">Réalisation</span>
                <h3>Le câblage</h3>
                <p>Montage sur plaque d'essai, soudure des connecteurs et repérage des fils. Test à chaque étape.</p>
              </li>
              <li>
                <span class="steps__k">Programmation</span>
                <h3>Le contrôle</h3>
                <p>Page web locale, boutons de couleur et mode automatique. Le code est commenté pour être repris par un camarade.</p>
              </li>
              <li>
                <span class="steps__k">Finition</span>
                <h3>Le boîtier</h3>
                <p>Découpe, ponçage, passage des câbles. La carte est fixée et protégée de la poussière.</p>
              </li>
            </ol>
            <dl class="facts">
              <dt>Matériel</dt><dd>ESP32, ruban LED, capteur</dd>
              <dt>Compétences</dt><dd>Câblage, code, Wi-Fi</dd>
              <dt>État</dt><dd>Terminé et présenté en cours</dd>
            </dl>
            <p>Si je devais recommencer, je ferais un schéma plus propre dès le début et je prévoirais l'alimentation avant la carte. Le résultat fonctionne, mais la documentation reste la partie la plus utile.</p>
          `
        },
        {
          slug: "maquette-reseau",
          title: "Maquette réseau",
          icon: "network",
          lede: "Un réseau d'entreprise complet, simulé puis câblé à l'atelier.",
          body: `
            <p>L'objectif était de relier trois services avec des droits différents : administration, atelier et accueil. Chaque service a son réseau local, ses adresses et ses accès. Le tout a d'abord été monté dans un simulateur, puis reproduit avec un switch et des postes.</p>
            <p>J'ai défini le plan d'adressage avec l'aide du professeur, configuré les ports du switch et vérifié que chaque machine pouvait joindre les serveurs autorisés. Les tests ont demandé plus de temps que l'installation.</p>
            <h2>Ce que la maquette contient</h2>
            <ul>
              <li>Trois VLAN et un plan d'adressage écrit.</li>
              <li>Un switch configuré et un routeur simulé.</li>
              <li>Des règles simples pour limiter les accès entre services.</li>
              <li>Un schéma et un tableau de tests.</li>
            </ul>
            <h2>Ce que j'ai appris</h2>
            <p>Un réseau se documente avant de se câbler. Sur la première version, deux postes avaient la même adresse : le symptôme était clair, la cause beaucoup moins. J'ai repris le plan, ajouté des étiquettes et recommencé les tests.</p>
            <dl class="facts">
              <dt>Outils</dt><dd>Packet Tracer, switch, câbles</dd>
              <dt>Rôle</dt><dd>Conception et tests</dd>
              <dt>Compétences</dt><dd>VLAN, adressage, diagnostic</dd>
            </dl>
          `
        },
        {
          slug: "veille-technologique",
          title: "Veille technologique",
          icon: "news",
          lede: "Comment je reste à jour sans y passer mes nuits.",
          body: `
            <p>La veille n'est pas un long rapport : c'est une habitude. Je prends vingt minutes par semaine pour lire les alertes de sécurité et les nouveautés qui touchent les réseaux ou les objets connectés.</p>
            <p>Je note ce que je comprends, la source, et un exemple concret. Si une faille touche un routeur domestique, je vérifie si le mien est concerné. C'est plus parlant qu'une liste de titres recopiés.</p>
            <h2>Ma méthode</h2>
            <ol class="steps">
              <li>
                <span class="steps__k">Sources</span>
                <h3>Trois sources fiables</h3>
                <p>Les alertes publiques de cybersécurité, la documentation des équipements et quelques chaînes techniques.</p>
              </li>
              <li>
                <span class="steps__k">Notes</span>
                <h3>Une fiche par sujet</h3>
                <p>Le problème, la solution et ce que je peux tester chez moi. Une page suffit.</p>
              </li>
              <li>
                <span class="steps__k">Pratique</span>
                <h3>Un essai quand c'est possible</h3>
                <p>Mise à jour d'un appareil, vérification d'une sauvegarde, changement d'un mot de passe.</p>
              </li>
              <li>
                <span class="steps__k">Recul</span>
                <h3>Pas d'alarmisme</h3>
                <p>Je vérifie la source avant de partager. Une rumeur copiée ne protège personne.</p>
              </li>
            </ol>
            <p>Cette habitude m'aide aussi pour les oraux : je peux expliquer un sujet avec un exemple récent, et dire honnêtement ce que je n'ai pas encore testé.</p>
          `
        }
      ]
    },
    {
      id: "contact",
      num: "05",
      name: "Contact",
      short: "Contact",
      icon: "mail",
      c1: "#9D174D",
      c2: "#BE185D",
      accent: "#F472B6",
      ink: "#ffffff",
      tagline: "Un stage, une question ? Voici comment me trouver.",
      intro: "Pour un stage, une question ou un échange. Trois pages rassemblent mes coordonnées, mon CV et les réponses aux questions qui reviennent.",
      pages: [
        {
          slug: "me-joindre",
          title: "Me joindre",
          icon: "mail",
          lede: "Un stage, une question, un projet ? Écrivez-moi.",
          body: `
            <p>Le plus simple reste le mail. Je lis les messages en fin de journée et je réponds en général sous deux jours. Un message court avec le contexte suffit : qui vous êtes, ce que vous proposez et ce que vous attendez.</p>
            <p>Écrivez-moi à <a href="mailto:prenom.nom@exemple.fr">prenom.nom@exemple.fr</a>. Un message court et précis m'aide à répondre utilement.</p>
            <dl class="facts">
              <dt>Email</dt><dd><a href="mailto:prenom.nom@exemple.fr">prenom.nom@exemple.fr</a></dd>
              <dt>Réponse</dt><dd>Sous 48 h en semaine</dd>
              <dt>Recherche</dt><dd>Stage en réseau et maintenance</dd>
              <dt>Zone</dt><dd>France, mobilité locale</dd>
            </dl>
            <p>Pour un stage, précisez les dates et le type de missions. Je peux envoyer mon CV en PDF et organiser un échange au lycée.</p>
          `
        },
        {
          slug: "mon-cv",
          title: "Mon CV",
          icon: "id",
          lede: "Formation, expériences et compétences, en une page.",
          body: `
            <p>La version en ligne résume mon parcours. Le PDF reprend les mêmes informations, en une page lisible.</p>
            <h2>Formation</h2>
            <ul>
              <li><strong>Bac Pro CIEL :</strong> cybersécurité, informatique et réseaux, électronique. En cours.</li>
              <li><strong>Diplôme national du brevet :</strong> obtenu.</li>
            </ul>
            <h2>Expériences</h2>
            <ul>
              <li><strong>PFMP en support informatique :</strong> préparation de postes, tickets de niveau 1, inventaire.</li>
              <li><strong>PFMP en réseau :</strong> câblage, repérage, tests et documentation.</li>
              <li><strong>Projets de classe :</strong> lampe connectée, maquette réseau.</li>
            </ul>
            <h2>Compétences</h2>
            <ul>
              <li>Réseau : câblage, adressage IP, VLAN, tests.</li>
              <li>Maintenance : montage, installation, diagnostic.</li>
              <li>Électronique : soudure, mesure, lecture de schéma.</li>
              <li>Langues : français, anglais technique.</li>
            </ul>
            <dl class="facts">
              <dt>PDF</dt><dd>Disponible sur demande</dd>
              <dt>Mise à jour</dt><dd>2026</dd>
            </dl>
          `
        },
        {
          slug: "questions-frequentes",
          title: "Questions fréquentes",
          icon: "chat",
          lede: "Trois questions qui reviennent souvent.",
          body: `
            <details class="faq">
              <summary>Est-ce que tu cherches un stage ?</summary>
              <p>Oui. Je cherche une PFMP dans le réseau, la maintenance ou le support. Les dates dépendent du calendrier du lycée. Écrivez-moi et je vous confirme la période exacte.</p>
            </details>
            <details class="faq">
              <summary>Quel matériel utilises-tu ?</summary>
              <p>Pour les projets : ESP32, Arduino, un switch et du petit matériel de mesure. Sur mon ordinateur, Linux et quelques machines virtuelles pour tester. Je m'adapte surtout aux équipements de l'entreprise.</p>
            </details>
            <details class="faq">
              <summary>Pourquoi le Bac Pro CIEL ?</summary>
              <p>Pour apprendre un métier concret, avec les mains et la tête. J'aime autant câbler un réseau que chercher pourquoi un service refuse de démarrer. C'est une formation qui donne des compétences vérifiables.</p>
            </details>
            <p>Si votre question n'est pas là, écrivez-moi : je réponds et j'ajoute la réponse à cette page.</p>
          `
        }
      ]
    }
  ]
};
