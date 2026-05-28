// ARRAY PRINCIPAL
const alunos = [];
// ELEMENTOS DO DOM
const nomeInput = document.getElementById("nome");
const nota1Input = document.getElementById("nota1");
const nota2Input = document.getElementById("nota2");
const nota3Input = document.getElementById("nota3");
const btnCadastrar = document.getElementById("btnCadastrar");
const tabelaAlunos = document.getElementById("tabelaAlunos");
const buscarAluno = document.getElementById("buscarAluno");

const totalAlunos = document.getElementById("totalAlunos");
const totalAprovados = document.getElementById("totalAprovados");
const totalReprovados = document.getElementById("totalReprovados");

// FUNÇÃO PARA CALCULAR MÉDIA
function calcularMedia(n1, n2, n3) {
  return ((n1 + n2 + n3) / 3).toFixed(1);
}
// FUNÇÃO PARA DEFINIR STATUS
function verificarStatus(media) {
  if (media >= 7) {
    return "Aprovado";
  } else {
    return "Reprovado";
  }
}
// FUNÇÃO PARA LIMPAR CAMPOS
function limparCampos() {
  nomeInput.value = "";
  nota1Input.value = "";
  nota2Input.value = "";
  nota3Input.value = "";
}
// FUNÇÃO PARA VALIDAR NOTAS
function notasValidas(n1, n2, n3) {
  if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10 || n3 < 0 || n3 > 10) {
    return false;
  }

  return true;
}

// FUNÇÃO PARA RENDERIZAR TABELA
function renderizarTabela(listaAlunos) {
  tabelaAlunos.innerHTML = "";

  listaAlunos.forEach((aluno) => {
    const linha = document.createElement("tr");

    linha.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.nota1}</td>
            <td>${aluno.nota2}</td>
            <td>${aluno.nota3}</td>
            <td>${aluno.media}</td>
            <td class="${aluno.status === "Aprovado" ? "aprovado" : "reprovado"}">
                ${aluno.status}
            </td>
        `;

    tabelaAlunos.appendChild(linha);
  });

  atualizarEstatisticas();
}

// FUNÇÃO PARA ATUALIZAR ESTATÍSTICAS
function atualizarEstatisticas() {
  totalAlunos.textContent = alunos.length;

  let aprovados = 0;
  let reprovados = 0;

  for (let aluno of alunos) {
    if (aluno.status === "Aprovado") {
      aprovados++;
    } else {
      reprovados++;
    }
  }

  totalAprovados.textContent = aprovados;
  totalReprovados.textContent = reprovados;
}

// EVENTO DE CADASTRO
btnCadastrar.addEventListener("click", () => {
  try {
    const nome = nomeInput.value.trim();

    const nota1 = Number(nota1Input.value);
    const nota2 = Number(nota2Input.value);
    const nota3 = Number(nota3Input.value);

    // VALIDAÇÕES
    if (!nome) {
      throw new Error("Digite o nome do aluno.");
    }

    if (
      nota1Input.value === "" ||
      nota2Input.value === "" ||
      nota3Input.value === ""
    ) {
      throw new Error("Preencha todas as notas.");
    }

    if (!notasValidas(nota1, nota2, nota3)) {
      throw new Error("As notas devem estar entre 0 e 10.");
    }

    // CÁLCULO DA MÉDIA
    const media = calcularMedia(nota1, nota2, nota3);

    // STATUS
    const status = verificarStatus(media);

    // OBJETO ALUNO
    const aluno = {
      nome,
      nota1,
      nota2,
      nota3,
      media,
      status,
    };

    // ADICIONAR AO ARRAY
    alunos.push(aluno);

    // RENDERIZAR
    renderizarTabela(alunos);

    // LIMPAR CAMPOS
    limparCampos();
  } catch (erro) {
    alert(erro.message);
  }
});

// BUSCA DE ALUNOS
buscarAluno.addEventListener("input", () => {
  const textoBusca = buscarAluno.value.toLowerCase();

  const alunosFiltrados = alunos.filter((aluno) =>
    aluno.nome.toLowerCase().includes(textoBusca),
  );

  renderizarTabela(alunosFiltrados);
});
