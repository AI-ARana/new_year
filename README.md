# Activate 2027

An AI-inspired interactive New Year greeting from Prof. Anurag Rana. This standalone website uses HTML, CSS and JavaScript with Canvas animations. No server, API key, installation or framework is required.

## Features

- Interactive optimism, curiosity, courage and kindness controls with live color preview.
- Six animated artworks presented in shuffled order, with no consecutive repeat.
- Real-time hue, brightness and saturation adjustments within the artwork.
- Tap the artwork to create sparkles, replay the celebration, or share the greeting.
- Responsive layout; respects reduced-motion preferences.
- No calendar countdown.

## Run locally

Clone this repository and open `index.html` in your browser, or serve it over HTTP:

```bash
git clone https://github.com/AI-ARana/new_year.git
cd new_year
python -m http.server 8000
```

Visit http://localhost:8000.

## Project files

- `index.html` — page structure, greeting, controls and particle animation.
- `surprise.css` — animated artwork dialog and color-control styling.
- `surprise.js` — six generative Canvas artworks and interaction logic.
- `colors.js` — synchronized color parameters and live output adjustments.

The source files can also be hosted on any static web hosting service, including GitHub Pages from the main branch and repository root. GitHub Pages is not configured by this repository upload.

Live greeting: https://activate-2027-anurag-rana.thoughtfulcocoa64.chatgpt.site

