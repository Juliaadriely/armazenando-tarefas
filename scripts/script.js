const botaoAdicionar = document.getElementById("botao-adicionar");
const lista = document.getElementById("lista");

botaoAdicionar.addEventListener("click", () => {
    //criar o item (elemento li filho do elemento ul)
    const li = document.createElement("li"); //cria uma tag li, mas não usa ela 

    //criar o texto (elemento p)
    const texto = document.createElement("p");
    texto.innerText = "novo item";

    //criar botão de lixeira
    const botaolixeira = document.createElement("button");
    botaolixeira.innerText = "🗑️" 

    botaolixeira.style.border = "none"; //tira a borda do botao da lixeira
    botaoAdicionar.style.cursor = "pointer"; //quando passa o mouse enima, vira maozinha
    botaolixeira.style.backgroundColor = "none"; //retira a cor de fundo 

    //ação de remover o elemento da lista
    botaolixeira.addEventListener("click", () => {
        li.remove();
    })
    li.appendChild(texto);
    li.appendChild(botaolixeira);

    lista.appendChild(li);
})
