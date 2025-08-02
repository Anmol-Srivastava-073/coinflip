let click= document.getElementById("clk");
click.onclick= function flipCoin() {
    const numofCoins = document.getElementById("noofCoin").value;
    const res = document.getElementById("cRes");
    const img = document.getElementById("cImg");
    const value = [];
    const imgs = [];

    for (let i = 0; i < numofCoins; i++) {
        const v = Math.floor(Math.random() * 2);
        const side = v === 0 ? "Heads" : "Tails";
        const imageFile = v === 0 ? "head.jpeg" : "tail.jpeg";
        value.push(side);
        imgs.push(`<img src="${imageFile}" alt="Coin ${side}" width="60">`);
    }

    res.textContent = `Side(s): ${value.join(', ')}`;
    img.innerHTML = imgs.join('');
}