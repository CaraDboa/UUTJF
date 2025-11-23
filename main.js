// =========================================
//         SISTEMA DE HORÁRIOS EETEPA
//    Versão Firebase (Sem LocalStorage)
// =========================================

// ========= CONFIGURAÇÃO ==========
const SENHA_PROF = "1234";

// ========= LOGIN ==========
function fazerLogin() {
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (usuario === 'admin' && senha === '1234') {
        window.location.href = "menu.html";
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

// ========= ABRIR TURMA ==========
function abrirTurma(arq) {
    window.location.href = arq;
}

// =========================================
//        FUNÇÃO PRINCIPAL DO SISTEMA
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // PEGA O NOME DA TURMA NO HTML
    const TURMA = document.body.dataset.turma;

    // SE A TURMA NÃO ESTIVER DEFINIDA → ERRO
    if (!TURMA) {
        console.error("❌ ERRO: Nenhuma turma definida no <body data-turma='...'>");
        return;
    }

    // REFERÊNCIA DA TURMA NO FIREBASE
    const refTurma = window.db.ref("horarios/" + TURMA);

    let modoProfessor = false;
    let corSelecionada = null;

    const celulas = document.querySelectorAll(".editavel");
    const botoesPainel = document.querySelectorAll(".painel-botoes button");
    const mensagem = document.getElementById("mensagem");

    // ========= SENHA ==========
    const senha = prompt("Digite a senha para editar (ou Cancelar):");

    if (senha === SENHA_PROF) {
        modoProfessor = true;
        mensagem.innerText = "Modo Edição (PROFESSOR)";
        botoesPainel.forEach(b => b.disabled = false);
    } else {
        modoProfessor = false;
        mensagem.innerText = "Modo Visualização (ALUNO)";
        botoesPainel.forEach(b => b.disabled = true);
    }

    // =========================================
    //      CARREGAR DADOS DO FIREBASE
    // =========================================
    refTurma.on("value", snap => {
        const dados = snap.val();
        if (!dados) return;

        celulas.forEach(cell => {
            const id = cell.dataset.id;

            if (!dados[id]) return;

            if (dados[id].texto !== undefined) {
                cell.textContent = dados[id].texto;
            }
            if (dados[id].bg !== undefined) {
                cell.style.backgroundColor = dados[id].bg;
                cell.style.color = dados[id].txt;
            }
        });
    });

    // ========= BOTÕES DE COR ==========
    botoesPainel.forEach(btn => {
        btn.addEventListener("click", () => {
            if (!modoProfessor) return;
            corSelecionada = btn.getAttribute("data-cor");
        });
    });

    // =========================================
    //             PINTAR CÉLULAS
    // =========================================
    celulas.forEach(cell => {
        cell.addEventListener("click", () => {
            if (!modoProfessor) return;
            if (!corSelecionada) return;

            const id = cell.dataset.id;

            let bg = "";
            let txt = "";

            if (corSelecionada === "vermelho") {
                bg = "#ff6b6b";
                txt = "white";
            } else if (corSelecionada === "amarelo") {
                bg = "#ffe66d";
                txt = "black";
            } else if (corSelecionada === "nenhum") {
                bg = "";
                txt = "";
            }

            cell.style.backgroundColor = bg;
            cell.style.color = txt;

            // SALVAR NO FIREBASE
            refTurma.child(id).update({
                bg: bg,
                txt: txt
            });
        });
    });

    // =========================================
    //            EDITAR TEXTO
    // =========================================
    celulas.forEach(cell => {

        cell.addEventListener("dblclick", () => {
            if (!modoProfessor) return;

            const id = cell.dataset.id;
            const original = cell.textContent;

            const input = document.createElement("input");
            input.type = "text";
            input.value = original;
            input.style.width = "100%";

            cell.textContent = "";
            cell.appendChild(input);
            input.focus();

            input.addEventListener("blur", () => {
                const novo = input.value;
                cell.textContent = novo;

                refTurma.child(id).update({
                    texto: novo
                });
            });

            input.addEventListener("keydown", e => {
                if (e.key === "Enter") input.blur();
            });

        });

    });

    // BLOQUEIA ALUNO
    if (!modoProfessor) {
        celulas.forEach(c => c.style.pointerEvents = "none");
    }
});