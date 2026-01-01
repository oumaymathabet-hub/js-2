function reverseString(str) {
    return str.split('').reverse().join('');
}


function countcharacters(str) {
    return str.length;
}


function capitalizeWords(sentence) {
    let words = sentence.split(' ');
    let result = [];

    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        let capitalized = word[0].toUppercase() + word.slice(1);
        result.push(capitalized);
    }
return result.join(' ');
}

function findMax(arr) {
    return Math.max(...arr);
}
function findMin(arr) {
    return Math.min(...arr);
}

function sumArray(arr) {
    return arr.reduce((sum,num) => sum + num,0);
}

function filterArray(arr)
{
    return arr.filter(num => num % 2 === 0 );
}


function factorial(n) {
if (n === 0 || n === 1) return 1;
return n * factorial(n - 1);
}

function isPrime(n) {
    if (n <= 1) return false ;

    for (let i = 2; i< n; i++) {
        if (n % i === 0) {
            return false ;
        }
    }
    return true;
}

function fibonacci(n) {
    let sequence = [0, 1];
     for (let i = 2; i < n; i++)  {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
     }
     return sequence.slice(0, n);
}