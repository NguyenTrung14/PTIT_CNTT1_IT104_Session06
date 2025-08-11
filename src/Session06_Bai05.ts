(()=>{
    interface changeSpeed{
        speedUp(input:number):void;
        slowDown(input:number):void;
        stop():void;
    }

    class Vehicle implements changeSpeed{
        private speed:number;

        constructor(){
            this.speed=0;
        }

        speedUp(input: number): void {
            this.speed+=input;
            console.log(`Tang toc them: ${input} km/h, toc do hien tai: ${this.speed}`);
        }

        slowDown(input: number): void {
            this.speed-=input;
            if(this.speed<0){
                this.speed=0;
            }
            console.log(`Giam toc di: ${input} km/h, toc do hien tai: ${this.speed}`);
        }
        stop(): void {
            this.speed=0;
            console.log(`Xe da dung lai, toc do hien tai: ${this.speed}`);
            
        }
    }
})();