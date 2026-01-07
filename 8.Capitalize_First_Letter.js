function capitalize (str) {
    let newStr = "";
    for(let i=0; i<str.length; i++){
        if(i==0 && str[i]>='a' && str[i]<='z'){
            newStr += str.charAt(i).toUpperCase()
        }else if(i!=0 && str[i-1]==" "){
            newStr += str.charAt(i).toUpperCase()
        }else {
            newStr += str.charAt(i)
        }
    }

    return newStr;
}

let str = "hello world Everyone";
let result = capitalize(str);
console.log(result)