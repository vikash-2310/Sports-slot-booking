import { useState } from "react";

function App() {
  const [sport, setSport] = useState("Cricket");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("6 AM - 8 AM");
  const [bookings, setBookings] = useState([]);

  const bookSlot = () => {
    if (!date) {
      alert("Please select a date!");
      return;
    }

    const newBooking = `${sport} - ${date} - ${time}`;

    if (bookings.includes(newBooking)) {
      alert("This slot is already booked!");
      return;
    }

    setBookings([...bookings, newBooking]);
  };

  const cancelBooking = (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    setBookings(updated);
  };

  return (
    <div className="app">
      <h1>🏟️ Sports Slot Booking</h1>

      <div className="container">
        <label>Select Sport:</label>
        <select value={sport} onChange={(e) => setSport(e.target.value)}>
          <option>Cricket</option>
          <option>Football</option>
          <option>Badminton</option>
          <option>Tennis</option>
        </select>

        <label>Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Select Time Slot:</label>
        <select value={time} onChange={(e) => setTime(e.target.value)}>
          <option>6 AM - 8 AM</option>
          <option>8 AM - 10 AM</option>
          <option>4 PM - 6 PM</option>
          <option>6 PM - 8 PM</option>
        </select>

        <button onClick={bookSlot}>Book Slot</button>
      </div>

      <h2>📋 Booked Slots</h2>

      <ul>
        {bookings.map((b, index) => (
          <li key={index}>
            {b}
            <button onClick={() => cancelBooking(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
