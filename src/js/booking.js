import API from './api.js';
import ErrorHandler from './errors.js';

export default class Booking {
  constructor() {
    this.form = document.getElementById('booking-form');
    this.calendar = document.getElementById('calendar-grid');
    this.slotsContainer = document.getElementById('slots-container');
    this.init();
  }

  async init() {
    if (!this.form || !this.calendar) return;

    // Load available slots
    this.appointments = await API.fetchData('../data/appointments.json');
    if (!this.appointments) this.appointments = [];

    this.renderCalendar();
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  renderCalendar() {
      // Simple mock calendar - just dates for next 7 days
      const today = new Date();
      let html = '<div class="row">';
      
      for(let i=0; i<7; i++) {
          const date = new Date(today);
          date.setDate(today.getDate() + i);
          const dateStr = date.toISOString().split('T')[0];
          
          html += `
            <div class="col">
                <button type="button" class="btn btn--outline date-btn" data-date="${dateStr}">
                    ${date.toDateString()}
                </button>
            </div>
          `;
      }
      html += '</div>';
      this.calendar.innerHTML = html;
      
      this.calendar.querySelectorAll('.date-btn').forEach(btn => {
          btn.addEventListener('click', () => this.showSlots(btn.dataset.date));
      });
  }

  showSlots(date) {
      // Filter slots for this date
      const slots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
      const booked = this.appointments
          .filter(a => a.date === date && a.status === 'booked')
          .map(a => a.time);
          
      let html = `<h4>Available Slots for ${date}</h4><div class="row">`;
      slots.forEach(time => {
          const isBooked = booked.includes(time);
          html += `
            <div class="col">
                <button type="button" 
                        class="btn ${isBooked ? 'btn--disabled' : 'btn--outline slot-btn'}" 
                        ${isBooked ? 'disabled' : ''}
                        data-time="${time}"
                        data-date="${date}">
                    ${time} ${isBooked ? '(Booked)' : ''}
                </button>
            </div>
          `;
      });
      html += '</div>';
      this.slotsContainer.innerHTML = html;
      
      this.slotsContainer.querySelectorAll('.slot-btn').forEach(btn => {
          btn.addEventListener('click', () => {
              document.getElementById('selected-date').value = btn.dataset.date;
              document.getElementById('selected-time').value = btn.dataset.time;
              // Highlight selection
              this.slotsContainer.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('btn--active'));
              btn.classList.add('btn--active');
          });
      });
  }

  handleSubmit(e) {
      e.preventDefault();
      const date = document.getElementById('selected-date').value;
      const time = document.getElementById('selected-time').value;
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      
      if(!date || !time) {
          ErrorHandler.displayError('Please select a date and time.');
          return;
      }
      
      // Check local storage for conflicts (client-side simulation)
      const localBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      const conflict = localBookings.find(b => b.date === date && b.time === time);
      
      if(conflict) {
          ErrorHandler.displayError('This slot is already booked (locally).');
          return;
      }
      
      const newBooking = { date, time, name, email };
      localBookings.push(newBooking);
      localStorage.setItem('bookings', JSON.stringify(localBookings));
      
      alert('Booking Confirmed!');
      this.form.reset();
      this.slotsContainer.innerHTML = '';
  }
}
