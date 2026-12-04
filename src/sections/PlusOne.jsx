import { NoPlusOneIcon } from '../components/Icons'
import { NotePart } from '../components/PosterParts'
import { wedding } from '../content/wedding'

const { title, note } = wedding.plusOne

// Whether guests may bring someone: the question, and the answer.
export default function PlusOne({ id }) {
  return <NotePart id={id} icon={NoPlusOneIcon} title={title} note={note} />
}
