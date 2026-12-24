// Registration data: the events people can sign up for, and the questions each
// one asks.
//
// This file is the whole content layer. Adding an event is an entry here and a
// push — no markup, no code. The page is reached as
//   https://rsvp.sortilege.online/?event=<key>
// so the key is what goes in the printed QR. An unknown or missing key shows a
// chooser listing everything below instead of erroring.
//
// Details for the three seed events were taken from the StartPlaying listings on
// 2026-08-21 (carried over from the landing repo's data.js); schedules and prices
// drift, so re-check them against the listings periodically.

// The filter bar above the chooser. Each event declares one value per key; a
// button only appears when at least one event actually carries its value, so
// Minneapolis shows up the moment there is a Minneapolis table and never sits
// there as a control that returns nothing.
//
// Within a group the picks are OR'd, across groups they are AND'd, and a group
// with nothing picked does not constrain. The choice is mirrored into the URL,
// so a filtered view is a link you can print a QR for.
window.FILTERS = [
  {
    key: 'run', label: 'STATUS',
    options: [['ongoing', 'Ongoing'], ['not-started', 'Not started']],
  },
  {
    key: 'shape', label: 'LENGTH',
    options: [['one-shot', 'One-shot'], ['multi-session', 'Multi-session']],
  },
  {
    key: 'place', label: 'WHERE',
    options: [
      ['online', 'Online'],
      ['winnipeg', 'WPG'],
      ['minneapolis', 'MPLS'],
    ],
  },
];

// Every table seats this many unless its own entry says otherwise.
window.DEFAULT_SEATS = 6;

window.EVENTS = {
  sjorseidr: {
    title: 'Sjórseiðr: A Sea-Faring Covenant',
    run: 'ongoing',
    shape: 'multi-session',
    // How long the whole run is, shown as a tag on the tile.
    // A one-shot derives 'Once' and needs no field.
    duration: 'Long',
    place: 'online',
    system: 'Ars Magica 5th Edition',
    art: 'assets/art/game-sjorseidr.jpg',
    pitch: 'A group of mages have established an independent floating covenant in the North Atlantic, operating from their ships while investigating the mysterious disappearance of their founding magus.',
    status: 'Full',
    // No seats left. StartPlaying counts the seats, not this site, so being
    // full has to be said outright rather than derived from `taken`.
    full: true,
    when: 'Bi-weekly, Sundays',
    length: '3–4 hours',
    where: 'Online',
    price: { amount: '32 USD', per: 'session' },

    // HOW THE SEAT GETS PAID FOR. Exactly one of these two, or neither:
    //
    //   startplaying — the listing URL, for anything sold through
    //     StartPlaying.games. Booking and payment both happen there, so the
    //     confirmation hands them straight over and no Stripe link applies.
    //   payment — a Stripe Payment Link, for events NOT on StartPlaying. A
    //     Payment Link is a plain URL, so this site needs no server and holds
    //     no Stripe key of any kind. The registration's reference and email
    //     ride along in the query string, which is what lets a payment in the
    //     Stripe dashboard be matched back to its registration.
    //
    // Neither set is fine: the confirmation then says a link is coming.
    startplaying: 'https://startplaying.games/adventure/cm2lsx0ok00325goj0sybhg5q',
    payment: null,
    // Seats for a StartPlaying table are counted on the listing, not here.
    seats: null,

    questions: [],
  },

  'winter-city': {
    title: 'Journey to the Winter City',
    run: 'ongoing',
    shape: 'multi-session',
    // How long the whole run is, shown as a tag on the tile.
    // A one-shot derives 'Once' and needs no field.
    duration: 'Short',
    place: 'online',
    system: 'City of Winter',
    art: 'assets/art/game-winter-city.jpg',
    pitch: 'A story-driven exploration game where characters navigate the difficult journey to a new home while deciding which traditions to carry forward from their abandoned homeland.',
    status: 'Finished',
    // It has run. `starts` is session ONE of a repeating table, which isPast()
    // deliberately never retires on its own, so `past` is the hand switch.
    // `full` comes off with it: the campaign is not full, it is over, and the
    // tile should not still read FULL.
    past: true,
    // Last sitting, from the session record in
    // ~/Sortilege/Utilities/session-history — seven sessions, 11 October to
    // 20 December. Sorts the archive by when a run ended rather than began.
    ended: '2026-12-20',
    when: 'October \u2013 December 2026',
    hours: '2:00–5:00 PM (Winnipeg)',
    length: '3 hours',
    // What it actually ran to, now that it has. The listing's 3–6 was an
    // estimate and there is nothing left for it to estimate.
    sessions: '7',
    where: 'Online',
    // Voice channel for the Discord scheduled event: Refuge.
    discordChannel: '1547440730161807422',
    // First session; `repeat` makes the .ics cover the whole campaign and keeps
    // isPast() from retiring it once session one has been played. Online, so
    // `zone` names the zone the wall-clock is written in and the builder
    // converts — including across the 1 November end of DST, which a bare
    // UTC time would not survive.
    starts: '2026-10-11T14:00',
    ends: '2026-10-11T17:00',
    zone: 'America/Winnipeg',
    repeat: 'FREQ=WEEKLY;INTERVAL=2',
    price: { amount: '35 USD', per: 'session' },
    startplaying: 'https://startplaying.games/adventure/cmsukcr0l00lplf04l20padwp',
    payment: null,
    seats: null,
    questions: [],
  },

  'troika-well': {
    title: "So You've Been Thrown Down a Well",
    // Shut to signups. The night still runs; `closed` is checked before
    // `startplaying`, so the page stops sending anyone to the listing too.
    closed: true,
    run: 'not-started',
    shape: 'one-shot',
    place: 'online',
    system: 'Troika!',
    art: 'assets/art/game-troika-well.jpg',
    pitch: 'After falling down a strange well, players explore a surreal dungeon in search of escape and redemption.',
    status: 'One-shot',
    when: 'Friday 2 October',
    hours: '4:00–7:00 PM (Winnipeg)',
    length: '3 hours',
    where: 'Online',
    // Voice channel for the Discord scheduled event: startplaying / startplaying.games.
    discordChannel: '1293940159506808842',
    // Online, so the .ics needs a real instant rather than floating local time:
    // `zone` is the zone the wall-clock above is written in, and the builder
    // converts to UTC so a player in another city gets the right hour.
    starts: '2026-10-02T16:00',
    ends: '2026-10-02T19:00',
    zone: 'America/Winnipeg',
    price: { amount: '35 USD', per: 'session' },
    startplaying: 'https://startplaying.games/adventure/cmsuncli60006l404ybpsvxxn',
    payment: null,
    seats: null,
    questions: [],
  },

  // ---- Full campaigns, run elsewhere ---------------------------------------
  // Listed so the roster says what is actually running, not to sell a seat:
  // all three are full and none of them books through this site. `seats: null`
  // because their own outfit keeps the roster, and `full` says so outright —
  // together those two route the page to the "no seats" notice rather than a
  // form nobody would act on.
  //

  'gibbous-moon': {
    title: 'A Gibbous Moon over Constantinople',
    run: 'ongoing',
    shape: 'multi-session',
    place: 'online',
    system: 'Historica Arcanum',
    art: 'assets/art/game-gibbous-moon.webp',
    pitch: 'Beneath the domes and minarets of the Ottoman capital, magic survives in secret — hunted above, harbored below, in the lamplit caverns of the Undercity.',
    status: 'Finished',
    // It has run. No `starts`, so nothing retires it on its own — `past` is
    // the hand switch for exactly this. `full` comes off with it: the campaign
    // is not full, it is over, and the tile should not still read FULL.
    past: true,
    ended: '2026-11-08',
    when: 'September 2025 \u2013 November 2026',
    where: 'Online',
    bookedBy: 'Wyldwolf Games',
    bookedByUrl: 'https://wyldwolfgames.com/choose-your-location/',
    seats: null,
    questions: [],
  },

  'caul': {
    title: 'Caul',
    run: 'ongoing',
    shape: 'multi-session',
    place: 'online',
    system: 'Daggerheart',
    art: 'assets/art/game-caul.webp',
    pitch: 'The gods have hatched and gone, the sky keeps its permanent shroud, and the Sacred Pyres that held back the miasma are guttering out one by one.',
    status: 'Finished',
    past: true,
    ended: '2026-10-01',
    when: 'June 2025 \u2013 October 2026',
    where: 'Online',
    bookedBy: 'Wyldwolf Games',
    bookedByUrl: 'https://wyldwolfgames.com/choose-your-location/',
    seats: null,
    questions: [],
  },

  'kill-fee': {
    title: 'Kill Fee',
    run: 'ongoing',
    shape: 'multi-session',
    duration: 'Short',
    place: 'online',
    system: 'Daggerheart',
    // A title card drawn here as geometry, so it needs no font to load. Built
    // at 3:4 — the tile frame's own aspect — so it fills the card edge to edge
    // and `cover` crops nothing off the wordmark.
    art: 'assets/art/game-kill-fee.svg',
    // The campaign's own public tagline and the wording of its Night City
    // page. The GM notes read the title three more ways; those are marked GM
    // only there and stay off a page anyone can open.
    pitch: 'Street-level edgerunners in Night City, where the corps own the centre and the sky — and even a cancelled job has a price.',
    status: 'Finished',
    // It has run. No `starts`, so nothing retires it on its own — `past` is
    // the hand switch. `full` comes off with it: the campaign is not full, it
    // is over, and the tile should not still read FULL.
    past: true,
    // Last sitting, from the session record in
    // ~/Sortilege/Utilities/session-history — six sessions, 29 October to
    // 17 December.
    ended: '2026-12-17',
    when: 'October \u2013 December 2026',
    sessions: '6',
    where: 'Online',
    bookedBy: 'Wyldwolf Games',
    bookedByUrl: 'https://wyldwolfgames.com/choose-your-location/',
    seats: null,
    questions: [],
  },

  // Booked off the ballot at vote.sortilege.online, where it was stamped
  // "Full / Booked" on 2026-12-13 and taken off the ballot on 2026-12-18. It
  // is listed here so the roster shows what is actually being played, not only
  // what has a seat free. Schedule and venue come from the session record in
  // ~/Sortilege/Utilities/session-history: bi-weekly Thursdays from
  // 2027-01-07, 18:00 for 180 minutes, online, through Wyldwolf Games.
  //
  // Dated, unlike the other Wyldwolf tables here, so the month view carries
  // it: the owner confirmed 7 January as the start on 2026-12-24. That also
  // puts it in front of `scripts/discord-events.mjs`, which keys off `starts`
  // — it will report it as an online game with no `discordChannel` until the
  // TODO at the 2027 block is cleared, or it gets one of its own.
  //
  // Art is the ballot's own tile, a Todd Lockwood piece from the Ptolus book.
  // Permitted for this use by the owner, 2026-12-24.
  'ptolus': {
    title: 'Ptolus: Heirs Apparent',
    run: 'not-started',
    shape: 'multi-session',
    // How long the whole run is, shown as a tag on the tile.
    duration: 'Long',
    place: 'online',
    system: 'Daggerheart',
    art: 'assets/art/event-ptolus.jpg',
    // The ballot pitch's opening paragraph, his own wording.
    pitch: 'Ptolus is a magnificent city at the edge of a dying empire. Noble houses, criminal syndicates, and chaotic cults enjoy freedoms far from the City Guard’s watch, while the catacombs beneath the streets hold secrets dating back to ancient wars against necromancy. Delving can pay handsomely, but it usually ends in disaster. The real money lies in the noble houses and their proxy wars, or in scavenging gear from adventurers who weren’t so lucky. Then, an eleventh house declares itself, and everything changes.',
    status: 'Full',
    // Booked before it was ever listed here, so there is no seat to offer and
    // no count to keep: `seats` stays null and this stands in for it.
    full: true,
    when: 'Bi-weekly Thursdays from 7 January',
    hours: '6:00–9:00 PM (Winnipeg)',
    length: '3 hours',
    where: 'Online',
    // First session; `repeat` makes the month view draw the whole run and
    // keeps isPast() from retiring it once session one has been played.
    starts: '2027-01-07T18:00',
    ends: '2027-01-07T21:00',
    zone: 'America/Winnipeg',
    repeat: 'FREQ=WEEKLY;INTERVAL=2',
    bookedBy: 'Wyldwolf Games',
    bookedByUrl: 'https://wyldwolfgames.com/choose-your-location/',
    seats: null,
    questions: [],
  },

  'portents-and-fortunes': {
    title: 'Portents & Fortunes',
    run: 'ongoing',
    shape: 'multi-session',
    place: 'online',
    system: 'Legend of the Five Rings',
    // A mon rather than a cover, so it is fitted inside the frame whole.
    art: 'assets/art/game-portents.svg',
    fit: 'contain',
    pitch: 'A Dragon Clan monk was born under a prophecy that the volcano would not wake again in his lifetime; the mountain has been silent since that night, and it is beginning to stir.',
    status: 'Finished',
    // It has run. No `starts`, so nothing retires it on its own — `past` is
    // the hand switch. `full` comes off with it: the campaign is not full, it
    // is over, and the tile should not still read FULL.
    past: true,
    // Twenty sittings on the record in ~/Sortilege/Utilities/session-history,
    // 5 August to 30 December. The last of those is still to be played — the
    // owner retired the table on 2026-12-24, which is what `past` is for: the
    // run is complete and there is no seat left to offer anyone scanning it.
    ended: '2026-12-30',
    when: 'August \u2013 December 2026',
    where: 'Online',
    bookedBy: 'StartPlaying.games',
    seats: null,
    questions: [],
  },

  // ---- Free in-person one-shots at the Belgian Club -------------------------
  // Beginner-friendly introductions, no charge. These carry neither a
  // StartPlaying listing nor a Stripe link: `free` is what tells the
  // confirmation to say there is nothing to pay rather than promising an
  // invoice. Blurbs are the event listings' own wording, verbatim.

  'root-hacksaw-dell': {
    title: 'Hacksaw Dell',
    // Called off. Kept in full, like every finished table: the poster and its
    // QR outlive the night, and the link now says the game will not run rather
    // than offering a form for it.
    cancelled: true,
    run: 'not-started',
    shape: 'one-shot',
    place: 'winnipeg',
    system: 'Root: The Roleplaying Game',
    art: 'assets/art/event-root-hacksaw-dell.jpg',
    pitch: 'A beginner-friendly, free one-shot of the Root RPG.',
    when: 'Tuesday 22 September',
    hours: '6:00–9:00 PM',
    length: '3 hours',
    where: 'Belgian Club',
    whereUrl: 'https://www.google.com/maps/search/?api=1&query=Belgian+Club%2C+407+Provencher+Blvd%2C+Winnipeg',
    // The page shows `where` and links it to the map; a calendar entry wants the
    // street, since that is what a phone navigates from.
    address: 'Belgian Club, 407 Provencher Blvd, Winnipeg',
    free: true,
    // Local wall-clock with no `zone`: the .ics carries floating time, which is
    // what you want for an in-person event where everyone is in the same city.
    starts: '2026-09-22T18:00',
    ends: '2026-09-22T21:00',
    // How many of the seats are spoken for. Bump this as registrations come in;
    // once it reaches `seats` (or DEFAULT_SEATS) the form says so and anyone
    // else who signs up is told they are on the waitlist.
    taken: 0,
    questions: [],
  },

  'l5r-kyotei-castle': {
    title: 'Wedding at Kyotei Castle',
    // Shut to signups on the day. The night still runs; the link says so and
    // offers no form.
    closed: true,
    run: 'not-started',
    shape: 'one-shot',
    place: 'winnipeg',
    system: 'Legend of the Five Rings (Edge Studio)',
    art: 'assets/art/event-l5r-kyotei-castle.jpg',
    pitch: 'A beginner-friendly, free introduction to the Fantasy Flight/EDGE Studios edition of the Legend of the Five Rings RPG.',
    when: 'Tuesday 29 September',
    hours: '6:00–9:00 PM',
    length: '3 hours',
    where: 'Belgian Club',
    whereUrl: 'https://www.google.com/maps/search/?api=1&query=Belgian+Club%2C+407+Provencher+Blvd%2C+Winnipeg',
    // The page shows `where` and links it to the map; a calendar entry wants the
    // street, since that is what a phone navigates from.
    address: 'Belgian Club, 407 Provencher Blvd, Winnipeg',
    free: true,
    // Local wall-clock with no `zone`: the .ics carries floating time, which is
    // what you want for an in-person event where everyone is in the same city.
    starts: '2026-09-29T18:00',
    ends: '2026-09-29T21:00',
    // How many of the seats are spoken for. Bump this as registrations come in;
    // once it reaches `seats` (or DEFAULT_SEATS) the form says so and anyone
    // else who signs up is told they are on the waitlist.
    taken: 0,
    questions: [],
  },

  'arkham-big-easy': {
    title: 'Three Days to the Big Easy',
    // Called off. Kept in full, like every finished table: the poster and its
    // QR outlive the night, and the link now says the game will not run rather
    // than offering a form for it.
    cancelled: true,
    run: 'not-started',
    shape: 'one-shot',
    place: 'winnipeg',
    system: 'Arkham Horror: The Roleplaying Game',
    art: 'assets/art/event-arkham-big-easy.jpg',
    pitch: 'A beginner-friendly, free introduction to the Arkham Horror RPG.',
    when: 'Tuesday 6 October',
    hours: '6:00–9:00 PM',
    length: '3 hours',
    where: 'Belgian Club',
    whereUrl: 'https://www.google.com/maps/search/?api=1&query=Belgian+Club%2C+407+Provencher+Blvd%2C+Winnipeg',
    // The page shows `where` and links it to the map; a calendar entry wants the
    // street, since that is what a phone navigates from.
    address: 'Belgian Club, 407 Provencher Blvd, Winnipeg',
    free: true,
    // Local wall-clock with no `zone`: the .ics carries floating time, which is
    // what you want for an in-person event where everyone is in the same city.
    starts: '2026-10-06T18:00',
    ends: '2026-10-06T21:00',
    // How many of the seats are spoken for. Bump this as registrations come in;
    // once it reaches `seats` (or DEFAULT_SEATS) the form says so and anyone
    // else who signs up is told they are on the waitlist.
    taken: 0,
    questions: [],
  },
  // ---- Paid campaigns at the Belgian Club ---------------------------------

  'terra-antarctica': {
    // Set up and sellable, but not yet announced. `hidden` keeps it off the chooser and the calendar
    // without touching a word of its content — the ?event= link still works,
    // so it can be handed out directly. Delete this line to list it.
    hidden: true,
    title: 'Terra Antarctica',
    system: 'Arkham Horror: The Roleplaying Game',
    art: 'assets/art/event-terra-antarctica.jpg',
    pitch: 'In 1930, the great Miskatonic Expedition to the Antarctic ended in tragedy. Twelve of its members died in the shadows of the largest mountain range ever discovered, and several more suffered deep mental scars from the experience. Two years later, a new team of scientists announced their own expedition. But as they suddenly vanish too, the world is left in shock. Only a team of skilled investigators can be brave enough to return to those mountains of madness. But will they save the lost explorers? Or are they also fated never to return?',
    run: 'not-started',
    shape: 'multi-session',
    // How long the whole run is, shown as a tag on the tile.
    // A one-shot derives 'Once' and needs no field.
    duration: 'Medium',
    place: 'winnipeg',
    when: 'Bi-weekly Tuesdays from 1 December',
    hours: '6:00–9:00 PM',
    length: '3 hours',
    sessions: '8–12',
    where: 'Belgian Club',
    whereUrl: 'https://www.google.com/maps/search/?api=1&query=Belgian+Club%2C+407+Provencher+Blvd%2C+Winnipeg',
    address: 'Belgian Club, 407 Provencher Blvd, Winnipeg',
    price: { amount: '35 CAD', per: 'session, billed every 2 weeks' },
    // First session; `repeat` makes the .ics cover the whole campaign and keeps
    // isPast() from retiring it once session one has been played.
    starts: '2026-12-01T18:00',
    ends: '2026-12-01T21:00',
    repeat: 'FREQ=WEEKLY;INTERVAL=2',
    // Stripe: product prod_VHeQF88UAMW2gX, price price_1UH57SPvhIvMp2JYGAaSxJCR,
    // CA$35.00 every 2 weeks, LIVE. Billing starts when somebody pays rather
    // than on 1 December, so a subscription bought early runs ahead of the
    // campaign; the owner pauses those in the Stripe dashboard. Every
    // subscription also needs cancelling by hand when the campaign ends —
    // nothing here does that, and nothing will remind anyone.
    payment: 'https://buy.stripe.com/cNi5kF7NP9KkeFKeXI08g02',
    taken: 0,
    questions: [],
  },
  // ---- TEETH one-shots, online, sold on StartPlaying ----------------------
  // Details taken from the StartPlaying listings on 2026-09-18; the listing is
  // the source of truth for seats and scheduling, which is why `seats` is null
  // here. Pitches are the listings' own wording.

  'hogmen': {
    title: 'Night of the Hogmen',
    system: 'TEETH',
    // TEETH house ornament, a pointing hand.
    art: 'assets/art/event-hogmen.jpg',
    // An ornament, not a cover: show it whole, on its own white.
    fit: 'contain',
    pitch: '“Hogmen!” screams the coachman, fumbling to load a flintlock pistol. “The Hogmen are abroad!” Eighteenth-century England has gone wrong.',
    run: 'not-started',
    shape: 'one-shot',
    place: 'online',
    status: 'One-shot · 18+',
    when: 'Thursday 8 October',
    hours: '7:00 PM CDT',
    length: '3–4 hours',
    where: 'Online',
    // Voice channel for the Discord scheduled event: Doomed / SP.G TEETH.
    discordChannel: '1550686771812114442',
    price: { amount: '35 USD', per: 'session' },
    startplaying: 'https://startplaying.games/adventure/cmu77i6f10073l704zhphx9ul',
    seats: null,
    starts: '2026-10-08T19:00',
    ends: '2026-10-08T23:00',
    zone: 'America/Winnipeg',
    questions: [],
  },

  'stranger-and-stranger': {
    title: 'Stranger & Stranger',
    // Called off. Kept in full, like every finished table: the link now says
    // the game will not run rather than handing anyone to the listing.
    cancelled: true,
    system: 'TEETH',
    // TEETH house ornament, an apple and worms.
    art: 'assets/art/event-stranger-and-stranger.jpg',
    // An ornament, not a cover: show it whole, on its own white.
    fit: 'contain',
    pitch: 'Eighteenth-century England has gone wrong. Bring a musket, a strong stomach, and pray you keep the shape you arrived in.',
    run: 'not-started',
    shape: 'one-shot',
    place: 'online',
    status: 'One-shot · 18+',
    when: 'Thursday 15 October',
    hours: '7:00 PM CDT',
    length: '3–4 hours',
    where: 'Online',
    // Voice channel for the Discord scheduled event: Doomed / SP.G TEETH.
    discordChannel: '1550686771812114442',
    price: { amount: '35 USD', per: 'session' },
    startplaying: 'https://startplaying.games/adventure/cmu77j11r00a2i704rkqo29fq',
    seats: null,
    starts: '2026-10-15T19:00',
    ends: '2026-10-15T23:00',
    zone: 'America/Winnipeg',
    questions: [],
  },

  'blood-cotillion': {
    title: 'Blood Cotillion',
    system: 'TEETH',
    // TEETH house ornament, a tricorn and a blade.
    art: 'assets/art/event-blood-cotillion.jpg',
    // An ornament, not a cover: show it whole, on its own white.
    fit: 'contain',
    pitch: 'Eighteenth-century England has gone wrong. Blood-horror Bridgerton.',
    run: 'not-started',
    shape: 'one-shot',
    place: 'online',
    status: 'One-shot · 18+',
    when: 'Thursday 22 October',
    hours: '7:00 PM CDT',
    length: '3–4 hours',
    where: 'Online',
    // Voice channel for the Discord scheduled event: Doomed / SP.G TEETH.
    discordChannel: '1550686771812114442',
    price: { amount: '35 USD', per: 'session' },
    startplaying: 'https://startplaying.games/adventure/cmu77jojn000wl5043ztuh5of',
    seats: null,
    starts: '2026-10-22T19:00',
    ends: '2026-10-22T23:00',
    zone: 'America/Winnipeg',
    questions: [],
  },
  'motherload': {
    // Set up and sellable, but not yet announced. `hidden` keeps it off the chooser and the calendar
    // without touching a word of its content — the ?event= link still works,
    // so it can be handed out directly. Delete this line to list it.
    hidden: true,
    title: 'Once More Into the Motherload',
    system: 'Daggerheart',
    art: 'assets/art/event-motherload.jpg',
    run: 'not-started',
    shape: 'one-shot',
    place: 'winnipeg',
    status: 'One-shot',
    when: 'Friday 27 November',
    hours: '6:00–9:00 PM',
    length: '3 hours',
    where: 'Kilter Brewing',
    whereUrl: 'https://www.google.com/maps/search/?api=1&query=Kilter+Brewing%2C+450+Rue+Deschambault%2C+Winnipeg',
    address: 'Kilter Brewing, 450 Rue Deschambault, Winnipeg',
    // One sitting, so no per-unit: "35 CAD / session" would invite the question
    // of how many sessions there are.
    price: { amount: '35 CAD' },
    // Stripe: product prod_VHetsMy1cRfQxY, price price_1UH5ZFPvhIvMp2JY43vsHE1Y,
    // CA$35.00 one-time, LIVE.
    payment: 'https://buy.stripe.com/4gM14p6JL1dObty8zk08g03',
    starts: '2026-11-27T18:00',
    ends: '2026-11-27T21:00',
    taken: 0,
    questions: [],
  },

  // ---- Twin Cities Con 2026, Coon Rapids MN ---------------------------------
  // Run by us, seated by the convention: `bookedBy` with no booking route here
  // routes the page to the "seats come from elsewhere" notice instead of a form.
  // `zone` is Central, NOT Winnipeg — from 2026-11-01 Manitoba is permanently
  // UTC-5 and no longer matches Central, so these would be an hour out if they
  // inherited the house zone. Times are the con's own slot times.
  //
  // Art provenance for the four is recorded at each entry. Everything here is
  // either licence-clean for this use or already in the repo; none of it is
  // publisher art lifted without a licence that allows it.
  //
  // TODO(jordan): no `bookedByUrl` — add the con's event-registration link and
  // they each gain a BOOK WITH button.

  'tcc-hogmen': {
    title: 'Night of the Hogmen',
    run: 'not-started',
    shape: 'one-shot',
    place: 'minneapolis',
    system: 'TEETH',
    // Same scenario as the online `hogmen` listing, so it carries the same
    // TEETH house ornament, a pointing hand. An ornament, not a cover: show it
    // whole, on its own white.
    art: 'assets/art/event-hogmen.jpg',
    fit: 'contain',
    pitch: '“Hogmen!” screams the coachman, fumbling to load a flintlock pistol. “The Hogmen are abroad!” Eighteenth-century England has gone wrong.',
    status: 'One-shot · 18+',
    when: 'Friday 20 November',
    hours: '2:30–4:00 PM (Central)',
    length: '90 minutes',
    where: 'Twin Cities Con',
    address: 'Twin Cities Con, Coon Rapids, MN',
    bookedBy: 'Twin Cities Con',
    starts: '2026-11-20T14:30',
    ends: '2026-11-20T16:00',
    zone: 'America/Chicago',
    seats: null,
    questions: [],
  },

  'tcc-speed-run': {
    title: 'Speed Run',
    run: 'not-started',
    shape: 'one-shot',
    place: 'minneapolis',
    system: 'Cy_Borg',
    // The zine's own cover, from https://sortilegeinc.itch.io/speed-run —
    // Sortilege's own publication, so the art is ours and needs no `artCredit`.
    // Taken at the itch original, 751x1063, and only re-encoded to webp.
    // Shorter than 3:4, so the tile takes a little off the top and bottom, and
    // the state chips sit over the first letter of the lockup. Left on `cover`
    // anyway: the tile prints the title underneath, and `contain` would put a
    // full-bleed poster in white letterboxing. A built stand-in briefly stood
    // here before the real cover turned up — if another listing ever needs
    // one, look for a published cover before building anything.
    art: 'assets/art/event-speed-run.webp',
    status: 'One-shot',
    when: 'Friday 20 November',
    hours: '4:30–6:00 PM (Central)',
    length: '90 minutes',
    where: 'Twin Cities Con',
    address: 'Twin Cities Con, Coon Rapids, MN',
    bookedBy: 'Twin Cities Con',
    starts: '2026-11-20T16:30',
    ends: '2026-11-20T18:00',
    zone: 'America/Chicago',
    seats: null,
    questions: [],
  },

  'tcc-glory': {
    title: 'Glory',
    run: 'not-started',
    shape: 'one-shot',
    place: 'minneapolis',
    system: 'Eclipse Phase',
    // The scenario's own title-page illustration, cropped clear of the
    // wordmark. Eclipse Phase 1e and its supplements are published by Posthuman
    // Studios under Creative Commons Attribution-Noncommercial-Share Alike 3.0
    // Unported — the licence covers the artwork, not just the text, and the
    // licence block is on the credits page of "Eclipse Phase: Glory" (2010).
    // The conditions are noncommercial use, attribution to Posthuman Studios,
    // and share-alike. `artCredit` below is the attribution; it prints under
    // the art, which is why the field exists at all.
    art: 'assets/art/event-glory.jpg',
    artCredit: 'Art from “Eclipse Phase: Glory” © Posthuman Studios, CC BY-NC-SA 3.0',
    status: 'One-shot',
    when: 'Sunday 22 November',
    hours: '10:00 AM – 1:00 PM (Central)',
    length: '3 hours',
    where: 'Twin Cities Con',
    address: 'Twin Cities Con, Coon Rapids, MN',
    bookedBy: 'Twin Cities Con',
    starts: '2026-11-22T10:00',
    ends: '2026-11-22T13:00',
    zone: 'America/Chicago',
    seats: null,
    questions: [],
  },

  'tcc-one-with-the-earth': {
    title: 'One With the Earth',
    run: 'not-started',
    shape: 'one-shot',
    place: 'minneapolis',
    system: 'The Things We Become',
    // Ernst Haeckel, "Lichenes", plate 83 of Kunstformen der Natur, 1904.
    // Public domain (Haeckel d. 1919); fetched from Wikimedia Commons, File:
    // Haeckel_Lichenes.jpg, which records it as PD. Cropped to 3:4 and
    // otherwise untouched. A page of specimens of growth reads as a taxonomy
    // of what the shroud turns you into, which is the game's whole subject.
    art: 'assets/art/event-one-with-the-earth.jpg',
    status: 'One-shot',
    when: 'Sunday 22 November',
    hours: '2:00–3:30 PM (Central)',
    length: '90 minutes',
    where: 'Twin Cities Con',
    address: 'Twin Cities Con, Coon Rapids, MN',
    bookedBy: 'Twin Cities Con',
    starts: '2026-11-22T14:00',
    ends: '2026-11-22T15:30',
    zone: 'America/Chicago',
    seats: null,
    questions: [],
  },

  // ---- 2027 season, online, sold on StartPlaying ---------------------------
  // Announced 2026-12-24. Every field below was read off the listing's own
  // JSON-LD and page data the same day — dates, times, zone, session counts,
  // seat caps and price — so the listing is the source of truth and `seats`
  // stays null. Times are Winnipeg wall-clock, which from 2026-11-01 is
  // permanently UTC-5; `shared.js` pins that, so no conversion is needed here.
  //
  // The one place the listing is NOT followed: the two Monday campaigns both
  // show 28 December as their first session, and they alternate fortnights
  // rather than clashing. Which week each begins is still open, so both are
  // left undated here (owner, 2026-12-24). The three one-shots are dated.
  //
  // Art for all four is the cover from our own StartPlaying listing for that
  // game, downloaded 2026-12-24 and only re-encoded. It is the cover the game
  // is already being sold under, which is why it carries no `artCredit`.
  //
  // TODO(jordan): none of these has a `discordChannel`, so
  // `scripts/discord-events.mjs` skips them with "online game with no
  // `discordChannel`". Run `--channels` and fill the voice-channel ids in.

  'dammerung': {
    title: 'Dämmerung',
    run: 'not-started',
    shape: 'multi-session',
    // 5–18 sessions on the listing.
    duration: 'Long',
    place: 'online',
    system: 'Call of Cthulhu 7th Edition',
    art: 'assets/art/event-dammerung.jpg',
    pitch: 'It is a time of excess and penury, a time of extremes, a time of explorations of the circumference of the spirit. You and your fellow investigators stumble onto secrets that have been kept guarded since time immemorial, but now multiple parties have found the trail and their curiosities know no bounds (nor, it would seem, wisdom). It is into this race you must thrust yourselves, to stop or expedite their efforts.',
    status: 'Campaign · 18+',
    when: 'Bi-weekly Mondays, from January',
    hours: '5:00–9:00 PM (Winnipeg)',
    length: '3–4 hours',
    sessions: '5–18',
    where: 'Online',
    price: { amount: '35 USD', per: 'session' },
    // No `starts` on purpose. The two Monday campaigns alternate fortnights
    // and the first sitting of each is still to be fixed (owner, 2026-12-24),
    // so there is no date to put here — the listing's own 28 December is the
    // slot, not the start. Without `starts` the month view simply does not
    // draw it, which is right: a date nobody has agreed should not be printed
    // on a calendar. `scripts/discord-events.mjs` skips undated events too.
    // Add `starts`, `ends`, `zone` and `repeat: 'FREQ=WEEKLY;INTERVAL=2'` once
    // the first Monday is settled.
    startplaying: 'https://startplaying.games/adventure/cmy0vq8nq013cid08qxr3mz1g',
    payment: null,
    seats: null,
    questions: [],
  },

  'city-is-a-knife': {
    title: 'This City is a Knife',
    run: 'not-started',
    shape: 'multi-session',
    // 5–12 sessions on the listing.
    duration: 'Medium',
    place: 'online',
    system: 'Daggerheart',
    art: 'assets/art/event-city-is-a-knife.jpg',
    // The listing's own wording, less the paragraph about the earlier group
    // that asked for the conversion — that is history, not a hook.
    pitch: 'A fully re-skinned Daggerheart, fitted to the aesthetics and themes of Cyberpunk’s Night City. There is no need to have prior experience in Daggerheart or Cyberpunk, although a little is always welcome — I’ll be providing all the relevant material for us. The inciting incident will draw your characters together as a crew, even if you were not previously working together.',
    status: 'Campaign · 18+',
    when: 'Bi-weekly Mondays, from January',
    hours: '5:00–9:00 PM (Winnipeg)',
    length: '3–4 hours',
    sessions: '5–12',
    where: 'Online',
    price: { amount: '35 USD', per: 'session' },
    // Undated for now, for the reason written out at `dammerung` above: this
    // one takes the Mondays the other does not, and which week each starts on
    // is still open.
    startplaying: 'https://startplaying.games/adventure/cmy0xflhl00ecjh088k3jrk8i',
    payment: null,
    seats: null,
    questions: [],
  },

  // Two sittings of the same free one-shot on 1 January. Whichever fills first
  // runs and the other is called off, so they are two entries rather than one:
  // each has its own listing, its own hours and its own QR, and the one that
  // does not go ahead gets `cancelled: true` rather than being deleted.
  'love-bites-afternoon': {
    title: 'Love Bites — Afternoon',
    run: 'not-started',
    shape: 'one-shot',
    place: 'online',
    system: 'Vampire: The Masquerade 5th Edition',
    art: 'assets/art/event-love-bites.jpg',
    pitch: 'On the last night of the year, the Prince summons you to her penthouse, where she entrusts you with escorting her grandchilde to a New Year’s Eve party in the Nosferatu warrens. Her only requirement is that you return him to her before dawn without a scratch on his precious head. What could possibly go wrong? Two sittings are on offer for 1 January, afternoon and evening. Whichever fills first runs, and the other is called off.',
    status: 'One-shot · 18+ · One of two sittings',
    when: 'Friday 1 January',
    hours: '1:00–6:00 PM (Winnipeg)',
    length: '3–5 hours',
    where: 'Online',
    // Booked on StartPlaying at zero, so the listing still seats it. `free`
    // only changes what the tile and the Cost row read: `startplaying` is
    // checked first, so this never reaches the form or a payment screen.
    free: true,
    starts: '2027-01-01T13:00',
    ends: '2027-01-01T18:00',
    zone: 'America/Winnipeg',
    startplaying: 'https://startplaying.games/adventure/cmy1n6q450003i507ip5y1lsy',
    payment: null,
    seats: null,
    questions: [],
  },

  'love-bites-evening': {
    title: 'Love Bites — Evening',
    run: 'not-started',
    shape: 'one-shot',
    place: 'online',
    system: 'Vampire: The Masquerade 5th Edition',
    art: 'assets/art/event-love-bites.jpg',
    pitch: 'On the last night of the year, the Prince summons you to her penthouse, where she entrusts you with escorting her grandchilde to a New Year’s Eve party in the Nosferatu warrens. Her only requirement is that you return him to her before dawn without a scratch on his precious head. What could possibly go wrong? Two sittings are on offer for 1 January, afternoon and evening. Whichever fills first runs, and the other is called off.',
    status: 'One-shot · 18+ · One of two sittings',
    when: 'Friday 1 January',
    hours: '7:00 PM–12:00 AM (Winnipeg)',
    length: '3–5 hours',
    where: 'Online',
    free: true,
    starts: '2027-01-01T19:00',
    ends: '2027-01-02T00:00',
    zone: 'America/Winnipeg',
    startplaying: 'https://startplaying.games/adventure/cmy1n7uld000ei50720o8ex1s',
    payment: null,
    seats: null,
    questions: [],
  },

  'narrow-door': {
    title: 'Time Becomes a Narrow Door',
    run: 'not-started',
    shape: 'one-shot',
    place: 'online',
    system: 'Dune: Adventures in the Imperium',
    art: 'assets/art/event-narrow-door.jpg',
    pitch: 'A one-shot set in the Dune universe but outside the canon of the novels: House Atreides has not been granted Arrakis, at least not yet, and House Harkonnen still holds it. The adventure runs in four acts and may be resolved with or without resorting to violence. Prior familiarity with Dune is welcome but not required.',
    status: 'One-shot · 18+',
    when: 'Friday 22 January',
    hours: '8:00 PM–12:00 AM (Winnipeg)',
    length: '3–4 hours',
    where: 'Online',
    price: { amount: '35 USD', per: 'session' },
    starts: '2027-01-22T20:00',
    ends: '2027-01-23T00:00',
    zone: 'America/Winnipeg',
    startplaying: 'https://startplaying.games/adventure/cmy0wah9600lel7084vi77z6w',
    payment: null,
    seats: null,
    questions: [],
  },
};

// Order of the chooser shown when no ?event= key is given. Keys not listed are
// appended in the order they appear above.
window.EVENT_ORDER = [
  'dammerung', 'city-is-a-knife', 'love-bites-afternoon', 'love-bites-evening', 'narrow-door',
  'root-hacksaw-dell', 'l5r-kyotei-castle', 'arkham-big-easy', 'motherload', 'terra-antarctica',
  'sjorseidr', 'ptolus', 'winter-city', 'troika-well',
  'gibbous-moon', 'caul', 'kill-fee', 'portents-and-fortunes',
  'hogmen', 'stranger-and-stranger', 'blood-cotillion',
  'tcc-hogmen', 'tcc-speed-run', 'tcc-glory', 'tcc-one-with-the-earth',
];

window.DISCORD_INVITE = 'https://discord.gg/KNcPMrQuSW';
