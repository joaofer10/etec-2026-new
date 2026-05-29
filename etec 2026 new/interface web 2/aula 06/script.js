// // array [] = lista
// num3 = [1,2,3]
// // escolhendo uma posição do array,o primeiro é 0
// num3[1]

// // começo da aula, conteudo array

aliancaRebelde = ['Luke Skywalker', 'Leia Organa', 'Han Solo']
console.log(`esquedrão inicial: ${aliancaRebelde}`)
console.log(`priemiro do esquadrão: ${aliancaRebelde[0]}`)

// adicionando algo no final do array

aliancaRebelde.push('Chewbacca')
console.log(`chegou reforço: ${aliancaRebelde}`)

// adicionando algo no inicio do array

aliancaRebelde.unshift('Lando Carlrissian')
console.log(`um velho amigo se juntou à causa: ${aliancaRebelde[0]}`)

// removendo o ultimo item do array

aliancaRebelde.pop()
console.log(`Lando foi consertar a Falcon: ${aliancaRebelde}`)

// removendo o primeiro item do array

aliancaRebelde.shift()
console.log(`Lando foi cuidar de Bespin... ${aliancaRebelde}`)

// // objetos = entidades com atributos do BD

const millenniumFalcon = {
    nome: 'MilleniumFalcon',
    piloto: 'Han Solo',
    'ano de fabricação': 60 //BBY
}

console.log(millenniumFalcon)

// adicionando nova propriedade

millenniumFalcon.copiloto = 'Chewbacca'
console.log(millenniumFalcon)

// acessando algo especifico

console.log(`Ano: ${millenniumFalcon['ano de fabricação']}`)
console.log(`piloto: ${millenniumFalcon.piloto}`)

// verificando se uma propriedade existe

const temHyperdrive = 'hyperdrive' in millenniumFalcon
console.log(`a nave possui um hyperdrive? ${temHyperdrive}`)

const temCopiloto = 'copiloto' in millenniumFalcon
console.log(`tem Copiloto? ${temCopiloto}`)

// // array + objetos = dificil pra k7

const droids = [
    {nome: 'R2-D2', funcao: 'Astromecânico'},
    {nome: 'C-3PO', funcao: 'Protocolo'}
]
console.log(`droids: ${droids}`)

// alterando uma informação especifica

droids[0].funcao = 'Heroi da Aliança'
console.log(`função do R2-D2 atualizada: ${droids[0]}`)

// interpolrar isso talvez não da certo, testar isso outra hora.