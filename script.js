document.getElementById('calcBtn').addEventListener('click', function() {
    let n = parseInt(document.getElementById('startNumber').value);
    const resultDiv = document.getElementById('result');
    const sequenceDiv = document.getElementById('sequence');
    const stepDisplay = document.getElementById('stepCount');
    const maxDisplay = document.getElementById('maxValue');

    if (isNaN(n) || n < 1) {
        alert("Kérlek, adj meg egy pozitív egész számot!");
        return;
    }

    let steps = 0;
    let max = n;
    let sequence = [n];

    while (n !== 1) {
        if (n % 2 === 0) {
            n = n / 2;
        } else {
            n = 3 * n + 1;
        }
        
        sequence.push(n);
        if (n > max) max = n;
        steps++;
        
        // Biztonsági korlát
        if (steps > 5000) break;
    }

    // Megjelenítés frissítése
    resultDiv.classList.remove('hidden');
    stepDisplay.textContent = steps;
    maxDisplay.textContent = max.toLocaleString('hu-HU');
    sequenceDiv.innerHTML = sequence.join(' <span style="color:#444">→</span> ');
});
