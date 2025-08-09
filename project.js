let currentEl = document.getElementById("current");
let boxes = document.querySelectorAll(".box");
let restartBtn = document.getElementById("restartBtn");
let resultEl = document.getElementById("result");
let currentValue = "X";

const clickSound = new Audio('sounds/click.mp3');
const drawSound = new Audio('sounds/draw.mp3');
const winSound = new Audio('sounds/win.mp3');
restartBtn.addEventListener("click", ()=>{
    clickSound.play()
    boxes.forEach((box) =>{
        box.innerText = '';
    })
    currentValue = "X";
    currentEl.textContent = currentValue;
    resultEl.style.display="none";
    boxes[3].style.display = 'block';
    boxes[4].style.display = 'block';
    boxes[5].style.display = 'block';
    restartBtn.textContent = "Restart"
});

 boxes.forEach((box) => {
    restartBtn.textContent = "Restart"
    box.addEventListener("click",()=>{
        clickSound.play()
        if(box.innerText == ''){
            box.innerText = currentValue;
            let hasWon = checkWin();
            if (hasWon){
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.3 }
                });

                winSound.play()
                return
            }
            currentValue = currentValue == "X"?"O" : "X";
            currentEl.textContent = currentValue
        } 
        let isDraw = ([...boxes].every((box)=>box.innerText !== ''))
        if (isDraw){
            drawSound.play()
            resultEl.style.display = "flex";
            resultEl.textContent = "It's Draw";
            boxes[3].style.display = 'none';
            boxes[4].style.display = 'none';
            boxes[5].style.display = 'none';
            restartBtn.textContent = "Play Again"
        }
    })
})

function checkWin(){
    let winningList = [[0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6],[0,3,6],[1,4,7],[2,5,8]]
        for(let i=0;i<winningList.length;i++){
            let value = winningList[i]
            if((boxes[value[0]].innerText == 'X' && boxes[value[1]].innerText == 'X' && boxes[value[2]].innerText == 'X') || (boxes[value[0]].innerText=='O' && boxes[value[1]].innerText=='O' && boxes[value[2]].innerText=='O')){
                console.log(`${currentValue} won !!!!`)
                resultEl.style.display = 'flex';
                boxes[3].style.display = 'none';
                boxes[4].style.display = 'none';
                boxes[5].style.display = 'none';
                resultEl.textContent = `${currentValue} won !!!!`;
                restartBtn.textContent = "Play Again"
                return true;
            }
        }
    return false;
    
}
