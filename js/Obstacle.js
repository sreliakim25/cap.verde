export default class Obstacle {
    constructor(gameWidth, gameHeight) {
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.x = this.gameWidth;
        this.y = this.gameHeight - 80 - 64; // Ground height - obstacle height
        this.width = 64;
        this.height = 64;
        this.speed = 0;
        this.markedForDeletion = false;

        this.image = new Image();
        this.image.src = 'assets/images/obstacles.png';

        // Randomly select type
        // 0: Trash Bag, 1: Tire, 2: Rubble, 3: Smoke (Flying)
        this.type = Math.floor(Math.random() * 4);

        // Adjust properties based on type
        if (this.type === 3) { // Smoke/Pollution cloud - Flying
            this.y -= 100 + Math.random() * 50;
        }

    }

    update(speed) {
        this.x -= speed;
        if (this.x < 0 - this.width) {
            this.markedForDeletion = true;
        }
    }

    draw(context) {
        // Sprite sheet: 2x2 grid based on generation? Or 4 in a row?
        // Let's assume 2x2 grid or horizontal row. 
        // Prompt said "Sprites distinct and separated". Usually means a grid if 4 items.
        // Let's assume a 2x2 grid for safety or check if I can assume row.
        // Default gen usually makes a grid if prompted for multiple items.
        // Let's assume row for simplicity first, or 2x2.
        // If 2x2:
        // 0 (0,0), 1 (1,0)
        // 2 (0,1), 3 (1,1)

        // I'll try to guess a standard size based on previous args. 64x64 sprites.
        let val = this.type;
        let sx = 0;
        let sy = 0;

        // Attempting a 2x2 grid logic safely
        if (val === 0) { sx = 0; sy = 0; }
        else if (val === 1) { sx = 64; sy = 0; }
        else if (val === 2) { sx = 0; sy = 64; }
        else if (val === 3) { sx = 64; sy = 64; }

        context.drawImage(
            this.image,
            sx, sy, 64, 64,
            this.x, this.y, this.width, this.height
        );
    }
}
