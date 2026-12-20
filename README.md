# Rubik's Cube

**Live Demo:** https://rubiks-cube-flame.vercel.app/

An interactive 3D Rubik's Cube built using HTML, CSS, and vanilla JavaScript. The cube is rendered entirely in the browser using CSS 3D transforms, with JavaScript handling rotations, face movements, and scrambling.

## Features

- 3D Rubik's Cube constructed using HTML elements and CSS transforms.
- Six coloured faces with a realistic 3×3 cube structure.
- Individual face rotations in both clockwise and anticlockwise directions.
- Whole-cube rotation along the X, Y, and Z axes.
- Random scramble functionality.
- Interactive buttons for controlling all cube movements.
- Smooth rotation animations using CSS transitions.

## Controls

| Controls | Action |
|---|---|
| R / R' | Rotate right face |
| L / L' | Rotate left face |
| U / U' | Rotate upper face |
| D / D' | Rotate lower face |
| F / F' | Rotate front face |
| B / B' | Rotate back face |
| Arrow buttons | Rotate the entire cube |
| Scramble button | Perform 20 random moves |
| Rotation buttons | Rotate the cube around the Z-axis |

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- CSS 3D Transforms
- Font Awesome 4.7

## Run Locally

No installation or build process is required.

1. Clone this repository:

   ```bash
   git clone <[repository-url](https://github.com/aneekdas007/Rubiks-Cube)>
   ```

2. Open the project folder.
3. Open `index.html` in your browser.

An internet connection is required for loading Font Awesome icons from its CDN.

## Project Structure

```text
Rubiks-Cube/
├── index.html
├── style.css
└── script.js
```

## Implementation

The cube consists of 26 individual cube pieces, each containing six faces. CSS handles the 3D positioning and visual appearance, while JavaScript maintains the pieces' positions and orientations during rotations.

## Deployment

The project is deployed using Vercel.

**Live Website:** https://rubiks-cube-flame.vercel.app/

## License

No license has been specified yet. All rights reserved unless a license is added.
