// Bengaluru areas we serve, grouped for /areas-we-serve. Only areas already
// named on the site (footer list). North Bengaluru first, where the office
// is (Hebbal Kempapura).

export const AREA_GROUPS = [
  {
    id: 'north',
    name: 'North Bengaluru',
    note: 'Closest to our office in Hebbal Kempapura and to Kempegowda International Airport.',
    areas: ['Hebbal', 'Kempapura', 'Jakkur', 'Yelahanka', 'Manyata Tech Park', 'Yelahanka New Town', 'Thanisandra', 'Nagawara', 'Sahakar Nagar', 'Vidyaranyapura', 'Doddaballapur Road'],
  },
  {
    id: 'north-east',
    name: 'North-East Bengaluru',
    areas: ['HBR Layout', 'HRBR Layout', 'Kalyan Nagar', 'Kammanahalli', 'Banaswadi', 'Horamavu', 'Ramamurthy Nagar', 'Kasturi Nagar', 'Lingarajapuram', 'KR Puram'],
  },
  {
    id: 'central',
    name: 'Central Bengaluru',
    areas: ['Frazer Town', 'Shivajinagar', 'Vasanth Nagar', 'Cunningham Road', 'Sadashivanagar', 'Richmond Town', 'Langford Town', 'Shantinagar', 'Wilson Garden', 'Adugodi', 'Domlur', 'Indiranagar', 'HAL', 'CV Raman Nagar'],
  },
  {
    id: 'west',
    name: 'West & North-West Bengaluru',
    areas: ['Malleshwaram', 'Rajajinagar', 'Basaveshwaranagar', 'Vijayanagar', 'Nagarbhavi', 'Kamakshipalya', 'Peenya', 'Yeshwanthpur', 'Tumkur Road', 'Dasarahalli', 'Kengeri', 'Rajarajeshwari Nagar'],
  },
  {
    id: 'east',
    name: 'East Bengaluru',
    areas: ['Whitefield', 'ITPL', 'Kadugodi', 'Hoodi', 'Mahadevapura', 'Doddanekkundi', 'Brookefield', 'Marathahalli', 'Kaggadasapura', 'Devasandra', 'Varthur', 'Gunjur', 'Panathur', 'Bellandur', 'Sarjapur Road'],
  },
  {
    id: 'south',
    name: 'South Bengaluru',
    areas: ['Jayanagar', 'JP Nagar', 'JP Nagar Phase 6', 'JP Nagar Phase 7', 'J P Nagar Phase 8', 'BTM Layout', 'Banashankari', 'Uttarahalli', 'Kumaraswamy Layout', 'Padmanabhanagar', 'Girinagar', 'Chikkalsandra', 'Konanakunte', 'Yelachenahalli', 'Kanakapura Road', 'Doddakallasandra', 'Gottigere', 'Hulimavu', 'Arekere', 'Bannerghatta Road', 'Akshayanagar', 'Begur'],
  },
  {
    id: 'south-east',
    name: 'South-East Bengaluru',
    areas: ['Koramangala', 'Ejipura', 'Agaram', 'HSR Layout', 'HSR Sector 1', 'HSR Sector 2', 'HSR Sector 4', 'HSR Sector 6', 'Bommanahalli', 'Electronic City', 'Hosur Road', 'Bommasandra', 'Singasandra', 'Anepalya', 'Kalabyraveshwara Nagar'],
  },
];

export const ALL_AREAS = AREA_GROUPS.flatMap((g) => g.areas);
