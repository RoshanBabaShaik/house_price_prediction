async function getPrediction() {
    // 1. Element Selectors
    const selector = document.getElementById('stockSelector');
    const resultDiv = document.getElementById('result');
    const predictBtn = document.querySelector('button'); // Assumes you have a button
    
    // 2. Validation
    const filename = selector.value;
    if (!filename) {
        resultDiv.innerHTML = `<span style="color: #fbbf24;">⚠ Please select a dataset first.</span>`;
        return;
    }

    // 3. UI Feedback: Enter "Loading State"
    predictBtn.disabled = true;
    predictBtn.style.opacity = "0.5";
    predictBtn.innerText = "Analyzing...";
    resultDiv.innerHTML = `<div class="loader"></div> Calculating market trends...`;

    try {
        // 4. Fetch with modern Async/Await
        const response = await fetch(`/predict/${filename}`);
        
        if (!response.ok) throw new Error("Server communication failed.");
        
        const data = await response.json();

        // 5. Handle Success vs Error
        if (data.success) {
            // Check if prediction is an array (common in Scikit-Learn) and format to 2 decimals
            const price = Array.isArray(data.prediction) ? data.prediction[0] : data.prediction;
            const formattedPrice = parseFloat(price).toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
            });

            resultDiv.innerHTML = `
                <div class="prediction-reveal">
                    <small>Predicted Price for Tomorrow:</small>
                    <h2 style="color: #38bdf8; font-size: 2.5rem; margin: 10px 0;">${formattedPrice}</h2>
                    <p style="font-size: 0.8rem; opacity: 0.6;">Model: Linear Regression Analysis</p>
                </div>
            `;
        } else {
            throw new Error(data.error);
        }

    } catch (error) {
        // 6. Professional Error Handling
        resultDiv.innerHTML = `
            <div style="background: rgba(239, 68, 68, 0.1); padding: 15px; border-radius: 8px; border: 1px solid #ef4444;">
                <p style="color: #f87171; margin: 0;"><strong>Analysis Failed:</strong> ${error.message}</p>
            </div>
        `;
    } finally {
        // 7. Reset UI: Exit "Loading State"
        predictBtn.disabled = false;
        predictBtn.style.opacity = "1";
        predictBtn.innerText = "Run Regression";
    }
}