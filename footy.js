const Team1 = {
    score: 0,
    button: document.querySelector('#team1'),
    display: document.querySelector('#score-1'),
    set: 0,
    setDisplay: document.querySelector('.display-1')
}
const Team2 = {
    score: 0,
    button: document.querySelector('#team2'),
    display: document.querySelector('#score-2'),
    set: 0,
    setDisplay: document.querySelector('.display-2')
}
const WinningScoreSelect = document.querySelector('#board')
const resetButt = document.querySelector('#reset')
const SetButt = document.querySelector('#nextSet')
const GameSet = document.querySelector('#set')

let winningScore = 5
let isGameOver = false
let Totalset = 1;

function updateScores(player, opponent) {
    if (!isGameOver) {
        player.score += 1;

        if (player.score === winningScore) {
            isGameOver = true;
            player.set += 1
            player.button.disabled = true
            opponent.button.disabled = true
            player.display.classList.add('winner')
            opponent.display.classList.add('loser')
            player.setDisplay.classList.add('winner')
            opponent.setDisplay.classList.add('loser')
        }
        if (player.set  === Totalset) {
            isGameOver = true;
            player.setDisplay.classList.add('winner')
            opponent.setDisplay.classList.add('loser')
            player.button.disabled = true
            opponent.button.disabled = true
        }
        player.display.textContent = player.score
        player.setDisplay.textContent = player.set
    }

}
Team1.button.addEventListener('click', function () {
    updateScores(Team1, Team2)

})
Team2.button.addEventListener('click', function () {
    updateScores(Team2, Team1)

})
WinningScoreSelect.addEventListener('change', function () {
    winningScore = parseInt(this.value)
    reset()
    // Nextset()
})
GameSet.addEventListener('change', function () {
    Totalset = parseInt(this.value)
    Nextset()
    reset()
})
resetButt.addEventListener('click', reset)
SetButt.addEventListener('click', Nextset)

function reset() {
    isGameOver = false;
    for (let p of [Team1, Team2]) {
        p.score = 0
        p.display.textContent = 0
        p.setDisplay.textContent = 0
        p.display.classList.remove('winner', 'loser')
        p.setDisplay.classList.remove('winner', 'loser')
        p.set = 0
        p.button.disabled = false

    }
}
function Nextset() {
    isGameOver = false;
    for (let p of [Team1, Team2]) {
        p.score = 0
        p.button.disabled = false
        p.display.textContent = 0
        p.display.classList.remove('winner', 'loser')
        p.setDisplay.classList.remove('winner', 'loser')
    }
}


