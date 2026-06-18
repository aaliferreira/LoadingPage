var selectServico  = document.getElementById("selectServico");
var inputNome      = document.getElementById("inputNome");
var inputEmail     = document.getElementById("inputEmail");
var valorEstimado  = document.getElementById("valorEstimado");
var btnEnviar      = document.getElementById("btnEnviar");
 
var valorAtual = 0;
 
selectServico.addEventListener("change", function() {
 
  var servicoEscolhido = selectServico.value;
 
 
  switch (servicoEscolhido) {
 
    case "tela":
      valorAtual = 300.00;
      break;
 
    case "bateria":
      valorAtual = 150.00;
      break;
 
    case "limpeza":
      valorAtual = 100.00;
      break;
 
    default:

      valorAtual = 0;
      break;
  }

  valorEstimado.innerHTML = "Valor Estimado: R$ " + valorAtual.toFixed(2);
 
});
  
btnEnviar.addEventListener("click", function() {
 
  var nome  = inputNome.value.trim();
  var email = inputEmail.value.trim();
 
  if (nome === "" || email === "") {
    alert("Por favor, preencha seu Nome e E-mail antes de enviar.");
    return;
  }
 
  if (selectServico.value === "") {
    alert("Por favor, selecione um serviço.");
    return;
  }
 
  alert("✅ Obrigado, " + nome + "! Seu orçamento de R$ " + valorAtual.toFixed(2) + " foi enviado com sucesso!");
 
  inputNome.value  = "";
  inputEmail.value = "";
  selectServico.value = "";
  valorAtual = 0;
  valorEstimado.innerHTML = "Valor Estimado: R$ 0,00";
 
});