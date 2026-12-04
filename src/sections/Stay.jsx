import { Ornament } from '../components/Botanicals'
import { BedIcon, PhoneIcon } from '../components/Icons'
import { CAPS, ITALIC, OutlineButton, Part } from '../components/PosterParts'
import { wedding } from '../content/wedding'

const { note, groups, guestNote } = wedding.stay

// The line on why the places are here, and the one before a group.
const LEAD = 'mx-auto max-w-[58cqw] text-center text-[max(0.95rem,2.6cqw)] leading-snug text-balance italic'
// The cards and the note reach a little past the words around them, nearer the gold frame, so the
// places inside keep their room. INSET is how far a group's places, and its band, sit in from the
// sides of its card.
const WIDE = '-mx-[2cqw]'
const INSET = 'px-[3cqw]'

// A fine gold line, as long as `className` makes it.
const Line = ({ className }) => <span aria-hidden="true" className={`h-px bg-gold/55 ${className}`} />

// A Philippine mobile number, to call from anywhere: its leading 0 becomes the country's +63.
const tel = (phone) => `tel:+63${phone.replace(/\D/g, '').slice(1)}`

// One place: its drawing (cut from the user's design) on the left, and on the right of a fine upright
// rule its name, what it's like and a button out to it. The words never get narrower than their
// longest button; on a phone, where the words are at their smallest, the drawing gives way instead.
function Place({ place }) {
  return (
    <div className="grid grid-cols-[minmax(0,32cqw)_1px_minmax(10.5rem,1fr)] items-center gap-x-[3.5cqw]">
      <img src={`/images/stay/${place.id}.webp`} alt="" loading="lazy" className="h-auto w-full" />
      <span aria-hidden="true" className="w-px self-stretch bg-gold/50" />
      <div className="flex flex-col items-start gap-[max(0.5rem,1.8cqw)] text-left">
        <h3 className="text-[max(0.8rem,3cqw)] leading-tight font-semibold tracking-[0.14em] text-balance uppercase">{place.name}</h3>
        <p className={`text-balance ${ITALIC}`}>{place.note}</p>
        <OutlineButton href={place.url}>{place.button}</OutlineButton>
      </div>
    </div>
  )
}

// A group of places in a fine outlined card, with the page's small ornament between them. Places
// that share a front desk end with its phone number and what to tell it when booking, on a soft band.
function Group({ group: { places, phone, booking } }) {
  return (
    <div className={`${WIDE} overflow-hidden rounded-[max(0.75rem,2.5cqw)] border border-gold/35`}>
      <ul className={`${INSET} py-[max(1.25rem,5cqw)]`}>
        {places.map((place, i) => (
          <li key={place.id}>
            {i > 0 && (
              <div aria-hidden="true" className="flex items-center justify-center gap-[1.5cqw] py-[max(1rem,3.5cqw)]">
                <Line className="w-[10cqw]" />
                <Ornament className="size-[max(0.6rem,2cqw)]" />
                <Line className="w-[10cqw]" />
              </div>
            )}
            <Place place={place} />
          </li>
        ))}
      </ul>
      {phone && (
        <div className={`border-t border-[#e9d9cb] bg-[#f6efe8] ${INSET} pt-[max(1rem,4cqw)] pb-[max(1.1rem,4.5cqw)] text-center`}>
          <p className={CAPS}>Reservations</p>
          <a href={tel(phone)} className="mt-[max(0.4rem,1.5cqw)] inline-flex items-center gap-[0.45em] text-[max(1.05rem,3.6cqw)] leading-none font-semibold tracking-[0.06em] lining-nums">
            <PhoneIcon className="size-[0.85em]" strokeWidth={1.5} />
            {phone}
          </a>
          <p className={`mx-auto mt-[max(0.6rem,2.4cqw)] max-w-[64cqw] text-balance lining-nums ${ITALIC}`}>{booking}</p>
        </div>
      )}
    </div>
  )
}

// The note for guests, in a soft box: its heading between two fine lines, why the places are here,
// what guests are asked on a ribbon (pointed at either end) with a bed beside it, and a thank-you.
function GuestNote() {
  const { title, intro, ask, thanks } = guestNote
  return (
    <div className={`${WIDE} mt-[max(1.75rem,7cqw)] rounded-[max(0.75rem,2.5cqw)] border border-[#e9d9cb] bg-[#f6efe8] px-[7cqw] pt-[max(1.25rem,4.5cqw)] pb-[max(1.5rem,5cqw)] text-center`}>
      <h3 className="flex items-center justify-center gap-[2.5cqw] text-[max(0.8rem,2.7cqw)] leading-snug font-semibold tracking-[0.14em] uppercase">
        <Line className="w-[6cqw] shrink-0" />
        {/* The letter spacing also follows the last letter; pulled back so the words sit centred. */}
        <span className="-mr-[0.14em] text-balance">{title}</span>
        <Line className="w-[6cqw] shrink-0" />
      </h3>
      <p className={`mt-[max(0.6rem,2.6cqw)] text-balance ${ITALIC}`}>{intro}</p>
      <p className="relative mx-[1cqw] mt-[max(0.9rem,3.4cqw)] flex items-center justify-center gap-[3cqw] rounded-[max(0.5rem,1.8cqw)] bg-[#efe1d3] px-[6cqw] py-[max(0.75rem,2.6cqw)] text-left before:absolute before:top-1/2 before:left-0 before:size-[max(0.6rem,2cqw)] before:-translate-1/2 before:rotate-45 before:rounded-[1px] before:bg-inherit after:absolute after:top-1/2 after:right-0 after:size-[max(0.6rem,2cqw)] after:translate-x-1/2 after:-translate-y-1/2 after:rotate-45 after:rounded-[1px] after:bg-inherit">
        <BedIcon className="size-[max(2rem,8cqw)] shrink-0" strokeWidth={1.1} />
        <span aria-hidden="true" className="w-px self-stretch bg-cocoa/55" />
        <span className="text-[max(0.9rem,2.6cqw)] leading-snug font-semibold text-balance italic">{ask}</span>
      </p>
      <p className={`mt-[max(0.9rem,3.4cqw)] text-balance ${ITALIC}`}>{thanks}</p>
    </div>
  )
}

// Where to stay, after the user's design: a line on why, the places near the venue in their groups,
// and a note for guests.
export default function Stay({ id }) {
  return (
    <Part id={id} title="Where to Stay" large>
      <p className={`-mt-[max(0.5rem,2cqw)] ${LEAD}`}>{note}</p>
      {groups.map((group) => (
        <div key={group.places[0].id} className="mt-[max(1.25rem,5cqw)]">
          {group.note && <p className={`mb-[max(0.9rem,3.5cqw)] ${LEAD}`}>{group.note}</p>}
          <Group group={group} />
        </div>
      ))}
      <GuestNote />
    </Part>
  )
}
