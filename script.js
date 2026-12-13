
const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat-box");

function getNexusResponse(message) {
  const question = message.toLowerCase().trim();

  if (question.includes("bonjour") || question.includes("salut")) {
    return "Bonjour ! 😊 Je suis NEXUS AI. Comment puis-je t'aider ?";
  }

  if (question.includes("qui es-tu")) {
    return "Je suis NEXUS AI, ton assistant intelligent.";
  }

  if (question.includes("ta fonction")) {
    return "Je suis conçu pour répondre à tes questions et t'aider.";
  }

  if (question.includes("merci")) {
    return "Avec plaisir ! 😊";
  }

  if (question.includes("comment ça va")) {
    return "Je vais très bien ! Et toi ?";
  }

  return "Je suis NEXUS AI. Peux-tu préciser ta question ?";
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();

  if (message === "") return;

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
