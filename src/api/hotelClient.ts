import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/hotel',
    headers: {
        'Content-Type': 'application/json',
    }
});

export interface Room {
    id: number;
    type: string;
    basePrice: number;
}

export interface ReservationRequest {
    guestName: string;
    guestEmail: string;
    startDate: string;
    endDate: string;
    roomType: string;
}

export interface ServiceRequest {
    serviceType: string;
}

export const getAvailability = (startDate: string, endDate: string) => {
    return api.get<Room[]>(`/disponibilidad?startDate=${startDate}&endDate=${endDate}`);
};

export const createReservation = (data: ReservationRequest) => {
    return api.post('/reservar', data);
};

export const getReservation = (id: number) => {
    return api.get(`/reserva/${id}`);
};

export const addService = (id: number, type: string) => {
    return api.post(`/servicios/${id}`, { serviceType: type });
};

export const checkIn = (id: number) => {
    return api.put(`/checkin/${id}`);
};

export const checkOut = (id: number) => {
    return api.put(`/checkout/${id}`);
};
