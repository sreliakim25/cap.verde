export default class Player {
    constructor(gameWidth, gameHeight) {
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.states = ['RUNNING', 'JUMPING', 'DUCKING'];
        this.currentState = this.states[0];

        this.width = 100; // Display size
        this.height = 100;
        this.spriteWidth = 64; // Source sprite size (approx)
        this.spriteHeight = 64;

        this.x = 100;
        this.y = this.gameHeight - this.height - 80; // On ground (80 is ground height approx)
        this.vy = 0;
        this.weight = 1;

        this.image = new Image();
        this.image.src = 'assets/images/spritesheet.png';

        // Animation frames
        this.frameX = 0;
        this.maxFrame = 3; // 4 frames for running (0,1,2,3)
        this.fps = 20;
        this.frameTimer = 0;
        this.frameInterval = 1000 / this.fps;

        this.groundY = this.gameHeight - this.height - 80;
    }

    resize(width, height) {
        this.gameWidth = width;
        this.gameHeight = height;
        this.groundY = this.gameHeight - this.height - 80;
    }

    update(input, deltaTime) {
        // State management
        if (input.keys.includes('Space') || input.keys.includes('swipe up')) {
            if (this.onGround()) {
                this.vy -= 22; // Jump force
                this.currentState = 'JUMPING';
            }
        } else if (input.keys.includes('ArrowDown') || input.keys.includes('swipe down')) {
            this.currentState = 'DUCKING';
        } else if (this.onGround()) {
            this.currentState = 'RUNNING';
        }

        // Horizontal movement (optional, usually locked in runner)
        // this.x += this.speed;

        // Vertical Physics
        this.y += this.vy;
        if (!this.onGround()) {
            this.vy += this.weight;
            if (this.currentState !== 'JUMPING') this.currentState = 'JUMPING';
        } else {
            this.vy = 0;
            this.y = this.groundY; // Snap to ground
        }

        // Sprite Animation
        if (this.frameTimer > this.frameInterval) {
            if (this.frameX < this.maxFrame) this.frameX++;
            else this.frameX = 0;
            this.frameTimer = 0;
        } else {
            this.frameTimer += deltaTime;
        }
    }

    draw(context) {
        // Debug box
        // context.strokeStyle = 'white';
        // context.strokeRect(this.x, this.y, this.width, this.height);

        let sy = 0; // Source Y in sprite sheet

        // Determine sprite row/frame based on state
        // Prompt was: Horizontal arrangement. 
        // Run (3-4 frames) | Jump (1) | Duck (1)
        // Let's assume they are all in one row as requested.
        // Run: Frames 0, 1, 2
        // Jump: Frame 3
        // Duck: Frame 4

        // Note: If the generated image is different, I'd need to adjust this.
        // I'll use logic based on the prompt description order.

        let sx = this.frameX * this.spriteWidth;

        if (this.currentState === 'JUMPING') {
            sx = 3 * this.spriteWidth; // 4th frame is jump
        } else if (this.currentState === 'DUCKING') {
            sx = 4 * this.spriteWidth; // 5th frame is duck
        } else {
            // Running
            if (this.frameX > 2) this.frameX = 0; // limit to 3 frames
            sx = this.frameX * this.spriteWidth;
        }

        context.drawImage(
            this.image,
            sx, 0, this.spriteWidth, this.spriteHeight, // Source
            this.x, this.y, this.width, this.height // Destination
        );
    }

    onGround() {
        return this.y >= this.groundY;
    }
}
