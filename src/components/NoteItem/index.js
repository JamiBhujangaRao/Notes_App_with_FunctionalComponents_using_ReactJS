import {EachNoteContainer, NoteTitle, Note} from './styledComponents'

const NoteItem = props => {
  const {details} = props
  const {noteTitle, note} = details
  console.log(details)

  return (
    <EachNoteContainer>
      <NoteTitle>{noteTitle}</NoteTitle>
      <Note>{note}</Note>
    </EachNoteContainer>
  )
}
export default NoteItem
