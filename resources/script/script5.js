
function cadastrarUsuario(nome, email, senha) {
    try {
        if (nome === "") {
            throw new Error("O nome não pode estar vazio!");
        }

        if (!email.includes("@")) {
            throw new Error("O e-mail precisa conter @!");
        }

        if (senha.length < 8) {
            throw new Error("A senha precisa ter pelo menos 8 caracteres!");
        }

        alert("Cadastro realizado com sucesso!");

    } catch (erro) {
        alert("Erro: " + erro.message);

    } finally {
        alert("Cadastro finalizado.");
    }
}

// Entrada de dados
let nome = prompt("Digite seu nome:");
let email = prompt("Digite seu e-mail:");
let senha = prompt("Digite sua senha:");

// Executa o cadastro
cadastrarUsuario(nome, email, senha);
