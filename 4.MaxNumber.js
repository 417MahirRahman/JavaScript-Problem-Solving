function maxNumber (arr) {
    let Max = arr[0] 
    for(let i=1; i<arr.length; i++){
        if(arr[i] > Max){
            Max = arr[i]
        }
    }
    return Max;
}

let arr = [1,2,33,5,9,12,7,8];
let result = maxNumber(arr)
console.log("Max Number:",result)