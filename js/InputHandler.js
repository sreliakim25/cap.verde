export default class InputHandler {
    constructor() {
        this.keys = [];
        this.touchY = '';
        this.touchThreshold = 30;

        window.addEventListener('keydown', e => {
            if ((e.code === 'ArrowDown' ||
                e.code === 'ArrowUp' ||
                e.code === 'ArrowLeft' ||
                e.code === 'ArrowRight' ||
                e.code === 'Space')
                && this.keys.indexOf(e.code) === -1) {
                this.keys.push(e.code);
            }
        });

        window.addEventListener('keyup', e => {
            if (e.code === 'ArrowDown' ||
                e.code === 'ArrowUp' ||
                e.code === 'ArrowLeft' ||
                e.code === 'ArrowRight' ||
                e.code === 'Space') {
                this.keys.splice(this.keys.indexOf(e.code), 1);
            }
        });

        // Touch controls
        window.addEventListener('touchstart', e => {
            this.touchY = e.changedTouches[0].pageY;
        });

        window.addEventListener('touchmove', e => {
            const swipeDistance = e.changedTouches[0].pageY - this.touchY;
            if (swipeDistance < -this.touchThreshold && this.keys.indexOf('swipe up') === -1) {
                this.keys.push('swipe up');
            } else if (swipeDistance > this.touchThreshold && this.keys.indexOf('swipe down') === -1) {
                this.keys.push('swipe down');
            }
        });

        window.addEventListener('touchend', e => {
            this.keys.splice(this.keys.indexOf('swipe up'), 1);
            this.keys.splice(this.keys.indexOf('swipe down'), 1);
            // Also enable tap to jump if no swipe detected
            if (Math.abs(e.changedTouches[0].pageY - this.touchY) < this.touchThreshold) {
                // Trigger a "Space" event for tap
                if (this.keys.indexOf('Space') === -1) {
                    this.keys.push('Space');
                    setTimeout(() => {
                        this.keys.splice(this.keys.indexOf('Space'), 1);
                    }, 100);
                }
            }
        });
    }
}
