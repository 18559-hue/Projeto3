const campoIdade = document.getElementById("idade");
const campoAutorizacao = document.getElementById("autorizacao");
const botao = document.getElementById("btnValidar");
const saida = document.getElementById("resultado");

function validar() {
  const idade = Number(campoIdade.value);
  const autorizacao = campoAutorizacao.value === "true";

  const entre15e18 = idade >= 15 && idade <= 18;
  const igualA18 = idade === 18;
  const diferenteDe18 = idade !== 18;
  const maiorQue15 = idade > 15;
  const menorQue18 = idade < 18;

  const podeEntrar = entre15e18 && autorizacao;
  const algumaCondicao = entre15e18 || autorizacao;
  const semAutorizacao = !autorizacao;



  saida.innerHTML =
    "Entre 15 e 18 (&&): <b>" + entre15e18 + "</b><br>" +
    "Pode entrar (&& com autorização): <b>" + podeEntrar + "</b><br>" +
    "Pelo menos um verdadeiro (||): <b>" + algumaCondicao + "</b><br>" +
    "Sem autorização (!): <b>" + semAutorizacao + "</b><br>" +
    "Idade === 18: <b>" + igualA18 + "</b> | Idade !== 18: <b>" + diferenteDe18 + "</b><br>" +
    "Idade > 15: <b>" + maiorQue15 + "</b> | Idade < 18: <b>" + menorQue18 + "</b>";
}

botao.addEventListener("click", validar);
validar();