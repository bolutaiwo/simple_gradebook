// Define an array of student objects, each containing a name and an array of scores.
const students = [
  { name: "Ada", scores: [85, 90, 78, 92] },
  { name: "Ola", scores: [70, 65, 80, 75] },
  { name: "Joy", scores: [95, 88, 91, 93] },
  { name: "Daniel", scores: [55, 26, 11, 33] },
  { name: "Oluwatosin", scores: [60, 72, 68, 70] }
];

// Function to calculate the average of an array of numbers.
function calculateAverage(scores) {
  if (scores.length === 0) {
    return 0; // Handle empty scores array to avoid division by zero.
  }
  const sum = scores.reduce((total, score) => total + score, 0);
  return sum / scores.length;
}

// Iterate through each student to calculate and display their average score.
function displayGradebookAverages(studentList) {
  console.log("--- Gradebook Average Scores ---");
  studentList.forEach(student => {
    const averageScore = calculateAverage(student.scores);
    console.log(`${student.name}'s Average Score: ${averageScore.toFixed(2)}`); // Display average with 2 decimal places.
  });

  // Calculate and display the overall class average.
  let totalClassSum = 0;
  let totalScoresCount = 0;
  studentList.forEach(student => {
    totalClassSum += student.scores.reduce((total, score) => total + score, 0);
    totalScoresCount += student.scores.length;
  });

  const overallClassAverage = totalScoresCount === 0 ? 0 : totalClassSum / totalScoresCount;
  console.log(`\nOverall Class Average: ${overallClassAverage.toFixed(2)}`);
}

// Call the function to display the gradebook averages.
displayGradebookAverages(students);