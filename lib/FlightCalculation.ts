const FUEL_PRICE_PER_GALLON = 3.50; // dollars

const USDollar = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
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

// Distance
function CalculateDistance() {
    // arr2 - origin1
    const R = 3440.1034 // Nautical Miles (nm)
    const dlon = (destAirport.coordinates.lng - originAirport.coordinates.lng) * Math.PI / 180
    console.log("dlon =",dlon)
    const dlat = (destAirport.coordinates.lat - originAirport.coordinates.lat) * Math.PI / 180
    console.log("dlat =",dlat)

    const lat1rad = originAirport.coordinates.lat * Math.PI / 180
    console.log("lat1rad =",lat1rad)
    const lat2rad = destAirport.coordinates.lat * Math.PI / 180
    console.log("lat2rad =",lat2rad)

    console.log("Math.pow(Math.sin(dlat / 2), 2) =", Math.pow(Math.sin(dlat / 2), 2))
    console.log("Math.cos(lat1rad) =", Math.cos(lat1rad))
    console.log("Math.cos(lat2rad) =", Math.cos(lat2rad))
    console.log("Math.pow(Math.sin(dlon), 2)", Math.pow(Math.sin(dlon), 2))

    const a = Math.pow(Math.sin(dlat / 2), 2) + Math.cos(lat1rad) * Math.cos(lat2rad) * Math.pow(Math.sin(dlon / 2), 2)
    console.log("a =",a)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    console.log("c =",c)

    const d = (R * c) 

    console.log(`Distance between ${originAirport.iata_code} and ${destAirport.iata_code}:`, d, "nautical miles")
    return d
}

function CalculateTime() {
    const distance = CalculateDistance()
    const speed = aircraft.cruise_speed_knots * 0.73

    const totalMinutes = (distance / speed) * 60
    const hrs = Math.floor(totalMinutes / 60)
    const min = Math.round(totalMinutes % 60)
    console.log(`Flight time between ${originAirport.iata_code} and ${destAirport.iata_code} is ${hrs}hr ${min}min`)
    return Math.ceil(totalMinutes / 60)
}

function CalculateCost() {
    // check in future if gallons needed is more than aircraft can hold
    const distance = CalculateDistance()
    const totalGallons = aircraft.fuel_efficiency * distance
    console.log(`Gallons: ${totalGallons}`)
    const fuelCost = totalGallons * FUEL_PRICE_PER_GALLON // GOES IN EQUATION
    console.log(`For ${distance.toFixed(2)}nm, it will cost ${USDollar.format(fuelCost)}`)

    const airportFees = destAirport.landing_fee_per_flight // GOES IN EQUATION
    const operatingFees = CalculateTime() * (aircraft.cost_per_flight_hour + aircraft.turnaround_time_minutes / 60) // EQUATION
    const totalCost = fuelCost + airportFees + operatingFees

    console.log(`Cost to fly from ${originAirport.iata_code} to ${destAirport.iata_code}:`, USDollar.format(totalCost))
    return totalCost
  }

//CalculateCost()

export { CalculateCost, CalculateTime, CalculateDistance }