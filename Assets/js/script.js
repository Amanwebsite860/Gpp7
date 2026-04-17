document.getElementById('payment-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    const selectedPaymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

    // For demonstration purposes, let's log the selected payment method
    console.log("Selected Payment Method:", selectedPaymentMethod);

    // Here you would typically send this data to your server or payment processor
});
 