let balance = 0;

function startEarning() {
    balance += 10; // 1 click = 10 coins
    document.getElementById("balance").innerText = balance;
}
