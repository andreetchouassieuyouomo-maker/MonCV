// ========== FONCTION DE TRADUCTION ==========
// Met a jour tous les elements possedant l'attribut data-fr, data-en ou data-nl
function changeLanguage(lang, event) {
    // Retire la classe active de tous les boutons
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.classList.remove('active');
    });

    // Ajoute la classe active au bouton clique
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Selectionne tous les elements traduisibles
    const elements = document.querySelectorAll('[data-' + lang + ']');

    // Remplace le contenu texte par la traduction correspondante
    elements.forEach(function (el) {
        const valeur = el.getAttribute('data-' + lang);
        if (valeur) {
            el.textContent = valeur;
        }
    });
}

// ========== FONCTION POUR AFFICHER / MASQUER LA CARTE ==========
// Appelee au clic sur l'adresse Charleroi, Belgique
function toggleMap(event) {
    // Empeche le lien de remonter en haut de page
    event.preventDefault();

    const map = document.getElementById('map-container');

    // Bascule entre affichage et masquage
    if (map.style.display === 'block') {
        map.style.display = 'none';
    } else {
        map.style.display = 'block';
    }
}