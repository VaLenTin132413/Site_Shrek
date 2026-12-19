const bouton = document.getElementById("btnCombat");
const resultat = document.getElementById("resultat");

bouton.addEventListener("click", commencerCombat);

function commencerCombat() {

    let shrek = {
        nom: "Shrek",
        vie: 50,
        attaque: 7,
        precision: 0.8
    };

    let lord = {
        nom: "Lord Squaad",
        vie: 80,
        attaque: 10,
        precision: 0.35
    };

    resultat.innerHTML = "";

    function verifierPrecision(personnage) {
        return Math.random() < personnage.precision;
    }

    function attaquer(attacker, defender) {

        resultat.innerHTML += `<p>${attacker.nom} attaque ${defender.nom}</p>`;

        if (verifierPrecision(attacker)) {

            defender.vie -= attacker.attaque;

            resultat.innerHTML +=
                `<p> Touché ! ${defender.nom} perd ${attacker.attaque} PV. Il lui reste ${defender.vie} PV.</p>`;

        } else {

            resultat.innerHTML +=
                `<p> ${attacker.nom} rate son attaque.</p>`;
        }
    }

    while (shrek.vie > 0 && lord.vie > 0) {

        attaquer(shrek, lord);

        if (lord.vie <= 0) {
            break;
        }

        attaquer(lord, shrek);

        resultat.innerHTML += "<hr>";
    }

    if (shrek.vie > 0) {
        resultat.innerHTML += "<h2> Shrek gagne le combat !</h2>";
    } else {
        resultat.innerHTML += "<h2> Lord Squaad gagne le combat !</h2>";
    }
}

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});





const tabs = document.querySelectorAll(".tab");

tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        console.log("Bouton cliqué :", tab.dataset.tab);

        const contenus = document.querySelectorAll(".contenu");

        contenus.forEach(function(contenu) {
            contenu.classList.remove("actif");
        });

        const cible = tab.dataset.tab;

        document.getElementById(cible).classList.add("actif");

    });

});