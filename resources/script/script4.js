let saldo = 500;

function realizarSaque(valor) {
    if (valor <= 0) {
        throw new Error("O valor do saque deve ser positivo!");
    }

    if (valor > saldo) {
        throw new Error("Saldo insuficiente!");
    }

    saldo = saldo - valor;

    return "Saque realizado com sucesso! Saldo atual: R$ " + saldo;
}

try {
    let valor = Number(prompt("Digite o valor do saque:"));

    let resultado = realizarSaque(valor);

    alert(resultado);

} catch (erro) {
    alert("Erro: " + erro.message);
}