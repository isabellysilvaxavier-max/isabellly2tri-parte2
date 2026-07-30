var titulo2 = document.querySelector("h2");
titulo2.textContent = "Clientes";

/*Acessando a tag td e buscando o valor do campo peso*/
let paciente = document.querySelectorAll(".paciente");
let tdPeso = paciente.querySelector(".info-peso");
let valorPeso =tdPeso.textContent;

/*Acessando a tag td e buscando o valor do campo altura*/
let tdAltura = paciente.querySelector(".info-altura");
let valorAltura =tdPeso.textContent;

/*Equação para cálculo do IMC*/
let imc = valorPeso / (valorAltura * valorAltura);
let pesoValido = true;
let alturaValida = true;

/*Adição do valor IMC na tabela */
let tdImc = paciente.querySelector('.info-imc')
tdImc.textContent = imc


if(pesoValido && alturaValida){
    let tdImc = paciente.querySelector(".info-imc");
    tdImc.textContent = imc;

}
for(i = 0; i < paciente.length; i++){
let paciente = pacinte[i];
let tdPeso = paciente.querySelector(".info-peso")
let peso = tdPeso.textContent;

}
/*Estrutura de verificação de peso e altura*/
if(valorPeso <=0 || valorPeso >=350){
    let pesoValido = false;
    tdImc.textContent = "Peso Inválido!"

}
if(valorAltura <=0 || valorAltura >= 3.00){
    let alturaValida = false;
    tdImc.textContent = "Altura Inválida"
}
 