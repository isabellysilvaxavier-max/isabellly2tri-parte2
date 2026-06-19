var titulo2 = document.querySelector("h2");
titulo2.textContent = "Cliente";

/*Acessando a tag td e buscando o valor do campo peso*/
let paciente = document.querySelector("# primeiro-paciente");
let tdPeso = paciente.querySelector(".info-peso");
let valorPeso =tdPeso.textContent;

/*Acessando a tag td e buscando o valor do campo altura*/
let tdAltura = paciente.querySelector(".info-atura");
let valorAltura =tdPeso.textContent;

/*Equação para cálculo do IMC*/
let imc = valorPeso / (valorAltura * valorAltura);

let tdImc = paciente.querySelector('.info-imc')
tdImc.textContent = imc

/*estrutura de verificação de peso e altura*/
if(valorPeso < 0 || valorPeso > 350){
    alert("Peso Inválido!");

}
if(valorAltura < 0 || valorAltura > 3.00){
    alert("Autura Inválida");
}