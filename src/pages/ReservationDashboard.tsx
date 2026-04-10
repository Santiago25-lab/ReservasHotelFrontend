import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getReservation, addService, checkIn, checkOut } from '../api/hotelClient';

const ReservationDashboard: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [reservation, setReservation] = useState<any>(null);
  const [digitalKey, setDigitalKey] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<any>(null);
  
  const loadReservation = async () => {
    if (!id) return;
    try {
      const response = await getReservation(parseInt(id));
      setReservation(response.data);
    } catch (error) {
      console.error("Error loading reservation", error);
    }
  };

  useEffect(() => {
    loadReservation();
  }, [id]);

  const handleAddService = async (serviceType: string) => {
    if (!id) return;
    try {
      await addService(parseInt(id), serviceType);
      alert(`${serviceType} added successfully!`);
      loadReservation();
    } catch (error) {
      console.error("Error adding service", error);
      alert("Failed to add service");
    }
  };

  const handleCheckIn = async () => {
    if (!id) return;
    try {
      const response = await checkIn(parseInt(id));
      setDigitalKey(response.data.digitalKey);
      loadReservation();
    } catch (error) {
      console.error("Check-in error", error);
    }
  };

  const handleCheckOut = async () => {
    if (!id) return;
    try {
      const response = await checkOut(parseInt(id));
      setInvoice(response.data);
      loadReservation();
    } catch (error) {
      console.error("Check-out error", error);
      alert("Error during checkout");
    }
  };

  if (!reservation) return <div className="app-container"><p>Loading reservation details...</p></div>;

  return (
    <div className="animate-fade-in">
      <h2 className="text-gradient">Guest Dashboard</h2>
      
      <div className="grid-2">
        <div className="glass-panel">
          <h3>Reservation Details</h3>
          <p><strong>Guest:</strong> {reservation.guestName}</p>
          <p><strong>Email:</strong> {reservation.guestEmail}</p>
          <p><strong>Room Type:</strong> {reservation.room.type}</p>
          <p><strong>Check-in:</strong> {reservation.startDate}</p>
          <p><strong>Check-out:</strong> {reservation.endDate}</p>
          <p><strong>Total Room Price:</strong> ${reservation.totalPrice?.toFixed(2) || '0.00'}</p>
          
          <div style={{ marginTop: '1rem' }}>
            <span className={`status-badge ${reservation.checkedIn ? 'success' : ''}`}>
              {reservation.checkedIn ? 'Checked In' : 'Pending Check-in'}
            </span>
            {reservation.checkedOut && (
              <span className="status-badge" style={{ marginLeft: '10px' }}>Checked Out</span>
            )}
          </div>
        </div>

        <div className="glass-panel">
          <h3>Actions</h3>
          
          {!reservation.checkedIn && !reservation.checkedOut && (
            <div style={{ marginBottom: '1.5rem' }}>
              <button className="btn btn-primary" onClick={handleCheckIn} style={{ width: '100%' }}>
                Perform Check-In
              </button>
            </div>
          )}

          {reservation.checkedIn && !reservation.checkedOut && (
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ background: 'rgba(0, 255, 136, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                <strong>Your Digital Key:</strong><br/>
                <span style={{ fontSize: '1.2rem', color: 'var(--success)', wordBreak: 'break-all' }}>
                  {digitalKey || reservation.accessKey}
                </span>
              </div>
              <button className="btn btn-outline" onClick={handleCheckOut} style={{ width: '100%', borderColor: 'var(--danger)', color: 'var(--danger)' }}>
                Perform Check-Out
              </button>
            </div>
          )}

          {invoice && (
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
              <h4 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Final Invoice</h4>
              <p>Room Charges: ${invoice.roomCharges?.toFixed(2) || '0.00'}</p>
              {invoice.additionalServices.map((srv: any, idx: number) => (
                <p key={idx}>{srv.serviceName}: ${srv.price?.toFixed(2) || '0.00'}</p>
              ))}
              <hr style={{ borderColor: 'var(--glass-border)', margin: '1rem 0' }}/>
              <strong style={{ fontSize: '1.2rem' }}>Total Paid: ${invoice.totalAmount?.toFixed(2) || '0.00'}</strong>
            </div>
          )}
        </div>
      </div>

      {!reservation.checkedOut && (
        <div className="glass-panel" style={{ marginTop: '2rem' }}>
          <h3 className="text-gradient">Enhance Your Stay</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Add premium services to your reservation seamlessly.</p>
          <div className="grid-3">
            <div className="glass-panel" style={{ textAlign: 'center' }}>
              <h4>SPA Access</h4>
              <p>$50.00</p>
              <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={() => handleAddService('SPA')}>Add to Bill</button>
            </div>
            <div className="glass-panel" style={{ textAlign: 'center' }}>
              <h4>Breakfast</h4>
              <p>$15.00 / day</p>
              <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={() => handleAddService('BREAKFAST')}>Add to Bill</button>
            </div>
            <div className="glass-panel" style={{ textAlign: 'center' }}>
              <h4>Transport</h4>
              <p>$30.00</p>
              <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={() => handleAddService('TRANSPORT')}>Add to Bill</button>
            </div>
          </div>

          {reservation.services && reservation.services.length > 0 && (
             <div style={{ marginTop: '2rem' }}>
               <h4>Current Services Added:</h4>
               <ul>
                 {reservation.services.map((s: any, i: number) => (
                   <li key={i}>{s.type} - ${s.price}</li>
                 ))}
               </ul>
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReservationDashboard;
