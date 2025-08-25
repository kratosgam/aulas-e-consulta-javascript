//Declarando variáveis://

let nome = "Ana";       // Texto (string)
const idade = 25;       // Número
var ativo = true;       // Booleano (verdadeiro ou falso)
 
//Exibindo no console://

console.log(nome);

// Condicionais (if/else) //

let idade = 18;

if (idade >= 18) {
  console.log("Você é maior de idade."); //se for igual maior que 18, console.log exibirar (vc e maior de idade )
} else {
  console.log("Você é menor de idade.");//se nao for igual a maior (>=), que 18, o console.log else(exibira Você e menor de idade)

}

//Funções//

function saudacao(nome) {
  console.log("Olá, " + nome); 
}

saudacao("Carlos"); // Exibe: Olá, Carlos

//Parte	O que faz//

function saudacao(nome)	    // Cria uma função com o nome saudacao e um parâmetro nome// dentro das()a palavra /nome/ é o valor para declara variavel
console.log(...)	       //Mostra uma mensagem no console//
"Olá, " + nome	          //Junta o texto com o nome que foi passado//

// Laços de repetição (for)//

for (let i = 0; i < 5; i++) {
  console.log("Número " + i);
}

// Interagindo com HTML//

//<button onclick="dizerOla()">Clique aqui</button>//
<script>
  function dizerOla() {
    alert("Olá! Você clicou no botão.");
  }
</script>

//Código completo (HTML + JavaScript)://

<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Saudação</title>
</head>
<body>
  <h2>Digite seu nome:</h2>

  <input type="text" id="campoNome" placeholder="Seu nome aqui">
  <button onclick="saudacao()">Enviar</button>

  <p id="mensagem"></p> <!-- Aqui a saudação será exibida -->

  <script>
    function saudacao() {
      let nome = document.getElementById("campoNome").value;

      let mensagem = "Olá, " + nome + "! Seja bem-vindo(a)!";
      document.getElementById("mensagem").innerText = mensagem;
    }
  </script>
</body>
</html>

//| Linha                                                       | O que faz                             |
| ----------------------------------------------------------- | ------------------------------------- |
| //`<input>`                                                   | Campo onde o usuário digita o nome    |
| //`onclick="saudacao()"`                                      | Chama a função `saudacao()` ao clicar |
| //`document.getElementById("campoNome").value`                | Pega o nome digitado                  |
| //`document.getElementById("mensagem").innerText = mensagem;` | Mostra o texto no `<p>`//

    
//Principais eventos do JavaScript (com explicações)

//Evento	Quando acontece	Exemplo comum
//click	    Quando o usuário clica com o mouse	Botão, link, imagem
//mouseover	Quando o mouse passa por cima de um elemento	Mostrar tooltip, trocar cor
//mouseout	Quando o mouse sai de cima de um elemento	Esconder tooltip
//dblclick	Quando o usuário dá dois cliques rápidos	Abrir/editar algo
//keydown	Quando uma tecla é pressionada	Digitação, jogos
//keyup	    Quando uma tecla é solta	Verificar o que foi digitado
//input	    Quando o conteúdo de um campo muda (em tempo real)	Formulários, buscas
//change	Quando o campo perde o foco após alteração	Dropdowns, inputs
//submit	Quando um formulário é enviado	Enviar dados
//focus 	Quando um campo recebe foco (o cursor entra no campo)	Inputs
//blur	    Quando o foco sai de um campo	Validações
//load	    Quando a página ou imagem termina de carregar	Inicializações
//scroll	Quando o usuário rola a página	Efeitos de rolagem//
//resize	Quando o tamanho da janela muda	Layout responsivo //
