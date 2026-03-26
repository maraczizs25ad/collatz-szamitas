function szamol() {
    const input = document.getElementById('startNumber');
    let n = parseInt(input.value);
    const resultArea = document.getElementById('resultArea');
    const sequenceWrapper = document.getElementById('sequenceWrapper');
    const stepDisplay = document.getElementById('stepCount');
    const maxDisplay = document.getElementById('maxValue');

    if (isNaN(n) || n < 1) {
        alert("Kérlek, adj meg egy érvényes pozitív számot!");
        return;
    }

    // Előkészületek
    sequenceWrapper.innerHTML = '';
    resultArea.classList.remove('hidden');
    
    let steps = 0;
    let peak = n;
    let current = n;

    // Collatz ciklus
    while (current !== 1) {
        renderNode(current);
        if (current > peak) peak = current;
        
        if (current % 2 === 0) {
            current = current / 2;
        } else {
            current = 3 * current + 1;
        }
        steps++;
    }
    
    // Az utolsó elem (1) hozzáadása
    renderNode(1);

    // Statisztika frissítése
    stepDisplay.innerText = steps;
    maxDisplay.innerText = peak;
}

function renderNode(num) {
    const container = document.getElementById('sequenceWrapper');
    const span = document.createElement('span');
    span.className = 'node';
    span.innerText = num;
    container.appendChild(span);
}
