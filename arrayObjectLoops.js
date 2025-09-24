// arrayObjectLoops.js

// 1️⃣ Armstrong ədədləri (1-dən 500-ə qədər)
function armstrongNumbers(limit) {
    let result = [];
    for (let num = 1; num <= limit; num++) {
        let sum = 0;
        let temp = num;
        while (temp > 0) {
            let digit = temp % 10;
            sum += digit ** 3;
            temp = Math.floor(temp / 10);
        }
        if (sum === num) {
            result.push(num);
        }
    }
    return result;
}

console.log("Armstrong ədədləri (1-500):", armstrongNumbers(500));


// 2️⃣ Multiplication Table (1-10)
function multiplicationTable() {
    console.log("\n1-10 vurma cədvəli:");
    for (let i = 1; i <= 10; i++) {
        let row = '';
        for (let j = 1; j <= 10; j++) {
            row += (i * j) + '\t';
        }
        console.log(row);
    }
}

multiplicationTable();


// 3️⃣ Verilmiş array-də ən böyük ədəd
let arr = [203, 19, 2, 13, 196, 86, 35, 77];
let max = Math.max(...arr);
console.log("\nArray-də ən böyük ədəd:", max);


// 4️⃣ Array-də ədədin olub olmadığını yoxlama
let numberToCheck = 86; // yoxlamaq istədiyin ədəd
if (arr.includes(numberToCheck)) {
    console.log(numberToCheck, "array-də mövcuddur.");
} else {
    console.log(numberToCheck, "array-də yoxdur.");
}
