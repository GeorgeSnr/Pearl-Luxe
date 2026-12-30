'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Expand, MapPin, ShieldCheck, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { allVehicleOptions, boatVehicleOption, roadVehicleOptions, type VehicleClass } from '../lib/fleet-vehicles';
import LocationAutocomplete, { type GlobalLocation } from './LocationAutocomplete';

type ServiceType = 'one-way' | 'hourly' | 'boat-hire';

type BookingDraft = {
  pickup: string;
  pickupLatitude: number | null;
  pickupLongitude: number | null;
  destination: string;
  destinationLatitude: number | null;
  destinationLongitude: number | null;
  date: string;
  time: string;
  passengerCount: string;
  vehicleClass: VehicleClass;
  serviceType: ServiceType;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  flightNumber: string;
  notes: string;
};

const initialDraft: BookingDraft = {
  pickup: '',
  pickupLatitude: null,
  pickupLongitude: null,
  destination: '',
  destinationLatitude: null,
  destinationLongitude: null,
  date: '',
  time: '',
  passengerCount: '1',
  vehicleClass: 'business-class',
  serviceType: 'one-way',
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  flightNumber: '',
  notes: '',
};

const serviceLabels: Record<ServiceType, string> = {
  'one-way': 'One way',
  hourly: 'By the hour',
  'boat-hire': 'Boat hire',
};

const serviceOptions: { value: ServiceType; label: string }[] = [
  { value: 'one-way', label: serviceLabels['one-way'] },
  { value: 'hourly', label: serviceLabels.hourly },
  { value: 'boat-hire', label: serviceLabels['boat-hire'] },
];

function isServiceType(value: string | null): value is ServiceType {
  return value !== null && Object.prototype.hasOwnProperty.call(serviceLabels, value);
}

function vehicleClassForService(vehicleClass: VehicleClass, serviceType: ServiceType): VehicleClass {
  if (serviceType === 'boat-hire') return boatVehicleOption.value;
  return vehicleClass === boatVehicleOption.value ? roadVehicleOptions[0].value : vehicleClass;
}

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState(initialDraft);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const [expandedVehicleClass, setExpandedVehicleClass] = useState<VehicleClass | null>(null);
  const vehiclePreviewRef = useRef<HTMLDialogElement>(null);
  const availableVehicles = draft.serviceType === 'boat-hire' ? [boatVehicleOption] : roadVehicleOptions;
  const selectedVehicle = allVehicleOptions.find((vehicle) => vehicle.value === draft.vehicleClass);
  const expandedVehicle = allVehicleOptions.find((vehicle) => vehicle.value === expandedVehicleClass);

  useEffect(() => {
    const dialog = vehiclePreviewRef.current;
    if (!dialog) return;

    if (expandedVehicle && !dialog.open) dialog.showModal();
    if (!expandedVehicle && dialog.open) dialog.close();
  }, [expandedVehicle]);

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get('service');
    if (isServiceType(requestedService)) {
      setDraft((current) => ({
        ...current,
        serviceType: requestedService,
        vehicleClass: vehicleClassForService(current.vehicleClass, requestedService),
      }));
    }
  }, []);

  function update<K extends keyof BookingDraft>(field: K, value: BookingDraft[K]) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function updateServiceType(serviceType: ServiceType) {
    setDraft((current) => ({
      ...current,
      serviceType,
      vehicleClass: vehicleClassForService(current.vehicleClass, serviceType),
    }));
  }

  function updateLocation(
    field: 'pickup' | 'destination',
    value: string,
    location?: GlobalLocation,
  ) {
    setDraft((current) => ({
      ...current,
      [field]: value,
      [`${field}Latitude`]: location?.latitude ?? null,
      [`${field}Longitude`]: location?.longitude ?? null,
    }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (step === 1) {
      setStep(2);
      return;
    }

    if (step === 2 || step === 3) {
      setStep(step + 1);
      return;
    }

    if (step !== 4 || loading) return;
    setLoading(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const result = await response.json() as { ok?: boolean; message?: string; reference?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.message || 'Unable to send your request. Please try again.');
      }
      setReference(result.reference || '');
      setStep(5);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to send your request. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (step === 5) {
    return (
      <div className="booking-complete" role="status">
        <span className="booking-complete-icon"><Check size={22} /></span>
        <p className="booking-eyebrow">REQUEST RECEIVED</p>
        <h2>Your journey is in good hands.</h2>
        <p>Our team will confirm availability and follow up using the contact details you provided.</p>
        {reference && <small>Reference {reference}</small>}
        <button type="button" className="booking-text-button" onClick={() => { setDraft(initialDraft); setStep(1); }}>
          Plan another journey
        </button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="booking-heading">
        <div>
          <p className="booking-eyebrow">PEARL LUXE · UGANDA</p>
          <h2>
            {step === 1 && 'Where can we take you?'}
            {step === 2 && 'A few details to confirm.'}
            {step === 3 && 'Choose your vehicle.'}
            {step === 4 && 'Review your journey.'}
          </h2>
        </div>
        {step > 1 && (
          <button
            className="booking-back"
            type="button"
            onClick={() => setStep(step - 1)}
            aria-label={`Back to ${step === 2 ? 'journey details' : step === 3 ? 'contact details' : 'vehicle selection'}`}
          >
            <ArrowLeft size={18} />
          </button>
        )}
      </div>
      <ol className="booking-steps" aria-label="Booking progress">
        <li className={step >= 1 ? 'current' : ''} aria-current={step === 1 ? 'step' : undefined}><span>1</span> Journey</li>
        <li className={step >= 2 ? 'current' : ''} aria-current={step === 2 ? 'step' : undefined}><span>2</span> Contact</li>
        <li className={step >= 3 ? 'current' : ''} aria-current={step === 3 ? 'step' : undefined}><span>3</span> Vehicle</li>
        <li className={step >= 4 ? 'current' : ''} aria-current={step === 4 ? 'step' : undefined}><span>4</span> Review</li>
      </ol>

      {step === 1 ? (
        <>
          <div className="tabs" aria-label="Choose a service">
            {serviceOptions.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={draft.serviceType === value}
                className={draft.serviceType === value ? 'active' : ''}
                onClick={() => updateServiceType(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <LocationAutocomplete
            id="booking-pickup"
            name="pickup"
            label="Pickup location"
            placeholder="Airport, address or city"
            required
            value={draft.pickup}
            onChange={(value, location) => updateLocation('pickup', value, location)}
          />
          <LocationAutocomplete
            id="booking-destination"
            name="destination"
            label="Destination"
            placeholder="Where would you like to go?"
            required
            value={draft.destination}
            onChange={(value, location) => updateLocation('destination', value, location)}
          />
          <div className="booking-fields booking-fields-trip">
            <label>Date<input type="date" required value={draft.date} onChange={(event) => update('date', event.currentTarget.value)} /></label>
            <label>Pickup time<input type="time" required value={draft.time} onChange={(event) => update('time', event.currentTarget.value)} /></label>
          </div>
          <div className="booking-fields booking-fields-trip">
            <label className="booking-passengers">Passengers
              <select value={draft.passengerCount} onChange={(event) => update('passengerCount', event.currentTarget.value)}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'passenger' : 'passengers'}</option>)}
              </select>
            </label>
          </div>
          <button className="submit" type="submit">Continue <ArrowRight size={16} /></button>
          <p className="booking-privacy"><ShieldCheck size={14} /> No payment is taken at this stage.</p>
        </>
      ) : step === 2 ? (
        <>
          <div className="booking-summary">
            <MapPin size={16} />
            <div>
              <strong>{draft.pickup}</strong>
              <span>{draft.destination}</span>
              <small>{serviceLabels[draft.serviceType]} · {draft.date} at {draft.time} · {draft.passengerCount} {draft.passengerCount === '1' ? 'passenger' : 'passengers'}</small>
            </div>
          </div>
          <label>Your name<input autoComplete="name" required value={draft.customerName} onChange={(event) => update('customerName', event.currentTarget.value)} placeholder="Full name" /></label>
          <div className="booking-fields">
            <label>Email<input type="email" autoComplete="email" required value={draft.customerEmail} onChange={(event) => update('customerEmail', event.currentTarget.value)} placeholder="you@example.com" /></label>
            <label>Phone<input type="tel" autoComplete="tel" required value={draft.customerPhone} onChange={(event) => update('customerPhone', event.currentTarget.value)} placeholder="+256…" /></label>
          </div>
          <div className={`booking-optional-fields${draft.serviceType === 'one-way' ? '' : ' single'}`}>
            {draft.serviceType === 'one-way' && (
              <label>Flight number <span className="optional-label">Optional</span>
                <input value={draft.flightNumber} onChange={(event) => update('flightNumber', event.currentTarget.value)} placeholder="For airport pickups" />
              </label>
            )}
            <label>Anything else? <span className="optional-label">Optional</span>
              <textarea rows={2} value={draft.notes} onChange={(event) => update('notes', event.currentTarget.value)} placeholder="Luggage, child seats…" />
            </label>
          </div>
          <button className="submit" type="submit" disabled={loading}>
            Continue to vehicle <ArrowRight size={16} />
          </button>
          <p className="booking-privacy"><ShieldCheck size={14} /> No payment is taken at this stage.</p>
        </>
      ) : step === 3 ? (
        <>
          <div className="booking-vehicle-header">
            <div>
              <p>{draft.serviceType === 'boat-hire' ? 'WATER JOURNEY' : 'ROAD JOURNEY'}</p>
              <span>Choose a preferred vehicle; our team will confirm availability.</span>
            </div>
            <Link href="/fleet">View fleet <ArrowRight size={12} /></Link>
          </div>
          <fieldset className={`booking-vehicle-grid${draft.serviceType === 'boat-hire' ? ' boat' : ''}`}>
            <legend className="sr-only">Choose a vehicle</legend>
            {availableVehicles.map((vehicle) => (
              <article className={`booking-vehicle-option${draft.vehicleClass === vehicle.value ? ' selected' : ''}`} key={vehicle.value}>
                <input
                  className="booking-vehicle-input"
                  id={`vehicle-${vehicle.value}`}
                  type="radio"
                  name="vehicleClass"
                  value={vehicle.value}
                  checked={draft.vehicleClass === vehicle.value}
                  onChange={() => update('vehicleClass', vehicle.value)}
                  required
                />
                <label className="booking-vehicle-content" htmlFor={`vehicle-${vehicle.value}`}>
                  <span className="booking-vehicle-image">
                    <Image src={vehicle.image} alt={vehicle.imageAlt} fill sizes="(max-width: 560px) 100vw, 33vw" unoptimized loading="lazy" />
                  </span>
                  <span className="booking-vehicle-details">
                    <span className="booking-vehicle-title">{vehicle.title}</span>
                    <span className="booking-vehicle-description">{vehicle.description}</span>
                  </span>
                  {draft.vehicleClass === vehicle.value && <span className="booking-vehicle-check"><Check size={14} /></span>}
                </label>
                <button className="booking-vehicle-expand" type="button" onClick={() => setExpandedVehicleClass(vehicle.value)}>
                  <Expand size={13} /> View full screen
                </button>
              </article>
            ))}
          </fieldset>
          <button className="submit" type="submit">Continue to review <ArrowRight size={16} /></button>
          <p className="booking-privacy"><ShieldCheck size={14} /> Choose a preference; our team will confirm availability.</p>
        </>
      ) : (
        <>
          <div className="booking-review">
            <div className="booking-review-section booking-review-journey">
              <p className="booking-eyebrow">JOURNEY</p>
              <div className="booking-review-route">
                <strong>{draft.pickup}</strong>
                <ArrowRight size={14} />
                <strong>{draft.destination}</strong>
              </div>
              <small>{serviceLabels[draft.serviceType]} · {draft.date} at {draft.time} · {draft.passengerCount} {draft.passengerCount === '1' ? 'passenger' : 'passengers'}</small>
            </div>
            <div className="booking-review-section">
              <p className="booking-eyebrow">CONTACT</p>
              <strong>{draft.customerName}</strong>
              <span>{draft.customerEmail}</span>
              <span>{draft.customerPhone}</span>
              {draft.flightNumber && <small>Flight {draft.flightNumber}</small>}
              {draft.notes && <small>{draft.notes}</small>}
            </div>
            <div className="booking-review-section">
              <p className="booking-eyebrow">VEHICLE</p>
              {selectedVehicle && (
                <div className="booking-review-vehicle">
                  <span className="booking-review-vehicle-image">
                    <Image src={selectedVehicle.image} alt={selectedVehicle.imageAlt} fill sizes="72px" unoptimized loading="lazy" />
                  </span>
                  <span>
                    <strong>{selectedVehicle.title}</strong>
                    <small>{selectedVehicle.shortDescription}</small>
                  </span>
                </div>
              )}
            </div>
          </div>
          <button className="submit" type="submit" disabled={loading}>
            {loading ? 'Sending request…' : 'Confirm and request this journey'} <ArrowRight size={16} />
          </button>
          <p className="booking-privacy"><ShieldCheck size={14} /> Our team will confirm availability before your journey.</p>
        </>
      )}
      <dialog
        ref={vehiclePreviewRef}
        className="vehicle-preview-dialog"
        onClose={() => setExpandedVehicleClass(null)}
        aria-labelledby="vehicle-preview-title"
      >
        {expandedVehicle && (
          <>
            <div className="vehicle-preview-image">
              <Image src={expandedVehicle.image} alt={expandedVehicle.imageAlt} fill sizes="100vw" unoptimized />
            </div>
            <button className="vehicle-preview-close" type="button" aria-label="Close full-screen vehicle preview" onClick={() => vehiclePreviewRef.current?.close()}>
              <X size={22} />
            </button>
            <div className="vehicle-preview-details">
              <p className="booking-eyebrow">{expandedVehicle.label}</p>
              <h2 id="vehicle-preview-title">{expandedVehicle.title}</h2>
              <p>{expandedVehicle.description}</p>
              <button
                type="button"
                className="submit"
                onClick={() => {
                  update('vehicleClass', expandedVehicle.value);
                  vehiclePreviewRef.current?.close();
                }}
              >
                Choose this vehicle <Check size={16} />
              </button>
            </div>
          </>
        )}
      </dialog>
      {error && <small className="booking-error" role="alert">{error}</small>}
    </form>
  );
}
