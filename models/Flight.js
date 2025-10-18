const flightForm = document.getElementById('flightForm');
    const confirmation = document.getElementById('confirmation');

    const flightBookings = [];

    flightForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const route = document.getElementById('route').value;
      const date = document.getElementById('date').value;
      const seatClass = document.getElementById('class').value;

      if (!name || !route || !date || !seatClass) {
        confirmation.textContent = 'Please fill in all fields.';
        confirmation.style.color = 'red';
        return;
      }

      // Prevent duplicate booking for same user on same route & date
      const alreadyBooked = flightBookings.some(
        booking => booking.name === name && booking.route === route && booking.date === date
      );