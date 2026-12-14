
const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat-box");

function getNexusResponse(message) {
  const question = message.toLowerCase().trim();

  if (/bonjour|salut|bonsoir|coucou/.test(question)) {
    return "Bonjour ! 😊 Je suis NEXUS AI. Que pouvons-nous faire aujourd'hui ?";
  }

  if (/qui es-tu|ton nom|présente-toi/.test(question)) {
    return "Je suis NEXUS AI, ton assistant intelligent. Je suis là pour t'aider !";
  }

  if (/comment ça va|tu vas bien/.test(question)) {
    return "Je vais très bien ! 😊 Et toi ?";
  }

  if (/que peux-tu faire|tes fonctions|ta fonction/.test(question)) {
    return "Je peux répondre à tes questions, expliquer des sujets et t'accompagner dans tes projets.";
  }

  if (/merci|je te remercie/.test(question)) {
    return "Avec plaisir ! 😊 NEXUS AI est toujours prêt à t'aider.";
  }

  if (/heure|date/.test(question)) {
    return "Nous pouvons bientôt ajouter une fonction pour afficher la date et l'heure.";
  }

  if (/intelligence artificielle|intelligence/.test(question)) {
    return "L'intelligence artificielle me permettra de mieux comprendre tes demandes et de produire des réponses plus avancées.";
  }

  return "Je suis NEXUS AI. Je n'ai pas encore la réponse à cette question, mais nous allons améliorer mes capacités ! 🚀";
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();

  if (!message) return;

  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.textContent = message;
  chat.appendChild(userMessage);

  const botMessage = document.createElement("div");
  botMessage.className = "message bot";
  botMessage.textContent = getNexusResponse(message);
  chat.appendChild(botMessage);

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
});
