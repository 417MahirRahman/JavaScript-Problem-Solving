function evenNumber (arr) {
    let evenArray = []
    for (let i=0; i<arr.length; i++){
        if(arr[i]%2 == 0){
            evenArray.push(arr[i])
        }
    }

    return evenArray;
}

let arr = [1,2,3,4,5,6,7,8,9,10,11,12,13];
let result = evenNumber(arr);
console.log("Array of Even-Number:",result)