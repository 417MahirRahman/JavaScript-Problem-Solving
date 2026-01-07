function palindrome(str) {
    let newString = ""
    for(let i=str.length-1; i>=0 ;i--){
        newString += str[i]
    }

    if(newString === str){
        return true
    }else{
        return false
    }
}

let str1 = "madam";
let str2 = "hello";
result1 = palindrome(str1);
result2 = palindrome(str2);
console.log("result1:",result1, "\nresult2:",result2)