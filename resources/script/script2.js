function dividir(numero1, numero2) {
    if (numero2 === 0) {
        throw new Error("Não é possível dividir por zero!");
    }

    return numero1 / numero2;
}

try {
    let n1 = Number(prompt("Digite o primeiro número:"));
    let n2 = Number(prompt("Digite o segundo número:"));

    let resultado = dividir(n1, n2);

    alert("Resultado: " + resultado);

} catch (erro) {
    alert("Erro: " + erro.message);
}