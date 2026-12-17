
import { test, expect } from "@playwright/test";

test('Student Management Practice', async ({ page }) => {

    // Exercise 1: Display student details
    console.log("Welcome to Playwright Practice!");
    console.log("Student Management System");


    // Exercise 2: Create variables
    let studentName: string = "Arun";
    let age: number = 25;
    let course: string = "Automation Testing";
    let isCompleted: boolean = true;

    console.log("Student Name:", studentName);
    console.log("Age:", age);
    console.log("Course:", course);
    console.log("Course Completed:", isCompleted);


    // Exercise 3: Calculate total and average
    let mark1: number = 80;
    let mark2: number = 90;
    let mark3: number = 70;

    let total: number = mark1 + mark2 + mark3;
    let average: number = total / 3;

    console.log("Total Marks:", total);
    console.log("Average Marks:", average);


    // Exercise 4: Check Grade
    let marks: number = 85;

    if (marks >= 90) {
        console.log("Grade: A");
    } else if (marks >= 75) {
        console.log("Grade: B");
    } else if (marks >= 50) {
        console.log("Grade: C");
    } else {
        console.log("Grade: Fail");
    }

    // Exercise 5: For Loop
    for (let i: number = 1; i <= 10; i++) {
        console.log("Student ID:", i);
    }

    // Exercise 6: Array
    let subjects: string[] = [
        "JavaScript",
        "TypeScript",
        "Playwright",
        "API Testing"
    ];

    console.log("Available Subjects:");

    for (let subject of subjects) {
        console.log(subject);
    }


    // Exercise 7: Function
    function calculateBonus(salary: number): number {
        return salary * 0.10;
    }

    let salary: number = 30000;

    console.log("Salary:", salary);
    console.log("Bonus:", calculateBonus(salary));

    // Exercise 8: Function with condition
    function checkEligibility(age: number): string {
        if (age >= 18) {
            return "Eligible";
        } else {
            return "Not Eligible";
        }
    }

    console.log("Eligibility:", checkEligibility(25));

});

