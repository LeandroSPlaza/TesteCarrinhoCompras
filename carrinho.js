function calcularTotal(preco, quantidade) {
    return preco * quantidade;
}

function aplicarDesconto(total, desconto) {
    return total - (total * desconto);
}

// ESSA É A PARTE MÁGICA QUE FALTOU OU NÃO FOI SALVA:
// Ela "abre a porta" para o arquivo de testes conseguir usar essas funções
module.exports = {
    calcularTotal,
    aplicarDesconto
};