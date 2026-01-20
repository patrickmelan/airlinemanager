const USDollar = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
})

const formatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
})

const originAirport = {
  airport_id: 1,
  name: "John F. Kennedy International Airport",
  city: "New York",
  state: "NY",
  country: "USA",
  icao_code: "KJFK",
  iata_code: "JFK",
  coordinates: { lat: 40.6413, lng: -73.7781 },
  population: 8_336_000, // NYC metro
  is_business_hub: true,
  is_leisure_destination: false,
  is_regional: false,
  landing_fee_per_flight: 1500,
  gate_cost_per_day: 800,
  min_runway_length: 10000,
  total_gates: 128
}

const destAirport = {
  airport_id: 2,
  name: "Los Angeles International Airport",
  city: "Los Angeles",
  state: "CA",
  country: "USA",
  icao_code: "KLAX",
  iata_code: "LAX",
  coordinates: { lat: 33.9416, lng: -118.4085 },
  population: 13_200_000, // LA metro
  is_business_hub: true,
  is_leisure_destination: true,
  is_regional: false,
  landing_fee_per_flight: 1800,
  gate_cost_per_day: 1000,
  min_runway_length: 12000,
  total_gates: 146
}

const aircraft = {
  aircraft_type_id: 1,
  manufacturer: "Boeing",
  model: "737-800",
  length: 129.5,
  width: 117.4,
  max_passengers: 189,
  is_widebody: false,
  max_range_nm: 2935,
  cruise_speed_knots: 450,
  fuel_efficiency: 0.65, // gallons per nautical mile
  max_fuel_gallons: 6875,
  purchase_price: 50_000_000,
  cost_per_flight_hour: 2500,
  min_runway_required: 6000,
  turnaround_time_minutes: 45
}

const aircraftInstance = {
  aircraft_id: 101,
  aircraft_type_id: 1,
  airline_id: 1,
  tail_number: "N12345",
  age_years: 5,
  seats_first: 12,
  seats_business: 30,
  seats_economy: 147
}

const tickets = {
  price_first: 800,
  price_business: 400,
  price_economy: 150
}

const firstRatio = (Math.random() * (1 - .65) + .65)
const businessRatio = (Math.random() * (1 - .7) + .7)
const economyRatio = (Math.random() * (1 - .8) + .8)

console.log(`${formatter.format(firstRatio)} of First Class Tickets sold. ${Math.floor(firstRatio * aircraftInstance.seats_first)}/${aircraftInstance.seats_first} `)
console.log(`${formatter.format(businessRatio)} of Business Class Tickets sold. ${Math.floor(businessRatio * aircraftInstance.seats_business)}/${aircraftInstance.seats_business} `)
console.log(`${formatter.format(economyRatio)} of Economy Class Tickets sold. ${Math.floor(economyRatio * aircraftInstance.seats_economy)}/${aircraftInstance.seats_economy} `)

const firstRevenue = aircraftInstance.seats_first * tickets.price_first
const businessRevenue = aircraftInstance.seats_business * tickets.price_business
const economyRevenue = aircraftInstance.seats_economy * tickets.price_economy
const total = firstRevenue + businessRevenue + economyRevenue

//console.log("Revenue from tickets:", USDollar.format(total))