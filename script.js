// =============================
// Part 1: Understanding Objects
// =============================

const student = {
  name: "Alice Johnson",
  age: 20,
  enrolled: true,
  courses: ["JavaScript Basics", "HTML & CSS", "Web Fundamentals"],
  // Method to display basic student information
  displayInfo() {
    return `Student: ${this.name}, Age: ${this.age}, Enrolled: ${this.enrolled}`;
  },
  // Part 5: Object Methods
  addCourse(newCourse) {
    this.courses.push(newCourse);
  },
  getTotalCourses() {
    return this.courses.length;
  }
};

// Log name and age
console.log("Part 1:");
console.log("Name:", student.name);
console.log("Age:", student.age);

// Log the result of calling the method
console.log("Display Info:", student.displayInfo());

// ======================
// Part 2: Working JSON
// ======================

console.log("\nPart 2:");

// Convert the student object to a JSON string
const studentJSON = JSON.stringify(student);
console.log("Student as JSON string:", studentJSON);

// Convert the JSON string back into a JavaScript object
const studentFromJSON = JSON.parse(studentJSON);
console.log("Student from JSON:", studentFromJSON);

// Compare
console.log("Is the name the same?", studentFromJSON.name === student.name);

// ===================================
// Part 3: Destructuring Assignment
// ===================================

console.log("\nPart 3:");

// Object destructuring
const { name, courses } = student;
console.log("Destructured name:", name);
console.log("Destructured courses:", courses);

// Array of scores
const scores = [85, 92, 78, 90];

// Array destructuring
const [firstScore, secondScore] = scores;
console.log("First score:", firstScore);
console.log("Second score:", secondScore);

// =========================
// Part 4: Spread Operator
// =========================

console.log("\nPart 4:");

// Clone the student object
const clonedStudent = {
  ...student,
  graduationYear: 2026 // add a new property
};

console.log("Cloned student with graduationYear:", clonedStudent);

// Merge two arrays of courses
const newCourses = ["React Basics", "Node.js Intro"];
const mergedCourses = [...student.courses, ...newCourses];

console.log("Original courses:", student.courses);
console.log("New courses:", newCourses);
console.log("Merged courses:", mergedCourses);

// =====================
// Part 5: Object Methods
// =====================

console.log("\nPart 5:");

// Add a new course dynamically
student.addCourse("Advanced JavaScript");
console.log("Courses after adding one:", student.courses);

// Get total number of courses
const totalCourses = student.getTotalCourses();
console.log("Total number of courses:", totalCourses);

// =============
// Bonus: reduce
// =============

console.log("\nBonus: Average Score with reduce");

// Use reduce to calculate the average score
const totalScore = scores.reduce((sum, current) => sum + current, 0);
const averageScore = totalScore / scores.length;

console.log("Scores:", scores);
console.log("Total score:", totalScore);
console.log("Average score:", averageScore);
