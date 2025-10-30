const arr = [0, 5, 3, 0, -2, 0, 8];
let count = 0;

for (let i = 0; i < arr.length; i++) {
  // הביטוי המותנה: אם arr[i] == 0 הוסף 1, אחרת 0
  count += (arr[i] === 0 ? 1 : 0);
}

console.log("כמות האפסים במערך היא:", count);
