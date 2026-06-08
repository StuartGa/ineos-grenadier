export type MapPin = {
  id: string;
  label: string;
  top: string;
  left: string;
};

export type Dealership = {
  id: string;
  city: string;
  name: string;
  address: string[];
  phone: string;
  image: string;
};

export const mapPins: MapPin[] = [
  { id: "cdmx", label: "CDMX", top: "68%", left: "52%" },
  { id: "monterrey", label: "Monterrey", top: "38%", left: "55%" },
  { id: "guadalajara", label: "Guadalajara", top: "65%", left: "42%" },
  { id: "cancun", label: "Cancún", top: "70%", left: "85%" },
];

export const dealerships: Dealership[] = [
  {
    id: "polanco",
    city: "CDMX",
    name: "Polanco",
    address: [
      "Av. Ejército Nacional 453,",
      "Miguel Hidalgo, 11520,",
      "Ciudad de México, CDMX",
    ],
    phone: "55 5280 0930",
    image: "/images/location-polanco.jpg",
  },
  {
    id: "valle-oriente",
    city: "Monterrey",
    name: "Valle Oriente",
    address: [
      "Av. Lázaro Cárdenas 3000,",
      "Valle Oriente, 66269,",
      "San Pedro Garza García, N.L.",
    ],
    phone: "81 4160 1530",
    image: "/images/location-monterrey.jpg",
  },
  {
    id: "puerta-hierro",
    city: "Guadalajara",
    name: "Puerta de Hierro",
    address: [
      "Av. Universidad 1000,",
      "Puerta de Hierro, 45116,",
      "Zapopan, Jal.",
    ],
    phone: "33 3800 2424",
    image: "/images/location-guadalajara.jpg",
  },
  {
    id: "cancun",
    city: "Cancún",
    name: "Zona Hotelera",
    address: [
      "Blvd. Kukulcán Km 12.5,",
      "Zona Hotelera, 77500,",
      "Cancún, Q.R.",
    ],
    phone: "998 680 2020",
    image: "/images/location-cancun.jpg",
  },
];
