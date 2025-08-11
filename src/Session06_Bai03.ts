(()=>{
    /*
    Abstract method: chi co ten, khong co noi dung, bat buoc lop con phai viet noi dung-> dung khi muon dam bao lop con phai co phuong thuc do
    Method thuong: co noi dung, co the dung truc tiep hoac ghi de-> dung khi muon cung cap logic mac dinh hoac xu ly chung
    */
   abstract class Job{
        protected type:string;

        constructor(type:string){
            this.type=type;
        }
        // method thuong
        printType():void{
            console.log(`Loai cong viec: ${this.type}`);
        }
        // abstract method
        abstract calculateSalary():number;
    }

    class PartimeJob extends Job{
        workingHour: number;

        constructor(type:string, workingHour:number){
            super("Part-time");
            this.workingHour=workingHour;
        }

        calculateSalary(): number {
            return 30000*this.workingHour;
        }
    }

    class Fulltime extends Job{
        constructor(type:string){
            super("Full-time");
        }
        calculateSalary(): number {
            return 10000000;
        }
    }
})();