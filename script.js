var tituloPagina= document.getElementById('titulo-pagina');
tituloPagina.textContent = "Martins Nutrição";

var pacientes = document.querySelectorAll(".paciente");      
console.log(pacientes);
 for(var contador = 0; contador <= 4; contador++){
   var tdPeso = pacientes[contador].querySelectorAll(".info-peso");
    var peso= tdPeso.textContent;
     console.log(peso);

    var tdAltura = pacientes[contador].querySelectorAll(".info-altura");
     var altura= tdAltura.textContent;
      console.log(altura);


    var tdGordura= pacientes[contador].querySelectorAll(".info-gordura");
     var gordura = tdGordura.textContent;
      console.log(gordura);

    var tdImc= pacientes[contador].querySelectorAll(".info-gordura");
      var imc = tdImc.textContent;
       console.log(imc);

    var pesoEhValido = true;
    var alturaEhValida = true;
    
    if (peso<0){
       tdPeso.textContent = "Peso inválido";
       
    }
 }
function calculaImc(peso,altura){
   var imc = 0;
   imc= peso/ (altura*altura)
};
   




//var nome = document.getElementById('nome');
//nome.textContent = "Dionisio";

//var celulaPeso = document.getElementById('peso');
//var peso = celulaPeso.textContent;

//if( peso < 0 ){
 // celulaPeso.textContent = "Peso inválido";
//}


// var celulaAltura = document.getElementById('altura');
 //var altura= celulaAltura.textContent;

 //if( altura < 0 ){
   //celulaAltura.textContent = "altura inválida";
 //}



//  var celulaPercentual = document.getElementById('percentual');
 // var percentual= celulaPercentual.textContent;

//if( percentual < 0 ){
  //celulaPercentual.textContent = "Percentual inválido";
//}

 









