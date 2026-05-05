// The goal of this beginner project is simple.
// Im going to make an array named Students.
// Using my beginner brain, I will give each student
// a subject, name, id, age, and gender.

// Using this information, I will have to create a system
// that allows us to filter through students. Whether we are
// checking which student has a subject, or how old the student is,
// the gender, or ordering their names.

// Defining our students.
const students = [
    {id: 1, name: 'Mark Denver', age: 15, subject: 'Math', gender: 'Male'},
    {id: 2, name: 'Spencer Hopkins', age: 16, subject: 'English', gender: 'Male'},
    {id: 3, name: 'Emma Mary', age: 16, subject: 'History', gender: 'Female'},
    {id: 4, name: 'Gege Akutami', age: 15, subject: 'Science', gender: 'Male'},
    {id: 5, name: 'Lebron James', age: 16, subject: 'Math', gender: 'Male'},
    {id: 6, name: 'Lady gaga', age: 15, subject: 'Math', gender: 'Female'},
    {id: 7, name: 'Audrey Shepherd', age: 16, subject: 'Science', gender: 'Female'},
    {id: 8, name: 'Hajime Isayama', age: 16, subject: 'English', gender: 'Male'},
    {id: 9, name: 'Ray Lewis', age: 15, subject: 'Science', gender: 'Male'},
    {id: 10, name: 'Tatsuki Fujimoto', age: 16, subject: 'History', gender: 'Male'}
];

const mathStudent = students.filter(function(students){
    return students.subject == 'Math';//Notice how, if we dont add a capital m to Math, then it would work. Since im still a beggineer,
    // I'll go ahead and fix that on my next project! 
});
console.log(mathStudent);

// Subject filter worked, so lets try sorting.

const sortedByName = students.sort(function(a, b){
    return a.name.localeCompare(b.name);
});
console.log(sortedByName);

const sortedByAge = students.sort(function(a, b){
    // return a.age.localeCompare(b.age); I got stuck here and started wondering, does localeCompare only work for strings?
    // If so, what is the alternative option? 
    // I checked using CoPilot and turns out localeCompare is only for strings. So lets try the alternative it gave me.
    return b.age - a.age;
    // IT WORKED!
});
console.log(sortedByAge);  

const sortedByGender = students.sort(function(m, f){
    return m.gender.localeCompare(f.gender);
});
console.log(sortedByGender);

// Although VERY basic, it was a nice and simple filter and sort activity. I learned that for integers, we use - to sort them.
// See you on a more advanced project!