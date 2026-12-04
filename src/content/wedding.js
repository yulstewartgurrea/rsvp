// Everything guests read on the site lives here.

export const wedding = {
  coupleNames: 'Yul & Pearl',
  partners: [{ name: 'Yul' }, { name: 'Pearl' }],

  // Used by the countdown. Keep the UTC offset of your venue's time zone at the end.
  date: '2027-05-16T15:00:00+08:00',

  login: {
    // The envelope carries no printed words; these two lines are read out by screen readers.
    eyebrow: "You're invited",
    heading: 'A celebration worth remembering.',
    placeholder: 'Enter your invitation code',
    button: 'Open Invitation',
  },

  // The invitation at the top of the page, found inside the envelope as it opens. Its names, date
  // and place come from the rest of this file.
  invitation: {
    intro: 'Together with their families',
    invite: 'invite you to celebrate their wedding',
    time: 'At three o’clock in the afternoon',
  },

  // Shown on the invitation and under Venue / Location, with a link to the map.
  venue: {
    name: 'The Conservatory',
    tagline: 'Where the celebration unfolds',
    location: 'Dahilayan, Manolo Fortich, Bukidnon',
    mapUrl: 'https://maps.google.com/?q=The+Conservatory+Dahilayan+Manolo+Fortich+Bukidnon',
  },

  // The day, in order. `icon` is one of rings, toast, dinner or music. A guest who accepts is coming
  // to all of it.
  schedule: [
    { id: 'ceremony', time: '3:00 PM', title: 'Ceremony', icon: 'rings' },
    { id: 'cocktails', time: '4:30 PM', title: 'Cocktails', icon: 'toast' },
    { id: 'reception', time: '6:00 PM', title: 'Reception', icon: 'dinner' },
    { id: 'celebration', time: '8:00 PM', title: 'Celebration', icon: 'music' },
  ],

  dressCode: {
    title: 'Formal Attire',
    note: 'We would love for you to dress in your finest as we celebrate our special day.',
    sponsors: {
      title: 'Principal Sponsors',
      men: { title: 'For men', note: 'Black suit' },
      // Shown under the dress as swatches; the names are read out by screen readers.
      women: {
        title: 'For women',
        note: 'Long formal dress in this color',
        colors: [{ name: 'Burgundy', hex: '#81353A' }],
      },
    },
    guests: {
      title: 'For Guests',
      men: { title: 'For men', note: 'Grey or cream suit, polo, or a long-sleeve shirt' },
      women: { title: 'For women', note: 'Long or midi formal dress' },
      note: 'Guests may wear any of the wedding palette colors below.',
    },
    // The wedding palette: only the colours show; the names are read out by screen readers.
    colors: [
      { name: 'Blush Pink', hex: '#E1C1B6' },
      { name: 'Dusty Rose', hex: '#C58A8A' },
      { name: 'Cream', hex: '#E8DAC7' },
      { name: 'Butter Yellow', hex: '#FFF9DB' },
    ],
    colorsNote: 'Guests may choose any of these colors.',
  },

  // Places to stay near the venue, in groups, then a note for guests. Each place's drawing is
  // public/images/stay/<id>.webp, and `url` is where its button leads: for now, the place on Google
  // Maps. A group's `note` comes before it; places that share a front desk have its `phone` (a
  // Philippine mobile number) and what to tell it when `booking`.
  stay: {
    note: 'For your convenience, here are a few nearby accommodations in Dahilayan:',
    groups: [
      {
        places: [
          {
            id: 'pinegrove',
            name: 'Pinegrove Mountain Lodge',
            note: 'A cozy mountain lodge with rooms for couples, families, and groups.',
            button: 'View rooms',
            url: 'https://maps.google.com/?q=Pinegrove+Mountain+Lodge+Dahilayan+Manolo+Fortich+Bukidnon',
          },
          {
            id: 'alpine-village',
            name: 'Dahilayan Alpine Village',
            note: 'Swiss-inspired cabins in the cool Dahilayan mountains.',
            button: 'Contact property',
            url: 'https://maps.google.com/?q=Dahilayan+Alpine+Village+Manolo+Fortich+Bukidnon',
          },
        ],
        phone: '0917 622 3204',
        booking: 'When making your reservation, please let the front desk know that you are attending the Gurrea–Operio Wedding on May 16, 2027.',
      },
      {
        note: 'A separate accommodation, also in Dahilayan:',
        places: [
          {
            id: 'forest-park',
            name: 'Dahilayan Forest Park Resort',
            note: 'Relaxing mountain rooms, dining, and family activities.',
            button: 'Book a stay',
            url: 'https://maps.google.com/?q=Dahilayan+Forest+Park+Resort+Bukidnon',
          },
        ],
      },
    ],
    guestNote: {
      title: 'A little note for our guests',
      intro: 'For those traveling to celebrate with us, we have shared a few nearby accommodation options for your convenience.',
      // On a ribbon, with a bed beside it.
      ask: 'We kindly ask our guests to arrange and cover their own accommodations.',
      thanks: 'We truly appreciate you making the journey to celebrate with us and look forward to sharing this special day with you!',
    },
  },

  // Just before the RSVP. The ⁠ after the hyphen keeps "plus-ones" together on one line.
  plusOne: {
    title: 'Can I Bring a Plus One?',
    note: 'Due to limited seating, we cannot accommodate additional guests or plus-⁠ones. We hope you understand and can’t wait to share our special day with you.',
  },

  rsvp: {
    deadline: 'February 1, 2027',
    // From this moment (in the venue's time) the form takes no more replies, and says RSVPs have
    // closed. The database refuses them from the same moment (supabase/close-rsvps.sql), so change
    // both together.
    closesAt: '2027-02-01T00:00:00+08:00',
  },

  // Just after the RSVP. `banks` are the QR codes to send a gift to (InstaPay), in
  // public/images/bank.
  gifts: {
    title: 'A Note on Gifts',
    note: 'Your presence on our special day is the greatest gift of all. Should you wish to honor us with a gift, a monetary contribution toward our new life together would be warmly appreciated.',
    banks: [
      { name: 'BDO', image: '/images/bank/bdo.jpg' },
      { name: 'UnionBank', image: '/images/bank/unionbank.jpg' },
    ],
    banksNote: 'Scan with your banking app, or tap a code to save it.',
  },

  thankYou: 'We can’t wait to celebrate with you!',
}
