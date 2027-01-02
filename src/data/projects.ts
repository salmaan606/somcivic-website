export type Project = {
  slug: string; name: string; short: string; status: string; live?: string;
  title: string; lead: string; img: string; alt: string; who: string;
  today: [string, string][];
  flow: { who: string; step: string; text: string }[];
  roles: { role: string; items: string[] }[];
  measure: [string, string][];
  pilot: string;
  calc?: boolean; group: 'product' | 'government'; color: string;
};

export const projects: Project[] = [
  {
    slug: 'school', name: 'School System', short: 'School', status: 'Ready to demo', group: 'product', color: '#3FA77A',
    title: 'Your whole school, in your hand.',
    lead: 'Fees, attendance, report cards and messages in one system, with every parent able to see their child\'s day on the phone they already have. Each school gets its own system, with its own name, logo and colours.',
    img: '/projects/school.webp', alt: 'School System parent app showing attendance, fees and a report card, with an office receipt',
    who: 'Private and public schools, from one campus to a group of schools',
    today: [
      ['Fees are tracked in exercise books, and nobody can say who owes what.', 'Who paid, who owes and since when, on one screen.'],
      ['A receipt can be torn out and the money disappears with it.', 'Receipts can\'t be deleted. Staff can only cancel one, and must say why.'],
      ['Parents learn about absences weeks later, if at all.', 'The teacher marks a child absent, and the parents see it the same day.'],
      ['Report cards take teachers long nights with a calculator.', 'Teachers type the marks. Averages, grades and positions are worked out for them.'],
      ['The head teacher finds out about problems by walking the corridors.', 'One page each morning shows what needs attention today.'],
    ],
    flow: [
      { who: 'Office', step: 'Enrol', text: 'Adds students, classes and fee plans, or imports them from a spreadsheet.' },
      { who: 'Teacher', step: 'Mark', text: 'Takes attendance and enters marks from a phone or laptop.' },
      { who: 'Office', step: 'Collect', text: 'Records each payment, cash or mobile money, and prints a receipt.' },
      { who: 'Head teacher', step: 'Publish', text: 'Checks the report cards and publishes them in one click.' },
      { who: 'Parent', step: 'Open', text: 'Sees marks, attendance and fees on their phone, with no app to install.' },
    ],
    roles: [
      { role: 'Parents', items: ['Marks, attendance and fees for each child', 'Report cards on the phone', 'Absence alerts the same day', 'Messages from the school'] },
      { role: 'Teachers', items: ['Attendance in a few taps', 'Marks entry with grades worked out', 'Class lists and timetables', 'Cover for absent colleagues'] },
      { role: 'The office', items: ['Fees, receipts and balances', 'A call list after three absences', 'Admissions and leave requests', 'Your logo and colours on everything'] },
      { role: 'Head teachers', items: ['One morning page of what needs you', 'Fees collected by class and term', 'Attendance trends', 'Staff away today'] },
    ],
    measure: [
      ['Fees collected on time', 'share of the term\'s fees paid by the deadline'],
      ['Days to publish report cards', 'from the last exam to parents opening them'],
      ['Absences followed up', 'children called after three absences'],
      ['Parents using it', 'families who open the system each week'],
    ],
    pilot: 'One school for one term: your students, your fees and your teachers, with your name and logo on every screen.',
  },
  {
    slug: 'foodie', name: 'Foodie', short: 'Foodie', status: 'Live demo', group: 'product', color: '#F08A2C',
    live: 'https://foodie-teal-rho.vercel.app/',
    title: 'Every order makes your restaurant better.',
    lead: 'Foodie is a restaurant improvement system. Guests order from the table and build their meal in 3D, the kitchen sees it the same second, and the owner sees what to do next. It works in English, Somali and Arabic.',
    img: '/projects/foodie.webp', alt: 'Foodie kitchen screen with table orders, next to a burger being built layer by layer',
    who: 'Restaurants, cafés and fast food chains',
    today: [
      ['Guests wait to order, and waiters write tickets by hand.', 'Guests scan the table card and order straight away, with no app to download.'],
      ['The kitchen misreads tickets, and extras get missed.', 'The kitchen sees each order the same second, with a picture of every part. Extras stand out.'],
      ['Happy guests leave without a review.', 'Guests are asked for a rating right after the meal.'],
      ['Nobody knows which guests stopped coming.', 'A gift waits for the next visit, and the owner can remind guests on WhatsApp.'],
      ['The owner guesses what to change.', 'A "What to do next" list: unhappy guests, lapsed guests, best sellers and quiet hours.'],
    ],
    flow: [
      { who: 'Guest', step: 'Scan', text: 'Scans the card on the table. The menu opens in the restaurant\'s own look.' },
      { who: 'Guest', step: 'Build', text: 'Builds a burger or drink layer by layer and watches it come together in 3D.' },
      { who: 'Kitchen', step: 'Cook', text: 'Sees the order instantly, with every ingredient pictured.' },
      { who: 'Guest', step: 'Rate', text: 'Rates the meal, records a short video for a discount, and gets a gift for next time.' },
      { who: 'Owner', step: 'Improve', text: 'Sees orders, reviews, videos and returning guests, and what to do next.' },
    ],
    roles: [
      { role: 'Guests', items: ['Order from the table', 'Build their meal in 3D', 'Rewards for coming back', 'English, Somali or Arabic'] },
      { role: 'The kitchen', items: ['Orders the second they are placed', 'A picture of every ingredient', 'Extras highlighted', 'A dining room screen for ready tables'] },
      { role: 'Owners', items: ['Orders, reviews and guest videos', 'Returning guests and WhatsApp reminders', 'A "What to do next" list', 'Their name, logo and colours'] },
    ],
    measure: [
      ['Time to order', 'from sitting down to the kitchen seeing it'],
      ['Reviews per week', 'ratings collected after each meal'],
      ['Returning guests', 'guests who come back within 14 days'],
      ['Kitchen mistakes', 'orders sent back or remade'],
    ],
    pilot: 'One branch for one month, with your menu, your tables and your kitchen.',
  },
  {
    slug: 'divyas', name: 'Divya\'s Healthy Treats', short: 'Divya\'s', status: 'In progress', group: 'product', color: '#E27D98',
    title: 'A 19-year-old bakery, online at last.',
    lead: 'Divya\'s Healthy Treats is a bakery in Khar West, Mumbai, run by Divya and Hitesh for 19 years, with a large following on Instagram. We are building their new online shop, so people can find cakes by what they eat and order in a few taps.',
    img: '/projects/divyas.webp', alt: 'Divya\'s Healthy Treats online shop filtered by diet, with cakes and prices',
    who: 'A family bakery in Mumbai, India',
    today: [
      ['A menu of more than 180 treats is hard to browse on a phone.', 'Every treat with a photo, grouped the way people shop.'],
      ['Most customers arrive from Instagram on their phone.', 'A shop built to open fast on a phone, one tap from Instagram.'],
      ['People can\'t find what suits their diet.', 'Shop by need: gluten-free, keto, vegan, eggless and high protein.'],
      ['Custom and wedding cakes start as long chats.', 'A proper custom cake enquiry with size, date and preferences.'],
    ],
    flow: [
      { who: 'Customer', step: 'Find', text: 'Opens the shop from Instagram and filters by what they eat.' },
      { who: 'Customer', step: 'Choose', text: 'Picks a cake, a size and a message, or a gift box.' },
      { who: 'Customer', step: 'Order', text: 'Pays and picks a delivery or collection time.' },
      { who: 'Bakery', step: 'Bake', text: 'Sees the order with every detail, ready for the kitchen.' },
    ],
    roles: [
      { role: 'Customers', items: ['Shop by diet', 'Gift boxes for festivals', 'Custom cake enquiries', 'Fast on any phone'] },
      { role: 'The bakery', items: ['Orders with every detail', 'Menu and photos they can update', 'Festival and seasonal boxes', 'Enquiries in one place'] },
    ],
    measure: [
      ['Time for the shop to open', 'on a normal phone connection'],
      ['Orders from Instagram', 'followers who turn into customers'],
      ['Custom cake enquiries', 'that become orders'],
      ['Items with photos', 'out of the whole menu'],
    ],
    pilot: 'We are building this with the owners now. The first version covers the best sellers, shop by need and gift boxes.',
  },
  {
    slug: 'anpr', name: 'ANPR', short: 'ANPR', status: 'Under development', group: 'government', color: '#7C8CFF',
    title: 'Cameras that read every plate.',
    lead: 'Automatic number plate recognition for Somaliland\'s roads. Cameras read plates day and night, check them against a watchlist, and alert officers within seconds.',
    img: '/projects/anpr.webp', alt: 'ANPR camera dashboard reading a plate on a Hargeisa street, with a vehicle alert on an officer\'s phone',
    who: 'Traffic police, the Ministry of Interior and road authorities',
    today: [
      ['Stolen and unregistered vehicles move through checkpoints unnoticed.', 'Every plate is read and checked against a watchlist in seconds.'],
      ['Checks depend on an officer stopping the right car.', 'Officers get an alert on their phone when a vehicle of interest passes.'],
      ['Nobody knows how much traffic each road carries.', 'Traffic counts by hour and road, for planning and maintenance.'],
      ['Incidents are hard to investigate after the fact.', 'A searchable history of reads, kept for an agreed period under clear rules.'],
    ],
    flow: [
      { who: 'Camera', step: 'Read', text: 'A roadside camera captures each passing vehicle and reads its plate.' },
      { who: 'System', step: 'Check', text: 'The plate is checked against the watchlist and vehicle records.' },
      { who: 'Officer', step: 'Alert', text: 'If there is a match, the nearest officer gets an alert with the photo and location.' },
      { who: 'Control room', step: 'Review', text: 'Supervisors see every alert and outcome, and every search is logged.' },
    ],
    roles: [
      { role: 'Traffic officers', items: ['Alerts on their phone', 'Photo and location of each match', 'Mark an alert as handled'] },
      { role: 'Control room', items: ['Live map of cameras and alerts', 'Search the history of a plate', 'Manage the watchlist'] },
      { role: 'Road planners', items: ['Traffic counts by road and hour', 'Peak times and trends', 'Exports for planning'] },
    ],
    measure: [
      ['Plates read correctly', 'accuracy on local plates, day and night'],
      ['Time from read to alert', 'how fast officers hear about a match'],
      ['Vehicles of interest found', 'matches that led to a stop'],
      ['Traffic counted', 'vehicles per road per day'],
    ],
    pilot: 'Two or three cameras on one main road in Hargeisa, with one traffic police unit receiving alerts.',
  },
  {
    slug: 'wasteops', name: 'WasteOps', short: 'WasteOps', status: 'Under development', group: 'government', color: '#4FB3C9',
    title: 'Bins collected on time, every street.',
    lead: 'WasteOps plans collection routes, tracks trucks as they work, and shows which streets were missed, so a city can see where its cleaning budget goes.',
    img: '/projects/wasteops.webp', alt: 'WasteOps route map of Hargeisa with trucks, route progress, and the next stop on a driver\'s phone',
    who: 'Municipal sanitation departments and collection contractors',
    today: [
      ['Routes live in drivers\' heads, so a new driver misses streets.', 'Every route is planned on a map and sent to the driver\'s phone.'],
      ['Nobody knows which streets were collected today.', 'Each stop is marked as collected, with a time and location.'],
      ['Residents complain, but there is no record of missed pickups.', 'Missed pickups are reported and tracked until they are fixed.'],
      ['Fuel and truck time are hard to account for.', 'Distance, time and stops per truck, every day.'],
    ],
    flow: [
      { who: 'Supervisor', step: 'Plan', text: 'Draws collection zones and builds routes for each truck.' },
      { who: 'Driver', step: 'Collect', text: 'Follows the route on a phone and taps each stop as it is collected.' },
      { who: 'System', step: 'Track', text: 'Shows every truck live and flags stops that were skipped.' },
      { who: 'Municipality', step: 'Report', text: 'Daily reports on coverage, missed stops and truck use.' },
    ],
    roles: [
      { role: 'Drivers', items: ['Route on their phone', 'Tap to mark a stop collected', 'Report a blocked street'] },
      { role: 'Supervisors', items: ['Live map of every truck', 'Missed stops flagged', 'Reassign stops on the day'] },
      { role: 'The municipality', items: ['Coverage by district', 'Contractor performance', 'Complaints and how they were fixed'] },
    ],
    measure: [
      ['Stops collected on schedule', 'coverage by street and district'],
      ['Missed pickups', 'reported, and how fast they are fixed'],
      ['Distance per truck', 'fuel and time saved by better routes'],
      ['Resident complaints', 'before and after the pilot'],
    ],
    pilot: 'One district of Hargeisa with two or three trucks and their drivers.',
  },
];
