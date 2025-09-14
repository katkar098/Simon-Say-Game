let gameSeq = [];
let userSeq = [];

let btns = ["red", "green", "blue","yellow"];

let started = false;
let level = 0;
let highScore = 0;


function startGameWithCountdown(){
    let countdown = 3;
    h2.innerText = countdown;

    let timer = setInterval(() => {
        countdown--;
        if(countdown > 0){
            h2.innerText = countdown;
        } else {
            clearInterval(timer);
            h2.innerText = "Go!";
            setTimeout(() => {
                started = true;
                levelUp();
                startBtn.style.display = "none";
            }, 500);
        }
    }, 1000);
}


document.addEventListener("keydown", function(event){
    if(event.code == "KeyS" && started == false){
        console.log("Game is Started");
         started = true;
    }

    startGameWithCountdown();
        
} );

let startBtn = document.querySelector(".start");

startBtn.addEventListener("click", function(){
    if(started == false){
        console.log("Game is Started");
        started = true;
    }

    startGameWithCountdown();
});


let h2 = document.querySelector("h2");

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 350);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerHTML = `Level ${level} <br> Highest Score is ${highScore}`;

    let randomIdx = Math.floor(Math.random() * 4);
    let randomColr = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColr}`);
    gameSeq.push(randomColr);
    console.log(gameSeq);

    gameFlash(randomBtn);
}

function checkSeq(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        if(level > highScore){
            highScore = level;
        }
        h2.innerHTML = `Game over!! Your Score is <b> ${level} </b> <br> Please press 'S' or 'Start' button to start`;
        document.querySelector("body").style.setProperty("background", "red", "important");

        setTimeout(function(){
        document.querySelector("body").style.setProperty("background", "linear-gradient(135deg, #667eea, #764ba2)", "important");
        }, 150);

        reset();
    }

    
}

function btnPress(){
    if(!started){
        return;
    }

    
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    
    checkSeq(userSeq.length-1);
}

let allBtn = document.querySelectorAll(".btn");
for(btn of allBtn){
    btn.addEventListener("click", btnPress);
}


function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
    startBtn.style.display = "inline-block";
}