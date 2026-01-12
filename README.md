# 🏒 Faceoff - NHL Card Battle Game

A mobile card battle game featuring real NHL players and stats. Challenge your friends in pass-and-play mode with poker-style gameplay mechanics!

## 🎮 Features

- **Three Game Modes**
  - **Goals Mode**: Battle with skaters based on total goals scored
  - **Points Mode**: Compare skaters by total points (goals + assists)
  - **Wins Mode**: Face off with goalies based on win records

- **Poker-Style Gameplay**
  - Reveal team logos first before committing
  - One-time card swap option for strategic play
  - Animated card reveals and celebrations

- **Real NHL Data**
  - Live player stats from NHL API
  - 25+ players per game mode
  - Current season headshots and team logos

- **Polished Animations**
  - Smooth fade-in transitions
  - Winning card highlight with green glow
  - Confetti celebration on wins
  - Scale animations for card reveals

## 📱 Screenshots

[Add screenshots here]

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your phone (for testing)

### Installation

1. Clone the repository
```bash
   git clone https://github.com/faha0009/NHL-Card-Game.git
   cd NHL-Card-Game
```

2. Install dependencies
```bash
   npm install
```

3. Start the app
```bash
   npx expo start
```

4. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## 🎯 How to Play

1. **Choose a game mode** - Select Goals, Points, or Wins
2. **Reveal teams** - See which team each player belongs to
3. **Swap cards (optional)** - Each player gets one chance to swap their card
4. **Flip cards** - Reveal the players and their stats
5. **Winner declared** - Highest stat wins the round!
6. **Next round** - Keep playing and track your score

## 🛠️ Built With

- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type-safe JavaScript
- **NHL API** - Real-time player statistics
- **react-native-confetti-cannon** - Celebration animations

## 📁 Project Structure
```
Faceoff/
├── app/                    # Main app navigation
├── src/
│   ├── screens/           # Game and home screens
│   ├── services/          # NHL API integration
│   ├── components/        # Reusable components
│   └── utils/             # Helper functions
├── assets/                # Images and icons
└── README.md
```

## 🎨 Game Modes

| Mode | Player Type | Stat Compared |
|------|-------------|---------------|
| Goals | Skaters | Total Goals |
| Points | Skaters | Total Points |
| Wins | Goalies | Total Wins |

## 🔮 Future Features

- [ ] Best of X rounds mode
- [ ] Sound effects
- [ ] End game summary screen
- [ ] Player stats history
- [ ] Online multiplayer
- [ ] Team-based tournaments

## 👨‍💻 Author

**Jason Faha**
- GitHub: [@faha0009](https://github.com/faha0009)

## 📄 License

This project is for educational purposes.

## 🙏 Acknowledgments

- NHL API for providing player statistics
- Expo team for the amazing development platform
- React Native community

---

Made with ❤️ and 🏒
