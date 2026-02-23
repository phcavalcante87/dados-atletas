class Atleta {
  constructor(nome, idade, peso, altura, notas) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.altura = altura;
    this.notas = notas;
  }

  // 1. Categoria
  calculaCategoria() {
    if (this.idade >= 9 && this.idade <= 11) {
      return "Infantil";
    } else if (this.idade >= 12 && this.idade <= 13) {
      return "Juvenil";
    } else if (this.idade >= 14 && this.idade <= 15) {
      return "Intermediário";
    } else if (this.idade >= 16 && this.idade <= 30) {
      return "Adulto";
    } else {
      return "Sem categoria";
    }
  }

  // 2. IMC
  calculaIMC() {
    return this.peso / (this.altura * this.altura);
  }

  // 3. Média válida (remove maior e menor nota)
  calculaMediaValida() {
    if (this.notas.length <= 2) return 0;

    let notasOrdenadas = [...this.notas].sort((a, b) => a - b);
    notasOrdenadas.shift(); // remove menor
    notasOrdenadas.pop();   // remove maior

    let soma = notasOrdenadas.reduce((acc, nota) => acc + nota, 0);
    return soma / notasOrdenadas.length;
  }

  // Getters
  obtemNomeAtleta() {
    return this.nome;
  }

  obtemIdadeAtleta() {
    return this.idade;
  }

  obtemPesoAtleta() {
    return this.peso;
  }

  obtemNotasAtleta() {
    return this.notas;
  }

  obtemCategoria() {
    return this.calculaCategoria();
  }

  obtemIMC() {
    return this.calculaIMC();
  }

  obtemMediaValida() {
    return this.calculaMediaValida();
  }
}

// Exemplo de uso:
const atleta = new Atleta(
  "João",
  14,
  60,
  1.7,
  [8, 9, 7, 10, 6]
);

console.log("Nome:", atleta.obtemNomeAtleta());
console.log("Idade:", atleta.obtemIdadeAtleta());
console.log("Peso:", atleta.obtemPesoAtleta());
console.log("Categoria:", atleta.obtemCategoria());
console.log("IMC:", atleta.obtemIMC().toFixed(2));
console.log("Média válida:", atleta.obtemMediaValida().toFixed(2));