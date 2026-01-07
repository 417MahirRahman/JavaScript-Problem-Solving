function factorial (num) {
    let result = 1
    for(let i=num; i>=1; i--){
        result *= i
    }

    return result;
}

let num = 6;
let result = factorial(num)
console.log("Factorial of ",num," is:",result)