import { GiftIcon } from '../components/Icons'
import { CAPS, NotePart } from '../components/PosterParts'
import { wedding } from '../content/wedding'

const { title, note, banks, banksNote } = wedding.gifts

// A word on gifts, just after the RSVP, laid out as the plus-one note just before it, with the bank
// QR codes to send one to on white cards, where they scan best. Each opens full size, to save.
export default function Gifts({ id }) {
  return (
    <NotePart id={id} icon={GiftIcon} title={title} note={note}>
      <ul className="mt-[max(1.25rem,5cqw)] grid w-full grid-cols-2 gap-[4cqw]">
        {banks.map(({ name, image }) => (
          <li key={name}>
            <a
              href={image}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full items-center justify-center rounded-[max(0.6rem,2cqw)] border border-[#e6d3c3] bg-white p-[2cqw] shadow-[0_1px_3px_rgb(92_43_20/0.08)]"
            >
              <img src={image} alt={`${name} QR code for sending a gift`} loading="lazy" className="h-auto w-full" />
            </a>
          </li>
        ))}
      </ul>
      <p className={`mt-[max(0.75rem,3cqw)] max-w-[70cqw] text-balance ${CAPS}`}>{banksNote}</p>
    </NotePart>
  )
}
