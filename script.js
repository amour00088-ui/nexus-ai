
const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat-box");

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
  botMessage.textContent =
    "Bonjour ! Je suis NEXUS. J'ai bien reçu ton message : " + message;

  chat.appendChild(botMessage);

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
});
