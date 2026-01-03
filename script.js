// Load saved coins
let balance = localStorage.getItem("helpweb_coins")
    ? parseInt(localStorage.getItem("helpweb_coins"))
    : 0;

let canEarn = true;
let timeLeft = 30;

const balanceEl = document.getElementById("balance");
const timerText = document.getElementById("timerText");
const earnBtn = document.getElementById("earnBtn");

// Show saved balance on page load
balanceEl.innerText = balance;

function startEarning() {
    if (!canEarn) return;

    balance += 10;
    balanceEl.innerText = balance;

    // Save coins
    localStorage.setItem("helpweb_coins", balance);

    canEarn = false;
    earnBtn.disabled = true;
    timeLeft = 30;
    timerText.innerText = "Next earning in " + timeLeft + " seconds";

    const timer = setInterval(() => {
        timeLeft--;
        timerText.innerText = "Next earning in " + timeLeft + " seconds";

        if (timeLeft <= 0) {
            clearInterval(timer);
            canEarn = true;
            earnBtn.disabled = false;
            timerText.innerText = "You can earn again!";
        }
    }, 1000);
}
