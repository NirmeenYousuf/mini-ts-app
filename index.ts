import { sum, formatName } from "./utils";

interface User {
  firstName: string;
  lastName: string;
  age: number;
}

function greetUser(user: User): string {
  const name = formatName(user.firstName, user.lastName);
  const luckyNumber = sum(user.age, 7);

  return `Hello ${name}! Your lucky number today is ${luckyNumber}.`;
}

// Example usage
const exampleUser: User = {
  firstName: "Nirmeen",
  lastName: "Doe",
  age: 30,
};

console.log(greetUser(exampleUser));

export { greetUser };
