# Skyward Flight

An original flight game built for make.fun's "Make the best flight game" bounty — $500 USDC prize.

## Overview

Skyward Flight is a self-contained, offline-capable flight simulation game with realistic physics, infinite procedural terrain, and dynamic scoring. Built as a single HTML file with embedded JavaScript — no dependencies, no build step, runs in any modern browser.

## Features

- **Realistic flight physics** — lift, drag, thrust, gravity, angle-of-attack stall modeling
- **Infinite procedural terrain** — mountains, valleys, rivers via layered FBM noise
- **Full 6-DOF control** — pitch (W/S), roll (A/D), yaw (Q/E), throttle (Shift/Ctrl)
- **Mouse steering** — hold right mouse button to steer
- **Dynamic scoring** — distance + low-altitude bonus + speed bonus + near-miss bonus
- **Day/night cycle** — atmospheric sky rendering with sun, moon, stars, clouds
- **HUD** — attitude indicator, mini-map, speed/altitude bars, real-time stats
- **Offline-capable** — single HTML file, no network requests

## Play

```bash
# Option 1: Open directly in browser
open game.html

# Option 2: Run local server
npm start
# Then open http://localhost:8080
```

## Controls

| Action | Key |
|--------|-----|
| Pitch Up/Down | W / S |
| Roll Left/Right | A / D |
| Yaw Left/Right | Q / E |
| Throttle Up/Down | Shift / Ctrl |
| Mouse Steering | Hold RMB |
| Pause | Esc / P |
| Reset View | Space |

## Architecture

- `game.html` — Complete game (HTML + CSS + JS, ~1500 lines)
- `main.js` — Node.js HTTP server (serves game + `/healthz` + `/api/info`)
- No build tools, no dependencies, no external assets

## Submission

Built for [make.fun "Make the best flight game" bounty](https://make.fun/bounty/best-flight-game-20261126-0057) ($500 USDC).

[![make.fun · best-flight-game-20261126-0057](https://make.fun/badge/best-flight-game-20261126-0057.svg)](https://make.fun/bounty/best-flight-game-20261126-0057?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)
[![rank](https://make.fun/badge/best-flight-game-20261126-0057/anrethen/skyward-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261126-0057/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)
[![reward](https://make.fun/badge/best-flight-game-20261126-0057/anrethen/skyward-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261126-0057?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)

## License

MIT License — see [LICENSE](LICENSE)