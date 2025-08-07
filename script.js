/**
 * Production Quantity Calculator
 * © 2023 CDC Printers Private Limited
 * All rights reserved.
 */

document.addEventListener('DOMContentLoaded', function() {
    const calculateButton = document.getElementById('calculate');
    const totalQtyInput = document.getElementById('totalQty');
    const wastageWtInput = document.getElementById('wastageWt');
    const wtOf20FormsInput = document.getElementById('wtOf20Forms');
    const productionQtySpan = document.querySelector('#productionQty span');
    
    // Function to calculate production quantity
    function calculateProductionQty() {
        // Get values from inputs
        const totalQty = parseFloat(totalQtyInput.value) || 0;
        const wastageWt = parseFloat(wastageWtInput.value) || 0;
        const wtOf20Forms = parseFloat(wtOf20FormsInput.value) || 0;
        
        // Check if weight of 20 forms is not zero to avoid division by zero
        if (wtOf20Forms === 0) {
            productionQtySpan.textContent = 'Error: Weight of 20 forms cannot be zero';
            return;
        }
        
        // Calculate production quantity using the formula:
        // Production Qty = Total Qty - ((Wastage Wt / Wt of 20 Forms) * 20)
        const productionQty = totalQty - ((wastageWt / wtOf20Forms) * 20);
        
        // Display the result rounded to 2 decimal places
        productionQtySpan.textContent = productionQty.toFixed(2);
    }
    
    // Add event listener to calculate button
    calculateButton.addEventListener('click', calculateProductionQty);
    
    // Add event listeners for Enter key on input fields
    totalQtyInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') calculateProductionQty();
    });
    
    wastageWtInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') calculateProductionQty();
    });
    
    wtOf20FormsInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') calculateProductionQty();
    });
});