let score = 0, time = 30, level = 1, gameInterval, timer;
let highScore = localStorage.getItem("highScore") || 0;
let sound = true;

const bgMusic = document.getElementById("bgMusic");
const popSound = document.getElementById("popSound");

document.getElementById("highScore").innerText = highScore;

// Toggle sound + music
function toggleSound(){
    sound = !sound;
    if(sound){
        bgMusic.play();
    }
    else{
        bgMusic.pause();
    }
}

// Start Game
function startGame(lv){
    level = lv;
    document.getElementById("home").classList.add("hide");
    document.getElementById("game").classList.remove("hide");

    score = 0;
    time = 30;

    document.getElementById("score").innerText = score;
    document.getElementById("time").innerText = time;
    document.getElementById("level").innerText = level;

    if(sound) bgMusic.play();

    let speed = 900;
    if(level==2) speed=700;
    if(level==3) speed=500;
    if(level==4) speed=350;

    gameInterval = setInterval(createBubble, speed);

    timer = setInterval(()=>{
        time--;
        document.getElementById("time").innerText = time;

        if(time <= 0){
            clearInterval(gameInterval);
            clearInterval(timer);
            if(score > highScore){
                localStorage.setItem("highScore", score);
            }
            bgMusic.pause();
            alert("Game Over! Score: " + score);
            location.reload();
        }
    },1000);
}

// Bubble creation remains same
function createBubble(){
    let bubble = document.createElement("div");
    bubble.classList.add("bubble");

    let area = document.getElementById("gameArea");
    let x = Math.random() * (area.clientWidth - 60);
    let size = Math.random() * 20 + 40;
    let duration = Math.random() * 2 + 3;
    let sway = Math.random() * 40 - 20;

    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = x + "px";
    bubble.style.bottom = "0px";
    bubble.style.animationDuration = duration + "s";
    bubble.style.setProperty('--sway', sway + 'px');

    bubble.onclick = function(){
        bubble.classList.add("pop");
        setTimeout(()=> bubble.remove(), 300);
        score++;
        document.getElementById("score").innerText = score;

        if(sound){
            popSound.currentTime = 0;
            popSound.play();
        }
    }

    area.appendChild(bubble);
    bubble.addEventListener('animationend', ()=>{
        if(area.contains(bubble)) area.removeChild(bubble);
    });
}

function restartGame(){
    location.reload();
}

function pauseGame(){
    clearInterval(gameInterval);
    clearInterval(timer);
    bgMusic.pause();
    alert("Game Paused. Click OK to resume.");
    if(sound) bgMusic.play();
    startGame(level);
}