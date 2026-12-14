



const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat-box");

const SERVER_URL = "https://nexus-ai-ggj9.onrender.com";

const STORAGE_KEY = "nexus_chat_history";

function addMessage(message, sender) {
  const element = document.createElement("div");
  element.className = "message " + sender;
  element.textContent = message;
  chat.appendChild(element);
}

function saveHistory() {
  const messages = Array.from(
    chat.querySelectorAll(".message")
  ).map(element => ({
    text: element.textContent,
    sender: element.classList.contains("user") ? "user" : "bot"
  }));

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages.slice(-100))
    );
  } catch (error) {
    console.log("Mémoire indisponible.");
  }
}

function loadHistory() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(saved)) return;

    saved.forEach(message => {
      if (
        typeof message.text === "string" &&
        ["user", "bot"].includes(message.sender)
      ) {
        addMessage(message.text, message.sender);
      }
    });
  } catch (error) {
    console.log("Historique indisponible.");
  }

  chat.scrollTop = chat.scrollHeight;
}

loadHistory();

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";
  saveHistory();

  const waiting = document.createElement("div");
  waiting.className = "message bot";
  waiting.textContent = "NEXUS AI réfléchit...";
  chat.appendChild(waiting);

  chat.scrollTop = chat.scrollHeight;

  try {
    const response = await fetch(
      SERVER_URL + "/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      }
    );

    if (!response.ok) {
      throw new Error("Erreur du serveur");
    }

    const data = await response.json();

    waiting.textContent =
      data.message || "Réponse reçue.";

  } catch (error) {
    waiting.textContent =
      "Impossible de contacter le serveur. Réessaie dans un instant.";
  }

  saveHistory();
  chat.scrollTop = chat.scrollHeight;
});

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
