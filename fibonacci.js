function fibs(number) {
    const fib = [0, 1];
    for (let i = 0; i < number - 2; i++) {
        const num1 = fib[i];
        const num2 = fib[i + 1];
        const curr = num1 + num2;
        fib.push(curr);
    }

    console.log("Iterative: ", fib);
}

fibs(8);

function fibsRec(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    const arr = fibsRec(n - 1);
    arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    return arr;
}

console.log("Recursive: ", fibsRec(8));
