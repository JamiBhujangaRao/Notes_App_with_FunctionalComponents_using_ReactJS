import styled from 'styled-components'

export const MainContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction:column;
  align-items: center;
`
export const Title = styled.h1`
  font-family: Bree Serif;
  font-size: 35px;
  color: #4c63b6;
  font-weight: 500;
`
export const InputForm = styled.form`
  height: 50%;
  width: 80%;
  box-shadow: 0px 4px 16px 0px #bfbfbf;
  display: flex;
  flex-direction: column;
  padding: 18px;
  border-radius:5px;
  margin-bottom:30px;
`
export const NoteTitle = styled.input`
  height: 35px;
  width: 100%;
  border: 0;
 outline: none;
  padding: 5px 10px;
  inline: none;
  font-size: 18px;
  font-family: Roboto;
  
`
export const TextArea = styled.textarea`
  height:100%;
  width: 100%;
  border: 0;
  outline: none;
  padding: 5px 10px;
  inline: none;
  font-size: 17px;
  font-family: Roboto;
  margin-bottom:20px;
  margin-top:20px;
`
export const AddButton = styled.button`
  background-color: #4c63b6;
  padding: 8px 15px;
  color: white;
  font-size: 17px;
  font-weight:500;
  border-radius: 03px;
  margin-left: auto;
  border:0;
`
export const NotesSection = styled.div`
  height: 100%;
  width: 80%;
`
export const UlList = styled.ul`

  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
`
export const EmptyContainer = styled.div`
height:100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`
export const NoItemsImage = styled.img`
  height: 18vh;
`
export const NoNotesTitle = styled.h1`
  font-family: Roboto;
  font-size: 25px;
  font-weight: bold;
  color: #1e293b;
`
export const NoNotesDiscription = styled.p`
  font-family: Roboto;
  font-size: 18px;
  color: #334155;
`
