// 1-masala
isPalindrome("Kiyik") //true
function isPalindrome(str) {
    const reversedStr = str.split('').reverse().join('');
    return str.toLowerCase() === reversedStr.toLowerCase();
}