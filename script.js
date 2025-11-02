function verificarIdade() {
  let idade = Number(prompt("Digite sua idade:"));

  if (idade >= 18) {
    alert("Você já pode tirar a carteira de motorista!");
  } else if (idade >= 16) {
    alert("Você ainda não pode dirigir, mas já pode votar!");
  } else {
    alert("Você ainda é menor de idade, aproveite para estudar bastante!");
  }
}