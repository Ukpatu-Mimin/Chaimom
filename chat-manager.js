const CHAT_KEY = "chaimom_live_chat";

function getMessages() {
  return JSON.parse(localStorage.getItem(CHAT_KEY)) || [];
}

function saveMessages(messages) {
  localStorage.setItem(CHAT_KEY, JSON.stringify(messages));
}

function sendUserMessage(text) {
  const messages = getMessages();
  messages.push({
    sender: "user",
    text,
    time: new Date().toISOString()
  });
  saveMessages(messages);
}

function sendAdminMessage(text) {
  const messages = getMessages();
  messages.push({
    sender: "admin",
    text,
    time: new Date().toISOString()
  });
  saveMessages(messages);
}

function renderMessages(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const messages = getMessages();
  container.innerHTML = "";

  messages.forEach(msg => {
    const bubble = document.createElement("div");
    bubble.className =
      msg.sender === "user"
        ? "self-end bg-plum text-white px-4 py-2 rounded-2xl max-w-[70%]"
        : "self-start bg-lilacSoft text-plum px-4 py-2 rounded-2xl max-w-[70%]";
    bubble.textContent = msg.text;
    container.appendChild(bubble);
  });

  container.scrollTop = container.scrollHeight;
}
