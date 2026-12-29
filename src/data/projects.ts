export type Project = {
  slug: string; name: string; short: string; status: string; live?: string;
  title: string; lead: string; img: string; alt: string; who: string;
  today: [string, string][];
  flow: { who: string; step: string; text: string }[];
  roles: { role: string; items: string[] }[];
  measure: [string, string][];
  pilot: string;
  calc?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'licensing', name: 'E-business Licensing (SEBR)', short: 'Licensing', status: 'Live demo',
    live: 'https://somaliland-licensing.pages.dev/',
    title: 'Business licences without the queue.',
    lead: 'SEBR moves business licensing online, from the first application to the renewal reminder. Owners apply and pay from their phone, officers grade and approve in one place, and the ministry sees every shilling collected.',
    img: '/projects/licensing.webp', alt: 'SEBR officer dashboard of licence applications and an approved licence on a phone',
    who: 'Ministry of Trade, municipalities and local councils',
    today: [
      ['Owners queue at the office, often more than once, to apply or renew.', 'Owners apply, upload documents and pay from their phone.'],
      ['Paper files get lost, and nobody can say how many licences are active.', 'Every licence is a searchable record with its full history.'],
      ['Fees are paid in cash, and receipts are hard to check.', 'Every payment produces an official receipt, and revenue reports update themselves.'],
      ['Grading depends on who you know, and decisions leave no trail.', 'Grading follows set rules, nobody approves their own work, and every action is logged.'],
      ['Customers and inspectors cannot tell if a licence is real.', 'Anyone can check a licence with its number or QR code.'],
    ],
    flow: [
      { who: 'Owner', step: 'Apply', text: 'Signs in with a code sent to their phone, fills in the business details and uploads documents.' },
      { who: 'Officer', step: 'Grade', text: 'Checks the documents and grades the business against the official categories.' },
      { who: 'Supervisor', step: 'Approve', text: 'A second officer approves, so no one signs off their own work.' },
      { who: 'Owner', step: 'Pay', text: 'Pays the fee by mobile money and gets an official receipt straight away.' },
      { who: 'Everyone', step: 'Verify', text: 'A printable certificate with a QR code that anyone can check online.' },
    ],
    roles: [
      { role: 'Business owners', items: ['Apply and renew from a phone', 'Track every step of the application', 'Download receipts and certificates', 'Renewal reminders before expiry'] },
      { role: 'Officers', items: ['One queue for all applications', 'Grading against set categories', 'Inspection notes on each business', 'Two-person approval'] },
      { role: 'The ministry', items: ['Revenue reports by district and category', 'Full audit log of every action', 'Live count of active and expired licences', 'Exports for finance and planning'] },
    ],
    measure: [
      ['Days from application to licence', 'how long owners wait today, and after'],
      ['Share of fees collected digitally', 'cash replaced by mobile money and receipts'],
      ['Licences renewed on time', 'reminders turning into revenue'],
      ['Businesses on the register', 'how many operate without a licence'],
    ],
    pilot: 'One district office, one licence category to start, with real officers and the ministry\'s own fees and grading rules.',
    calc: true,
  },
  {
    slug: 'anpr', name: 'ANPR', short: 'ANPR', status: 'In development',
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
    slug: 'wasteops', name: 'WasteOps', short: 'WasteOps', status: 'In development',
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
