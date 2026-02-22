# Um Novo Capítulo - Mini RPG de Texto

Um mini jogo narrativo no estilo "Visual Novel" (RPG de texto) focado em escolhas e desenvolvido com HTML, CSS e JavaScript puros (Vanilla). Este projeto foi construído como um presente especial e romântico.

## 🌟 Funcionalidades
- **Efeito Máquina de Escrever ("Typewriter")**: O texto vai sendo "digitado" na tela para maior imersão.
- **Transições Suaves**: Botões e novas cenas aparecem de forma sutil, com um belo efeito "fade-in".
- **Sistema de Escolhas**: A história possui ramificações que mudam o seu desfecho conforme as ações tomadas pelo jogador.
- **Design "Glassmorphism"**: A identidade visual é escura, elegante e traz elementos com vidro fosco e iluminação sutil.

## 🚀 Como Jogar

1. Baixe os arquivos do repositório ou faça um `git clone`.
2. Dê dois cliques no arquivo `index.html` para abri-lo e jogá-lo em qualquer navegador de internet moderno (Chrome, Firefox, Safari, Edge).
3. Não é necessário instalar nenhuma dependência ou servidor! Tudo roda de forma nativa e estática.

## 🛠 Entendendo o Código (Para Expandir)

A estrutura da história é toda gerenciada por um grande objeto dinâmico em JavaScript localizado dentro do arquivo `script.js`, na constante `storyData`.

```javascript
const storyData = {
    cena_id: {
        text: "O texto desta cena.",
        choices: [
            { text: "Texto do botão da escolha 1", nextScene: "proxima_cena_id" },
            { text: "Texto do botão da escolha 2", nextScene: "outra_cena_id" }
        ]
    }
}
```

Para adicionar novas cenas ou caminhos à história, basta seguir o modelo acima no arquivo da lógica do jogo!
