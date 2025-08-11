"use strict";
(() => {
    class Circle {
        constructor(radius) {
            this.radius = radius;
        }
        calculateArea() {
            return Math.PI * this.radius * this.radius;
        }
        calculatePerimeter() {
            return Math.PI * 2 * this.radius;
        }
    }
    class Rectangle {
        constructor(width, height) {
            this.width = width;
            this.height = height;
        }
        calculateArea() {
            return this.width * this.height;
        }
        calculatePerimeter() {
            return 2 * (this.width + this.height);
        }
    }
})();
