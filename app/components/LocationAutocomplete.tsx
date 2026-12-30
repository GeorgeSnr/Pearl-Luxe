'use client';

import { useEffect, useId, useRef, useState } from 'react';

export type GlobalLocation = {
  label: string;
  latitude: number;
  longitude: number;
};

type LocationAutocompleteProps = {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  value: string;
  required?: boolean;
  onChange: (value: string, location?: GlobalLocation) => void;
};

type LocationResponse = {
  locations: GlobalLocation[];
};

export default function LocationAutocomplete({
  id,
  label,
  name,
  placeholder,
  value,
  required = false,
  onChange,
}: LocationAutocompleteProps) {
  const listId = useId();
  const selectedLabel = useRef('');
  const [locations, setLocations] = useState<GlobalLocation[]>([]);
  const [loading, setLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const query = value.trim();
    if (query === selectedLabel.current) {
      setLocations([]);
      setOpen(false);
      setLoading(false);
      return;
    }
    if (query.length < 3) {
      setLocations([]);
      setLookupError('');
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      setLookupError('');
      try {
        const response = await fetch(`/api/locations?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const result = await response.json() as LocationResponse & { error?: string };
        if (!response.ok) throw new Error(result.error || 'Location search is temporarily unavailable.');
        setLocations(result.locations);
        setOpen(true);
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setLocations([]);
        setLookupError('Location search is temporarily unavailable. You can enter the address manually.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 350);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [value]);

  function chooseLocation(location: GlobalLocation) {
    selectedLabel.current = location.label;
    onChange(location.label, location);
    setLocations([]);
    setOpen(false);
  }

  return (
    <div className="location-autocomplete">
      <label htmlFor={id}>{label}
        <input
          id={id}
          name={name}
          value={value}
          required={required}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && locations.length > 0}
          aria-controls={listId}
          onChange={(event) => {
            selectedLabel.current = '';
            onChange(event.currentTarget.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false);
            if (event.key === 'Enter' && open && locations[0]) {
              event.preventDefault();
              chooseLocation(locations[0]);
            }
          }}
        />
      </label>
      {loading && <span className="location-feedback">Searching worldwide locations…</span>}
      {lookupError && <span className="location-feedback location-error" role="status">{lookupError}</span>}
      {open && locations.length > 0 && (
        <div className="location-suggestions" id={listId} role="listbox" aria-label={`${label} suggestions`}>
          {locations.map((location) => (
            <button
              type="button"
              role="option"
              aria-selected="false"
              key={`${location.label}-${location.latitude}-${location.longitude}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => chooseLocation(location)}
            >
              <span className="location-pin" aria-hidden="true">⌖</span>
              <span>{location.label}</span>
            </button>
          ))}
          <small>Location data © OpenStreetMap contributors</small>
        </div>
      )}
    </div>
  );
}
