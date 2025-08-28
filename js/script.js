function resetForm(event) {
    event.preventDefault(); // Empêche l'envoi par défaut du formulaire
    const form = event.target;
    form.reset(); // Réinitialise le formulaire
    window.location.href = "future.html"; // Redirige l'utilisateur vers la page SECRETE !!!
}
