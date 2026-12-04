
const fieldElement = document.querySelector("#field");
const gameOverElement = document.querySelector("#gameOver");
const titleElement = document.querySelector("#title");

const scoreElement = document.querySelector("#score");
const topScoreElement = document.querySelector('#topScore');
const playBtnElement = document.querySelector("#PlayBtn");

let game;
let snake;
let food;
let score = 0;
let topScore = 0;
let direction = "right";
let titleTimeout;
let tickTime = 150;
let counterSpeedTick = 0;

const OPPOSITE = { up: "down", down: "up", left: "right", right: "left" };
const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
const directionQueue = [];




playBtnElement.addEventListener("click", () => {
    gameOverElement.classList.add("hidden");
    clearTimeout(titleTimeout);
    clearInterval(game);
    init();
    draw();


});

function init() {

    snake = new Snake(Math.floor(CELLS / 2) * TILE, Math.floor(CELLS / 2) * TILE);
    food = new Food(); // asi los respawnea aleatoriamente, en caso de quiera
                       // darle un valor, puedo. Pero si esta VACIO, randomiza
    direction = "right";
    directionQueue.length = 0;   // vacía la cola sin reasignarla
    score = 0;
    scoreElement.textContent = `Score: ${score}`;
    topScoreElement.textContent = `Top Score: ${topScore}`;
    tickTime = 150;
    counterSpeedTick = 0;
    game = loopGame();
}


document.addEventListener("keydown", (event) => {
    const newDir = KEYS[event.key];
    if (!newDir) return;

    const last = directionQueue.length > 0
        ? directionQueue[directionQueue.length - 1]
        : direction;

    if (newDir === last || newDir === OPPOSITE[last]) return;
    if (directionQueue.length >= 2) return;

    directionQueue.push(newDir);
});



function update() {

    if (directionQueue.length > 0) direction = directionQueue.shift();

    if (snake.willHitWall(direction)) {
        gameOver();
        return;
    }

    snake.move(direction);

    if (snake.hitsSelf()) {
        gameOver();
        return;
    }

    if (snake.head.xPos === food.xPos && snake.head.yPos === food.yPos) {
        food.respawn();
        snake.grow();
        score += 1;
        counterSpeedTick += 1;
        console.log(counterSpeedTick, tickTime);
        scoreElement.textContent = `Score: ${score}`;
    }

    if (counterSpeedTick === 2) {
        tickTime = Math.max(40, tickTime -2);
        counterSpeedTick = 0;
        clearInterval(game);
        game = loopGame();
    }

    draw();
}
function draw() {
    fieldElement.innerHTML = "";
    const parts = snake.getParts();

    parts.forEach((part, index) => {
        const div = document.createElement("div");
        div.classList.add(index === 0 ? "head" : "body");
        div.style.left = `${part.xPos}px`;
        div.style.top = `${part.yPos}px`;
        fieldElement.appendChild(div);
    });

    const foodDiv = document.createElement("div");
    foodDiv.classList.add("food");
    foodDiv.style.left = `${food.xPos}px`;
    foodDiv.style.top = `${food.yPos}px`;
    fieldElement.appendChild(foodDiv);
}

function loopGame() {
    return setInterval(() => {
        update();
    }, tickTime);
}

function gameOver(){
    clearInterval(game)
    titleElement.textContent = "GAME OVER";
    gameOverElement.classList.remove("hidden");
    if(score > topScore){
        topScore = score
    }
    titleTimeout = setTimeout(() => {
        titleElement.textContent = "SNAKE !";
    }, 4000);
}

