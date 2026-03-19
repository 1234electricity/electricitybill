function calculateBill() {
    let name = document.getElementById("name").value.trim();
    let prev = parseFloat(document.getElementById("previous").value);
    let curr = parseFloat(document.getElementById("current").value);

    let unitsEl = document.getElementById("units");
    let resultEl = document.getElementById("result");
    let messageEl = document.getElementById("message");

    // Validation
    if (name === "" || isNaN(prev) || isNaN(curr)) {
        messageEl.textContent = "Please fill all fields correctly!";
        return;
    }

    if (curr < prev) {
        messageEl.textContent = "Current reading must be greater!";
        return;
    }

    messageEl.textContent = "";

    let units = curr - prev;
    let amount = 0;

    // 🔢 Slab Rates
    if (units <= 50) {
        amount = units * 3;
    } else if (units <= 100) {
        amount = (50 * 3) + ((units - 50) * 4);
    } else if (units <= 200) {
        amount = (50 * 3) + (50 * 4) + ((units - 100) * 6);
    } else if (units <= 300) {
        amount = (50 * 3) + (50 * 4) + (100 * 6) + ((units - 200) * 8);
    } else {
        amount = (50 * 3) + (50 * 4) + (100 * 6) + (100 * 8) + ((units - 300) * 10);
    }

    // Charges
    let fixedCharge = 75;
    let surcharge = amount * 0.05;
    let tax = (amount + fixedCharge) * 0.1;

    let total = amount + fixedCharge + surcharge + tax;

    // Show summary in main page
    unitsEl.textContent = "Units Consumed: " + units;
    resultEl.textContent = "Total Bill: ₹" + total.toFixed(2);

    // 📱 Mobile-style bill page
    let billWindow = window.open("", "_blank");

    billWindow.document.write(`
    <html>
    <head>
        <title>Electricity Bill</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: linear-gradient(to right, #4facfe, #00f2fe);
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
            }
            .app {
                width: 350px;
                background: white;
                border-radius: 20px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                overflow: hidden;
            }
            .header {
                background: #007BFF;
                color: white;
                padding: 15px;
                text-align: center;
                font-size: 18px;
                font-weight: bold;
            }
            .content {
                padding: 20px;
            }
            .row {
                display: flex;
                justify-content: space-between;
                margin: 8px 0;
                font-size: 14px;
            }
            .total {
                font-size: 18px;
                font-weight: bold;
                color: green;
                margin-top: 10px;
            }
            .card {
                background: #f9f9f9;
                padding: 10px;
                border-radius: 10px;
                margin-top: 10px;
            }
            button {
                width: 100%;
                margin-top: 15px;
                padding: 10px;
                background: #007BFF;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 14px;
            }
        </style>
    </head>
    <body>

    <div class="app">
        <div class="header">Electricity Bill</div>

        <div class="content">
            <div class="card">
                <div class="row"><span>Name</span><span>${name}</span></div>
                <div class="row"><span>Previous</span><span>${prev}</span></div>
                <div class="row"><span>Current</span><span>${curr}</span></div>
                <div class="row"><span>Units</span><span>${units}</span></div>
            </div>

            <div class="card">
                <div class="row"><span>Energy Charge</span><span>₹${amount.toFixed(2)}</span></div>
                <div class="row"><span>Fixed Charge</span><span>₹${fixedCharge}</span></div>
                <div class="row"><span>Surcharge</span><span>₹${surcharge.toFixed(2)}</span></div>
                <div class="row"><span>Tax</span><span>₹${tax.toFixed(2)}</span></div>
            </div>

            <div class="row total">
                <span>Total</span>
                <span>₹${total.toFixed(2)}</span>
            </div>

            <button onclick="window.print()">🖨️ Print Bill</button>
        </div>
    </div>

    </body>
    </html>
    `);

    billWindow.document.close();
}