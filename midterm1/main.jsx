function checkPrime() {
    let n = document.getElementById("num").value;
    n = Number(n);

    let isPrime = true;

    if (n <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        document.getElementById("result").innerText = n + " is a Prime Number";
    } else {
        document.getElementById("result").innerText = n + " is NOT a Prime Number";
    }
    
}