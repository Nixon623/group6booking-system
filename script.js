
const seatMap = document.getElementById('seatMap');
const bookedSeats = ['A3', 'B3', 'D4', 'A6', 'C7', 'D8'];
let selectedSeat = null;
let selectedPosition = null;

const fares = {
  'Normal Coach': 35000,
  'Luxury Coach': 45000,
  'VIP Coach': 60000
};

function formatMoney(amount) {
  return 'TZS ' + amount.toLocaleString();
}

function getSeatPosition(seatLetter, rowNumber) {
  const side = seatLetter === 'A' || seatLetter === 'B' ? 'Left Side' : 'Right Side';
  const windowStatus = seatLetter === 'A' || seatLetter === 'D' ? 'Window Seat' : 'Aisle Seat';
  const rowArea = rowNumber <= 3 ? 'Front Area' : rowNumber <= 6 ? 'Middle Area' : 'Back Area';
  return `${side}, ${windowStatus}, Row ${rowNumber}, ${rowArea}`;
}

function createSeatMap() {
  seatMap.innerHTML = '';

  for (let row = 1; row <= 9; row++) {
    const seatRow = document.createElement('div');
    seatRow.className = 'seat-row';

    ['A', 'B', 'aisle', 'C', 'D'].forEach(item => {
      if (item === 'aisle') {
        const aisle = document.createElement('div');
        aisle.className = 'aisle';
        seatRow.appendChild(aisle);
      } else {
        const seatNumber = item + row;
        const seat = document.createElement('button');
        seat.type = 'button';
        seat.className = 'seat';
        seat.textContent = seatNumber;

        if (item === 'A' || item === 'D') {
          seat.classList.add('window');
          seat.title = `${seatNumber} - Window Seat`;
        } else {
          seat.title = `${seatNumber} - Aisle Seat`;
        }

        if (bookedSeats.includes(seatNumber)) {
          seat.classList.add('booked');
          seat.disabled = true;
          seat.title = `${seatNumber} is already booked`;
        }

        seat.addEventListener('click', () => chooseSeat(seat, item, row));
        seatRow.appendChild(seat);
      }
    });

    seatMap.appendChild(seatRow);
  }
}

function chooseSeat(seatButton, seatLetter, rowNumber) {
  document.querySelectorAll('.seat').forEach(seat => seat.classList.remove('selected'));
  seatButton.classList.add('selected');

  selectedSeat = seatLetter + rowNumber;
  selectedPosition = getSeatPosition(seatLetter, rowNumber);

  document.getElementById('summarySeat').textContent = selectedSeat;
  document.getElementById('summaryPosition').textContent = selectedPosition;
  updateTicketPreview();
}

function updateSummary() {
  const name = document.getElementById('fullName').value.trim();
  const from = document.getElementById('fromCity').value;
  const to = document.getElementById('toCity').value;
  const date = document.getElementById('travelDate').value;
  const busType = document.getElementById('busType').value;

  document.getElementById('summaryName').textContent = name || 'Not entered';
  document.getElementById('summaryRoute').textContent = `${from} to ${to}`;
  document.getElementById('summaryDate').textContent = date || 'Not selected';
  document.getElementById('summaryBus').textContent = busType;
  document.getElementById('summaryFare').textContent = formatMoney(fares[busType]);

  updateTicketPreview();
}

function updateTicketPreview() {
  const name = document.getElementById('fullName').value.trim() || 'Passenger Name';
  const phone = document.getElementById('phone').value.trim() || 'Phone not entered';
  const from = document.getElementById('fromCity').value;
  const to = document.getElementById('toCity').value;
  const date = document.getElementById('travelDate').value || 'Travel date not selected';
  const busType = document.getElementById('busType').value;
  const fare = formatMoney(fares[busType]);

  document.getElementById('ticketPreview').innerHTML = `
    <h4>Ticket Preview</h4>
    <p class="small-text">
      <strong>Passenger:</strong> ${name}<br>
      <strong>Phone:</strong> ${phone}<br>
      <strong>Route:</strong> ${from} to ${to}<br>
      <strong>Date:</strong> ${date}<br>
      <strong>Bus:</strong> ${busType}<br>
      <strong>Seat:</strong> ${selectedSeat || 'No seat selected'}<br>
      <strong>Position:</strong> ${selectedPosition || 'No seat position selected'}<br>
      <strong>Fare:</strong> ${fare}
    </p>
  `;
}

document.querySelectorAll('input, select').forEach(field => {
  field.addEventListener('input', updateSummary);
  field.addEventListener('change', updateSummary);
});

document.getElementById('bookingForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const from = document.getElementById('fromCity').value;
  const to = document.getElementById('toCity').value;
  const date = document.getElementById('travelDate').value;
  const busType = document.getElementById('busType').value;
  const fare = formatMoney(fares[busType]);

  if (from === to) {
    alert('Starting city and destination cannot be the same.');
    return;
  }

  if (!selectedSeat) {
    alert('Please select a seat from the bus sketch before submitting.');
    return;
  }

  const ticket = {
    ticketId: 'RX-' + Math.floor(100000 + Math.random() * 900000),
    name,
    phone,
    from,
    to,
    date,
    busType,
    selectedSeat,
    selectedPosition,
    fare
  };

  localStorage.setItem('royalExpressTicket', JSON.stringify(ticket));
  window.location.href = 'ticket.html';
});

createSeatMap();
updateSummary();
