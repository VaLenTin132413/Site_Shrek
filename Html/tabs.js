const tabs = document.querySelectorAll(".tab");

tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const contenus = document.querySelectorAll(".contenu");

        contenus.forEach(function(contenu) {
            contenu.classList.remove("actif");
        });

        const cible = tab.dataset.tab;

        document.getElementById(cible).classList.add("actif");

    });

});