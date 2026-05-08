const students = [
  { name: "Yeshika", marks: [80, 90, 75] },
  { name: "Priya", marks: [90, 85, 88] },
  { name: "Amit", marks: [60, 65, 70] },
];

const AverageMarks = students.map((student) => {
  let total = 0;
  student.marks.forEach((mark) => {
    total += mark;
  });

  const average = total / student.marks.length;
  return { ...student, average: Math.ceil(average * 100) / 100 };
});
console.log("Respective average marks of students:");
console.log(AverageMarks);

let topper = null;
AverageMarks.forEach((student) => {
  if (!topper || student.average > topper.average) {
    topper = student;
  }
});
console.log("Topper Student is:");
console.log(topper);