(()=>{
    abstract class Job{
        protected type:string;

        constructor(type:string){
            this.type=type;
        }

        printType():void{
            console.log(`Loai cong viec: ${this.type}`);
        }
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