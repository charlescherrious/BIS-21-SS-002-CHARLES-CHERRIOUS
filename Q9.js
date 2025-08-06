function arrayAverage(arr) {
    if (arr.length === 0) return 0;
    
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum / arr.length;
}

let nums = [5, 10, 15, 20];
let result = arrayAverage(nums);
console.log(`the average of the array is ${result}`);