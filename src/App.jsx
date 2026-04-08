import { useState } from 'react'

function App() {
  const [userScore, setUserScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)
  const [roundsPlayed, setRoundsPlayed] = useState(0)
  const [roundResult, setRoundResult] = useState("")
  const [moveHistory, setMoveHistory] = useState([])
  const [playerStreak, setPlayerStreak] = useState(0)

  const choices = ["Rock", "Paper", "Scissor"]

  function handleClick(userMove) {
    const computerMove = choices[Math.floor(Math.random() * choices.length)]
    let result = ""
    let userWon = false
    let draw = false

    if (userMove === computerMove) {
      result = "It's a tie!"
      draw = true
    } else if (
      (userMove === "Rock" && computerMove === "Scissor") ||
      (userMove === "Paper" && computerMove === "Rock") ||
      (userMove === "Scissor" && computerMove === "Paper")
    ) {
      result = `You win! ${userMove} beats ${computerMove}.`
      userWon = true
      setUserScore(userScore + 1)
    } else {
      result = `You lose! ${computerMove} beats ${userMove}.`
      setComputerScore(computerScore + 1)
    }

    setRoundResult(result)
    setRoundsPlayed(roundsPlayed + 1)
    
    if (userWon) {
      setPlayerStreak(playerStreak + 1)
    } else {
      setPlayerStreak(0)
    }

    setMoveHistory([
      { round: roundsPlayed + 1, user: userMove, computer: computerMove, result },
      ...moveHistory
    ]);
  }

  function handleReset() {
    setUserScore(0)
    setComputerScore(0)
    setRoundsPlayed(0)
    setRoundResult("")
    setMoveHistory([])
    setPlayerStreak(0)
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <h1>Rock Paper Scissors</h1>
      <h2>Computer : User</h2>
      <h2>{computerScore} : {userScore}</h2>
      
      <div style={{ margin: '15px 0' }}>
        <p>Rounds Played: {roundsPlayed}</p>
        <p>Winning Streak: {playerStreak}</p>
      </div>

      <div style={{ margin: '20px 0' }}>
        <button onClick={() => handleClick("Rock")}>Rock</button>
        <button onClick={() => handleClick("Paper")}>Paper</button>
        <button onClick={() => handleClick("Scissor")}>Scissor</button>
      </div>

      {roundResult && <h3>{roundResult}</h3>}

      <div style={{ marginTop: '20px' }}>
        <button onClick={handleReset}>Reset Game</button>
      </div>

      {moveHistory.length > 0 && (
        <div style={{ marginTop: '40px', textAlign: 'left' }}>
          <h3>Move History</h3>
          <ul>
            {moveHistory.map((move, index) => (
              <li key={index} style={{ borderBottom: '1px solid #eee', padding: '8px 0' }}>
                Round {move.round}: You chose {move.user}, Computer chose {move.computer}. {move.result}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
