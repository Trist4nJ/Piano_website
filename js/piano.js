
const pianoKeys = document.querySelectorAll(".piano-keys .key");

// Fonction pour jouer un son basé sur la touche pressée
const playSound = (note) => {
    const sound = new Audio(`../tunes/${note}.wav`); // Change la source audio selon la touche
    sound.play(); // Joue le son
}

// Parcourt chaque touche du piano et ajoute un écouteur d'événement pour les clics de souris
pianoKeys.forEach(key => {
    key.addEventListener("click", () => playSound(key.dataset.note)); // Appelle la fonction playSound avec la valeur data-note
});

// Fonction pour jouer le son lorsque des touches du clavier sont pressées
const handleKeyPress = (e) => {
    const keyNoteMap = {
        'q': 'q', 'z': 'z', 's': 's', 'e': 'e', 'd': 'd',
        'f': 'f', 't': 't', 'g': 'g', 'y': 'y', 'h': 'h',
        'u': 'u', 'j': 'j', 'k': 'k', 'o': 'o', 'l': 'l',
        'p': 'p', 'm': 'm'
    };

    if (keyNoteMap[e.key]) {
        const note = keyNoteMap[e.key];
        playSound(note);

        const activeKey = document.querySelector(`[data-note="${note}"]`);
        activeKey.classList.add("active");
        setTimeout(() => {
            activeKey.classList.remove("active");
        }, 150);
    }
}

// Ajoute les écouteurs d'événements
document.addEventListener("keydown", handleKeyPress); // Joue le son lorsque des touches du clavier sont pressées
