
import { useState } from 'react';

function Card() {
    const [destination, setDestination] = useState('Paris');
    const [guests, setGuests] = useState('2');
    const [date, setDate] = useState('');

    const handleBooking = (e) => {
        e.preventDefault();
        alert('Your trip to ' + destination + ' has been selected! ✈️');
    };

    return (
        <div className="website">

            <nav>
                <h2>TravelDream ✈️</h2>
                <div>
                    <a href="#home">Home</a>
                    <a href="#destinations">Destinations</a>
                    <a href="#booking">Booking</a>
                </div>
            </nav>

            <section className="hero" id="home">
                <h1>Explore The World</h1>
                <p>Discover beautiful places and create unforgettable memories.</p>
                <a href="#destinations" className="button">
                    Explore Now
                </a>
            </section>

            <section id="destinations">
                <h2>Popular Destinations 🌍</h2>
                <p>Choose your next adventure!</p>

                <div className="cards">

                    <div className="card">
                        <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500" />
                        <h3>Paris, France 🇫🇷</h3>
                        <p>Romantic city of lights.</p>
                        <h4>$850</h4>
                    </div>

                    <div className="card">
                        <img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=500" />
                        <h3>Italy 🇮🇹</h3>
                        <p>Beautiful streets and nature.</p>
                        <h4>$950</h4>
                    </div>

                    <div className="card">
                        <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500" />
                        <h3>Japan 🇯🇵</h3>
                        <p>Explore Japanese culture.</p>
                        <h4>$1100</h4>
                    </div>

                </div>
            </section>

            <section className="booking" id="booking">
                <h2>Book Your Trip ✈️</h2>
                <p>Plan your next unforgettable journey!</p>

                <form onSubmit={handleBooking}>

                    <label>Choose destination</label>
                    <select
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                    >
                        <option value="Paris">Paris</option>
                        <option value="Italy">Italy</option>
                        <option value="Japan">Japan</option>
                    </select>

                    <label>Travel date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />

                    <label>Number of guests</label>
                    <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                    >
                        <option value="1">1 person</option>
                        <option value="2">2 people</option>
                        <option value="3">3 people</option>
                        <option value="4">4 people</option>
                    </select>

                    <button type="submit">Book Now</button>

                </form>
            </section>

            <footer>
                <h2>TravelDream ✈️</h2>
                <p>Travel more, worry less.</p>
                <p>© 2026 TravelDream. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Card;
