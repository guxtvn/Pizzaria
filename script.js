const pizzas = [
  { nome: "Portuguesa", preco: 48, img: "img/portuguesa.png" },
  { nome: "Calabresa", preco: 45, img: "img/calabresa.jpg" },
  { nome: "Frango com Catupiry", preco: 50, img: "img/frango-catu.png" },
  { nome: "Quatro queijos", preco: 85, img: "img/quatro-queijo.png" }
];

const bebidas = [
  { nome: "Coca-Cola 2L", preco: 12, img: "img/coca.png" },
  { nome: "Guaraná Antártica 2L", preco: 10, img: "img/guarana.png" },
  { nome: "Água", preco: 5, img: "img/agua.png" },
  { nome: "Suco", preco: 5, img: "img/suco.png" }
];

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

/* === Gerar Cardápio === */
function gerarCardapio(lista, container, tipo) {
  const div = document.querySelector(container);
  div.innerHTML = "";
  lista.forEach(item => {
    const card = document.createElement("div");
    card.classList.add(tipo === "pizza" ? "pizza-card" : "bebida-card");
    card.innerHTML = `
      <img src="${item.img}" alt="${item.nome}">
      <div class="info">
        <h2>${item.nome}</h2>
        <p>R$ ${item.preco.toFixed(2)}</p>
        <button onclick="adicionarItem('${item.nome}', ${item.preco})">Adicionar</button>
        ${tipo === "pizza" ? `<button onclick="abrirModal()">Meio a Meio</button>` : ""}
      </div>
    `;
    div.appendChild(card);
  });
}

gerarCardapio(pizzas, ".cardapio-pizzas", "pizza");
gerarCardapio(bebidas, ".cardapio-bebidas", "bebida");

/* === Controle das Abas === */
function mostrarAba(id) {
  document.getElementById("pizzas").style.display = id === "pizzas" ? "block" : "none";
  document.getElementById("bebidas").style.display = id === "bebidas" ? "block" : "none";
  document.querySelectorAll(".aba").forEach(btn => btn.classList.remove("ativa"));
  event.target.classList.add("ativa");
}

/* === Carrinho === */
function adicionarItem(nome, preco) {
  carrinho.push({ nome, preco });
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarContador();
}

function atualizarContador() {
  document.getElementById("contador").textContent = carrinho.length;
}

document.addEventListener("DOMContentLoaded", atualizarContador);

/* === Modal Meio a Meio === */
function abrirModal() {
  const modal = document.getElementById("modal");
  const s1 = document.getElementById("sabor1");
  const s2 = document.getElementById("sabor2");

  s1.innerHTML = "";
  s2.innerHTML = "";
  pizzas.forEach(p => {
    s1.innerHTML += `<option value="${p.nome}">${p.nome}</option>`;
    s2.innerHTML += `<option value="${p.nome}">${p.nome}</option>`;
  });

  modal.style.display = "flex";
}

document.getElementById("confirmarMeio").addEventListener("click", () => {
  const s1 = document.getElementById("sabor1").value;
  const s2 = document.getElementById("sabor2").value;
  const preco = (pizzas.find(p => p.nome === s1).preco + pizzas.find(p => p.nome === s2).preco) / 2;

  adicionarItem(`${s1} / ${s2}`, preco);
  document.getElementById("modal").style.display = "none";
});

document.getElementById("cancelarMeio").addEventListener("click", () => {
  document.getElementById("modal").style.display = "none";
});

/* Fechar modal ao clicar fora */
window.addEventListener("click", e => {
  const modal = document.getElementById("modal");
  if (e.target === modal) modal.style.display = "none";
});
