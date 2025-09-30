const form = document.querySelector("form");
const produtoInput = document.getElementById("Produto");
const precoInput = document.getElementById("Preco");
const lista = document.getElementById("lista-produtos");
const btnCSV = document.getElementById("btnCSV");
const btnClear = document.getElementById("btnClear");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function atualizarLista() {
  lista.innerHTML = "";

  produtos.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("card-produto");

    const texto = document.createElement("span");
    texto.textContent = `${item.nome} - R$${parseFloat(item.preco).toFixed(2)}`;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "X";
    btnRemover.addEventListener("click", () => {
      if (confirm(`Tem certeza que deseja remover "${item.nome}"?`)) {
        produtos.splice(index, 1);
        salvar();
        atualizarLista();
      }
    });

    card.appendChild(texto);
    card.appendChild(btnRemover);
    lista.appendChild(card);
  });
}

function salvar() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

function baixarCSV() {
  if (produtos.length === 0) {
    alert("Nenhum produto cadastrado!");
    return;
  }

  let csv = "Produto,Preço\n";
  produtos.forEach((item) => {
    csv += `${item.nome},${item.preco}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "produtos_cadastrados.csv";
  link.click();
}

function limparTudo() {
  if (produtos.length === 0) return;
  if (confirm("Deseja realmente limpar todos os produtos?")) {
    produtos = [];
    salvar();
    atualizarLista();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nomeProduto = produtoInput.value.trim();
  const precoProduto = precoInput.value.trim();

  if (!nomeProduto || !precoProduto) {
    alert("Preencha todos os campos!");
    return;
  }

  const nomeFormatado =
    nomeProduto.charAt(0).toUpperCase() + nomeProduto.slice(1).toLowerCase();

  if (produtos.some((p) => p.nome === nomeFormatado)) {
    alert("Produto já cadastrado!");
    return;
  }

  if (!confirm(`Está correto o nome: "${nomeFormatado}"?`)) return;
  if (!confirm(`Está correto o valor: R$${parseFloat(precoProduto).toFixed(2)}?`))
    return;

  produtos.push({
    nome: nomeFormatado,
    preco: parseFloat(precoProduto).toFixed(2),
  });

  salvar();
  atualizarLista();

  produtoInput.value = "";
  precoInput.value = "";
});

btnCSV.addEventListener("click", baixarCSV);
btnClear.addEventListener("click", limparTudo);

atualizarLista();
