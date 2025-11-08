let colors = {};
let hyperfocusTextureBuffer;
let dotCountSlider; // Reference to the HTML slider for dot count
let dotCountValueSpan; // Reference to the number display for dot count

function setup() {
    // Attach canvas to the container div defined in index.html
    const canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('p5-container'); 
    
    noStroke();

    // Define the hyperfocus color palette
    colors.hyperfocus = [
      color('#AEC6CF'), // Soft, muted blue - Primary Square
      color('#FDFD96'), // Pale, soft yellow - Concentric Circles
      color('#C1E1C1'), // Light, muted green - Background
      color('#D66060')  // Darker, muted red - Moving Dots BASE COLOR
    ];

    // Get references for the dot count slider and display
    dotCountSlider = document.getElementById('dot-count-slider');
    dotCountValueSpan = document.getElementById('dot-count-value');
    
    // Create the graphics buffer once for efficient background drawing
    hyperfocusTextureBuffer = createGraphics(width, height);
}

function draw() {
    // The main p5.js loop executes these two drawing functions every frame
    drawAnimatedConcentricPattern();
    drawHyperfocusFlowState();
}

// Ensure the canvas and buffer resize when the window dimensions change
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    // Recreate the buffer with new dimensions
    hyperfocusTextureBuffer = createGraphics(width, height);
}

// --- Function: Draws the animated elements onto the off-screen buffer ---
function drawAnimatedConcentricPattern() {
    let pg = hyperfocusTextureBuffer;
    pg.background(colors.hyperfocus[2]); // Muted green background
    pg.stroke(colors.hyperfocus[1]); // Soft yellow/cream accent color
    pg.noFill();
    pg.strokeWeight(2);
    let centerX = pg.width / 2;
    let centerY = pg.height / 2;

    for (let i = 0; i < 50; i++) {
      // Create growing/shifting concentric circles
      let radius = i * 15 + (frameCount % 300) * 0.5;
      pg.ellipse(centerX, centerY, radius, radius);
    }
}

// --- Main Drawing Function (Displays buffer and draws foreground elements) ---
function drawHyperfocusFlowState() {
    imageMode(CORNER);
    // Display the pre-drawn animated background
    image(hyperfocusTextureBuffer, 0, 0, width, height);

    // Central Square (Primary Focus)
    fill(colors.hyperfocus[0]);
    // Create a pulsating size effect
    let focusSize = map(sin(frameCount * 0.03), -1, 1, width * 0.5, width * 0.1);
    rectMode(CENTER);
    push();
    translate(width / 2, height / 2);
    rotate(frameCount * 0.03); // Subtle rotation
    rect(0, 0, focusSize, focusSize);
    pop();
    rectMode(CORNER);

    // --- Dynamic Count Logic for Red Dots ---
    // 1. Get the current count (0-50) from the HTML slider
    let dotCountValue = parseInt(dotCountSlider.value); 
    dotCountValueSpan.textContent = dotCountValue; // Update display

    // Secondary elements: Red dots. 
    fill(colors.hyperfocus[3], 150); 
    
    // Loop only up to the count specified by the slider
    for (let i = 0; i < dotCountValue; i++) {
      // Use noise to generate pseudo-random, continuous movement paths
      let px = (noise(i * 0.1, frameCount * 0.01) * width * 1.5) - width * 0.25;
      let py = (noise(i * 0.1 + 100, frameCount * 0.03) * height * 1.5) - height * 0.25;
      ellipse(px, py, 40,40);
    }
}
