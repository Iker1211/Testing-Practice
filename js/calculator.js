
function Calculator() {
  ((this.add = function (num1, num2) {
    return num1 + num2;
  }),
    (this.substract = function (num1, num2) {
      return num1 - num2;
    }),
    (this.divide = function (num1, num2) {
      return num1 / num2;
    }));

  this.multiply = function (num1, num2) {
    return num1 * num2;
  };
}

export const calculator = new Calculator();
calculator.add(1, 2);
calculator.substract(1, 2);
calculator.divide(1, 2);
calculator.multiply(1, 2);
