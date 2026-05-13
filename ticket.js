
const ticket = JSON.parse(localStorage.getItem('royalExpressTicket'));

if (!ticket) {
  alert('No ticket found. Please book a ticket first.');
  window.location.href = 'booking.html';
} else {
  document.getElementById('ticketId').textContent = ticket.ticketId;
  document.getElementById('ticketName').textContent = ticket.name;
  document.getElementById('ticketPhone').textContent = ticket.phone;
  document.getElementById('ticketRoute').textContent = `${ticket.from} to ${ticket.to}`;
  document.getElementById('ticketDate').textContent = ticket.date;
  document.getElementById('ticketBus').textContent = ticket.busType;
  document.getElementById('ticketSeat').textContent = ticket.selectedSeat;
  document.getElementById('ticketPosition').textContent = ticket.selectedPosition;
  document.getElementById('ticketFare').textContent = ticket.fare;
}
