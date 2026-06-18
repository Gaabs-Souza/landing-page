/* ============================================================
   auth.js  —  Sistema central da Livraria
   Gerencia: usuários, sessão e interesses via localStorage
   ============================================================ */

const Auth = (() => {

    /* ---------- helpers de storage ---------- */
    const getUsuarios = () => JSON.parse(localStorage.getItem("lv_usuarios") || "[]");
    const salvarUsuarios = (lista) => localStorage.setItem("lv_usuarios", JSON.stringify(lista));

    const getSessao = () => JSON.parse(localStorage.getItem("lv_sessao") || "null");
    const salvarSessao = (usuario) => localStorage.setItem("lv_sessao", JSON.stringify(usuario));
    const limparSessao = () => localStorage.removeItem("lv_sessao");

    const getInteresses = () => JSON.parse(localStorage.getItem("lv_int_" + (getSessao() || "")) || "[]");
    const salvarInteresses = (lista) => localStorage.setItem("lv_int_" + (getSessao() || ""), JSON.stringify(lista));

    /* ---------- usuários ---------- */
    function cadastrar(nome, senha) {
        const usuarios = getUsuarios();
        if (usuarios.find(u => u.nome === nome)) return { ok: false, msg: "Nome de usuário já cadastrado." };
        usuarios.push({ nome, senha });
        salvarUsuarios(usuarios);
        salvarSessao(nome);
        return { ok: true };
    }

    function login(nome, senha) {
        const usuarios = getUsuarios();
        const usuario = usuarios.find(u => u.nome === nome && u.senha === senha);
        if (!usuario) return { ok: false, msg: "Usuário ou senha inválidos." };
        salvarSessao(nome);
        return { ok: true };
    }

    function logout() {
        limparSessao();
        window.location.href = "index.html";
    }

    function usuarioLogado() {
        const nome = getSessao();
        if (!nome) return null;
        return getUsuarios().find(u => u.nome === nome) || null;
    }

    /* ---------- interesses ---------- */
    function toggleInteresse(livro) {
        const lista = getInteresses();
        const idx = lista.findIndex(f => f.titulo === livro.titulo);
        if (idx >= 0) {
            lista.splice(idx, 1);
            mostrarToast(`"${livro.titulo}" removido dos interesses.`, "int");
        } else {
            lista.push(livro);
            mostrarToast(`"${livro.titulo}" adicionado aos interesses! ♥`, "int");
        }
        salvarInteresses(lista);
        return idx < 0;
    }

    function ehInteresse(titulo) {
        return getInteresses().some(f => f.titulo === titulo);
    }

    /* ---------- toast ---------- */
    function mostrarToast(msg, tipo = "info") {
        let toast = document.getElementById("lv-toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "lv-toast";
            toast.style.cssText = `
                position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%) translateY(20px);
                background-color: navy; color: white; font-family: Montserrat; font-size: 14px;
                padding: 12px 24px; border-radius: 30px; box-shadow: 0 4px 16px rgba(0,0,0,0.4);
                z-index: 9999; opacity: 0; transition: opacity 0.3s, transform 0.3s; pointer-events: none;
                max-width: 400px; text-align: center;
            `;
            document.body.appendChild(toast);
        }
        if (tipo === "int") toast.style.backgroundColor = "#8C3B4A";
        else toast.style.backgroundColor = "#333";

        toast.textContent = msg;
        toast.style.opacity = "1";
        toast.style.transform = "translateX(-50%) translateY(0)";
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(-50%) translateY(20px)";
        }, 2500);
    }

    /* ---------- atualizar header ---------- */
    function atualizarHeader() {
        const usuario = usuarioLogado();

        const linkConta = document.querySelector(".create-account");
        const linkLogin = document.querySelector(".login");

        if (usuario) {
            if (linkConta) { linkConta.textContent = usuario.nome.split(" ")[0]; linkConta.href = "perfil.html"; }
            if (linkLogin) { linkLogin.textContent = "Sair"; linkLogin.href = "#"; linkLogin.onclick = (e) => { e.preventDefault(); logout(); }; }
        } else {
            if (linkConta) { linkConta.textContent = "Crie sua conta"; linkConta.href = "login.html?modo=cadastro"; }
            if (linkLogin) { linkLogin.textContent = "Faça login"; linkLogin.href = "login.html"; linkLogin.onclick = null; }
        }

        const btnUser = document.querySelector(".user");
        if (btnUser) {
            btnUser.onclick = () => window.location.href = usuario ? "perfil.html" : "login.html";
        }
    }

    /* ---------- busca na search bar ---------- */
    function iniciarBusca() {
        const barra = document.querySelector(".search_bar");
        if (!barra) return;
        barra.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && barra.value.trim()) {
                window.location.href = `catalogo.html?busca=${encodeURIComponent(barra.value.trim())}`;
            }
        });
    }

    /* ---------- expor ---------- */
    return {
        cadastrar, login, logout, usuarioLogado,
        toggleInteresse, ehInteresse, getInteresses,
        mostrarToast, atualizarHeader, iniciarBusca,
        formatarPreco: (v) => "R$ " + v.toFixed(2).replace(".", ",")
    };
})();

document.addEventListener("DOMContentLoaded", () => {
    Auth.atualizarHeader();
    Auth.iniciarBusca();
});
