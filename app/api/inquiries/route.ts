import { NextResponse } from 'next/server';
import { getDb } from '../../lib/db';
import type { VehicleClass } from '../../lib/fleet-vehicles';

type BookingRequest = {
  pickup: string;
  destination: string;
  date: string;
  time: string;
  serviceType: 'one-way' | 'hourly' | 'boat-hire';
  passengerCount: number;
  vehicleClass: VehicleClass;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  flightNumber: string | null;
  notes: string | null;
  pickupLatitude: number | null;
  pickupLongitude: number | null;
  destinationLatitude: number | null;
  destinationLongitude: number | null;
};

function isServiceType(value: unknown): value is BookingRequest['serviceType'] {
  return value === 'one-way' || value === 'hourly' || value === 'boat-hire';
}

function isVehicleClass(value: unknown): value is BookingRequest['vehicleClass'] {
  return value === 'business-class' || value === 'luxury-suv' || value === 'luxury-van' || value === 'private-boat';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const normalized = value.trim();
  return normalized.length > 0 && normalized.length <= maxLength ? normalized : null;
}

function readCoordinate(value: unknown, min: number, max: number): number | null | undefined {
  if (value === null || value === undefined || value === '') return null;
  const coordinate = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(coordinate) || coordinate < min || coordinate > max) return undefined;
  return coordinate;
}

function validateBooking(value: unknown): BookingRequest | string {
  if (!isRecord(value)) return 'Booking details are required.';
  const pickup = readString(value.pickup, 500);
  const destination = readString(value.destination, 500);
  const date = readString(value.date, 10);
  const time = readString(value.time, 5);
  const customerName = readString(value.customerName, 120);
  const customerEmail = readString(value.customerEmail, 254);
  const customerPhone = readString(value.customerPhone, 40);
  const flightNumber = typeof value.flightNumber === 'string' ? value.flightNumber.trim() : '';
  const notes = typeof value.notes === 'string' ? value.notes.trim() : '';
  const passengerCount = Number(value.passengerCount);
  const serviceType = value.serviceType;
  const vehicleClass = value.vehicleClass;

  if (!pickup || !destination) return 'Enter both a pickup location and a destination.';
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return 'Choose a valid travel date.';
  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return 'Choose a valid travel date.';
  }
  if (!time || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return 'Choose a valid pickup time.';
  if (!customerName) return 'Enter your name.';
  if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) return 'Enter a valid email address.';
  if (!customerPhone || customerPhone.length < 6) return 'Enter a valid phone number.';
  if (!Number.isInteger(passengerCount) || passengerCount < 1 || passengerCount > 8) return 'Choose between 1 and 8 passengers.';
  if (!isServiceType(serviceType)) return 'Choose a valid journey type.';
  if (!isVehicleClass(vehicleClass)) return 'Choose a valid vehicle class.';
  if ((serviceType === 'boat-hire') !== (vehicleClass === 'private-boat')) return 'Choose a vehicle that matches your journey type.';
  if (flightNumber.length > 30) return 'Flight number must be 30 characters or fewer.';
  if (notes.length > 2000) return 'Additional notes must be 2,000 characters or fewer.';

  const pickupLatitude = readCoordinate(value.pickupLatitude, -90, 90);
  const pickupLongitude = readCoordinate(value.pickupLongitude, -180, 180);
  const destinationLatitude = readCoordinate(value.destinationLatitude, -90, 90);
  const destinationLongitude = readCoordinate(value.destinationLongitude, -180, 180);
  if (
    pickupLatitude === undefined || pickupLongitude === undefined ||
    destinationLatitude === undefined || destinationLongitude === undefined
  ) {
    return 'A selected location has invalid map coordinates. Search and select it again.';
  }
  if ((pickupLatitude === null) !== (pickupLongitude === null) || (destinationLatitude === null) !== (destinationLongitude === null)) {
    return 'Location coordinates are incomplete. Search and select the location again.';
  }

  return {
    pickup,
    destination,
    date,
    time,
    customerName,
    customerEmail,
    customerPhone,
    serviceType,
    passengerCount,
    vehicleClass,
    flightNumber: flightNumber || null,
    notes: notes || null,
    pickupLatitude,
    pickupLongitude,
    destinationLatitude,
    destinationLongitude,
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'The booking request must be valid JSON.' }, { status: 400 });
  }

  const booking = validateBooking(body);
  if (typeof booking === 'string') {
    return NextResponse.json({ ok: false, message: booking }, { status: 400 });
  }

  try {
    const sql = getDb();
    const rows = await sql`
      INSERT INTO inquiries (
        pickup, destination, travel_date, pickup_time, service_type,
        pickup_latitude, pickup_longitude, destination_latitude, destination_longitude,
        passenger_count, vehicle_class, customer_name, customer_email, customer_phone,
        flight_number, notes
      )
      VALUES (
        ${booking.pickup}, ${booking.destination}, ${booking.date}, ${booking.time}, ${booking.serviceType},
        ${booking.pickupLatitude}, ${booking.pickupLongitude}, ${booking.destinationLatitude}, ${booking.destinationLongitude},
        ${booking.passengerCount}, ${booking.vehicleClass}, ${booking.customerName}, ${booking.customerEmail}, ${booking.customerPhone},
        ${booking.flightNumber}, ${booking.notes}
      )
      RETURNING id
    `;
    return NextResponse.json({
      ok: true,
      message: 'Inquiry received',
      reference: `PL-${rows[0].id}`,
    });
  } catch (error) {
    console.error('Unable to save booking inquiry', error);
    return NextResponse.json({ ok: false, message: 'Unable to save your request. Please try again shortly.' }, { status: 500 });
  }
}
