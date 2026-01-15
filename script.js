const btn = document.getElementById('get-advice-btn');

async function getAdvice() {
    console.log("Cerere trimisă către API..."); // Monitoring [cite: 219, 312]
    try {
        const response = await fetch('https://api.adviceslip.com/advice'); // Async/Await [cite: 217]
        if (!response.ok) throw new Error("Eroare la rețea");

        const data = await response.json();
        console.log("Date primite cu succes:", data); // Monitoring [cite: 219, 312]

        document.getElementById('advice-text').innerText = `"${data.slip.advice}"`;
        document.getElementById('advice-id').innerText = data.slip.id;
        document.getElementById('access-time').innerText = new Date().toLocaleTimeString('ro-RO');
    } catch (error) {
        console.error("Eroare la preluarea datelor:", error); // Try/Catch [cite: 218, 312]
        alert("A apărut o eroare la încărcarea sfatului.");
    }
}

btn.addEventListener('click', getAdvice);