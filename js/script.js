let tf = true;
do {
    let escolha = parseInt(prompt("Digite qual exercicio deseja:"));
    switch (escolha) {
        case 1:
            {
                let A = 10;
                let B = 10;
                let troca;

                troca = A;
                A = B;
                B = troca;

                alert('olhar codigo');
            }
            break;
        case 2:
            {
                alert('A = escrever b =5 | escrever a,b = 10 5');
                alert('B = escrever c = 50 | escrever b,c = 10 50 | escrever A,b,c = 30 10 40');
                alert('C = escrever a,b,c = 10 10 10');
                alert('D = escrever a = 12 | escrever a,b = 12 14');
                alert('E = escrever a,b,c = 10 20 15');
                alert('F = escrever z = 1 | escrever x,y,z = 5 6 1');
            }
            break;

        case 3:
            { alert('somente a C vai produzir o mesmo resultado, pois os paranteses não vai fazer diferença'); }
            break;

        case 4:
            alert(' essa confundiu');

            // alert('A = ');
            // alert('B = ');
            // alert('C = ');
            // alert('D = ');
            // alert('E = ');
            // alert('F = ');
            // alert('G = ');
            // alert('H = ');
            // alert('I = ');
            // alert('J = ');
            break;

        case 5:
            {
                let num = parseInt(prompt('Digite um numero:'));
                alert(`o antecessor de ${num} é ${num - 1}`);
            }
            break;

        case 6:
            {
                let base = parseInt(prompt('Digite a base do triangulo:'));
                let altura = parseInt(prompt('Digite a altura do triangulo:'));
                alert(`a area do retangulo é ${base * altura}`);
            }
            break;

        case 7:
            {
                let idadeAno = parseInt(prompt('Digite os anos:'));
                let idadeMes = parseInt(prompt('Digite os mes: '));
                let idadeDia = parseInt(prompt('Digite os dias:'));

                let idade = (idadeAno * 365) + (idadeMes * 30) + idadeDia;

                alert('seus anos em dias é ' + idade)
            }
            break;

        case 8:
            {
                let brancos = parseInt(prompt('Digite o total de brancos: '));
                let nulos = parseInt(prompt('Digite o total de nulos:'));
                let validos = parseInt(prompt('Digite o total de validos:'));
                let totalEleitores = parseInt(prompt('Digite o total de votos:'));

                
                brancos = (brancos / totalEleitores) * 100
                nulos = (nulos / totalEleitores) * 100
                validos = (validos / totalEleitores) * 100

                alert(`o Total de eleitores e ${totalEleitores}, com o percentual de nulos % ${nulos.toFixed(2)}, brancos % ${brancos.toFixed(2)} e validos % ${validos.toFixed(2)}`);
            }
            break;

        case 9:

            {
                let salarioMensal = parseFloat(prompt('Digite o salario(obs:utilize ponto ao contrario de virgula):'));
                let salarioReajsute = parseFloat(prompt('Digite o reajuste(obs:utilize ponto ao contrario de virgula):'));

                salarioMensal += salarioMensal * (salarioReajsute / 100);

                alert(`o novo salario é ${salarioMensal}`);
            }
            break;

        case 10:
            {
                let custoFabrica = parseFloat(prompt('Digite o custo de fabrica do veiculo:'));

                let valorCarro = (custoFabrica * 0.45) + (custoFabrica * 0.28) + custoFabrica

                alert('O valor final para o consumidor vai ser de: ' + valorCarro)
            }
            break;
        case 11:
            {
                let salarioFixo = parseFloat(prompt('Digite o salario(obs:utilize ponto ao contrario de virgula):'));
                let totalCarrosVendidos = parseInt(prompt('Digite o total de carros vendidos:'));
                let totalValorVendas = parseFloat(prompt('Digite o valor total de vendas(obs:utilize ponto ao contrario de virgula):'));
                let comissaoFixa = parseFloat(prompt('Digite a comissao fixa(obs:utilize ponto ao contrario de virgula):'));


                let vcft = totalCarrosVendidos * comissaoFixa;
                let vcvt = (totalValorVendas / 100) * 5; //aqui foi longe

                let salarioFinal = vcft + vcvt + salarioFixo;

                alert('o salario é: ' + salarioFinal.toFixed(2));
            }
            break;

        case 12:
            {
                let fahrenhenit = parseFloat(prompt('Digite o valor em farenheit(obs:utilize ponto ao contrario de virgula):'));

                let celcius = ((fahrenhenit - 32) * 5) / 9

                alert('O valor digitado em celcius é: ' + celcius.toFixed(2));
            }
            break;
        case 13:
            {
                let n1 = parseInt(prompt('Digite a primeira nota:'));
                let n2 = parseInt(prompt('Digite a segunda nota:'));
                let n3 = parseInt(prompt('Digite a tericeira nota:'));

                let mediaFinal = ((n1 * 2) + (n2 * 3) + (n3 * 5)) / 10;

                alert(`A media final é: ${mediaFinal}`);
            }
            break;

        case 14:
            {
                let maiorMenor = parseInt(prompt('Digite um numero:'));

                if (maiorMenor > 10) {
                    alert('É MAIOR QUE 10!');
                } else {
                    alert('NÃO É MAIOR QUE 10!');
                }
            }
            break;
        case 15:
            {
                let negativoPositivo = parseInt(prompt('Digite um numero:'));

                if (negativoPositivo < 0) {
                    alert('Negativo');
                } else {
                    alert('Positivo');
                }
            }
            break;

        case 16:
            {
                let comprasMacas = parseInt(prompt('Digite quantas maças foram compradas:'));
                let valorMacas;

                if (comprasMacas < 12) {
                    valorMacas = comprasMacas * 1.30;
                } else {
                    valorMacas = comprasMacas * 1;
                }

                alert(`O valor das maças é ${valorMacas}`);
            }
            break;

        case 17:
            {
                n1 = parseInt(prompt('Digite a primeira nota:'));
                n2 = parseInt(prompt('Digite a segunda nota:'));

                let mediaAluno = (n1 + n2) / 2

                if (mediaAluno >= 6) {
                    alert(`Aluno aprovado com a media de ${mediaAluno}`);
                } else {
                    alert(`Aluno reprovado com a media de ${mediaAluno}`);
                }
            }
            break;

        case 18:
            {
                let anoAtual = parseInt(prompt('Digite o ano atual:'));
                let anoNacimento = parseInt(prompt('Digite o ano de nascimento:'));

                if (anoAtual - anoNacimento < 18) {
                    alert('Você não pode votar esse ano');
                } else {
                    alert('Você pode votar esse ano');
                }
            }
            break;

        case 19:
            {
                let number1 = parseInt(prompt('Digite o primeiro numero:'));
                let number2 = parseInt(prompt('Digite o segundo numero:'));

                if (number1 > number2) {
                    alert(`o primeiro numero é maior: ${number1}`)
                } else {
                    alert(`o segundo numero é maior: ${number2}`)
                }
            }
            break;

        case 20:
            {
                number1 = parseInt(prompt('Digite o primeiro numero:'));
                number2 = parseInt(prompt('Digite o segundo numero:'));

                if (number1 < number2) {
                    alert(`${number1}, ${number2}`)
                } else {
                    alert(`${number2}, ${number1}`)
                }
            }
            break;

        case 21:
            {
                let horaInicio = parseInt(prompt('Digite a hora de início:'));
                let horaTermino = parseInt(prompt('Digite a hora de término:'));
                let duracaoHoras;

                if (horaTermino > horaInicio) {
                    duracaoHoras = horaTermino - horaInicio;
                } else {
                    duracaoHoras = (24 - horaInicio) + horaTermino;
                }
                alert(`A partida durou ${duracaoHoras} horas`);
            }
            break;

        case 22:

            {
                let horasTrabalhadas = parseInt(prompt('Digite as horas trabalhadas:'));
                let salarioHora = parseFloat(prompt('Digite o salario por hora'));

                let salario;

                if(horasTrabalhadas > 160){
                    salario = (horasTrabalhadas * salarioHora) + ((horasTrabalhadas - 160) * (salarioHora*0.5));
                }else{
                    salario = horasTrabalhadas * salarioHora;
                }

                alert(`O salario do funcionario é ${salario}`);

            }
            break;

        case 23:
            alert('Não esta lendo a altura, este é o erro do codigo');
            break;

        case 24:
            {
                let salarioFixo = parseFloat(prompt("Digite o salario fixo:"));
                let valorVendas = parseFloat(prompt("Digite o valor de vendas:"));

                let salario;

                if(valorVendas > 1500){

                    
                    salario = salarioFixo + ((valorVendas-(valorVendas - 1500))*0.03) +((valorVendas - 1500) * 0.05);
                }else{
                    salario = salarioFixo + (valorVendas * 0.03);
                }

                alert(`O salrio do funcionario com a comisssão é de ${salario}`);
            }

            break;
        case 99:
            alert('voce saiu');
            tf = false;
            break;

        default:
            alert('Exercicio não encontrado!!');
            break;
    }
}while(tf)
