import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import NoteItem from '../NoteItem'
import {
  MainContainer,
  Title,
  InputForm,
  NoteTitle,
  TextArea,
  AddButton,
  NotesSection,
  UlList,
  EmptyContainer,
  NoItemsImage,
  NoNotesTitle,
  NoNotesDiscription,
} from './styledComponents'

const Notes = () => {
  const [noteTitle, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [notesList, setNotesList] = useState([])

  const onChangeNote = event => {
    setNote(event.target.value)
  }

  const onChangeTitle = event => {
    setTitle(event.target.value)
  }

  const onSubmitNote = event => {
    event.preventDefault()
    const newNote = {
      id: uuidv4(),
      noteTitle,
      note,
    }
    setNotesList(prevNotes => [...prevNotes, newNote])
    setNote('')
    setTitle('')
  }

  const emptyView = () => (
    <EmptyContainer>
      <NoItemsImage
        alt="notes empty"
        src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
      />
      <NoNotesTitle>No Notes Yet</NoNotesTitle>
      <NoNotesDiscription>Notes you add will appear here</NoNotesDiscription>
    </EmptyContainer>
  )

  const notesListView = () => (
    <UlList>
      {notesList.map(each => (
        <NoteItem details={each} key={each.id} />
      ))}
    </UlList>
  )

  return (
    <MainContainer>
      <Title>Notes</Title>
      <InputForm onSubmit={onSubmitNote}>
        <NoteTitle
          type="text"
          placeholder="Title"
          value={noteTitle}
          onChange={onChangeTitle}
        />
        <TextArea
          placeholder="Take a Note..."
          onChange={onChangeNote}
          id="note"
          name="note"
          value={note}
        />
        <AddButton type="submit">Add</AddButton>
      </InputForm>

      <NotesSection>
        {notesList.length < 1 ? emptyView() : notesListView()}
      </NotesSection>
    </MainContainer>
  )
}
export default Notes
