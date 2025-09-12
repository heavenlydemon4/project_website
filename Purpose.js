function timeAlive(day, month, year) {
  const birthDate = new Date(year, month - 1, day); // Month is 0-indexed
  const now = new Date();

  const diffMs = now - birthDate; // Difference in milliseconds

  // Calculate total time units
  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const months = Math.floor((days / 365.25) * 12); // Approximate months
  const years = Math.floor(days / 365.25); // Using average year length

  console.log(`You have been alive for:`);
  console.log(`${years} years`);
  console.log(`${months} months`);
  console.log(`${days} days`);
  console.log(`${hours} hours`);
  console.log(`${minutes} minutes`);
}

// Example usage:
const birthDay = 13;
const birthMonth = 9;
const birthYear = 2000;

timeAlive(birthDay, birthMonth, birthYear);
