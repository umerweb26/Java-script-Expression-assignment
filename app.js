// My first JS assignment

// Original expression:
// 18÷(3+3)×4−{12−[5×(2+1)]}+7^2

var a = 3 + 3;
console.log(a);   // 6

var b = 2 + 1;
console.log(b);   // 3

var step3 = 5 * b;
console.log(step3);   // 15

var step1 = 18 / a;
console.log(step1);   // 3

var step5 = 7 ** 2;
console.log(step5);   // 49

// repeat steps in order you want printed
console.log(step1);   // 3 again (as in your screenshot)

var step2 = step1 * 4;
console.log(step2);   // 12

console.log(step3);   // 15 again

var finalResult = step2 - (12 - step3) + step5;
console.log(finalResult); // 64
// finalResult should be 64