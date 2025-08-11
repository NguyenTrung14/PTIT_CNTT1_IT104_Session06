"use strict";
(() => {
    class Job {
        constructor(type) {
            this.type = type;
        }
        printType() {
            console.log(`Loai cong viec: ${this.type}`);
        }
    }
    class PartimeJob extends Job {
        constructor(type, workingHour) {
            super("Part-time");
            this.workingHour = workingHour;
        }
        calculateSalary() {
            return 30000 * this.workingHour;
        }
    }
    class Fulltime extends Job {
        constructor(type) {
            super("Full-time");
        }
        calculateSalary() {
            return 10000000;
        }
    }
})();
