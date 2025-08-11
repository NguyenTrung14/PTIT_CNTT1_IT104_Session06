"use strict";
(() => {
    class Student {
        constructor(id, name) {
            this.id = id;
            this.name = name;
        }
        getId() {
            return this.id;
        }
        getName() {
            return this.name;
        }
    }
    let allStudent = [];
    class Classroom {
        constructor() {
            this.student = [];
        }
        addStudent(student) {
            this.student.push(student);
        }
        showStudents() {
            console.log(`Danh sach hoc sinh trong lop: `);
            this.student.forEach(s => {
                console.log(`Id: ${s.getId()}, Ten: ${s.getName()}`);
            });
        }
        filterStudent(id) {
            return allStudent.find(s => s.getId() === id);
        }
        addStudentInClass(id) {
            const student = this.filterStudent(id);
            if (student) {
                this.addStudent(student);
                allStudent = allStudent.filter(s => s.getId() !== id);
            }
            else {
                console.log(`Khong tim thay hoc sinh co id: ${id}`);
            }
        }
    }
    allStudent.push(new Student("N01", "Trung"));
    allStudent.push(new Student("N02", "Dung"));
    allStudent.push(new Student("N03", "Thang"));
    allStudent.push(new Student("N04", "Hung"));
    allStudent.push(new Student("N05", "An"));
    allStudent.push(new Student("N06", "Linh"));
    const class1 = new Classroom();
    const class2 = new Classroom();
    class1.addStudentInClass("No4");
    class1.addStudentInClass("No5");
    class1.addStudentInClass("No6");
    class2.addStudentInClass("No1");
    class2.addStudentInClass("No2");
    class2.addStudentInClass("No3");
    console.log(`Danh sach hoc sinh lop 1: `);
    class1.showStudents();
    console.log(`Danh sach hoc sinh lop 2: `);
    class2.showStudents();
})();
