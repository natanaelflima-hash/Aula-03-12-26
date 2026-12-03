function fazerLogin(usuario, senha) {
    if (usuario === "") {
        throw new Error("Digite seu usuário!");
    }

    if (senha.length < 6) {
        throw new Error("A senha deve ter pelo menos 6 caracteres!");
    }

    return "Login realizado com sucesso!";
}

try {
    let usuario = prompt("Digite seu usuário:");
    let senha = prompt("Digite sua senha:");

    let resultado = fazerLogin(usuario, senha);

    alert(resultado);

} catch (erro) {
    alert("Erro: " + erro.message);

} finally {
    alert("Verificação de login finalizada!");
}