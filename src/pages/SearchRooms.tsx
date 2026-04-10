import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAvailability, createReservation } from '../api/hotelClient';
import type { Room } from '../api/hotelClient';

const SearchRooms = () => {
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
  const [selectedRoomType, setSelectedRoomType] = useState('');
  
  // Guest Details
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');

  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) return;
    
    setLoading(true);
    try {
      const response = await getAvailability(startDate, endDate);
      setAvailableRooms(response.data);
    } catch (error) {
      console.error("Error fetching availability", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (e: FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !selectedRoomType) return;
    
    setBookingLoading(true);
    try {
      const response = await createReservation({
        guestName,
        guestEmail,
        startDate,
        endDate,
        roomType: selectedRoomType
      });
      navigate(`/dashboard/${response.data.id}`);
    } catch (error) {
      console.error("Error creating reservation", error);
      alert("Failed to create reservation. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  // Group rooms by type to show UI options
  const roomTypesAvailable = Array.from(new Set(availableRooms.map(r => r.type)));

  return (
    <div className="animate-fade-in">
      <h2 className="text-gradient">Find Your Escape</h2>
      
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <form onSubmit={handleSearch} className="grid-2">
          <div className="form-group">
            <label>Check-in Date</label>
            <input 
              type="date" 
              className="form-control" 
              value={startDate} 
              onChange={e => setStartDate(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Check-out Date</label>
            <input 
              type="date" 
              className="form-control" 
              value={endDate} 
              onChange={e => setEndDate(e.target.value)} 
              required 
            />
          </div>
          <div style={{ gridColumn: '1 / -1', textAlign: 'right' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Searching...' : 'Search Availability'}
            </button>
          </div>
        </form>
      </div>

      {availableRooms.length > 0 && (
        <div className="glass-panel animate-fade-in">
          <h2 className="text-gradient">Secure Your Reservation</h2>
          <form onSubmit={handleBook}>
            <div className="grid-2">
              <div className="form-group">
                <label>Select Room Type</label>
                <select 
                  className="form-control" 
                  value={selectedRoomType} 
                  onChange={e => setSelectedRoomType(e.target.value)}
                  required
                >
                  <option value="">-- Select Room Type --</option>
                  {roomTypesAvailable.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Dynamic Pricing Notice</label>
                <div style={{ padding: '1rem', background: 'rgba(0,242,254,0.1)', borderRadius: '8px', color: 'var(--primary)' }}>
                  Prices are adjust based on season. June, July, August and December are high season (1.5x Multiplier).
                </div>
              </div>
              
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="John Doe" 
                  value={guestName} 
                  onChange={e => setGuestName(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="john@example.com" 
                  value={guestEmail} 
                  onChange={e => setGuestEmail(e.target.value)} 
                  required 
                />
              </div>
            </div>
            <div style={{ textAlign: 'right', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary" disabled={bookingLoading || !selectedRoomType}>
                {bookingLoading ? 'Booking...' : 'Confirm Reservation'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SearchRooms;
