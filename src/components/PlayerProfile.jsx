import './PlayerProfile.css'

function PlayerProfile({ player }) {
  const { name, startingScore, currentLevel, isOnline } = player

  console.log('=== PlayerProfile Component Rendered ===')
  console.log(`Name: ${name}`)
  console.log(`Starting Score: ${startingScore}`)
  console.log(`Current Level: ${currentLevel}`)
  console.log(`Online Status: ${isOnline}`)

  return (
    <div className="player-profile">
      <div className="profile-header">
        <div className="avatar-container">
          <div className="avatar">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}>
            <span className="status-dot"></span>
          </div>
        </div>
        <div className="player-name-section">
          <h2 className="player-name">{name}</h2>
          <span className={`status-text ${isOnline ? 'online' : 'offline'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <div className="stat-icon level-icon">⭐</div>
          <div className="stat-content">
            <span className="stat-label">Current Level</span>
            <span className="stat-value">{currentLevel}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon score-icon">🏆</div>
          <div className="stat-content">
            <span className="stat-label">Starting Score</span>
            <span className="stat-value">{startingScore.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayerProfile

