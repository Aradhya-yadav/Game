const boxes = document.querySelectorAll('.model');
const resetBtn = document.querySelector('.btn');

let currentPlayer = 'X';

// Add click event to each box
boxes.forEach(box => {
    box.addEventListener('click', () => {
        if (box.textContent === '') {
            box.textContent = currentPlayer;
            checkWinner();
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        }
    });
});

// Reset game button
resetBtn.addEventListener('click', () => {
    resetGame();
});

function checkWinner() {
    const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],    
        [0,3,6], [1,4,7], [2,5,8], 
        [0,4,8], [2,4,6]     
    ];
    
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (boxes[a].textContent &&
              boxes[a].textContent === boxes[b].textContent &&
            boxes[a].textContent === boxes[c].textContent) {
            
            // Add a visual indicator (like a border or background)
            boxes[a].classList.add('winner');
               boxes[b].classList.add('winner');
            boxes[c].classList.add('winner');
            
            setTimeout(() => {
                  alert(`Player ${boxes[a].textContent} wins!`);
                resetGame();
            }, 100);  // Small delay to show visual effect before alert
            
            return;
        }
    }
    const isDraw = [...boxes].every(box => box.textContent !== '');
    if (isDraw) {
        setTimeout(() => {
            alert("It's a draw!");
            resetGame();
        }, 100);
    }
}

function resetGame() {
    boxes.forEach(box => {
        box.textContent = '';
        box.classList.remove('winner');   // Remove winner highlight
    });
    currentPlayer = 'X';
}
