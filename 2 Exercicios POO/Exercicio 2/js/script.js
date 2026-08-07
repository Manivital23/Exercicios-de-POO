/*Crie um sistema de locadora de veículos.
Regras: Classe Veiculo = marca, modelo, diária privada
Métodos: descricao(), calcularAluguel(dias), getDiaria()
Classe Carro: Herda de Veiculo, Possui portas, A descrição deve mostrar a quantidade de portas e O cálculo do aluguel deve ser diferente do veículo comum.
Classe Moto: Herda de Veiculo, Possui cilindradas, A descrição deve mostrar as cilindradas e O cálculo do aluguel deve ser diferente do veículo comum.
Classe Locadora: Possui um array de veículos.
Métodos: adicionarVeiculo(veiculo), listarVeiculos(), calcularTotal(dias)
Teste do sistema = Crie: 1 carro, 1 moto
Adicione os dois na locadora e: liste os veículos; mostre o valor do aluguel de cada um por 3 dias; mostre o valor total da locadora para 3 dias.
Desafio extra (vale ponto bônus) Criar um método removerVeiculo(modelo) na classe Locadora. */

class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  descricao() {
    console.log(this.marca + ' ' + this.modelo);
  }

  calcularAluguel(dias) {
    return this.#diaria * dias;
  }

  getDiaria() {
    alert('A diária é R$ ' + this.#diaria + 'dias');
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    console.log(
      this.marca + ' ' + this.modelo + ' - ' + this.portas + ' portas',
    );
  }

  calcularAluguel(dias) {
    return Number((super.calcularAluguel(dias) * 1.1).toFixed(2));
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    console.log(
      this.marca + ' ' + this.modelo + ' - ' + this.cilindradas + ' cc',
    );
  }

  calcularAluguel(dias) {
    return Number((super.calcularAluguel(dias) * 1.1).toFixed(2));
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }

  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo);
  }

  listarVeiculos() {
    this.veiculos.forEach((item) => {
      item.descricao();
    });
  }

  calcularTotal(dias) {
    let total = 0;

    this.veiculos.forEach((item) => {
      let valor = item.calcularAluguel(dias);
      console.log(item.modelo + ': R$ ' + valor);
      total += valor;
    });

    console.log('Total: R$ ' + total);
  }

  removerVeiculo(modelo) {
    let buscar = this.veiculos.findIndex((item) => {
      return item.modelo === modelo;
    });

    if (buscar !== -1) {
      this.veiculos.splice(buscar, 1);
    }
  }
}

let carro = new Carro('Honda', 'CR-V', 300, 4);
let moto = new Moto('Kawasaki', 'Ninja 400', 200, 400);

let locadora = new Locadora();

locadora.adicionarVeiculo(carro);
locadora.adicionarVeiculo(moto);
