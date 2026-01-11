

const students = [
    {id: 1, name: "Ogooluwa Williams", age: 27, grades: [30, 50, 60]},
    {id: 2, name: "Adeyemi Adekunle", age: 28, grades: [40, 60, 90]},
    {id: 3, name: "Ayodele Adewale", age: 24, grades: [50, 80, 70]},
    {id: 4, name: "Olakunle Olawale", age: 29, grades: [40, 60, 80]},
    {id: 5, name: "Omotosho Omotola", age: 23, grades: [60, 90, 70]},
]

console.log(students);

function calculateAverage(grades) {
  let sum = 0;
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];    }
  let avg = sum / grades.length;  
  return avg.toFixed(2);    
}

students.map(student => {
  student.average = calculateAverage(student.grades);
  return student;  
});

function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const passing = getPassingStudents(students);
console.log(passing);

function calculateClassAverage(students) {
  const total = students.reduce((sum, student) => sum + parseFloat(student.average), 0);
  const classAvg = total / students.length;
  return classAvg.toFixed(2);
}

const classAvg = calculateClassAverage(students);
console.log("Class Average:", classAvg);


function findStudentById(students, id) {
  const student = students.find(student => student.id === id);
  return student ? student : null;
}

console.log(findStudentById(students, 3)); 
console.log(findStudentById(students, 10))