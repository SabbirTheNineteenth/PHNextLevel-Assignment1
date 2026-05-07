// Solution of Problem 1 //

const filterEvenNumbers = (numbers: number[]): number[] => {
    return numbers.filter((num: number): boolean => num % 2 === 0);
}


 // Solution of Problem 2 //

const reverseString = (input: string): string => {
    const reversed = input.split('').reverse().join('');
    return `"${reversed}"`; 
}


// Solution of Problem 3 //


type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): string => {
    if (typeof value === "string") {
        return "String";
    } else {
        return "Number";
    }
}


// Solution of Problem 4 //

type User = {
     id: number;
     name: string;
     age: number;
}

const getProperty = <T, K extends keyof T>(obj: T, key: K): string => {
    return `"${obj[key]}"`;
} 


const user: User = {
    id: 1,
    name: "John Doe",
    age: 21,
}


// Solution of Problem 5 //

interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const toggleReadStatus = (book: Book) => ({ ...book, isRead: true });

const myBook: Book = { 
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024,
}


// Solution of Problem 6 //

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}";`;
    }
}


// Solution of Problem 7 //

const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    return arr1.filter(num => arr2.includes(num));
}



