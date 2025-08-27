// Alternar abas
const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    contents.forEach(c => c.classList.remove("active"));
    tabs.forEach(b => b.classList.remove("active"));
    document.getElementById(tab.dataset.tab).classList.add("active");
    tab.classList.add("active");
  });
});

// Dicas de sustentabilidade
const dicas = [
  "Apague as luzes ao sair de um cômodo.",
  "Prefira lâmpadas LED.",
  "Reaproveite água da chuva.",
  "Leve sua própria sacola ao mercado.",
  "Evite descartáveis.",
  "Separe lixo reciclável.",
  "Doe roupas e objetos.",
  "Faça compostagem caseira.",
  "Plante árvores em espaços públicos.",
  "Diminua o uso de carro, ande de bike ou transporte público."
];
let dicaIndex = 0;
const btnDica = document.getElementById("novaDica");
const dicaTexto = document.getElementById("dicaTexto");

if(btnDica){
  btnDica.addEventListener("click", () => {
    dicaTexto.textContent = dicas[dicaIndex];
    dicaIndex = (dicaIndex + 1) % dicas.length;
  });
}

// Login + usuários ativos
const loginForm = document.getElementById("loginForm");
const userList = document.getElementById("usuarios-ativos");
let currentUser = null;

if(loginForm){
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    if(username){
      currentUser = username;
      const li = document.createElement("li");
      li.textContent = username;
      userList.appendChild(li);
      loginForm.reset();
    }
  });
}

// Chat simples
const chatBox = document.getElementById("chat-box");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");

function sendMessage(){
  if(currentUser && chatInput.value.trim() !== ""){
    const msg = document.createElement("div");
    msg.classList.add("msg");
    msg.textContent = `${currentUser}: ${chatInput.value}`;
    chatBox.appendChild(msg);
    chatInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}
if(sendBtn){
  sendBtn.addEventListener("click", sendMessage);
  chatInput.addEventListener("keypress", e => {
    if(e.key === "Enter") sendMessage();
  });
}
