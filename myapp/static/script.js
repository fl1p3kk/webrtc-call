async function sendMessage() {
    const input = document.getElementById("message");
    const msg = input.value;
    if (!msg) return;

    const response = await fetch("/send_message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg })
    });

    const data = await response.json();
    updateChat(data.messages);
    input.value = "";
}

function updateChat(messages) {
    const chatBox = document.getElementById("chat-box");
    chatBox.innerHTML = "";
    messages.forEach(msg => {
        const div = document.createElement("div");
        div.textContent = msg.text;
        chatBox.appendChild(div);
    });
    chatBox.scrollTop = chatBox.scrollHeight;
}