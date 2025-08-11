(()=>{
    class Book {
        id : string;
        title: string;
        author: string;
        stock: number;
        status: boolean;

        constructor(id:string,title:string,author:string,stock:number,status:boolean){
            this.id=id;
            this.title=title;
            this.author=author;
            this.stock=stock;
            this.status=status;
        }


    }

    class Member{
        id: string;
        name: string;
        contact: string;
        status: boolean;
        books: Book[]=[];

        constructor(id:string,name:string,contact:string,status: boolean){
            this.id=id;
            this.name=name;
            this.contact=contact;
            this.status=status;
        }

    }

    class LendedBook{
        memberId: string;
        bookId: string;
        dueDate: Date;

        constructor(memberId:string,bookId:string,dueDate:Date){
            this.memberId=memberId;
            this.bookId=bookId;
            this.dueDate=dueDate;
        }

    }

    class Library{
        books : Book[]=[];
        members: Member[]=[];

        addBook(book: Book):void{
            this.books.push(book);
        }

        showBooks():void{
            this.books.forEach(b=>{
                console.log(`Id: ${b.id}, Title: ${b.title}, Author: ${b.author}, Stock: ${b.stock}, Status${b.status}`);
            })
        }

        registerMember(id: string, name: string, contact: string): void {
        const newMember = new Member(id, name, contact, true);
        this.members.push(newMember);
        console.log(`Thanh vien moi da duoc dang ki: ${name}`);
        }
        

        blockMember(id: string, newStatus: boolean): void {
        const member = this.members.find(m => m.id === id);
        if (member) {
            member.status = newStatus;
            console.log(`Trang thai thanh vien da doi thanh cong`);
        } else {
            console.log(`Khong tim thay thanh vien co id ${id}`);
        }
        }

        showMember():void{
            this.members.forEach(m => {
            console.log(
                `ID: ${m.id} | Ten: ${m.name} | Lien he: ${m.contact} | Trang thai: ${m.status}`
            );
        });
        }
    }

})();