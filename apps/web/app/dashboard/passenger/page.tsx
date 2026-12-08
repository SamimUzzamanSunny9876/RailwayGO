import type { Metadata } from "next"

import { PassengerOverview } from "@/components/dashboard/passenger-overview"

export const metadata: Metadata = {
  title: "Passenger overview — RailwayGO",
  description:
    "Your RailwayGO passenger workspace: upcoming journeys, booking references and guest booking lookup.",
}

export default function PassengerDashboardPage() {
  return <PassengerOverview />
}
