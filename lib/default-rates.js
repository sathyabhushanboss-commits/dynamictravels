// Seed data — only used the FIRST time the site runs, to seed the rates
// table in Neon (Postgres). After that, everything here is fully editable
// from /admin/rates and lives in the database instead.

export const DEFAULT_SETTINGS = {
  gstRate: 0.05,
};

export const DEFAULT_VEHICLES = {
  sedan: {
    label: "Sedan",
    local: {
      packages: [
        {
          km: 40,
          hrs: 4,
          price: 1500
        },
        {
          km: 80,
          hrs: 8,
          price: 2500
        },
        {
          km: 120,
          hrs: 12,
          price: 3600
        }
      ],
      extraHrRate: 200,
      extraKmRate: 20
    },
    seats: 4,
    oneWay: {
      da: 400,
      minKm: 150,
      ratePerKm: 17
    },
    airport: {
      flat: 2200,
      minKm: 0
    },
    subLabel: "Swift Dzire, Etios, Nissan Sunny or equivalent",
    tripTypes: [
      "airport",
      "local",
      "outstation",
      "oneway"
    ],
    outstation: {
      da: 400,
      ratePerKm: 13,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  tt_ac: {
    label: "Tempo Traveller 12 Seater — AC",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 5600
        }
      ],
      extraHrRate: 300,
      extraKmRate: 30
    },
    seats: 12,
    airport: {
      flat: 9000,
      minKm: 0
    },
    subLabel: "12 seater, AC",
    tripTypes: [
      "airport",
      "local",
      "outstation"
    ],
    outstation: {
      da: 500,
      ratePerKm: 25,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  crysta: {
    label: "Innova Crysta",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 4000
        },
        {
          km: 120,
          hrs: 12,
          price: 6000
        }
      ],
      extraHrRate: 300,
      extraKmRate: 30
    },
    seats: 7,
    oneWay: {
      da: 400,
      minKm: 150,
      ratePerKm: 30
    },
    airport: {
      flat: 3000,
      minKm: 0
    },
    subLabel: "Premium 7-seater",
    tripTypes: [
      "airport",
      "local",
      "outstation",
      "oneway"
    ],
    outstation: {
      da: 500,
      ratePerKm: 22,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  bus_50_ac: {
    label: "Bus 50 Seater — AC",
    seats: 50,
    subLabel: "Group travel",
    tripTypes: [
      "airport",
      "local",
      "outstation",
      "oneway",
      "group"
    ],
    enquiryOnly: true
  },
  tt_non_ac: {
    label: "Tempo Traveller 12 Seater — Non AC",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 4900
        }
      ],
      extraHrRate: 300,
      extraKmRate: 30
    },
    seats: 12,
    airport: {
      flat: 8600,
      minKm: 0
    },
    subLabel: "12 seater, Non AC",
    tripTypes: [
      "airport",
      "local",
      "outstation"
    ],
    outstation: {
      da: 500,
      ratePerKm: 22,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  bus_50_non_ac: {
    label: "Bus 50 Seater — Non AC",
    seats: 50,
    subLabel: "Group travel",
    tripTypes: [
      "airport",
      "local",
      "outstation",
      "oneway",
      "group"
    ],
    enquiryOnly: true
  },
  mini_bus_21_ac: {
    label: "Mini Bus 21 Seater — AC",
    seats: 21,
    subLabel: "Group travel",
    tripTypes: [
      "airport",
      "local",
      "outstation",
      "oneway",
      "group"
    ],
    enquiryOnly: true
  },
  urbania_luxury: {
    label: "Force Urbania Luxury",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 9500
        },
        {
          km: 120,
          hrs: 12,
          price: 13500
        }
      ],
      extraHrRate: 500,
      extraKmRate: 45
    },
    seats: 10,
    airport: {
      flat: 9000,
      minKm: 0
    },
    subLabel: "Premium lounge interiors, 10 seater",
    tripTypes: [
      "airport",
      "local",
      "outstation"
    ],
    outstation: {
      da: 700,
      ratePerKm: 42,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  urbania_9_seater: {
    label: "Force Urbania 9 Seater",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 6800
        },
        {
          km: 120,
          hrs: 12,
          price: 9500
        }
      ],
      extraHrRate: 400,
      extraKmRate: 36
    },
    seats: 9,
    airport: {
      flat: 9000,
      minKm: 0
    },
    subLabel: "Luxury van, AC, pushback seats",
    tripTypes: [
      "airport",
      "local",
      "outstation"
    ],
    outstation: {
      da: 600,
      ratePerKm: 30,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  urbania_12_seater: {
    label: "Force Urbania 12 Seater",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 7500
        },
        {
          km: 120,
          hrs: 12,
          price: 10500
        }
      ],
      extraHrRate: 400,
      extraKmRate: 38
    },
    seats: 12,
    airport: {
      flat: 9000,
      minKm: 0
    },
    subLabel: "Luxury van, AC, pushback seats",
    tripTypes: [
      "airport",
      "local",
      "outstation"
    ],
    outstation: {
      da: 600,
      ratePerKm: 32,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  urbania_16_seater: {
    label: "Force Urbania 16 Seater",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 8200
        },
        {
          km: 120,
          hrs: 12,
          price: 11500
        }
      ],
      extraHrRate: 450,
      extraKmRate: 40
    },
    seats: 16,
    airport: {
      flat: 9000,
      minKm: 0
    },
    subLabel: "Luxury van, AC, pushback seats",
    tripTypes: [
      "airport",
      "local",
      "outstation"
    ],
    outstation: {
      da: 600,
      ratePerKm: 35,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  urbania_17_seater: {
    label: "Force Urbania 17 Seater",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 8500
        },
        {
          km: 120,
          hrs: 12,
          price: 12000
        }
      ],
      extraHrRate: 450,
      extraKmRate: 40
    },
    seats: 17,
    airport: {
      flat: 9000,
      minKm: 0
    },
    subLabel: "Luxury van, AC, pushback seats",
    tripTypes: [
      "airport",
      "local",
      "outstation"
    ],
    outstation: {
      da: 600,
      ratePerKm: 36,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  mini_bus_21_non_ac: {
    label: "Mini Bus 21 Seater — Non AC",
    seats: 21,
    subLabel: "Group travel",
    tripTypes: [
      "airport",
      "local",
      "outstation",
      "oneway",
      "group"
    ],
    enquiryOnly: true
  },
  innova_hycross_hybrid: {
    label: "Innova Hycross Hybrid",
    local: {
      packages: [
        {
          km: 80,
          hrs: 8,
          price: 4300
        },
        {
          km: 120,
          hrs: 12,
          price: 6400
        }
      ],
      extraHrRate: 320,
      extraKmRate: 32
    },
    seats: 7,
    oneWay: {
      da: 400,
      minKm: 150,
      ratePerKm: 32
    },
    airport: {
      flat: 3500,
      minKm: 0
    },
    subLabel: "Premium hybrid 7-seater",
    tripTypes: [
      "airport",
      "local",
      "outstation",
      "oneway"
    ],
    outstation: {
      da: 500,
      ratePerKm: 24,
      minKmPerDay: 300
    },
    enquiryOnly: false
  },
  fortuner: {
    label: "Toyota Fortuner",
    subLabel: "Premium full-size SUV",
    seats: 7,
    tripTypes: [
      "airport"
    ],
    enquiryOnly: false,
    airport: {
      flat: 5500,
      minKm: 0
    }
  },
  toyota_commuter: {
    label: "Toyota Commuter",
    subLabel: "13 seater, AC — Toyota HiAce",
    seats: 13,
    tripTypes: ["airport"],
    enquiryOnly: false,
    airport: { flat: 11000, minKm: 0 },
  },
};
