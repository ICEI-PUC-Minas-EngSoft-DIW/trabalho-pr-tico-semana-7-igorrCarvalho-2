let name = prompt("Qual é o seu nome?");
let monthlyIncome = Number(prompt("Qual é a sua renda mensal?"));
let expensesQuantity = Number(prompt("Quantas despesas você tem?"));
let total = 0;
let rest = 0;
let userAlert = "";

while (Number.isNaN(monthlyIncome) || monthlyIncome < 0) {
    monthlyIncome = prompt("Renda mensal inválida. Por favor, insira um número válido para a renda mensal:");
}

while (Number.isNaN(expensesQuantity) || expensesQuantity < 0) {
    expensesQuantity = prompt("Quantidade de despesas inválida. Por favor, insira um número válido para a quantidade de despesas:");
}

if (expensesQuantity < 1) expensesQuantity = 1;

if (expensesQuantity > 5) expensesQuantity = 5;

for (let i = 0; i < expensesQuantity; i++) {
    let expense = Number(prompt(`Digite o valor da despesa ${i + 1}:`));
    while (Number.isNaN(expense) || expense < 0) {
        expense = Number(prompt(`Valor inválido. Digite o valor da despesa ${i + 1}:`));
    }
    total += expense;
}

if (total > monthlyIncome) {
    userAlert = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    let incomeCut = monthlyIncome * 0.3;
    rest = monthlyIncome - total;

    if (rest >= incomeCut) {
        userAlert = "✅ Ótimo: boa margem de sobra.";
    } else {
        userAlert = "🙂 Ok: dá para melhorar a sobra.";
    }
}

let finalMsg = `
Olá,  ${name}
----------------------
Renda mensal: R$ ${monthlyIncome.toFixed(2)}
Total de despesas: R$ ${total.toFixed(2)}
Sobra: R$ ${rest.toFixed(2)}
----------------------
${userAlert}
`;

console.log(finalMsg);
alert(finalMsg);

