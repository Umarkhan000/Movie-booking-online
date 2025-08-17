// Get the total amount from the URL parameters
const urlParams = new URLSearchParams(window.location.search);
const totalAmount = urlParams.get('total');

// Display the total amount on the payment page
if (totalAmount) {
    document.getElementById('amountDisplay').textContent = totalAmount;
}

// Add event listeners to change button color and display messages
document.querySelectorAll('.select-button').forEach(button => {
    button.addEventListener('click', function() {
        // Reset all buttons to their default state
        document.querySelectorAll('.select-button').forEach(btn => {
            btn.style.backgroundColor = '#ff5e57';
            btn.textContent = 'Select';
        });

        // Set the selected button to green and change text to "Selected"
        this.style.backgroundColor = 'green';
        this.textContent = 'Selected';

        // Automatically select the corresponding radio button
        this.closest('label').querySelector('input[type="radio"]').checked = true;
    });
});

document.getElementById('paymentForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission for demonstration

    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;

    if (selectedPayment === 'gpay') {
        alert("You will be redirected to Gpay");
    } else if (selectedPayment === 'cash') {
        alert("Thank you for booking");
    }

    // Submit the form after displaying the alert
    this.submit();
});
