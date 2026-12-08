export type BookingState = "upcoming" | "past" | "cancelled"

export type SampleBooking = {
  id: string
  reference: string
  origin: string
  destination: string
  date: string
  year: string
  depart: string
  arrive: string
  coach: string
  seat: string
  passengers: string
  travelClass: string
  state: BookingState
}

/**
 * Presentational sample data for the frontend-only passenger preview.
 * Live booking records are not connected yet (Q-021/Q-030), so every row is
 * labelled as a sample in the interface.
 */
export const sampleBookings: SampleBooking[] = [
  {
    id: "booking-1",
    reference: "RG-4K7P-18",
    origin: "Dhaka",
    destination: "Chattogram",
    date: "Sun 13 Dec",
    year: "2026",
    depart: "09:30",
    arrive: "14:10",
    coach: "C-3",
    seat: "42A",
    passengers: "2 passengers",
    travelClass: "AC Seat",
    state: "upcoming",
  },
  {
    id: "booking-2",
    reference: "RG-8B1N-64",
    origin: "Rajshahi",
    destination: "Dhaka",
    date: "Sat 19 Dec",
    year: "2026",
    depart: "07:45",
    arrive: "13:20",
    coach: "B-2",
    seat: "11D",
    passengers: "1 passenger",
    travelClass: "Snigdha",
    state: "upcoming",
  },
  {
    id: "booking-3",
    reference: "RG-9M2T-05",
    origin: "Sylhet",
    destination: "Dhaka",
    date: "Mon 16 Nov",
    year: "2026",
    depart: "16:45",
    arrive: "22:05",
    coach: "B-1",
    seat: "18C",
    passengers: "1 passenger",
    travelClass: "Snigdha",
    state: "past",
  },
  {
    id: "booking-4",
    reference: "RG-2D8Q-71",
    origin: "Khulna",
    destination: "Rajshahi",
    date: "Sat 24 Oct",
    year: "2026",
    depart: "07:15",
    arrive: "12:40",
    coach: "A-2",
    seat: "7B",
    passengers: "1 passenger",
    travelClass: "Shovan",
    state: "past",
  },
]

export const bookingFilters = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
  { id: "cancelled", label: "Cancelled" },
] as const

export type BookingFilter = (typeof bookingFilters)[number]["id"]
