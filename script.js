const welcomeScreen = document.querySelector(".welcome");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("options");
const progressBar = document.getElementById("progressBar");

const questions = [
    {
        question: "A human approaches you. What is your first thought?",
        options: [
            {text: "do they have fish????????? me want",type: "gentoo"},
            {text: "Gentleman please maintain a respectful distance.",type: "emperor"},
            {text: "Interesting. I shall observe them",type:"adelie"},
            {text: "new friend??????????? friend! :D", type:"little"}
        ]
    },
    {
        question: "You wake up in the morning...and its really cold. What do you do?",
        options:[
            {text: "Yeah no Im going back to bed", type:"emperor"},
            {text: "Time for an adventure!! more fish to find", type:"gentoo"},
            {text: "Find my friends and bother them >:)", type:"adelie"},
            {text: "Order everyone to cuddle up and stay warm together", type:"king"}
        ]
    },
    {
        question: "Your colony has an important meeting..you.....",
        options:[
            {text: "Everyone must listen to me!!", type:"emperor"},
            {text: "..huh? what meeting? I was enjoying my fish", type:"king"},
            {text: "anyone want fish? I have a lot!! let's share", type:"little"},
            {text: "Get distracted halfway throught and start watching the beautiful looking rock", type: "gentoo"}
        ]
    },
    {
        question: "Someone steals your favorite rock!!! what will you do?",
        options:[
            {text: "I demand explanations!", type:"adelie"},
            {text: "I will chase them down and retrieve it!", type:"king"},
            {text: "Find another rock...it is what it is", type:"little"},
            {text: "d e a t h   p e n a l t y", type:"gentoo"}
        ]
    },
    {
        question: "You have free time, what will you spend it with?",
        options:[
            {text: "Swimming and chase down pretty looking fish", type:"gentoo"},
            {text: "Sleep", type:"king"},
            {text: "talk to my friends!",type:"little"},
            {text: "Watch my rocks so noone will steal them", type:"adelie"}
        ]
    },
    {
        question: "What do you think of hoomans?",
        options:[
            {text: "Weird creatures, but they are interesting to watch", type:"king"},
            {text: "a little too loud..", type:"emperor"},
            {text: "Fish feeders!!!!", type:"gentoo"},
            {text: "FRIENDS FRIENDS FRIENDS FRIENDS", type:"little"}
        ]
    }
];
const penguins = {
    emperor: {
        name: "Emperor penguin",
        image: "cool.png",
        description: "You are composed, dependable, and surprisingly patient. While everyone is panicking, you are probably wondering why nobody planned ahead. The colony respects you....probably"
    },
    king:{
        name: "Cowboy penguin",
        image: "cowboy.png",
        description: "You have a flair for the dramatic and an undeniable presence. You don't necessarily need attention, but you certainly know how to get it"
    },
    gentoo:{
        name: "Explorer penguin",
        image: "explorer.png",
        description: "Energetic, curious, and always ready for something new. You probably have seventeen unfinished projects and absolutely no intention of stopping"
    },
    adelie:{
        name: "Silly penguin",
        image: "silly.png",
        description: "Bold, mischievous, and a little bit of a troublemaker. You have opinions about everything and aren't particularly interested in keeping them to yourself"
    },
    little:{
        name: "Sleepy penguin",
        image: "sleepy.png",
        description: "Small, friendly, and full of personality. You enjoy the little things and believe life is better when shared with good company"
    }
};
let currentQuestion = 0;
let selectedType = null;
let scores = {
    emperor: 0,
    king: 0,
    gentoo: 0,
    adelie: 0,
    little: 0
};

startBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
});
function showQuestion(){
    selectedType = null;
    const question = questions[currentQuestion];
    questionNumber.textContent= `Question ${currentQuestion + 1} / ${questions.length}`;
    questionText.textContent = question.question;
    progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
    optionsContainer.innerHTML = "";
    nextBtn.disabled = true;
    question.options.forEach(option =>{
        const button = document.createElement("button");
        button.classList.add("option");
        button.textContent = option.text;
        button.addEventListener("click", () => {
            document.querySelectorAll(".option").forEach(btn =>{
                btn.classList.remove("relected");
            });
            button.classList.add("selected");
            selectedType = option.type;
            nextBtn.disabled = false;
        });
        optionsContainer.appendChild(button);
    });
}
nextBtn.addEventListener("click", () => {
    if (selectedType === null) return;
    scores[selectedType]++;
    currentQuestion++;
    if(currentQuestion < questions.length){
        showQuestion();
    }else {
        showResult();
    }
});
function showResult(){
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    progressBar.style.width = "100%";
    const winner = Object.keys(scores).reduce((a,b) => {
        return scores[a] >= scores [b] ? a : b;
    });
    const result = penguins[winner];
    document.getElementById("resultName").textContent = result.name;
    document.getElementById("resultImage").src = result.image;
    document.getElementById("resultDescription").textContent = result.description;
}
restartBtn.addEventListener("click",() => {
    currentQuestion = 0;
    Object.keys(scores).forEach(type => {
        scores[type] = 0;
    });
    resultScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
});

