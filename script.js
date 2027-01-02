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
            {text: "do they have fish????????? me want",type: "silly"},
            {text: "Gentleman please maintain a respectful distance.",type: "cool"},
            {text: "Interesting. I shall observe them",type:"explorer"},
            {text: "new friend??????????? friend! :D", type:"sleepy"}
        ]
    },
    {
        question: "You wake up in the morning...and its really cold. What do you do?",
        options:[
            {text: "Yeah no Im going back to bed", type:"sleepy"},
            {text: "Time for an adventure!! more fish to find", type:"explorer"},
            {text: "Find my friends and bother them >:)", type:"silly"},
            {text: "Order everyone to cuddle up and stay warm together", type:"cowboy"}
        ]
    },
    {
        question: "Your colony has an important meeting..you.....",
        options:[
            {text: "Everyone must listen to me!!", type:"cowboy"},
            {text: "..huh? what meeting? I was enjoying my fish", type:"silly"},
            {text: "anyone want fish? I have a lot!! let's share", type:"cool"},
            {text: "Get distracted halfway throught and start watching the beautiful looking rock", type: "silly"}
        ]
    },
    {
        question: "Someone steals your favorite rock!!! what will you do?",
        options:[
            {text: "I demand explanations!", type:"cool"},
            {text: "I will chase them down and retrieve it!", type:"cowboy"},
            {text: "Find another rock...it is what it is", type:"explorer"},
            {text: "d e a t h   p e n a l t y", type:"silly"}
        ]
    },
    {
        question: "You have free time, what will you spend it with?",
        options:[
            {text: "Swimming and chase down pretty looking fish", type:"silly"},
            {text: "Sleep", type:"sleepy"},
            {text: "talk to my friends!",type:"cowboy"},
            {text: "Watch my rocks so noone will steal them", type:"cool"}
        ]
    },
    {
        question: "What do you think of hoomans?",
        options:[
            {text: "Weird creatures, but they are interesting to watch", type:"cool"},
            {text: "a little too loud..", type:"sleepy"},
            {text: "Fish feeders!!!!", type:"cool"},
            {text: "FRIENDS FRIENDS FRIENDS FRIENDS", type:"silly"}
        ]
    },
    {
        question:"You discover an unexplored ice lands...What's your first move?",
        options: [
            {text: "Explore EVERYTHING.. what if there's a lot of fish hidden", type:"explorer"},
            {text: "Establish a colony...I am the ruler now", type : "cowboy"},
            {text: "Sleep on it to establish territory", type: "sleepy"},
            {text: "Check if there's anything suspicious", type: "cool"}
        ]
    },
    {
        question: "Your friend is having a terrible day. What do you do?",
        options: [
            {text: "Listen to them and make sure they're okay", type: "cool"},
            {text: "Kidnap them to go on an adventure!!!", type: "explorer"},
            {text: "Make funny faces",type: "silly"},
            {text: "Sit beside them. Maybe they need someone to listen", type:"sleepy"}
        ]
    },
    {
        question: "Congratulations! you're now the leader of your colony. Now what?",
        options: [
            {text: "Finally. My time has come. EVERYONE BOW TO MEEE", type: "cowboy"},
            {text: "First things first, let's establish some proper rules....Game night every Friday", type: "cool"},
            {text: "hah...what happened?", type:"sleepy"},
            {text: "I have absolutely no idea what I'm doing, but LETS GOOOOO",type : "explorer"}
        ]
    },
    {
        question: "You find a mysterious shiny object buried in the snow. What do you do?",
        options: [
            {text: "Eat it to see if its delicious", type: "explorer"},
            {text: "Inspect it carefully", type: "cool"},
            {text: "Present it to the colony. Everyone must witness my discovery", type: "cowboy"},
            {text: "Shit on it so noone will steal", type : "silly"}
        ]
    },
    {
        question: "If you could have one thing for the rest of your life, what would it be?",
        options: [
            {text: "Unlimited fish. DUH. Obviously???",type: "sleepy"},
            {text: "A friend to do adventure with!", type: "explorer"},
            {text: "A lifetime supply of interesting rocks to collect", type: "silly"},
            {text: "Someone who actually cares about me", type: "cowboy"}
        ]
    },
    {
        question: "It's your birthday! noone remembers it though...",
        options: [
            {text: "it is???? I slept the entire day", type : "sleepy"},
            {text: "It's okay! I'm going to celebrate it with my rock collection!", type: "silly"},
            {text: "Just like last year, atleast I've expected it..", type: "cowboy"},
            {text: "MY BIRTHDAY??? YAYYAYYAYAYAYAYAYAYAY!!!", type: "cool"}
        ]
    },
    {
        question: "A stranger offers you a suspiciously large fish",
        options: [
            {text: "Accept it. Free fish is free fish", type:"sleepy"},
            {text: "Bite their hand off... noone is that kind", type:"cool"},
            {text: "BEST FRIEND!!!!", type: "silly"},
            {text: "Steal more than what they offer. I never seen such a large fish before!", type: "explorer"}
        ]
    },
    {
        question : "Your colony is having a disagreement. What will you do?",
        options: [
            {text: "I'll hear everyone out and find a solution", type: "cowboy"},
            {text: "I'm not here... im just watching the drama", type: "cool"},
            {text: "EVERYONE RUNNNN THERES A BEAR RUNNING TOWARDS US", type:"silly"},
            {text: "Maybe we should all just cuddle up and sleep", type: "sleepy"}
        ]
    },
    {
        question : "You have one hour to prepare on a long journey to find more fish",
        options: [
            {text: "Make a checklist. We are NOT forgetting anything", type:"cool"},
            {text: "Pack me, myself, and I.. we can figure it out later", type : "cowboy"},
            {text: "can I just stay at home pls", type:"sleepy"},
            {text: "I already prepared everything from 4 months ago", type:"silly"}
        ]
    },
    {
        question : "A penguin compliments you, what do you say?",
        options :[
            {text: "Thank you!!", type:"silly"},
            {text: "HEHEHHEEHEHHEHEH I KNOW RIGHT????", type: "cowboy"},
            {text: "REALLY?? AWW THANK YOUU", type: "cool"},
            {text: "Are you trying to take my fish?", type: "sleepy"}
        ]
    },
    {
        question : "You accidentally break your friend's favorite rock",
        options :[
            {text: "G-g--gglue??", type: "sleepy"},
            {text: "OH NOOOO SOMEONE BROKE YOUR FAVORITE ROCK! don't worry I'll chase them for you", type:"cowboy"},
            {text: "Find the one that looks similar to replace it", type : "cool"},
            {text: "Haha accident?? THIS IS FOR THE FISH THEY STOLE!!!!",type : "silly"}
        ]
    },
    {
        question: "What would your friend says to you?",
        options :[
            {text:"You are too serious sometimes",type:"cool"},
            {text:"You never stop talking", type: "cowboy"},
            {text:"Why can't you be on time", type: "sleepy"},
            {text:"How can you be so stupid", type: "silly"}
        ]
    },
    {
        question: "It's the middle of the night and you hear a strange noise outside",
        options:[
            {text: "Investigate it immediately, I can't sleep until I know", type:"explorer"},
            {text: "Wake everyone up.. We have a situation",type :"cowboy"},
            {text: "I can check it tomorrow..I'm too (yawn) sleepy..", type: "sleepy"},
            {text: "Sleep outside to establish aura", type: "cool"}
        ]
    },
    {
        question: "How would you describe yourself?",
        options: [
            {text: "Someone has to keep this colony functioning", type: "cool"},
            {text: "I am unique,amazing, cool, awesome, uhh whats the synonym..oh yeah extraordinary and-"},
            {text: "If I can marry my bed I would", type:"sleepy"},
            {text: "I love travelingg!", type: "explorer"}
        ]
    }
];
const penguins = {
    cool: {
        name: "A Cool penguin",
        image: "cool.png",
        description: "You are composed, dependable, and surprisingly patient. While everyone is panicking, you are probably wondering why nobody planned ahead. The colony respects you....probably",
        strength: "Reliable, responsible, and absolutely excellent under intense pressure",
        weakness: "You can be a little too serious...relax it's not that deep bro.. you might also find it hard to delegate tasks",
        verdict: "An excellent and good penguin, but please try to trust others :D"
    },
    cowboy:{
        name: "A Cowboy penguin",
        image: "cowboy.png",
        description: "You have a flair for the dramatic and an undeniable presence. You don't necessarily need attention, but you certainly know how to get it",
        strength: "Confident, bold, and the star of the show",
        weakness: "You might find the attention rather sickening",
        verdict: "A great penguin that will go down in history, we're lucky to have you"
    },
    explorer:{
        name: "An Explorer penguin",
        image: "explorer.png",
        description: "Energetic, curious, and always ready for something new. You probably have seventeen unfinished projects and absolutely no intention of stopping",
        strength: "Curiousity, adaptability, and endless ethusiasm",
        weakness: "You love starting things rather than finishing them",
        verdict: "Pls don't go anywhere without telling us first, you've been missing for the third time this week"
    },
    silly:{
        name: "A Silly penguin",
        image: "silly.png",
        description: "Bold, mischievous, and a little bit of a troublemaker. You have opinions about everything and aren't particularly interested in keeping them to yourself",
        strength: "Fearless and entertaining to be around",
        weakness: "You find it hard to follow a rule",
        verdict: "We have a 200 pages of a rulebook because of you..we like your spirit though (you've committed 72 crimes btw)"
    },
    sleepy:{
        name: "A Sleepy penguin",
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
    cool: 0,
    cowboy: 0,
    sleepy: 0,
    silly: 0,
    explorer: 0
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
    if (!selectedType || !scores.hasOwnProperty(selectedType)) return;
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
        "Dave is fighting for his life...",
        "Dave is stuck in the ice...",
        "Dave is working on it...",
        "Dave's computer just crashed, please wait...",
        "hi im dave please save m-",
        "Printing out your documents..."
    ];
    let progress = 0;
    let messageIndex = 0;
    loadingProgress.style.width = "0%";
    loadingText.textContent = messages[0];
    const interval = setInterval(()=> {
        progress += 1;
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
