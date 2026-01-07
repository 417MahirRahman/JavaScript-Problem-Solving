function removeDuplicates(arr) {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (!newArr.includes(arr[i])) {
      newArr.push(arr[i]);
    }
  }
  return newArr;
}

let arr = [9,7,1, 2, 3, 3, 4, 5, 5, 6, 6, 7, 5, 4, 8];
let result = removeDuplicates(arr);
console.log("New Array: ", result);
