export default class Collectible {
    constructor(gameWidth, gameHeight) {
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.x = this.gameWidth;
        // Random height: Ground level or Air
        this.y = Math.random() > 0.5 ? this.gameHeight - 150 : this.gameHeight - 80 - 64;

        this.width = 64;
        this.height = 64;
        this.speed = 0;
        this.markedForDeletion = false;

        this.image = new Image();
        this.image.src = 'assets/images/collectibles.png';

        // 0: Sapling, 1: Icon
        this.type = Math.floor(Math.random() * 2);
    }

    update(speed) {
        this.x -= speed;
        if (this.x < 0 - this.width) {
            this.markedForDeletion = true;
        }
    }

    draw(context) {
        let sx = this.type === 0 ? 0 : 64; // Horizontal layout assumption? Or grid?
        // Let's assume horizontal based on previous generation logic behavior
        context.drawImage(
            this.image,
            sx, 0, 64, 64,
            this.x, this.y, this.width, this.height
        );
    }
}
