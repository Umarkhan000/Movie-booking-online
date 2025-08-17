document.querySelectorAll('.select-btn').forEach(button => {
    button.addEventListener('click', function() {
        // Unselect any other selected theatre
        document.querySelectorAll('.select-btn').forEach(btn => {
            btn.classList.remove('selected');
            btn.previousElementSibling.checked = false;
            btn.textContent = 'Select Theatre'; // Reset text to "Select Theatre"
        });

        // Select the current theatre
        this.classList.add('selected');
        this.previousElementSibling.checked = true;
        this.textContent = 'Selected'; // Change text to "Selected"

        // Show the seating selection
        document.getElementById('seating-selection').style.display = 'block';
    });
});

const seatingSelect = document.getElementById('seating');
const peopleInput = document.getElementById('people');
const totalPriceElement = document.getElementById('total-price');

// Prices
const seatingPrices = {
    diamond: 750,
    gold: 400,
    silver: 250
};

function updatePrice() {
    const selectedSeating = seatingSelect.value;
    const pricePerPerson = seatingPrices[selectedSeating];
    const numberOfPeople = parseInt(peopleInput.value) || 1;

    const totalPrice = pricePerPerson * numberOfPeople;
    totalPriceElement.textContent = totalPrice;
}

seatingSelect.addEventListener('change', updatePrice);
peopleInput.addEventListener('input', updatePrice);


updatePrice();

document.getElementById('theatreForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form from submitting automatiscally
    const selectedTheatres = document.querySelectorAll('.select-btn.selected');
    if (selectedTheatres.length > 0) {
        // Redirect to payment.html if at least one theatre is selected
        const totalPrice = totalPriceElement.textContent;
        window.location.href = `payment.html?total=${totalPrice}`;
    } else {
        alert('Please select at least one theatre.');
    }
});
