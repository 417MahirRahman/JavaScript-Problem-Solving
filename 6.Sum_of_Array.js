function sumOFarray (arr) {
    let sum = 0
    for (let i=0; i<arr.length; i++){
        sum += arr[i];
    }

    return sum;
}

let arr = [1,2,3,4,5,6,7,8,9,10,100]
let result = sumOFarray(arr)
console.log("Sum of all numbers in an Array:",result)
