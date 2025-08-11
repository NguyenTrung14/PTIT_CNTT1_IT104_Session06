"use strict";
(() => {
    class Vehicle {
        constructor() {
            this.speed = 0;
        }
        speedUp(input) {
            this.speed += input;
            console.log(`Tang toc them: ${input} km/h, toc do hien tai: ${this.speed}`);
        }
        slowDown(input) {
            this.speed -= input;
            if (this.speed < 0) {
                this.speed = 0;
            }
            console.log(`Giam toc di: ${input} km/h, toc do hien tai: ${this.speed}`);
        }
        stop() {
            this.speed = 0;
            console.log(`Xe da dung lai, toc do hien tai: ${this.speed}`);
        }
    }
})();
