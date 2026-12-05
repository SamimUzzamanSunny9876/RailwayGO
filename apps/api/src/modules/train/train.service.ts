import type { ITrain } from "./train.model.ts";



const loadAllTrains = async() :Promise<ITrain[]> =>{
    
    return fakeTrains

}

export default {
    loadAllTrains
}

const fakeTrains : ITrain[] = [
  {
    "trainKey": "train-701",
    "trainNumber": "701",
    "trainName": "Padma Express",
    "operatorName": "Bangladesh Railway",
    "routeSummary": {
      "origin": "Dhaka",
      "destination": "Rajshahi"
    },
    "classConfig": [
      {
        "className": "AC",
        "coachCount": 2
      },
      {
        "className": "Shovon",
        "coachCount": 5
      }
    ],
    "scheduleSummary": {
      "departureTime": "22:45",
      "arrivalTime": "04:30"
    },
    "status": "active",
    "source": {
      "sourceType": "manual",
      "sourceRef": "seed-data-001",
      "isOfficial": false
    },
    "createdAt": "2026-12-05T10:00:00.000Z",
    "updatedAt": "2026-12-05T10:00:00.000Z"
  },
  {
    "trainKey": "train-702",
    "trainNumber": "702",
    "trainName": "Meghna Express",
    "operatorName": "Bangladesh Railway",
    "routeSummary": {
      "origin": "Dhaka",
      "destination": "Chittagong"
    },
    "classConfig": [
      {
        "className": "AC",
        "coachCount": 3
      },
      {
        "className": "Shovon",
        "coachCount": 6
      }
    ],
    "scheduleSummary": {
      "departureTime": "08:00",
      "arrivalTime": "14:30"
    },
    "status": "active",
    "source": {
      "sourceType": "manual",
      "sourceRef": "seed-data-002",
      "isOfficial": false
    },
    "createdAt": "2026-12-05T10:00:00.000Z",
    "updatedAt": "2026-12-05T10:00:00.000Z"
  },
  {
    "trainKey": "train-703",
    "trainNumber": "703",
    "trainName": "Karnaphuli Express",
    "operatorName": "Bangladesh Railway",
    "routeSummary": {
      "origin": "Dhaka",
      "destination": "Sylhet"
    },
    "classConfig": [
      {
        "className": "AC",
        "coachCount": 2
      },
      {
        "className": "Shovon",
        "coachCount": 4
      }
    ],
    "scheduleSummary": {
      "departureTime": "07:30",
      "arrivalTime": "13:00"
    },
    "status": "inactive",
    "source": {
      "sourceType": "manual",
      "sourceRef": "seed-data-003",
      "isOfficial": false
    },
    "createdAt": "2026-12-05T10:00:00.000Z",
    "updatedAt": "2026-12-05T10:00:00.000Z"
  }
]