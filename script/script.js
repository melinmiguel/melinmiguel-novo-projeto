const form = document.getElementById("registerForm");
const registrarBtn = document.getElementById("registrarBtn");
const inputs = form.querySelectorAll("input[required]");
const termos = document.getElementById("termos");
const senha = document.getElementById("senha");
const confirmSenha = document.getElementById("confirmSenha");
const cardsContainer = document.getElementById("cardsContainer");

let listaDeUsuarios = [];

function validarFormulario() {
  let valido = true;

  inputs.forEach(input => {
    if (!input.checkValidity()) {
      valido = false;
    }
  });

  if (senha.value !== confirmSenha.value) {
    valido = false;
    confirmSenha.setCustomValidity("As senhas não coincidem");
  } else {
    confirmSenha.setCustomValidity("");
  }

  if (!termos.checked) {
    valido = false;
  }

  registrarBtn.disabled = !valido;
  registrarBtn.classList.toggle("enabled", valido);
}

form.addEventListener("input", validarFormulario);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const usuarioJSON = {
    nome: document.getElementById("nome").value,
    sobrenome: document.getElementById("sobrenome").value,
    usuario: document.getElementById("usuario").value,
    email: document.getElementById("email").value,
    senha: document.getElementById("senha").value,
  };

  listaDeUsuarios.push(usuarioJSON);
  console.log(listaDeUsuarios);

  exibirCards();

  form.reset();
  registrarBtn.disabled = true;
  registrarBtn.classList.remove("enabled");
});

function exibirCards() {
  cardsContainer.innerHTML = "";

  listaDeUsuarios.forEach((user, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${user.nome} ${user.sobrenome}</h3>
      <p><strong>Usuário:</strong> ${user.usuario}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><small>#${index + 1}</small></p>
    `;
    cardsContainer.appendChild(card);
  });
}
