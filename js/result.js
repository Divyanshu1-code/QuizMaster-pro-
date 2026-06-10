const score =
localStorage.getItem("score");

const total =
localStorage.getItem("total");

const percentage =
((score/total)*100)
.toFixed(2);

document
.getElementById("score")
.innerText =
`Score : ${score}/${total}`;

document
.getElementById("percentage")
.innerText =
`${percentage}%`;

function goHome(){

window.location.href=
"dashboard.html";

}