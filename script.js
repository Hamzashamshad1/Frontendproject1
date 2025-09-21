const startscreen = document.getElementById("quizstarter");
const quizscreen = document.getElementById("quizscreen1");
const resultscreen = document.getElementById(screen);
const startbtn = document.getElementById("startbutton");
const qtext = document.getElementById("questiontxt");
const answercontainer = document.getElementById("answercontainer");
const currentquestiospan = document.getElementById("questionstart");
const totalquestionspan = document.getElementById("questionend");
const scoree=document.getElementById("scorechanges");
const finalscorespan = document.getElementById("0");
const maxscorespan = document.getElementById("5");

const restartbutton = document.getElementById("restartbutton");
const progressbar = document.getElementById("progress");


const quiz = [
  {
    question: "Which HTML tag is used to define the largest heading?",
    options: [
      { text: "<h1>", correct: true },
      { text: "<h6>", correct: false },
      { text: "<heading>", correct: false },
      { text: "<head>", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to change text color?",
    options: [
      { text: "font-color", correct: false },
      { text: "text-style", correct: false },
      { text: "color", correct: true },
      { text: "background-color", correct: false }
    ]
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: [
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
      { text: "<js>", correct: false },
      { text: "<code>", correct: false }
    ]
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: [
      { text: "/* comment */", correct: false },
      { text: "// comment", correct: true },
      { text: "<!-- comment -->", correct: false },
      { text: "# comment", correct: false }
    ]
  },
  {
    question: "Which HTML attribute is used to provide an alternative text for an image?",
    options: [
      { text: "title", correct: false },
      { text: "alt", correct: true },
      { text: "src", correct: false },
      { text: "longdesc", correct: false }
    ]
  }
];
   


let currentquestionindex=0;
let score=0;
let answerdisabled=false;

totalquestionspan.textContent=quiz.length;
maxscorespan.textContent=quiz.length;

startbtn.addEventListener("click",startquiz)
restartbutton.addEventListener("click",restartquiz)

function startquiz(){

currentquestionindex=0;
scoree.textContent=0;

const k=document.getElementById("quizstarter").style.display="none";

const l=document.getElementById("quiz1screen").style.display="block";
showquestion();
}

 
function restartquiz(){


    console.log("quiz restarted");
}

 function showquestion(){

answerdisabled=false;
 const currentq=quiz[currentquestionindex];
 currentquestiospan.textContent=currentquestionindex+1;

const progresspercent=(currentquestionindex/quiz.lenght);
progressbar.style.width=progresspercent + "%";
qtext.textContent=currentq.question;

answercontainer.innerHTML="";
currentq.answers.forEach(element => {
     const button=document.createElement("button")
     button.textContent=answers. text;
     button.classList.add("answer-btn");
     button.dataset.correct=answers.correct;
button.addEventListener("click",selectanswer)
answercontainer.appendChild(button); 
});





}

function selectanswer(event){
if(answerdisabled) rerturn

answerdisabled=true;
const selectionbutton=event.target;
const isCorrect=selectedButton.dataset.correct=="true";
Array.from(answercontainer.children).forEach(button => {
    if(button.dataset.correct==="true"){
        button.classList.add("correct")
    } else{

button.classList.add("incorrect")

    }
});
if(isCorrect){


    score++;
scoree.textContent=score
}

setTimeout(() => {
   currentquestionindex++; 
if(currentquestionindex<quiz.lenght){

}else{


    showresults;
}



}, 1000);


function showresults(){


const k=document.getElementById("quizstarter").style.display="none";

const l=document.getElementById("quiz1screen").style.display="none";
const d=document.getElementById("screen").style.display="block";
}





}