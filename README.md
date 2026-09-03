# 🚨 Emergency Service Directory

A clean, single-page web directory of Bangladesh's national emergency and public helpline numbers — built for quick lookup, one-tap calling, and easy sharing in urgent situations.

## Overview

Emergency Service Directory presents essential government and public service hotlines (Police, Fire, Ambulance, Women & Child Helpline, Anti-Corruption, Electricity, Railway, and more) as simple, scannable cards. Each number can be copied or dialed instantly, favorited for quick access, and tracked in a call history sidebar — all in a fast, dependency-light static web page.

## Features

- **Service Cards** — Each helpline is displayed with an icon, name, number, and category tag (e.g. Police, Fire, Health, Govt.)
- **One-Tap Copy & Call** — Copy a number to clipboard or trigger a call directly from the card
- **Favorites** — Mark frequently used numbers with a heart toggle for quick access; favorite count shown in the nav bar
- **Call History** — Tracks recently dialed/copied numbers in a sidebar panel, with a one-click "Clear" option
- **Coins Counter** — A gamified counter displayed in the nav bar (usage/purpose customizable)
- **Responsive Card Grid** — Services are laid out in a clean, responsive 3-column grid
- **Government Branding** — Header and hero banner identify the directory as a Government of the People's Republic of Bangladesh initiative

## Tech Stack

- **HTML5** — Semantic single-page structure
- **Tailwind CSS** (via CDN) — Utility-first styling
- **daisyUI** — Tailwind component theming
- **Google Fonts (Inter)** — Typography
- **Vanilla JavaScript** — Interactivity (copy, call, favorites, history) split across modular script files

## Project Structure

```
emergency-service-directory/
├── index.html                 # Main page markup and card layout
├── assets/
│   ├── logo.png                # App/service logo
│   └── police.png              # (optional/unused icon asset)
├── scripts/
│   ├── callhistory.js          # Manages the call history sidebar
│   └── scripts.js              # Core UI logic (copy, call, favorites, coins)
└── utilities/
    └── utilities.js             # Shared helper functions
```



## Usage

- Browse the emergency service cards on the main grid
- Click **📋 Copy** to copy a number to your clipboard
- Click **📞 Call** to initiate a call (on supported devices/browsers)
- Click the **♡** icon to favorite a service for quick access
- View and clear your recent activity in the **Call History** sidebar

## Roadmap Ideas

- [ ] Search/filter services by category or keyword
- [ ] Add more district-level or regional helplines
- [ ] Persist favorites and call history to local storage or a backend
- [ ] Add offline (PWA) support for use without network access

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request for additional helpline numbers, bug fixes, or UI improvements.

## License

This project is open source. Add your preferred license (e.g. MIT) here.

## Credits

Built as a public service reference project inspired by Bangladesh's national emergency helpline system.
