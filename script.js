const storyData = {
    start: {
        text: "Agora ela sabe como é o Paulo. E deve pensar.\n\n— A gente se via todo dia, todo dia um bom dia. Sempre Molhava minha mesa, nunca imaginei isso aqui acontecer. E do nada eles saírem é meio estranho. Mas, não é louco.",
        choices: [
            { text: "Olhe por um outro lado.", nextScene: "entender" },
            { text: "Deixar rolar e ver onde esse 'estranho' vai dar.", nextScene: "deixar_rolar" }
        ]
    },
    entender: {
        text: "Pensando bem, não é tão estranho assim, eles dois não eram desconhecidos, mas também não eram íntimos. Eram apenas colegas de trabalho que se viam todo dia. Mas, algo mudou.",
        choices: [
            { text: "Vamos para programação.", nextScene: "programacao" }
        ]
    },
    deixar_rolar: {
        text: "É estranho, mas é o tipo de estranho que dá um frio bom na barriga. O acaso tem formas misteriosas de juntar as pessoas certas.",
        choices: [
            { text: "Vamos para programação.", nextScene: "programacao" }
        ]
    },
    futuro: {
        text: "O futuro não está escrito, ele é moldado por cada pequena escolha. E a melhor escolha foi simplesmente estarmos juntos agora.",
        choices: []
    },
    programacao: {
        text: "Ele já organizou tudo, só faltava a confirmação.",
        choices: []
    }
};

const storyTextElement = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices-container');

let currentTypingTimeout;
const typingSpeed = 40; // ms per char

function typeWriter(text, index, callback) {
    if (index === 0) {
        storyTextElement.innerHTML = '';
    }

    if (index < text.length) {
        // Handle newlines gracefully for typewriter
        let charToAdd = text.charAt(index);
        let htmlToAdd = charToAdd;
        if (charToAdd === '\n') {
            htmlToAdd = '<br>';
        }

        storyTextElement.innerHTML = storyTextElement.innerHTML.replace('<span class="cursor"></span>', '');
        storyTextElement.innerHTML += htmlToAdd + '<span class="cursor"></span>';

        currentTypingTimeout = setTimeout(() => {
            typeWriter(text, index + 1, callback);
        }, typingSpeed);
    } else {
        storyTextElement.innerHTML = storyTextElement.innerHTML.replace('<span class="cursor"></span>', '');
        storyTextElement.innerHTML += '<span class="cursor" style="opacity: 0.5;"></span>';
        if (callback) callback();
    }
}

function showScene(sceneId) {
    const scene = storyData[sceneId];
    if (!scene) return;

    // Clear previous timeouts and choices
    clearTimeout(currentTypingTimeout);
    choicesContainer.classList.remove('visible');
    choicesContainer.innerHTML = '';

    // Clear text with a slight delay for transition
    setTimeout(() => {
        // Start typing new text
        typeWriter(scene.text, 0, () => {
            // After typing finishes, show choices if they exist
            if (scene.choices && scene.choices.length > 0) {
                renderChoices(scene.choices);
            }
        });
    }, 200);
}

function renderChoices(choices) {
    choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-btn fade-in';
        button.innerText = choice.text;

        // Stagger animation for buttons
        button.style.animationDelay = `${index * 0.15}s`;

        button.addEventListener('click', () => {
            showScene(choice.nextScene);
        });

        choicesContainer.appendChild(button);
    });

    choicesContainer.classList.add('visible');
}

// Start the game
window.onload = () => {
    showScene('start');
};
