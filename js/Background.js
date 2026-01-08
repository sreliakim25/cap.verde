export default class Background {
    constructor(gameWidth, gameHeight) {
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;

        // Load images
        this.image = new Image();
        this.image.src = 'assets/images/background.png';

        this.groundImage = new Image();
        this.groundImage.src = 'assets/images/ground.png';

        this.x = 0;
        this.y = 0;
        this.width = 2400;
        this.height = this.gameHeight;

        this.speed = 0;

        // Ground properties (assume ground texture height is around 64px)
        this.groundHeight = 100; // Visual height of ground area
    }

    update(speed) {
        this.speed = speed * 0.5; // Parallax effect: Background moves slower
        this.x -= this.speed;
        if (this.x < -this.width) this.x = 0;
    }

    draw(context) {
        // Draw background (parallax)
        context.drawImage(this.image, this.x, 0, this.width, this.height);
        context.drawImage(this.image, this.x + this.width, 0, this.width, this.height);

        // Draw ground (moves at full game speed, handled separately usually or here if we want)
        // Note: In this simple structure, we might want to separate Ground logic if it needs collision.
        // For now, let's just draw the ground tile repeating at the bottom.
    }

    drawGround(context, speed) {
        // Ground moves at full speed
        let groundX = -(Date.now() * speed * 0.05) % this.gameWidth;

        // Using a pattern might be better, but loop drawing works too
        // Let's implement a simpler rolling offset for ground
        if (!this.groundOffset) this.groundOffset = 0;
        this.groundOffset -= speed;

        const groundTileWidth = 512; // From generation
        if (this.groundOffset <= -groundTileWidth) this.groundOffset += groundTileWidth;

        let numTiles = Math.ceil(this.gameWidth / groundTileWidth) + 1;

        for (let i = 0; i < numTiles; i++) {
            context.drawImage(
                this.groundImage,
                this.groundOffset + (i * groundTileWidth),
                this.gameHeight - this.groundHeight,
                groundTileWidth,
                this.groundHeight
            );
        }
    }
}
