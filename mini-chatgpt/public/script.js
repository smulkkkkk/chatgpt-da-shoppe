const chatEl = document.getElementById("chat");
const inputEl = document.getElementById("input");

function salvarHistorico() {
  localStorage.setItem("chat", chatEl.innerHTML);
}

function carregarHistorico() {
  const salvo = localStorage.getItem("chat");
  if (salvo) chatEl.innerHTML = salvo;
}

function criarMensagem(texto, classe) {
  const msg = document.createElement("div");
  msg.className = `message ${classe}`;
  msg.textContent = texto;
  chatEl.appendChild(msg);
  chatEl.scrollTop = chatEl.scrollHeight;
  salvarHistorico();
}

function animarTexto(elemento, texto, delay = 30) {
  elemento.textContent = "";
  let i = 0;
  const animacao = setInterval(() => {
    elemento.textContent += texto[i];
    i++;
    if (i >= texto.length) clearInterval(animacao);
    chatEl.scrollTop = chatEl.scrollHeight;
  }, delay);
}

async function enviar() {
  const mensagem = inputEl.value.trim();
  if (!mensagem) return;

  criarMensagem("Você: " + mensagem, "user");

  const botMsg = document.createElement("div");
  botMsg.className = "message bot loading";
  botMsg.textContent = "Digitando...";
  chatEl.appendChild(botMsg);
  chatEl.scrollTop = chatEl.scrollHeight;

  inputEl.value = "";

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: mensagem }),
    });

    const data = await res.json();
    botMsg.classList.remove("loading");
    botMsg.textContent = "";
    animarTexto(botMsg, "Bot: " + data.response);
    salvarHistorico();
  } catch (err) {
    botMsg.classList.remove("loading");
    botMsg.textContent = "Erro ao conectar à IA.";
  }
}

window.addEventListener("DOMContentLoaded", carregarHistorico);
