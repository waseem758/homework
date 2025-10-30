const num = 123;

// בדיקה אם המספר מתחלק ב-2, 3, או 5
const div2 = Number(num % 2 === 0);
const div3 = Number(num % 3 === 0);
const div5 = Number(num % 5 === 0);


const result = div2 + div3 + div5;


console.log(result);

