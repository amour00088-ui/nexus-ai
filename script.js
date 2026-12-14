


const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat-box");

const STORAGE_KEY = "nexus_chat_history";

function getNexusResponse(message) {
  const question = message.toLowerCase().trim();

  if (/bonjour|salut|bonsoir|coucou/.test(question)) {
    return "Bonjour ! 😊 Je suis NEXUS AI. Comment puis-je t'aider ?";
  }

  if (/qui es-tu|ton nom|présente-toi/.test(question)) {
    return "Je suis NEXUS AI, ton assistant intelligent !";
  }

  if (/comment ça va|tu vas bien/.test(question)) {
    return "Je vais très bien ! 😊 Et toi ?";
  }

  if (/que peux-tu faire|tes fonctions/.test(question)) {
    return "Je peux répondre à tes questions et t'aider dans tes projets.";
  }

  if (/merci/.test(question)) {
    return "Avec plaisir ! 😊";
  }

  return "Je suis NEXUS AI. Je progresse pour mieux t'aider ! 🚀";
}

function addMessage(message, sender) {
  const element = document.createElement("div");
  element.className = "message " + sender;
  element.textContent = message;
  chat.appendChild(element);
}

function saveHistory() {
  try {
    const messages = Array.from(chat.querySelectorAll(".message"))
      .map(element => ({
        text: element.textContent,
        sender: element.classList.contains("user") ? "user" : "bot"
      }));

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages.slice(-100))
    );
  } catch (error) {
    console.log("Mémoire locale indisponible.");
  }
}

function loadHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return;

    const messages = JSON.parse(saved);

    if (!Array.isArray(messages)) return;

    chat.innerHTML = "";

    messages.forEach(message => {
      if (
        typeof message.text === "string" &&
        ["user", "bot"].includes(message.sender)
      ) {
        addMessage(message.text, message.sender);
      }
    });
  } catch (error) {
    console.log("Impossible de charger la mémoire.");
  }

  chat.scrollTop = chat.scrollHeight;
}

loadHistory();

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user");

  const response = getNexusResponse(message);

  addMessage(response, "bot");

  saveHistory();

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
});
