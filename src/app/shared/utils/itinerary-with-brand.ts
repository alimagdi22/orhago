import { BaggageAllowanceDetail, Brand, IAirItinerary, IBaggageInformation, IFlightDTO } from 'rp-travel-ui';

/** baggage taken from a fare brand; cabinBaggage is '' when the brand includes no cabin bag */
export type BrandBaggage = IBaggageInformation & { cabinBaggage?: string };

const CABIN_CLASSES = ['Economy', 'Premium Economy', 'Business', 'First'];

/** The same flight with everything the chosen fare brand decides: price, baggage, cabin, refund and penalties. */
export function itineraryWithBrand(itinerary: IAirItinerary, brand: Brand): IAirItinerary {
  const { isRefundable } = brand as Brand & { isRefundable?: boolean };
  const passengers = brand.passengerFareBreakDowns;

  return {
    ...itinerary,
    itinTotalFare: brand.itinTotalFare || itinerary.itinTotalFare,
    isRefundable: isRefundable ?? itinerary.isRefundable,
    cabinClass: knownCabin(brand.cabinClasse) || itinerary.cabinClass,
    passengerFareBreakDownDTOs: passengers?.length
      ? (passengers as unknown as IAirItinerary['passengerFareBreakDownDTOs'])
      : itinerary.passengerFareBreakDownDTOs,
    baggageInformation: brandBaggage(itinerary, brand),
  };
}

/** one entry per flight segment, in journey order */
function brandBaggage(itinerary: IAirItinerary, brand: Brand): IBaggageInformation[] {
  const original = itinerary.baggageInformation || [];
  const detailsFor = (...paxTypes: string[]) =>
    brand.baggageAllowances?.find((allowance) => paxTypes.includes(allowance.paxType))?.baggageAllowanceDetails || [];

  const adult = detailsFor('ADT');
  if (!adult.length) return original;
  const child = detailsFor('CNN', 'CHD');
  const infant = detailsFor('INF');

  return itinerary.allJourney.flights
    .flatMap((leg) => leg.flightDTO.map((segment) => ({ segment, routes: segmentRoutes(segment, leg.flightDTO) })))
    .map(({ segment, routes }, index): BrandBaggage => {
      const source = original[index] || original[0];
      return {
        ...source,
        airlineName: source?.airlineName ?? segment.flightAirline?.airlineName,
        baggage: allowance(adult, routes, false) || '0 Kilograms',
        // a brand that doesn't list children or infants keeps the flight's own allowance for them
        childBaggage: child.length ? allowance(child, routes, false) || '0 Kilograms' : source?.childBaggage ?? null,
        infantBaggage: infant.length ? allowance(infant, routes, false) || '0 Kilograms' : source?.infantBaggage ?? null,
        cabinBaggage: allowance(adult, routes, true),
      };
    });
}

/** the brand may name the single segment or the whole leg, by airport or by city code */
function segmentRoutes(segment: IFlightDTO, leg: IFlightDTO[]): string[] {
  const route = (from: IFlightDTO, to: IFlightDTO) => [
    `${from.departureTerminalAirport.airportCode}-${to.arrivalTerminalAirport.airportCode}`,
    `${from.departureTerminalAirport.cityCode}-${to.arrivalTerminalAirport.cityCode}`,
  ];
  return [...route(segment, segment), ...route(leg[0], leg[leg.length - 1])];
}

/** in the wording the flight itself uses ("30 Kilograms", "2 Pieces"); '' when nothing is included */
function allowance(details: BaggageAllowanceDetail[], routes: string[], cabin: boolean): string {
  const bags = details.filter((detail) => (detail.baggage === 'CarryOn') === cabin);
  const match = routes.map((route) => bags.find((bag) => bag.flightRoute === route)).find(Boolean) || bags[0];
  if (!match?.baggageAllowanceInfo) return '';

  const info = match.baggageAllowanceInfo as typeof match.baggageAllowanceInfo & {
    numberOfPeices?: string | number | null;
  };
  const size = parseInt(info.size, 10) || 0;
  const pieces = Number(info.numberOfPeices) || 0;
  const unit = String(info.unit || '').toLowerCase();

  if (/^(kg|kgs|kilograms?)$/.test(unit) && size && pieces <= 1) return `${size} Kilograms`;
  if (/^(pc|pcs|pieces?)$/.test(unit) || pieces) {
    const count = pieces || size;
    return count ? `${count} ${count === 1 ? 'Piece' : 'Pieces'}` : '';
  }
  return size ? `${size} ${info.unit || ''}`.trim() : '';
}

function knownCabin(name: string | null | undefined): string {
  const plain = (value: string) => value.replace(/[\s_-]/g, '').toLowerCase();
  return CABIN_CLASSES.find((cabin) => plain(cabin) === plain(name || '')) || '';
}
