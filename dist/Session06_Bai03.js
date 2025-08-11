"use strict";
(() => {
    /*
    Abstract method: chi co ten, khong co noi dung, bat buoc lop con phai viet noi dung-> dung khi muon dam bao lop con phai co phuong thuc do
    Method thuong: co noi dung, co the dung truc tiep hoac ghi de-> dung khi muon cung cap logic mac dinh hoac xu ly chung
    */
    class Job {
        constructor(type) {
            this.type = type;
        }
        // method thuong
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
