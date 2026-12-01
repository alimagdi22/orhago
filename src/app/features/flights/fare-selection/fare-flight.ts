import { IAirItinerary } from 'rp-travel-ui';


export interface FareFlightView {
  airlineName: string;
  airlineCode: string;
  flightNo: string;
  departAt: string;
  departCode: string;
  arriveAt: string;
  arriveCode: string;
  elapsedMinutes: number;
  stops: number;
}

export function fareFlightStorageKey(
  sid: string,
  sequenceNum: string | number,
  providerKey: string,
  pcc: string,
): string {
  return `fareFlight:${sid}${sequenceNum}${providerKey}${pcc}`;
}

export function fareFlightFromItinerary(itinerary: IAirItinerary | null | undefined): FareFlightView | null {
  const flight = itinerary?.allJourney?.flights?.[0];
  const segments = flight?.flightDTO;
  const first = segments?.[0];
  const last = segments?.[segments.length - 1];
  if (!flight || !first || !last) {
    return null;
  }

  const code = flight.flightAirline?.airlineCode || '';

  return {
    airlineName: flight.flightAirline?.airlineName || code,
    airlineCode: code.slice(0, 2).toUpperCase(),
    flightNo: allFlightNumbers(itinerary!, code),
    departAt: first.departureDate,
    departCode: first.departureTerminalAirport?.airportCode || '',
    arriveAt: last.arrivalDate,
    arriveCode: last.arrivalTerminalAirport?.airportCode || '',
    elapsedMinutes: Number(flight.elapsedTime) || 0,
    stops: Number(flight.stopsNum) || 0,
  };
}

/**
 * Flight numbers of every segment of every leg (outbound, return, multi-city, incl. stops),
 * e.g. "EK 930 - 857 - 858 - 929". The airline code is repeated only when it changes.
 */
function allFlightNumbers(itinerary: IAirItinerary, fallbackCode: string): string {
  const parts: string[] = [];
  let previousCode = '';

  for (const leg of itinerary.allJourney?.flights || []) {
    for (const segment of leg?.flightDTO || []) {
      const code = (segment?.flightAirline?.airlineCode || leg?.flightAirline?.airlineCode || fallbackCode || '').trim();
      const raw = String(segment?.flightInfo?.flightNumber || '').trim();
      if (!raw) {
        continue;
      }
      const bare = code && raw.toUpperCase().startsWith(code.toUpperCase()) ? raw.slice(code.length).trim() : raw;
      parts.push(code && code !== previousCode ? `${code} ${bare}` : bare);
      previousCode = code;
    }
  }

  return parts.join(' - ');
}
