document.getElementById("submit").addEventListener("click", function() {

  // Réponses correctes
  const bonnesReponses = {
    Q1: "Tokyo",
    Q2: "Paris",
    Q3: "Rio de Janeiro",
    Q4: "Australie"
  };

  // Vérifie chaque question
  for (let i = 1; i <= 4; i++) {
    const reponse = document.querySelector(`input[name="Q${i}"]:checked`);
    const message = document.getElementById(`q${i}hided`);

    if (!reponse) {
      message.textContent = "❌ Aucune réponse sélectionnée.";
      message.style.color = "gray";
    } else if (reponse.value === bonnesReponses[`Q${i}`]) {
      message.textContent = "✅ Bonne réponse !";
      message.style.color = "green";
    } else {
      message.textContent = "❌ Mauvaise réponse.";
      message.style.color = "red";
    }
  }

});
