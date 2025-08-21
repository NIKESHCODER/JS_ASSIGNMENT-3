// //Q1. Count upper letter Characters 
// const s = "AabcDD"
// const countCharacter = (s) => {
//     let countA=0;
//     let countD=0;
//     for (let i =0; i<s.length;i++){
//         if (s[i]==="A"){
//             countA++
//         } else if (s[i]==="D"){
//             countD++
//         }
//     }
//     return [countA,countD];
// }
// console.log(countCharacter(s));
// //Q2. Count the Heads

// const a = "perpbytes"
// const countrepeatletter = (a) =>{
//     let countp=0;
//     let counte=0;
//     for (let i=0; i<a.length;i++){
//         if(a[i]==="p"){
//             countp++
//         } else if(a[i]==="e"){
//             counte++
//         }
//     }
   
//     return[counte,countp];

// }
// console.log(countrepeatletter(a));

// // Q3. Count the Vowels
// const q="prepbytes";
// let countVowels=0;
// for (let i = 0; i<q.length; i++) {
//     if (q[i]==="a" || 
//         q[i]==="e" ||
//         q[i]==="i" ||
//         q[i]==="o" || 
//         q[i]==="u"){
//         countVowels++;
//         console.log("vowels",q[i],countVowels);
        
//     } else {
//         console.log("does not contain voowel");
        
//     }
// }
// console.log("Total vowels:", countVowels);
// //Q4. Concatenate the Strings
// const s1= "prep"
// const s2= "bytes"
// const res = s1+s2
// console.log(res);
// //Q5. Find Length
// let m = "qwerty"
// count=0;
// for(let i =0; i<m.length;i++){
//     count= count+1
//     }
// console.log(count);
// //Q6. Find the Winner
// const h = prompt("enter the a  a for aditya  and d d for danish");
// countd=0;
// counta=0;
// for (let i =0; i<h.length;i++) {
//     if (h[i] === "a"){
//         counta++;
//     }else if (h[i]==="d"){
//         countd++;
//     }
//     if (counta>countd){
//         console.log("winner aditya");
        
//     }else {
//         console.log("winner danish");
        
//     }
        
//     } 
// //Q7. Join Strings
// const k = "india"
// const u = " win"
// const rese = k+u;
// const result = rese.trim();
// console.log(result);
// //Q8. Plaindrome Check
// const d = "Naman";
// let e = "";
// for (let i = d.length - 1; i >= 0; i--) {
//   e += d[i];

// }
//   if (d===e){
//     console.log("true");
    
//   }else{
//     console.log("false");
    
//   }
// //Q9. Reverse string
// const f = "qwertyuiop";
// let v = "";
// for (let i = f.length - 1; i >= 0; i--) {
//   v += f[i];

// }
// console.log(v);
// //Q10. match the string
// const c = "prepbytes";
// const i = "prepbytes";
// if(c===i){
//     console.log("YES");
// }else {
//     console.log("false");
    

// }
// //Q11. function Replace(S, pattern, text) {
//     let result = "";
//     let i = 0;

//     while (i < S.length) {
//         let match = true;

      
//         for (let j = 0; j < pattern.length; j++) {
//             if (S[i + j] !== pattern[j]) {
//                 match = false;
//                 break;
//             }
//         }

//         if (match) {
//             result += text;       
//             i += pattern.length;  
//         } else {
//             result += S[i]; 
//             i++;
//         }
//     }

//     return result;

// let S = "Hi, I am You. You Prepbytes";
// let pattern = "You";
// let text = "Prepbytes";

// console.log(Replace(S, pattern, text));

// //Q12. Split the String
// function Split_the_String(S) {
//     let result = [];  
//     let word = "";     

//     for (let i = 0; i < S.length; i++) {
//         if (S[i] === " ") {

//             if (word.length > 0) {
//                 result.push(word); 
//                 word = "";         
//             }
//         } else {
            
//             word += S[i];
//         }
//     }

 
//     if (word.length > 0) {
//         result.push(word);
//     }

//     return result;
// }


// let S = "I am utkarsh raj";
// let ans = Split_the_String(S);

// for (let i = 0; i < ans.length; i++) {
//     console.log(ans[i]);
// }

// //13.
const q="prepbytes";
let countVowels=0;
let countcon=0;
for (let i = 0; i<q.length; i++) {
    if (q[i]==="a" || 
        q[i]==="e" ||
        q[i]==="i" ||
        q[i]==="o" || 
        q[i]==="u"){
        countVowels++;
        
        
    } else {
        countcon++;
        
    }
}
console.log("Total vowels:", countVowels, "total cons",countcon);








