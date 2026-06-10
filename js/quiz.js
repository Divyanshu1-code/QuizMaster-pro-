let currentQuestion = 0;

let score = 0;

let selectedAnswers = [];

const category =
localStorage.getItem(
"selectedCategory"
);

const quizQuestions =
questions[category];

function loadQuestion(){

const q =
quizQuestions[currentQuestion];

document
.getElementById("question")
.innerText =
`${currentQuestion+1}.
${q.question}`;

let html = "";

q.options.forEach(option=>{

html += `
<button
class="option"
onclick="selectAnswer(
'${option}'
)">
${option}
</button>
`;

});

document
.getElementById("options")
.innerHTML = html;

}

function selectAnswer(answer){

selectedAnswers[currentQuestion]
= answer;

}

function nextQuestion(){

if(
currentQuestion <
quizQuestions.length-1
){

currentQuestion++;

loadQuestion();

}

}

function prevQuestion(){

if(currentQuestion>0){

currentQuestion--;

loadQuestion();

}

}

function submitQuiz(){

quizQuestions.forEach((q,index)=>{

if(
selectedAnswers[index]
=== q.answer
){

score++;

}

});

localStorage.setItem(
"score",
score
);

localStorage.setItem(
"total",
quizQuestions.length
);

window.location.href=
"result.html";

}

loadQuestion();
let timeLeft = 600;

const timer =
setInterval(()=>{

let minutes =
Math.floor(timeLeft/60);

let seconds =
timeLeft%60;

document
.getElementById("timer")
.innerText =
`Time :
${minutes}:${
seconds<10 ?
"0"+seconds :
seconds
}`;

timeLeft--;

if(timeLeft<0){

clearInterval(timer);

submitQuiz();

}

},1000);