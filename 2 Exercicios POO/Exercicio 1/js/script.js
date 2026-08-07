/*Crie um sistema para cadastrar funcionários de uma empresa.
Regras: Classe Funcionario = nome, cargo, salário privado, constructor recebendo (nome, cargo, salario)
Métodos: apresentar(), calcularBonus(), verSalario(), aumentarSalario(valor)
Classe Desenvolvedor = Herda de Funcionario, Possui linguagem, O bônus deve ser diferente do funcionário comum.
Classe Designer = Herda de Funcionario, Possui ferramenta, O bônus deve ser diferente do funcionário comum.
No final do programa: Crie = 1 desenvolvedor, 1 designer
Exiba no console: apresentação de cada funcionário, salário atual, bônus calculado
Obrigatório usar: class, constructor, métodos, extends, sobrescrita de métodos, atributo privado (#), objetos criados com new*/


class Funcionario {
  #salario;

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }

  apresentar() {
    console.log(`Meu nome é ${this.nome} e sou ${this.cargo}.`);
  }

  verSalario() {
    console.log('O salário é de: ' + this.#salario);
  }

  calcularBonus() {
    let bonus = parseFloat(prompt('Digite o bônus:'));
    let resultado = bonus + this.#salario;
    console.log('Salário mais o bônus é de: ' + resultado);
  }

  aumentarSalario() {
    let valor = parseFloat(prompt('Digite o valor do aumento do salário:'));
    this.#salario += valor;
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, cargo, salario, linguagem) {
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }
}

class Designer extends Funcionario {
  constructor(nome, cargo, salario, ferramenta) {
    super(nome, cargo, salario);
    this.ferramenta = ferramenta;
  }
}


let dev = new Desenvolvedor(
  "Amãni",
  "Desenvolvedora",
  15000,
  "Java"
);

let design = new Designer(
  "Samuel",
  "Designer UI/UX",
  10000,
  "Figma"
);