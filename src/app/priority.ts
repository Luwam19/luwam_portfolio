export function checkPriorities(values: (number | null)[]) {
  return values.map((value) => {
    if (value === null || !Number.isInteger(value) || value < 1 || value > 20)
      return "Enter a whole number from 1 to 20.";
    return values.indexOf(value) !== values.lastIndexOf(value)
      ? "Duplicate priority."
      : "";
  });
}
