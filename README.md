# Player Profile

A modern, responsive player profile application built with React and Vite.

## Features

- **Player Name Display**: Shows the player's name with an avatar
- **Starting Score**: Displays the player's initial score
- **Current Level**: Shows the player's level (starts at 1)
- **Online Status Indicator**: Visual indicator showing if the player is online (default: true)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This will start the development server at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

You can customize the player data in `src/App.jsx`:

```javascript
const [player] = useState({
  name: 'Your Name',
  startingScore: 1000,
  currentLevel: 1,
  isOnline: true
})
```

## Technologies Used

- React 18
- Vite
- CSS3 with modern features (gradients, backdrop filters, animations)

