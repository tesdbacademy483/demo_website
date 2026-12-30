// One entry per demo. The main site (street, catalogue, filters, demo switcher) is drawn from this list.
export const industries = [
  { slug: 'hotel', name: 'Hotel and resort', brand: 'Nila Bay Resort', group: 'Hospitality', font: 'Marcellus', bg: '#2b1230', ink: '#ffe3d1', does: ['Check dates and price a stay', 'Compare rooms', 'Request a booking'] },
  { slug: 'school', name: 'School', brand: 'Marigold School', group: 'Education', font: '"Baloo 2"', bg: '#ffc928', ink: '#1c2f6b', does: ['Look up fees by class', 'Browse the school calendar', 'Apply for admission'] },
  { slug: 'college', name: 'College and university', brand: 'Aravalli College', group: 'Education', font: '"Libre Caslon Text"', bg: '#7a1626', ink: '#ffffff', does: ['Find a course', 'Shortlist and compare', 'Apply online'] },
  { slug: 'industrial', name: 'Industrial and manufacturing', brand: 'Ferrocast Engineering', group: 'Business', font: '"Barlow Condensed"', bg: '#c9ccca', ink: '#141414', does: ['Search a product catalogue', 'Build a parts list', 'Ask for a quotation'] },
  { slug: 'it-company', name: 'IT and software company', brand: 'Stackwell', group: 'Business', font: 'Sora', bg: '#1b1464', ink: '#ffffff', does: ['Explore a system diagram', 'Estimate a project', 'Send a project brief'] },
  { slug: 'healthcare', name: 'Hospital and healthcare', brand: 'Sanjeevan Hospital', group: 'Health and fitness', font: 'Mukta', bg: '#d9f3ee', ink: '#0b4a48', does: ['Find a doctor', 'Pick a free time slot', 'Book an appointment'] },
  { slug: 'real-estate', name: 'Real estate', brand: 'Brickline Homes', group: 'Property', font: 'Gloock', bg: '#f3b7a4', ink: '#4a130c', does: ['Filter homes by price and size', 'Calculate the EMI', 'Arrange a site visit'] },
  { slug: 'ecommerce', name: 'Online store', brand: 'Thread Theory', group: 'Retail', font: 'Syne', bg: '#ff8fc4', ink: '#111111', does: ['Browse and filter products', 'Fill a cart with sizes', 'Go through checkout'] },
  { slug: 'restaurant', name: 'Restaurant and cafe', brand: 'Tamarind Table', group: 'Hospitality', font: '"Rozha One"', bg: '#6d1f1a', ink: '#ffd98a', does: ['Filter the menu', 'Build a takeaway order', 'Reserve a table'] },
  { slug: 'fitness', name: 'Gym and fitness', brand: 'Ironyard', group: 'Health and fitness', font: 'Anton', bg: '#e3150f', ink: '#ffffff', does: ['Book a class', 'Compare memberships', 'Meet the trainers'] },
  { slug: 'automobile', name: 'Automobile', brand: 'Meridian Motors', group: 'Retail', font: 'Saira', bg: '#b9c3c9', ink: '#101417', does: ['Choose a car and colour', 'See the monthly payment', 'Book a test drive or service'] },
  { slug: 'travel', name: 'Travel and tourism', brand: 'Monsoon Trails', group: 'Hospitality', font: '"Bowlby One"', bg: '#0f6b6f', ink: '#fff1b8', does: ['Filter tours by season', 'Read the day plan', 'Price a group trip'] },
  { slug: 'construction', name: 'Construction', brand: 'Plinth Buildcon', group: 'Property', font: '"Chakra Petch"', bg: '#12449c', ink: '#ffffff', does: ['Watch a building go up', 'Estimate building cost', 'Request a site survey'] },
  { slug: 'finance', name: 'Finance and consultancy', brand: 'Anchor Ledger', group: 'Business', font: 'Newsreader', bg: '#fff3a1', ink: '#15306b', does: ['Project monthly savings', 'Compare loan payments', 'Book a consultation'] },
  { slug: 'digital-agency', name: 'Digital marketing agency', brand: 'Loud Mango', group: 'Business', font: '"Dela Gothic One"', bg: '#ff9a1f', ink: '#5b0b4a', does: ['Filter the work', 'Assemble a campaign', 'Send a brief'] },
]

export const groups = ['All', 'Hospitality', 'Education', 'Business', 'Health and fitness', 'Property', 'Retail']

// Every type of business you can offer a website to, with the closest demo to show first.
export const fields = [
  ['Hotels and hospitality', [['Hotel', 'hotel'], ['Resort', 'hotel'], ['Homestay', 'hotel'], ['Restaurant', 'restaurant'], ['Cafe', 'restaurant'], ['Banquet hall', 'restaurant']]],
  ['Education', [['School', 'school'], ['College', 'college'], ['University', 'college'], ['Coaching centre', 'school'], ['Online learning', 'college'], ['Training institute', 'college']]],
  ['Industrial', [['Manufacturing company', 'industrial'], ['Factory', 'industrial'], ['Textile industry', 'industrial'], ['Automobile industry', 'industrial'], ['Engineering company', 'industrial'], ['Construction company', 'construction']]],
  ['Companies', [['IT company', 'it-company'], ['Software company', 'it-company'], ['Consulting company', 'finance'], ['Finance company', 'finance'], ['HR consultancy', 'finance'], ['Digital marketing agency', 'digital-agency']]],
  ['Healthcare', [['Hospital', 'healthcare'], ['Clinic', 'healthcare'], ['Dental clinic', 'healthcare'], ['Pharmacy', 'ecommerce'], ['Diagnostic centre', 'healthcare'], ['Physiotherapy centre', 'healthcare']]],
  ['Property', [['Real estate agency', 'real-estate'], ['Apartments', 'real-estate'], ['Property listing', 'real-estate'], ['Builder', 'construction'], ['Interior design', 'construction'], ['Architecture', 'construction']]],
  ['Shops', [['Online shopping', 'ecommerce'], ['Clothing', 'ecommerce'], ['Electronics', 'ecommerce'], ['Furniture', 'ecommerce'], ['Grocery', 'ecommerce'], ['Jewellery', 'ecommerce']]],
  ['Fitness and sports', [['Gym', 'fitness'], ['Fitness centre', 'fitness'], ['Yoga centre', 'fitness'], ['Sports academy', 'fitness'], ['Personal trainer', 'fitness'], ['Dance academy', 'fitness']]],
  ['Automobile', [['Car showroom', 'automobile'], ['Bike showroom', 'automobile'], ['Car rental', 'automobile'], ['Service centre', 'automobile'], ['Car washing', 'automobile'], ['Spare parts', 'industrial']]],
  ['Travel', [['Travel agency', 'travel'], ['Tour operator', 'travel'], ['Tourism', 'travel'], ['Holiday packages', 'travel'], ['Ticket booking', 'travel'], ['Adventure tourism', 'travel']]],
]
