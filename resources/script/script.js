function verificarIdade(idade) {
    if (idade < 18) {
        throw new Error("Você é menor de idade!");
    }

    return "Maior de idade";
}

try {
    let idade = Number(prompt("Digite sua idade:"));

    let resultado = verificarIdade(idade);

    console.log(resultado);

} catch (erro) {
    console.log("Erro: " + erro.message);
}