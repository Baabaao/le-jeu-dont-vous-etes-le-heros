// == Variables scènes ==

let texteForet = 'Le héros poursuit un ogre monstrueux qui a enlevé la fille du forgeron. Il l\'a suivie jusque dans une forêt dense et inquiétante. Les arbres étouffent la lumière et chaque craquement de branche lui rappelle la présence de l\'ogre et le danger pour la jeune fille. Vous avancez à pas silencieux dans la forêt, vos yeux scrutant chaque ombre. L\'ogre est proche et, quelque part dans cette obscurité, la fille du forgeron est prisonnière. Vous tendez aussi l\'oreille et entendez alors des bruits d\'eau, <span id="riviere"> vous appercevez une rivière plus loin derrière des arbres</span>. Devant vous le chemin se divise, vous pouvez aller à gauche vers une caverne sombre et étroite, d\'où s\'échappent des échos inquiétants, à droite vers une construction en pierre ancienne, peut-être un fort ou une tour, qui semble encore habitée'
/* , ou encore vers la rivière que vous venez d\'apercevoir. L\'ogre pourrait avoir besoin de la rivière pour combler sa soif.' */;

let texteTour = 'Après avoir choisi le chemin à droite dans la forêt, le héros arrive devant une tour en pierre ancienne. Malgré son apparence abîmée par le temps, la tour semble habité : de la fumée s\'échappe d\'une cheminée branlante, et on entend des craquements venant de l\'intérieur. L\'air est lourd et chargé de tension. L\'ogre pourrait s\'y trouver, et la fille du forgeron être retenue à l\'intérieur ou à proximité. Vous vous tenez devant la tour. Ses murs sont couverts de lierre, et certaines pierres semblent prêtes à tomber. Pourtant, des signes de vie sont présents : une lumière vacille à travers une fenêtre fissurée et de petits bruits proviennent de l\'intérieur. Devant vous, le chemin se divise à nouveau.';

let texteTourFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux de retourner en arrière ou d\'avancer vers la clairière';

let textePrairie = 'Après avoir quitté la tour, le héros s\'avance dans une clairière lugubre. Au bout, un lac noir reflète à peine les arbres environnants. Plus il s\'approche, plus l\'obscurité devient oppressante. Vous avancez dans la clairière. Un lac noir se dessine devant vous, et l\'air devient glacial. Soudain, le noir total vous engloutit. Une force invisible vous attire vers le lac…';

let textePrairieLumiere = 'Une épée scintillante surgit du lac, et une femme fantomatique apparaît, vous poussant doucement vers l\'arme. Votre cœur bat à tout rompre, et vous sentez la présence menaçante derrière vous. Au dernier moment, vous réussissez à vous écarter de la femme fantomatique, utilisant un mouvement rapide et précis. La femme s\'empale sur l\'épée à votre place, disparaissant dans un cri silencieux. Vous récupérez l\'épée et l\'ajoutez à votre inventaire, tremblant mais vivant. Sur la droite, vous appercevez une vieille batisse en bois !';

let textePrairieFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux d\'aller voir la batisse ou de retourner en arrière !';

let textePrairieMort = 'Le noir total l\'engloutit. Le héros meurt mystérieusement, sans jamais savoir ce qui l\'a frappé.';

let texteBat = 'Après avoir traversé le lac et récupéré l\'épée, le héros arrive devant une vieille bâtisse en bois, délabrée par le temps. Les planches grincent sous le vent, et la structure semble prête à s\'effondrer. En s\'approchant, le héros remarque sur la façade une étrange gravure sur la cheminée, qui semble être une énigme. La bâtisse semble abandonnée depuis des décennies. Cependant, en observant de plus près, vous découvrez une énigme gravée sur la pierre de la cheminée : <br /> "Je suis levé pour protéger, <br /> Je repousse ce qui menace. <br /> Sans moi, le courage ne suffit pas. <br /> Qui suis-je ?"';

let texteBatBouclier = 'La cheminée en pierre s\'ouvre lentement, révélant une cachette secrète. À l\'intérieur se trouve un bouclier en acier, que le héros ajoute à son inventaire. Le héros est désormais mieux protégé pour le combat final contre l\'ogre.';

let texteBatFini = 'Je n\'ai plus rien à faire ici. Il va être temps d\'aller voir ce qu\'il se passe dans la grotte !';

let texteBatMort = 'Une force mystérieuse surgit de la bâtisse, et le héros est instantanément désintégré, disparu dans un éclair de lumière noire.';

let texteMagicien = 'Le héros monte tout en haut de la tour. Au sommet, il découvre un magicien étrange, apparemment fou mais bienveillant. Vous atteignez le sommet de la tour. Devant vous se tient un magicien à l\'allure dégingandée, ses vêtements flottant comme animés par un souffle invisible. Il vous sourit et vous invite à vous asseoir. "Ah, enfin un visiteur !", dit-il d\'une voix chantante. "Prenez donc une collation et une boisson chaude, vous en aurez besoin pour la suite." Après quelques instants, le magicien vous conduit vers le balcon. De là, vous apercevez la caverne sombre de la forêt. "Là-bas vit l\'ogre qui a enlevé la fille du forgeron. Il est féroce et la caverne est truffée de pièges. Aucune lumière ne pénètre dans son antre. Si vous voulez survivre et espérer secourir la jeune fille, vous aurez besoin d\'un objet utile… Mais pour l\'obtenir, vous devez répondre à mon énigme :" <br/> "Je ne peux pas être vue, <br/> mais je guide tous les pas. <br/> Sans moi, le voyageur se perd. <br/> Qui suis-je ?"';

let texteMagicienLumiere = 'Le magicien sourit et vous tend un objet magique lumineux (orbe de lumière), ajouté à votre inventaire. Il explique que cet objet permettra d\'éclairer la caverne et d\'éviter les pièges. Le héros redescend en bas de la tour.';

let texteMagicienMort = 'Le visage du magicien se tord, son rire devient hystérique. Il pousse soudain le héros du balcon. Le héros meurt de la chute, fin dramatique immédiate.';

let texteGrotte = 'Le héros se tient devant l\'entrée de la caverne qu\'il avait repérée depuis la tour. L\'air à l\'intérieur est glacial, et une obscurité totale règne à l\'intérieur. Les murs sont humides et le sol irrégulier, et chaque bruit résonne de façon inquiétante. Vous pénétrez dans la caverne. L\'obscurité est totale, et l\'air est lourd. Le moindre pas est dangereux et les échos de vos mouvements vous font frissonner. Vous savez que l\'ogre vit quelque part plus loin.';

let texteGrotteLumiere = 'La caverne s\'illumine grâce à l\'objet lumineux. Vous pouvez voir clairement le chemin, éviter les pièges et avancer sans encombre. La progression vers le cœur de la caverne et l\'ogre devient possible.';

let texteGrotteMort = 'L\'obscurité totale vous empêche de voir quoi que ce soit. Vous avancez, mais votre pied heurte un trou rempli de pics en bois que vous ne pouviez pas voir. Vous tombez et êtes mortellement blessé, vous êtes mort !';

let texteOgre = 'Le héros arrive dans une grande salle humide et sombre, éclairée par le feu de la marmite bouillante. La fille du forgeron est enfermée dans une cage en bois au fond de la salle. L\'ogre, énorme et menaçant, s\'active autour de sa marmite, certainement pour y préparer un repas macabre. Alors que vous entrez dans la pièce, l\'ogre vous voit Il se redresse, massue à la main, et pousse un grondement guttural. "Ah… un invité imprévu ! Vous allez rejoindre votre amie ici !" Il s\'avance vers vous, sa massue prête à frapper. La tension est à son comble…';

let texteOgreVaincu = 'Le héros attaque avec son épée. L\'ogre tente de l\'éviter et lui assène un coup de massue. Grâce au bouclier, le héros bloque le coup puissant. Profitant de l\'ouverture, il contre-attaque et transperce le cœur de l\'ogre avec son épée. L\'ogre s\'effondre, vaincu. Le héros libère la fille du forgeron de sa cage. Elle est saine et sauve, et l\'aventure se termine triomphalement.';

let texteOgreSansArme = 'Le héros tente de se défendre, mais il est complètement désarmé. L\'ogre l\'attrape sans effort, le ligote et le place dans la marmite avec la fille du forgeron.';

let texteOgreSansBouclier = 'Le héros frappe de toutes ses forces avec son épée. L\'ogre esquive habilement et riposte d\'un violent coup de massue, tuant instantanément le héros !';

let texteRiviere = "Vous vous aventurez plus profondément dans la forêt, vous arrivez à la rivière en faisant le moins de bruit possible au cas où l'ogre serait présent. Tandis que vous vous approchez lentement de l'eau, vous apercevez quelque chose qui brille au fond de celle-ci. Vous plongez pour voir de plus près ce qu'est cet objet, vous ressortez avec un anneau doré plein de boue. Vous le mettez mais apercevez alors des spectres et le retirez instantanément. Mais d'où peut bien venir cet anneau...";

// == Variables globales ==

let inventory = [];
const newItem = new Audio('sons/new-item.mp3');

// == Fonctions globales ==

// Fonction qui affiche la scène de la mort
function mort() {

    image.setAttribute("src", "img/fond-noir.jpg");
    image.setAttribute("alt", "image de fond noir");

    choices.innerHTML = "";

    setTimeout(() => {

        image.setAttribute("src", "img/died.jpg");
        image.setAttribute("alt", "image de mort");

        storyText.textContent = "Vous avez perdu. Voulez-vous rejouer ?";

        const rejouer = document.createElement("p");
        rejouer.textContent = "Rejouer";
        choices.appendChild(rejouer);
        rejouer.addEventListener("click", () => {

            sceneDepart();
        })
    }, 6000);
}

// Fonction de gestion des images dans l'inventaire

function inventoryImg(item) {
        
    if (item == 'lumiere') {

        lumiere = document.createElement("img");

        lumiere.setAttribute("src", "img/lumiere.png");
        lumiere.setAttribute("alt", "image de l'objet lumière");

        inventaire.appendChild(lumiere);

    } else if (item == 'epee') {

        epee = document.createElement("img");

        epee.setAttribute("src", "img/epee.png");
        epee.setAttribute("alt", "image d'épée");

        inventaire.appendChild(epee);

    } else if (item == 'bouclier') {

        bouclier = document.createElement("img");

        bouclier.setAttribute("src", "img/bouclier.png");
        bouclier.setAttribute("alt", "image de bouclier");

        inventaire.appendChild(bouclier);

    } else if (item == "anneau") {

        anneau = document.createElement("img");

        anneau.setAttribute("src", "img/anneau.png");
        anneau.setAttribute("alt", "image de l'anneau");

        inventaire.appendChild(anneau);
    };

    newItem.play(); /* Son joué lors de la récuparation d'un objet */  
}

// == Fonctions scènes ==

// Fonction qui affiche la scène de la forêt
function sceneForet() {

    image.setAttribute("src", "img/foret.jpg");
    image.setAttribute("alt", "Image de forêt");

    storyText.innerHTML = texteForet;
    
    choices.innerHTML = "";

    const choix1 = document.createElement("p");
    choix1.textContent = "Aller à gauche vers la caverne obscure";
    choix1.addEventListener("click", () => {
        sceneGrotte();
    });

    const choix2 = document.createElement("p");
    choix2.textContent = "Aller à droite vers la construction en pierre";
    choix2.addEventListener("click", () => {
        sceneTour();
    });

    const choix3 = document.querySelector("#riviere");
    choix3.addEventListener("click", () => {
        sceneRiviere();
    });
    
    choices.appendChild(choix1);
    choices.appendChild(choix2);

}

// Fonction qui affiche la scène de la tour
function sceneTour() {
    image.setAttribute("src", "img/tour.jpg");
    image.setAttribute("alt", "Image de tour");

    storyText.textContent = texteTour;

    choices.innerHTML = "";

    if (inventory.includes('lumiere')) {
        storyText.textContent = texteTourFinie;

        const choix1 = document.createElement("p");
        choix1.textContent = "Repartir vers la forêt";
        choix1.addEventListener("click", () => {
            sceneForet();
        });

        const choix2 = document.createElement("p");
        choix2.textContent = "Partir vers la plaine";
        choix2.addEventListener("click", () => {
            scenePrairie();
        });

        choices.appendChild(choix1);
        choices.appendChild(choix2);

    }  else {
        const choix1 = document.createElement("p");
        choix1.textContent = "Aller à gauche et rentre dans la tour.";
        choix1.addEventListener("click", () => {
            sceneMagicien();
        });

        const choix2 = document.createElement("p");
        choix2.textContent = "Aller à droite et partir vers la clairière.";
        choix2.addEventListener("click", () => {
            scenePrairie();
        });

        const choix3 = document.createElement("p");
        choix3.textContent = "Faire demi-tour et revenir vers la forêt";
        choix3.addEventListener("click", () => {
            sceneForet();
        });

        choices.appendChild(choix1);
        choices.appendChild(choix2);
        choices.appendChild(choix3);
    };

    
}

// Fonction qui affiche la scène de la prairie
function scenePrairie() { 
    image.setAttribute("src", "img/prairie.jpg");
    image.setAttribute("alt", "Image de prairie");

    storyText.textContent = textePrairie;

    choices.innerHTML = "";

    if (inventory.includes('epee')) {
        storyText.textContent = textePrairieFinie;

        const choix1 = document.createElement("p");
        choix1.textContent = "Continuer après le lac vers le vieux bâtiment en bois";
        choix1.addEventListener("click", () => {
            sceneBat();
        });

        const choix2 = document.createElement("p");
        choix2.textContent = "Retourner en arrière vers la tour.";
        choix2.addEventListener("click", () => {
            sceneTour();
        });

        choices.appendChild(choix1);
        choices.appendChild(choix2);
        
    } else if (inventory.includes('lumiere')) {
        setTimeout(() => {
            storyText.textContent = textePrairieLumiere;

            inventory.push('epee');
            inventoryImg('epee');

            const choix1 = document.createElement("p");
            choix1.textContent = "Continuer après le lac vers le vieux bâtiment en bois";
            choix1.addEventListener("click", () => {
            sceneBat();
            });

            const choix2 = document.createElement("p");
            choix2.textContent = "Retourner en arrière vers la tour.";
            choix2.addEventListener("click", () => {
            sceneTour();
            });

            choices.appendChild(choix1);
            choices.appendChild(choix2);
        }, 7000);
    } else {
        setTimeout(() => {
            storyText.textContent = textePrairieMort;

            mort();
        }, 7000);
    };
}

// Fonction qui affiche la scène du bâtiment
function sceneBat() {
    image.setAttribute("src", "img/batiment.jpg");
    image.setAttribute("alt", "Image d'un batiment");

    storyText.innerHTML = texteBat;

    choices.innerHTML = "";

    if (inventory.includes("bouclier")) {
        storyText.textContent = texteBatFini;

        const choix1 = document.createElement("p");
        choix1.textContent = "Retourner vers la clairière."
        choix1.addEventListener("click", () => {
            scenePrairie();
        });

        choices.appendChild(choix1)
    } else {

        const choix1 = document.createElement("p");
        choix1.textContent = "Le casque";
        choix1.addEventListener("click", () => {
            storyText.textContent = texteBatMort;

            mort();
        });

        const choix2 = document.createElement("p");
        choix2.textContent = "Le bouclier";
        choix2.addEventListener("click", () => {

            storyText.textContent = texteBatBouclier;

            inventory.push("bouclier");
            inventoryImg("bouclier");

            choices.innerHTML = "";

            succesEnigmes.innerHTML = "2/2";

            const choix1 = document.createElement("p");
            choix1.textContent = "Retourner vers la clairière.";
            choix1.addEventListener("click", () => {
                scenePrairie();
            });

            choices.appendChild(choix1);
        });

        const choix3 = document.createElement("p");
        choix3.textContent = "L'épée";
        choix3.addEventListener("click", () => {
            storyText.textContent = texteBatMort;

            mort();
        });

        choices.appendChild(choix1);
        choices.appendChild(choix2);
        choices.appendChild(choix3);
    };
    
}

// Fonction qui affiche la scène du magicien
function sceneMagicien() {

    image.setAttribute("src", "img/magicien.jpg");
    image.setAttribute("alt", "Image de magicien");

    storyText.innerHTML = texteMagicien;

    choices.innerHTML = "";

    const choix1 = document.createElement("p");
    choix1.textContent = "Le vent";
    choix1.addEventListener("click", () => {
        storyText.textContent = texteMagicienMort;

        mort();
    });

    const choix2 = document.createElement("p");
    choix2.textContent = "La lumière";
    choix2.addEventListener("click", () => {

        storyText.textContent = texteMagicienLumiere;

        inventory.push('lumiere');
        inventoryImg('lumiere');

        choices.innerHTML = "";

        succesEnigmes.innerHTML = "1/2";

        const choix4 = document.createElement("p");
        choix4.textContent = "Retourner dans la forêt pour prendre le chemin de la caverne.";
        choix4.addEventListener("click", () => {

            sceneForet();
        });

        const choix5 = document.createElement("p");
        choix5.textContent = "Aller vers la plaine, un nouveau chemin qui pourrait mener à d'autres surprises.";
        choix5.addEventListener("click", () => {

            scenePrairie();
        });

        choices.appendChild(choix4);
        choices.appendChild(choix5);
    });

    const choix3 = document.createElement("p");
    choix3.textContent = "L'ombre";
    choix3.addEventListener("click", () => {

        storyText.textContent = texteMagicienMort;

        mort();
    });

    choices.appendChild(choix1);
    choices.appendChild(choix2);
    choices.appendChild(choix3);
}

function sceneGrotte() {

    image.setAttribute("src", "img/grotte.jpg");
    image.setAttribute("alt", "Image de grotte");

    storyText.textContent = texteGrotte;

    choices.innerHTML = "";

    if (inventory.includes("lumiere")) {
        storyText.textContent = texteGrotteLumiere;

        const choix = document.createElement("p");
        choix.textContent = "Avancer prudemment plus profondément dans la caverne vers l'ogre et la fille du forgeron.";
        choix.addEventListener("click", () => {

            sceneOgre();
        });

        choices.appendChild(choix);
    } else {
        storyText.textContent = texteGrotteMort;

        mort();
    };
}

function sceneOgre() {

    image.setAttribute("src", "img/ogre.jpg");
    image.setAttribute("alt", "Image de l'ogre");

    storyText.textContent = texteOgre;

    choices.innerHTML = "";


    if (inventory.includes("anneau") && !inventory.includes("epee")) {

        setTimeout(() => {

            storyText.textContent = "Le héros enfile l'anneau autour de son doigt et devient invisible aux yeux de l'ogre et de la fille du forgeron. Il en profite pour la délivrer et de s'enfuir avec elle avant de se révéler en enlevant l'anneau.";

            sceneVictoire();

        }, 7000);  
    } else if (inventory.includes("anneau") && inventory.includes("epee")) {

        setTimeout(() => {

            storyText.textContent = "Le héros, invisible grâce à l'anneau doré, se faufile derrière l'ogre et lui assène un coup mortel au niveau de la nuque. Il enlève ensuite l'anneau et sauve la fille du forgeron";

            succesOgre.innerHTML = "1/1";
            
            sceneVictoire();

        }, 7000);
    } else if (!inventory.includes("epee") && !inventory.includes("bouclier")) {

        setTimeout(() => {

            storyText.textContent = texteOgreSansArme;

            mort(); 

        }, 7000);
    } else if (!inventory.includes("bouclier") && inventory.includes("epee")) {

        setTimeout(() => {

            storyText.textContent = texteOgreSansBouclier;

            mort();

        }, 7000);
    } else {

        setTimeout(() => {

            storyText.textContent = texteOgreVaincu;

            succesOgre.innerHTML = "1/1";

            sceneVictoire();

        }, 7000);  
    };
}

function sceneRiviere() {

    image.setAttribute("src", "img/riviere.png");
    image.setAttribute("alt", "image de la rivière");

    storyText.textContent = texteRiviere;

    choices.innerHTML = "";

    if (inventory.includes("anneau")) {

        storyText.textContent = "Il n'y a plus rien à faire ici, vous pouvez repartir dans la forêt.";

        const choix = document.createElement("p");
        choix.textContent = "Revenir en arrière dans la forêt au début des deux chemins."
        choix.addEventListener("click", () => {

            sceneForet();
        });

        choices.appendChild(choix);

    } else {

        setTimeout(() => {

            inventory.push("anneau");
            inventoryImg("anneau");

            succesAnneau.innerHTML = "1/1";

            const choix = document.createElement("p");
            choix.textContent = "Revenir en arrière dans la forêt au début des deux chemins."
            choix.addEventListener("click", () => {

                sceneForet();
            });

            choices.appendChild(choix);

        }, 5000);
    };
    
}

function sceneVictoire() {

    image.setAttribute("src", "img/victoire.jpg");
    image.setAttribute("alt", "Image de victoire");

    choices.innerHTML = "";

    succesSauvetage.innerHTML = "1/1";

    const rejouer = document.createElement("p");
    rejouer.textContent = "Rejouer";
    choices.appendChild(rejouer);
    rejouer.addEventListener("click", () => {

        sceneDepart();
    });
}

function sceneDepart() {

    image.setAttribute("src", "img/start-game.jpg");
    image.setAttribute("alt", "image de départ");

    storyText.innerHTML = 'Bienvenue dans le jeu dont vous êtes le héros. </br> Pour commencer la partie cliquez sur "Start Game".';

    choices.innerHTML = "";
    inventaire.innerHTML = "";
    inventory.length = 0;
}

// == Éléments du dom réutilisable ==

const image = document.querySelector("#scene-image");
const inventaire = document.querySelector("#inventory");
const storyText = document.querySelector("#story-text");
const choices = document.querySelector("#choices");
const succesAnneau = document.querySelector("#succes-anneau");
const succesEnigmes = document.querySelector("#succes-enigmes");
const succesSauvetage = document.querySelector("#succes-sauvetage");
const succesOgre = document.querySelector("#succes-ogre");




// == Code ==

document.addEventListener("DOMContentLoaded", () => {
    if (image.getAttribute("src") === "img/start-game.jpg") {
        image.addEventListener("click", () => {
            sceneForet();
        });
    };

    
});