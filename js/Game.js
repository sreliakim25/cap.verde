import Player from './Player.js';
import InputHandler from './InputHandler.js';
import Background from './Background.js';
import Obstacle from './Obstacle.js';
import Collectible from './Collectible.js';

export default class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        this.input = new InputHandler();
        this.player = new Player(this.width, this.height);
        this.background = new Background(this.width, this.height);

        this.obstacles = [];
        this.collectibles = [];
        this.obstacleTimer = 0;
        this.collectibleTimer = 0;
        this.obstacleInterval = 2000;
        this.randomInterval = Math.random() * 1000 + 1000;

        this.speed = 5;
        this.maxSpeed = 15;
        this.score = 0;
        this.highScore = localStorage.getItem('capitaoVerdeHighScore') || 0;

        this.gameOver = false;
        this.gameStarted = false;

        this.ui = {
            score: document.getElementById('score'),
            startScreen: document.getElementById('start-screen'),
            gameOverScreen: document.getElementById('game-over-screen'),
            finalScore: document.getElementById('final-score'),
            highScore: document.getElementById('high-score'),
            restartBtn: document.getElementById('restart-btn')
        };

        this.ui.restartBtn.addEventListener('click', () => this.restart());

        // Start Loop
        this.lastTime = 0;
        this.animate(0);

        // Handle Start
        window.addEventListener('keydown', e => {
            if (e.code === 'Space' && !this.gameStarted && !this.gameOver) {
                this.startGame();
            }
        });
        window.addEventListener('touchstart', () => {
            if (!this.gameStarted && !this.gameOver) {
                this.startGame();
            }
        });

        // Set initial UI
        this.ui.highScore.innerText = this.highScore;
    }

    startGame() {
        this.gameStarted = true;
        this.ui.startScreen.classList.add('hidden');
        this.score = 0;
        this.obstacles = [];
        this.collectibles = [];
        this.speed = 5;
        this.gameOver = false;
        this.player.y = this.player.groundY; // Reset position
    }

    restart() {
        this.ui.gameOverScreen.classList.add('hidden');
        this.startGame();
    }

    resize(width, height) {
        this.width = width;
        this.height = height;
        this.player.resize(width, height);
        this.background.gameWidth = width;
        this.background.gameHeight = height;
    }

    handleObstacles(deltaTime) {
        if (this.obstacleTimer > this.obstacleInterval) {
            this.obstacles.push(new Obstacle(this.width, this.height));
            this.obstacleTimer = 0;
            // Difficurty scaling
            this.obstacleInterval = Math.random() * 1000 + 1500 - (this.speed * 20);
            if (this.obstacleInterval < 600) this.obstacleInterval = 600;
        } else {
            this.obstacleTimer += deltaTime;
        }

        this.obstacles.forEach(obs => {
            obs.update(this.speed);
            obs.draw(this.context);
        });

        this.obstacles = this.obstacles.filter(obs => !obs.markedForDeletion);

        // Handle Collectibles
        if (this.collectibleTimer > 3000 + Math.random() * 2000) {
            this.collectibles.push(new Collectible(this.width, this.height));
            this.collectibleTimer = 0;
        } else {
            this.collectibleTimer += deltaTime;
        }

        this.collectibles.forEach(col => {
            col.update(this.speed);
            col.draw(this.context);
        });
        this.collectibles = this.collectibles.filter(col => !col.markedForDeletion);
    }

    checkCollisions() {
        this.obstacles.forEach(obs => {
            // Simple AABB collision with a bit of padding
            const padding = 20;
            if (
                this.player.x < obs.x + obs.width - padding &&
                this.player.x + this.player.width - padding > obs.x &&
                this.player.y < obs.y + obs.height - padding &&
                this.player.y + this.player.height - padding > obs.y
            ) {
                this.triggerGameOver();
            }
        });

        this.collectibles.forEach(col => {
            const padding = 10;
            if (
                this.player.x < col.x + col.width - padding &&
                this.player.x + this.player.width - padding > col.x &&
                this.player.y < col.y + col.height - padding &&
                this.player.y + this.player.height - padding > col.y
            ) {
                col.markedForDeletion = true;
                this.score += 50; // Bonus points
                // Could add floating text effect here
            }
        });
    }

    triggerGameOver() {
        this.gameOver = true;

        // Update High Score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('capitaoVerdeHighScore', this.highScore);
        }

        // Show UI
        this.ui.finalScore.innerText = Math.floor(this.score);
        this.ui.highScore.innerText = Math.floor(this.highScore);
        this.ui.gameOverScreen.classList.remove('hidden');
    }

    animate(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.context.clearRect(0, 0, this.width, this.height);

        // Draw Background
        this.background.draw(this.context);
        this.background.drawGround(this.context, this.gameStarted ? this.speed : 2); // Ground moves slowly on start screen

        this.player.draw(this.context);
        this.player.update(this.input, deltaTime);

        if (this.gameStarted && !this.gameOver) {
            this.handleObstacles(deltaTime);
            this.checkCollisions();

            // Score and Speed Increase
            this.score += deltaTime * 0.01;
            this.ui.score.innerText = 'Pontos: ' + Math.floor(this.score);

            // Speed up over time
            if (this.speed < this.maxSpeed) {
                this.speed += 0.001;
            }
        }

        if (!this.gameOver) requestAnimationFrame(this.animate.bind(this));
    }
}
