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
const loadingScreen= document.getElementById("loadingScreen");
const loadingText = document.getElementById("loadingText");
const loadingProgress = document.getElementById("loadingProgress");
const downloadBtn = document.getElementById("downloadBtn");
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
        description: "You are composed, dependable, and surprisingly patient. While everyone is panicking, you are probably wondering why nobody planned ahead. The colony respects you....probably",
        strength: "Reliable, responsible, and absolutely excellent under intense pressure",
        weakness: "You can be a little too serious...relax it's not that deep bro.. you might also find it hard to delegate tasks",
        verdict: "An excellent and good penguin, but please try to trust others :D"
    },
    king:{
        name: "Cowboy penguin",
        image: "cowboy.png",
        description: "You have a flair for the dramatic and an undeniable presence. You don't necessarily need attention, but you certainly know how to get it",
        strength: "Confident, bold, and the star of the show",
        weakness: "You might find the attention rather sickening",
        verdict: "A great penguin that will go down in history, we're lucky to have you"
    },
    gentoo:{
        name: "Explorer penguin",
        image: "explorer.png",
        description: "Energetic, curious, and always ready for something new. You probably have seventeen unfinished projects and absolutely no intention of stopping",
        strength: "Curiousity, adaptability, and endless ethusiasm",
        weakness: "You love starting things rather than finishing them",
        verdict: "Pls don't go anywhere without telling us first, you've been missing for the third time this week"
    },
    adelie:{
        name: "Silly penguin",
        image: "silly.png",
        description: "Bold, mischievous, and a little bit of a troublemaker. You have opinions about everything and aren't particularly interested in keeping them to yourself",
        strength: "Fearless and entertaining to be around",
        weakness: "You find it hard to follow a rule",
        verdict: "We have a 200 pages of a rulebook because of you..we like your spirit though (you've committed 72 crimes btw)"
    },
    little:{
        name: "Sleepy penguin",
        image: "sleepy.png",
        description: "Small, friendly, and full of personality. You enjoy the little things and believe life is better when shared with good company",
        strength: "Kindness, warmth, and making everyone feel included :D",
        weakness: "Waking up in the morning and being on time",
        verdict: "A beloved penguin.......please turn on your alarm..we are begging"
    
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
            document.querySelectorAll(".option").forEach(option =>{
                option.classList.remove("selected");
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
        start();
    }
});

function start(){
    quizScreen.classList.add("hidden");
    loadingScreen.classList.remove("hidden");
    const messages =[
        "Dave is choking on a fish...",
        "Dave is being chased by a bear...",
        "Dave is fighting for his life..."
    ];
    let progress = 0;
    let messageIndex = 0;
    loadingProgress.style.width = "0%";
    loadingText.textContent = messages[0];
    const interval = setInterval(()=> {
        progress += 2;
        loadingProgress.style.width = `${progress}%`;
        if(progress % 20 === 0 && messageIndex < messages.length - 1){
            messageIndex++;
            loadingText.textContent = messages[messageIndex];
        }
        if(progress >= 100){
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add("hidden");
                showResult();
            }, 400);
        }
    }, 40);
}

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
    document.getElementById("resultStrength").textContent = result.strength;
    document.getElementById("resultWeakness").textContent = result.weakness;
    document.getElementById("resultVerdict").textContent = result.verdict;
}
restartBtn.addEventListener("click",() => {
    currentQuestion = 0;
    Object.keys(scores).forEach(type => {
        scores[type] = 0;
    });
    loadingScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
});
downloadBtn.addEventListener("click", async () =>{
    const card = document.getElementById("resultCard");
    downloadBtn.disabled = true;
    downloadBtn.textContent = "working on it...";
    try{
        const canvas = await html2canvas(card,{
            backgroundColor: "#ffffff",
            scale: 2,
            useCORS: true,
            allowTaint: false
        });
        const link = document.createElement("a");
        link.download = "whatpenguinami.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    }catch(error){
        console.error("Download failed:", error);
        alert("Dave found some problems and can't let you download it right now :C");
    }
    downloadBtn.disabled = false;
    downloadBtn.textContent = "Download Result";
})
