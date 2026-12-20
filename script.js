
const home = document.getElementById("home");
const worlds = document.getElementById("worlds");
const game = document.getElementById("game");
const gameContent = document.getElementById("gameContent");

const beginBtn = document.getElementById("beginBtn");
const homeBtn = document.getElementById("homeBtn");
const worldsBtn = document.getElementById("worldsBtn");

const worldData = {

    // 🌿 ENCHANTED WILD
    nature: {
        name: "Enchanted Wild",
        background: "images/Enchanted wild.jpg",
        description: "Where nature hides its greatest wonders.",
        story: "Deep inside the Enchanted Wild, the ancient forest is losing its glow. The animals, plants and rivers hold clues to restoring its magic. Can you uncover the secrets of nature?",

        questions: [
            {
                q: "Which part of a plant absorbs most of its water from the soil?",
                o: ["Leaves", "Roots", "Flowers", "Stem"],
                a: "Roots",
                h: "Look beneath the soil.",
                e: "Roots absorb water and minerals from the soil."
            },
            {
                q: "What is the process by which plants make their own food using sunlight?",
                o: ["Respiration", "Photosynthesis", "Pollination", "Digestion"],
                a: "Photosynthesis",
                h: "The word contains the idea of light.",
                e: "Photosynthesis uses sunlight, water and carbon dioxide to make food."
            },
            {
                q: "Which is the largest animal on Earth?",
                o: ["African elephant", "Blue whale", "Giraffe", "Great white shark"],
                a: "Blue whale",
                h: "It lives in the ocean.",
                e: "The blue whale is the largest known animal on Earth."
            },
            {
                q: "What do bees collect from flowers to make honey?",
                o: ["Nectar", "Sand", "Leaves", "Dew"],
                a: "Nectar",
                h: "It is a sweet liquid inside flowers.",
                e: "Bees collect nectar and transform it into honey."
            },
            {
                q: "Which gas do plants absorb from the atmosphere during photosynthesis?",
                type: "text",
                a: ["carbon dioxide", "co2"],
                show: "Carbon dioxide",
                h: "Humans breathe it out.",
                e: "Plants use carbon dioxide to make sugars during photosynthesis."
            },
            {
                q: "What is the natural home of an organism called?",
                o: ["Habitat", "Climate", "Population", "Food chain"],
                a: "Habitat",
                h: "It is where an animal or plant lives.",
                e: "A habitat provides the food, water and shelter an organism needs."
            },
            {
                q: "Which animal is famous for changing its colour?",
                o: ["Camel", "Chameleon", "Penguin", "Dolphin"],
                a: "Chameleon",
                h: "This animal is a type of lizard.",
                e: "Some chameleons change colour for communication and temperature regulation."
            },
            {
                q: "What is the movement of water from plant leaves into the air called?",
                type: "text",
                a: ["transpiration"],
                show: "Transpiration",
                h: "It begins with the letters 'trans'.",
                e: "Transpiration is the release of water vapour from plant leaves."
            },
            {
                q: "Which layer of the Earth is divided into large moving tectonic plates?",
                o: ["Inner core", "Crust", "Outer core", "Inner mantle"],
                a: "Crust",
                h: "It is the Earth's outer solid layer.",
                e: "The Earth's outer shell is divided into tectonic plates."
            },
            {
                q: "What do we call animals that are active mainly at night?",
                o: ["Diurnal", "Nocturnal", "Aquatic", "Domestic"],
                a: "Nocturnal",
                h: "Think of the word 'night'.",
                e: "Nocturnal animals are active mostly at night and rest during the day."
            }
        ]
    },

    // 🏰 FANTASY REALM
    fantasy: {
        name: "Fantasy Realm",
        background: "images/Fantasy realm.jpg",
        description: "Where imagination becomes reality.",
        story: "Beyond the silver mountains lies a magical kingdom covered in snow. Its ancient story scrolls have been scattered across the realm. Meet legendary characters, explore snowy mysteries and solve the riddles to restore the kingdom's magic.",

        questions: [
            // SNOW WORLD
            {
                q: "What is a snowflake mainly made of?",
                o: ["Salt crystals", "Ice crystals", "Sand particles", "Frozen dust"],
                a: "Ice crystals",
                h: "Think about what happens when water freezes.",
                e: "Snowflakes form when water vapour freezes into tiny ice crystals in clouds."
            },
            {
                q: "Which animal is specially adapted to living in the snowy mountains of Central and South Asia?",
                o: ["Snow leopard", "African lion", "Kangaroo", "Giraffe"],
                a: "Snow leopard",
                h: "It has thick fur and a long tail.",
                e: "The snow leopard is adapted to cold, high mountain environments."
            },
            {
                q: "What is the name of the colourful natural light display sometimes seen in polar skies?",
                o: ["Rainbow", "Aurora", "Mirage", "Halo"],
                a: "Aurora",
                h: "It is also called the Northern or Southern Lights.",
                e: "Auroras occur when charged particles interact with gases in Earth's atmosphere."
            },

            // INDIAN FOLK TALES
            {
                q: "Which clever court poet is famous for solving tricky problems in the stories of King Krishnadevaraya?",
                o: ["Tenali Raman", "Birbal", "Kalidasa", "Tansen"],
                a: "Tenali Raman",
                h: "His name includes the word Tenali.",
                e: "Tenali Raman is remembered in popular tales for his wit and clever solutions."
            },
            {
                q: "Birbal is traditionally associated with the court of which Mughal emperor?",
                o: ["Babur", "Akbar", "Shah Jahan", "Aurangzeb"],
                a: "Akbar",
                h: "The emperor's name begins with A.",
                e: "Birbal is a famous figure in popular stories about Emperor Akbar's court."
            },
            {
                q: "In the Vikram and Betal tales, who carries the mysterious spirit on his shoulder?",
                o: ["King Vikramaditya", "Tenali Raman", "Birbal", "Arjuna"],
                a: "King Vikramaditya",
                h: "His name begins with Vikram.",
                e: "The traditional tales follow King Vikramaditya as he carries Betal and listens to his stories and riddles."
            },

            // MAGICAL LEGENDS
            {
                q: "Which legendary bird is said to rise again from its ashes?",
                o: ["Griffin", "Phoenix", "Pegasus", "Owl"],
                a: "Phoenix",
                h: "It is associated with fire and rebirth.",
                e: "The phoenix is a mythical bird symbolising renewal and rebirth."
            },
            {
                q: "Which mythical creature is traditionally described as a horse with a single horn?",
                type: "text",
                a: ["unicorn"],
                show: "Unicorn",
                h: "Its most famous feature grows from its forehead.",
                e: "A unicorn is a legendary horse-like creature with one horn."
            },

            // STORY RIDDLES
            {
                q: "A traveller enters a magical library. It has cities but no houses, forests but no trees, and rivers but no water. What is it?",
                o: ["A painting", "A map", "A mirror", "A clock"],
                a: "A map",
                h: "An explorer uses it to find places.",
                e: "A map represents cities, forests and rivers without containing the real things."
            },
            {
                q: "I speak without a mouth and hear without ears. I have no body, but I come alive with sound. What am I?",
                type: "text",
                a: ["echo", "an echo"],
                show: "An echo",
                h: "You might hear me in a mountain valley.",
                e: "An echo is a reflected sound that returns to the listener."
            }
        ]
    },

    // 📜 FORGOTTEN ARCHIVE
    archive: {
        name: "Forgotten Archive",
        background: "images/Forgotten archive.jpg",
        description: "Where forgotten stories await discovery.",
        story: "You have entered an ancient Indian archive filled with epic tales, remarkable discoveries and stories passed down through generations. The pages are waiting for a curious explorer. Discover the wisdom, courage and achievements hidden in the past.",

        questions: [
            // INDIAN MYTHOLOGY
            {
                q: "In the Ramayana, who is traditionally described as the author of the epic?",
                o: ["Ved Vyasa", "Valmiki", "Kalidasa", "Tulsidas"],
                a: "Valmiki",
                h: "He is traditionally known as the Adi Kavi, or first poet.",
                e: "Sage Valmiki is traditionally regarded as the author of the Sanskrit Ramayana."
            },
            {
                q: "In the Mahabharata, who serves as Arjuna's charioteer and teaches him the Bhagavad Gita?",
                o: ["Bhishma", "Krishna", "Drona", "Karna"],
                a: "Krishna",
                h: "He is a central figure in the Bhagavad Gita.",
                e: "Krishna guides Arjuna and shares the teachings of the Bhagavad Gita."
            },
            {
                q: "Which deity is widely worshipped as the remover of obstacles and the god of beginnings?",
                o: ["Ganesha", "Indra", "Varuna", "Agni"],
                a: "Ganesha",
                h: "He is commonly depicted with an elephant's head.",
                e: "Ganesha is widely worshipped as the remover of obstacles and the deity associated with new beginnings."
            },

            // INDIAN HISTORY
            {
                q: "Which ancient Indian emperor embraced Buddhism after the Kalinga War?",
                o: ["Chandragupta Maurya", "Ashoka", "Samudragupta", "Harsha"],
                a: "Ashoka",
                h: "He belonged to the Maurya dynasty.",
                e: "Emperor Ashoka's experience of the Kalinga War is traditionally associated with his commitment to Buddhist values and peace."
            },
            {
                q: "Which ancient Indian centre of learning was famous for attracting students from different regions?",
                o: ["Nalanda", "Hampi", "Mysore", "Fatehpur Sikri"],
                a: "Nalanda",
                h: "Its historic ruins are in present-day Bihar.",
                e: "Nalanda was a renowned ancient centre of learning in Bihar."
            },
            {
                q: "Who was the queen of Jhansi remembered for her role in the Indian Rebellion of 1857?",
                type: "text",
                a: ["rani lakshmibai", "lakshmibai"],
                show: "Rani Lakshmibai",
                h: "Her name begins with Lakshmi.",
                e: "Rani Lakshmibai became an important figure in the uprising of 1857."
            },

            // ANCIENT KNOWLEDGE
            {
                q: "Which Indian mathematician wrote important early rules for calculations involving zero?",
                o: ["Brahmagupta", "Euclid", "Aryabhata", "Bhaskara I"],
                a: "Brahmagupta",
                h: "His name begins with B.",
                e: "Brahmagupta described mathematical rules involving zero and negative numbers in the 7th century."
            },
            {
                q: "Which ancient Indian scholar is famous for contributions to mathematics and astronomy?",
                type: "text",
                a: ["aryabhata"],
                show: "Aryabhata",
                h: "His name begins with Arya.",
                e: "Aryabhata made important contributions to mathematics and astronomy, including work on place value and approximations of pi."
            },

            // EPIC STORY CHALLENGES
            {
                q: "In the Ramayana, which devoted companion of Rama is traditionally said to have crossed the ocean to reach Lanka?",
                o: ["Lakshmana", "Hanuman", "Bharata", "Sugriva"],
                a: "Hanuman",
                h: "He is known for his strength, devotion and courage.",
                e: "In the Ramayana, Hanuman makes the journey to Lanka in search of Sita."
            },
            {
                q: "In the Mahabharata, what is the name of the great battle fought between the Pandavas and the Kauravas?",
                type: "text",
                a: ["kurukshetra", "battle of kurukshetra", "kurukshetra war"],
                show: "The Kurukshetra War",
                h: "It is named after a place in present-day Haryana.",
                e: "The central conflict of the Mahabharata culminates in the great war at Kurukshetra."
            }
        ]
    }
};


// DESIGN: TEXT DIRECTLY OVER THE BACKGROUND
const extraStyle = document.createElement("style");

extraStyle.textContent = `
.game-page {
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    min-height: 100vh;
}

#gameContent {
    max-width: 850px;
    margin: 35px auto 0;
    padding: 10px 15px 40px;
    text-align: center;
    text-shadow: 0 2px 8px #000, 0 2px 15px #000;
}

#gameContent h1,
#gameContent h2 {
    color: #f8dfa3;
    margin: 15px 0;
}

.story-text,
.question-text,
.explanation {
    font-size: clamp(17px, 3vw, 21px);
    line-height: 1.7;
    margin: 20px auto;
}

.question-text {
    font-size: clamp(20px, 4vw, 27px);
}

.answer-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 580px;
    margin: 25px auto;
}

.answer-option,
.action-btn {
    display: block;
    width: 100%;
    min-height: 48px;
    padding: 12px 16px;
    border: 1px solid rgba(255,231,176,.8);
    border-radius: 28px;
    background: rgba(10,15,35,.28);
    color: #fff4d9;
    font: inherit;
    font-size: 17px;
    text-shadow: 0 2px 5px #000;
}

.answer-option:disabled {
    opacity: .65;
}

.action-btn {
    width: auto;
    min-width: 150px;
    margin: 12px auto;
    background: rgba(20,24,45,.65);
    color: #ffe7b0;
}

.answer-option:focus,
.action-btn:focus,
.typed-answer:focus {
    outline: 2px solid #f8dfa3;
    outline-offset: 3px;
}

.typed-answer {
    display: block;
    width: min(100%, 480px);
    min-height: 48px;
    margin: 22px auto 10px;
    padding: 12px 16px;
    border: 1px solid #f1d59b;
    border-radius: 25px;
    background: rgba(10,15,35,.45);
    color: white;
    font-size: 17px;
}

.feedback {
    min-height: 30px;
    font-size: 18px;
    margin: 18px 0;
    color: #ffe7b0;
}

.progress-line {
    margin: 15px 0;
    color: #f8dfa3;
}

#gameContent .explanation {
    color: #fff1ce;
}

@media(max-width:600px) {
    #gameContent {
        margin-top: 22px;
        padding: 8px 12px 35px;
    }

    .answer-option,
    .action-btn {
        font-size: 16px;
    }
}
`;

document.head.appendChild(extraStyle);


// GAME VARIABLES
let currentWorld = null;
let questionIndex = 0;
let attempts = 0;
let score = 0;
let answered = false;
let transitionTimer = null;


// PAGE NAVIGATION
function showPage(page) {
    home.classList.add("hidden");
    worlds.classList.add("hidden");
    game.classList.add("hidden");

    page.classList.remove("hidden");
    window.scrollTo(0, 0);
}

function clearTransition() {
    if (transitionTimer) {
        clearTimeout(transitionTimer);
        transitionTimer = null;
    }
}

beginBtn.addEventListener("click", () => {
    showPage(worlds);
});

homeBtn.addEventListener("click", () => {
    clearTransition();
    showPage(home);
});

worldsBtn.addEventListener("click", () => {
    clearTransition();
    showPage(worlds);
});


// SELECT A WORLD
document.querySelectorAll(".world-option").forEach(button => {

    button.addEventListener("click", () => {

        const selected = button.dataset.world;
        currentWorld = worldData[selected];

        if (!currentWorld) return;

        clearTransition();

        game.style.backgroundImage =
            `linear-gradient(rgba(5,8,25,.35), rgba(5,8,25,.55)), url("${currentWorld.background}")`;

        questionIndex = 0;
        score = 0;
        attempts = 0;
        answered = false;

        showPage(game);
        showIntroduction();
    });

});


// WORLD INTRODUCTION
function showIntroduction() {

    gameContent.innerHTML = `
        <p class="eyebrow">A NEW ADVENTURE AWAITS</p>

        <h1>${currentWorld.name}</h1>

        <p class="story-text">${currentWorld.story}</p>

        <p class="tagline">${currentWorld.description}</p>

        <p class="progress-line">
            10 challenges • Stories • Mysteries • Discoveries
        </p>

        <button class="action-btn" id="startAdventure">
            Begin Adventure ✦
        </button>
    `;

    document.getElementById("startAdventure")
        .addEventListener("click", () => {
            questionIndex = 0;
            score = 0;
            showQuestion();
        });
}


// DISPLAY QUESTION
function showQuestion() {

    clearTransition();

    attempts = 0;
    answered = false;

    const item = currentWorld.questions[questionIndex];

    gameContent.innerHTML = `
        <p class="eyebrow">${currentWorld.name.toUpperCase()}</p>

        <p class="progress-line">
            Challenge ${questionIndex + 1} of 10
            &nbsp; | &nbsp;
            Score: ${score}
        </p>

        <h2>✦ Your Next Discovery ✦</h2>

        <p class="question-text">${item.q}</p>

        <div id="answerArea"></div>

        <p class="feedback" id="feedback" aria-live="polite"></p>
    `;

    const area = document.getElementById("answerArea");

    if (item.type === "text") {

        area.innerHTML = `
            <input
                class="typed-answer"
                id="typedAnswer"
                type="text"
                placeholder="Type your answer here..."
                autocomplete="off"
            >

            <button class="action-btn" id="submitAnswer">
                Submit Answer
            </button>
        `;

        const input = document.getElementById("typedAnswer");

        document.getElementById("submitAnswer")
            .addEventListener("click", () => {
                checkAnswer(input.value);
            });

        input.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                checkAnswer(input.value);
            }
        });

        input.focus();

    } else {

        const list = document.createElement("div");
        list.className = "answer-list";

        item.o.forEach(option => {

            const btn = document.createElement("button");

            btn.className = "answer-option";
            btn.textContent = option;

            btn.addEventListener("click", () => {
                checkAnswer(option);
            });

            list.appendChild(btn);

        });

        area.appendChild(list);
    }
}


// CHECK ANSWER
function normalise(value) {
    return value.toLowerCase()
        .trim()
        .replace(/[.,!?]/g, "")
        .replace(/\s+/g, " ");
}

function checkAnswer(value) {

    if (answered) return;

    if (!value.trim()) {
        document.getElementById("feedback").textContent =
            "Please enter or choose an answer first.";
        return;
    }

    const item = currentWorld.questions[questionIndex];

    const accepted = Array.isArray(item.a)
        ? item.a
        : [item.a];

    const correct = accepted.some(answer =>
        normalise(value) === normalise(answer)
    );

    if (correct) {

        answered = true;
        score++;

        showCorrect(item, true);

    } else {

        attempts++;

        const feedback = document.getElementById("feedback");

        if (attempts === 1) {

            feedback.textContent =
                "Not quite! Here's a hint: " + item.h;

            const input = document.getElementById("typedAnswer");

            if (input) {
                input.value = "";
                input.focus();
            }

        } else {

            answered = true;
            showCorrect(item, false);

        }
    }
}


// DISPLAY CORRECT ANSWER
function showCorrect(item, earnedPoint) {

    const area = document.getElementById("answerArea");
    const feedback = document.getElementById("feedback");

    const answerText = item.show || item.a;

    area.innerHTML = `
        <h2>
            ${earnedPoint
                ? "✦ Correct! Well done! ✦"
                : "✦ The Correct Answer ✦"}
        </h2>

        <p class="question-text">${answerText}</p>

        <p class="explanation">${item.e}</p>

        <p class="progress-line">
            ${earnedPoint
                ? "You earned 1 point!"
                : "No point this time, but every discovery teaches you something!"}
        </p>

        ${earnedPoint
            ? '<p class="feedback">Next challenge in 3 seconds...</p>'
            : '<button class="action-btn" id="nextQuestion">Next Question →</button>'}
    `;

    feedback.textContent = "";

    document.querySelectorAll(".answer-option").forEach(btn => {
        btn.disabled = true;
    });

    if (earnedPoint) {

        transitionTimer = setTimeout(nextQuestion, 3000);

    } else {

        document.getElementById("nextQuestion")
            .addEventListener("click", nextQuestion);

    }
}


// NEXT QUESTION
function nextQuestion() {

    clearTransition();

    questionIndex++;

    if (questionIndex >= currentWorld.questions.length) {
        showResults();
    } else {
        showQuestion();
    }
}


// WORLD COMPLETION
function showResults() {

    gameContent.innerHTML = `
        <p class="eyebrow">JOURNEY COMPLETED</p>

        <h1>Well Explored!</h1>

        <h2>${currentWorld.name}</h2>

        <p class="question-text">
            You completed all 10 challenges!
        </p>

        <p class="story-text">
            Your discoveries have become part of this world's story.
        </p>

        <h2>Your Score: ${score} / 10</h2>

        <button class="action-btn" id="replayWorld">
            Explore Again ↻
        </button>

        <button class="action-btn" id="otherWorlds">
            Explore Other Worlds ✦
        </button>
    `;

    document.getElementById("replayWorld")
        .addEventListener("click", () => {
            questionIndex = 0;
            score = 0;
            showIntroduction();
        });

    document.getElementById("otherWorlds")
        .addEventListener("click", () => {
            showPage(worlds);
        });
}
