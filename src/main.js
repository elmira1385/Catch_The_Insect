import './style.css'
const startEl=document.getElementById("start")
const allScreenEl=document.querySelectorAll(".allScreen")
const selectBtmEl=document.querySelectorAll(".selectBtmInsect")
const timeEl=document.getElementById("time")
const scoreEl=document.getElementById("score")
const massageEl=document.getElementById("massage")
const containerAddEl=document.getElementById("containerAdd")
let second=0;
let score=0;
let pickInsectUp={}

startEl.addEventListener("click",()=>{
    allScreenEl[0].classList.add("up")
});

selectBtmEl.forEach((choose)=>{
choose.addEventListener("click",()=>{
    const img=choose.querySelector("img")
    const src=img.getAttribute("src");
    pickInsectUp={src};
    allScreenEl[1].classList.add("up")
    setTimeout(newInsect,1000);
    startGame()
})
})
function startGame(){
    setInterval(startTime, 1000)
}

function startTime(){
    
    let minute=Math.floor(second/60);
    let secondes=second%60
    minute=minute<10 ? `0${minute}` : minute
    secondes=secondes<10 ? `0${secondes}` : secondes
    timeEl.innerHTML=`${minute}:${secondes}`
    second++
}


function newInsect(){
    const insert=document.createElement("div")
    insert.classList.add("insert")
    const {x,y}=randomMain()
    insert.style.top=`${y}px`;
    insert.style.left=`${x}px`;
    insert.innerHTML=`<img src="${pickInsectUp.src }"/>`;
    insert.addEventListener("click",catchThem)
    containerAddEl.appendChild(insert)
    
}
function randomMain(){
    const w=window.innerWidth
    const h=window.innerHeight
    const x=Math.random()*(w-200)+100;
    const y=Math.random()*(h-200)+100;
    return { x, y };
}
function catchThem(){
    startScore()
    this.classList.add("caught")
    setTimeout(() => this.remove(), 1000)
    addThem()

}
function addThem(){
    setTimeout(newInsect,1000)
    setTimeout(newInsect,1500)
}
function startScore(){
    score++
    if(score>19){
        massageEl.classList.add("show")
    }
    scoreEl.innerHTML=`${score}`

}


