


const canvas = document.getElementById("gameScreen");
const ctx = canvas.getContext("2d");

let game_loop_has_started = true;
let deltatime = 1.0 / 60.0;

function update (deltatime)
{
    console.log("Updating with deltaTime:", deltatime);
};

function gameLoop(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    while (game_loop_has_started)
        {
            let start_frame = Date.now();
            update();
            let end_frame = Date.now();
        }
    
    requestAnimationFrame(gameLoop);
};
gameLoop();





