function negativesFound(arr) {
    let count = 0;
    for (let num of arr) {
        if (num < 0) {
            count++;
        }
    }
    return count;
}

result = negativesFound([1, -2, 3, -4, 5]);
console.log(`the number of negative numbers found is ${result}`);