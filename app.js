let gameSeq=[];
let userSeq=[];

let btns=["yellow","red","purple","green"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

let h3 = document.querySelector("#high-score");
let highScore = localStorage.getItem("highScore") || 0;
h3.innerText = `Beat my High Score: ${highScore}`;

document.addEventListener("keypress",function (){
    if(started==false){
        console.log("game is started");
        started=true;
        
        h2.style.color = "black";
        
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
    btn.classList.remove("flash");
   },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
    btn.classList.remove("userflash");
   },250);
}

function levelUp(){
    userSeq=[];  //issko empty kiye taki gameSeq ke color ko phir se click kro and then new color ko
    level++;
    h2.innerText=`Level ${level}`;
    
    //random btn choose
    let randIdx=Math.floor(Math.random()*4);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);  //jo bhi color aayega usska class ko select krega

    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameFlash(randbtn);
}

function checkAns(idx){
    
    if(userSeq[idx]== gameSeq[idx]){
        if(userSeq.length== gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{

        // Game Over par High Score update kiye
        if(level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
            h3.innerText = `Beat My High Score: ${highScore}`;
        }

        h2.innerHTML=`Game Over!! Your score was <b>${level}</b> <br> Press any key to start`;

        document.querySelector("body").style.backgroundColor="red";

         h2.style.color = "red";

        setTimeout(function(){
         document.querySelector("body").style.backgroundColor="#828b74";  
        },80);

        reset();
    }
}

function btnPress(){
    
    let btn=this;   //yeha yhi jo btn ko click kiye haai ussko batate hai
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
   
}

let allBtn=document.querySelectorAll(".btn");
for(btn of allBtn){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}