import React, { useState } from 'react';

function BookingForm() {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('17:00');
    const [guests, setGuests] = useState(1);
    const [occasion, setOccasion] = useState('Birthday');
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validation Logic
        const newErrors = {};
        if (!date) newErrors.date = "कृपया बुकिंग की तारीख चुनें।";
        if (guests < 1 || guests > 10) newErrors.guests = "मेहमानों की संख्या 1 से 10 के बीच होनी चाहिए।";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        alert(`सफलतापूर्वक बुक किया गया! \nतारीख: ${date} \nसमय: ${time} \nमेहमान: ${guests} \nअवसर: ${occasion}`);
    };

    return (
        <form 
            onSubmit={handleSubmit} 
            style={{ display: 'grid', maxWidth: '300px', gap: '20px', margin: '20px auto' }}
            aria-label="Table Reservation Form"
        >
            <h2>Little Lemon - Table Booking</h2>

            {/* Date Selection */}
            <label htmlFor="res-date">तारीख चुनें (Choose date)</label>
            <input 
                type="date" 
                id="res-date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
                required
                aria-required="true"
                aria-invalid={errors.date ? "true" : "false"}
            />
            {errors.date && <span style={{ color: 'red' }}>{errors.date}</span>}

            {/* Time Selection */}
            <label htmlFor="res-time">समय चुनें (Choose time)</label>
            <select id="res-time" value={time} onChange={(e) => setTime(e.target.value)}>
                <option>17:00</option>
                <option>18:00</option>
                <option>19:00</option>
                <option>20:00</option>
                <option>21:00</option>
                <option>22:00</option>
            </select>

            {/* Number of Guests */}
            <label htmlFor="guests">मेहमानों की संख्या (Number of guests)</label>
            <input 
                type="number" 
                placeholder="1" 
                min="1" 
                max="10" 
                id="guests" 
                value={guests} 
                onChange={(e) => setGuests(parseInt(e.target.value))} 
                required
                aria-required="true"
            />
            {errors.guests && <span style={{ color: 'red' }}>{errors.guests}</span>}

            {/* Occasion */}
            <label htmlFor="occasion">अवसर (Occasion)</label>
            <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Engagement</option>
            </select>

            {/* Submit Button */}
            <button 
                type="submit" 
                aria-label="Click to reserve your table"
                style={{ padding: '10px', backgroundColor: '#495E57', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
                टेबल बुक करें (Make Your Reservation)
            </button>
        </form>
    );
}

export default BookingForm;