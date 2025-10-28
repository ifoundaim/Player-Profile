import { useState } from 'react'
import PlayerProfile from './components/PlayerProfile'
import { player as playerData } from './playerData'
import './App.css'

function App() {
  const [player] = useState(playerData)

  console.log('=== App Component Loaded ===')
  console.log('Player data:', player)
  console.log('Player is', player.isOnline ? 'ONLINE' : 'OFFLINE')

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Player Profile</h1>
        <PlayerProfile player={player} />
      </div>
    </div>
  )
}

export default App

