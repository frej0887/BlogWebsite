import {useState} from "react";
import {deleteWish, editWish} from "./ApiCalls.ts";
import {wishImageStyle} from "./wishStyles.ts";

type EditWishComponentProps = {
  userName: string;
  id: number;
  initTitle: string,
  initImageLink: string,
  initLink: string,
  initNote: string,
  onWishDeleted: () => Promise<void>;
}

const EditWishComponent = ({userName, id, initImageLink, initLink, initNote, initTitle, onWishDeleted}: EditWishComponentProps) => {
  const [title, setTitle] = useState(initTitle)
  const [imageLink, setImageLink] = useState(initImageLink)
  const [link, setLink] = useState(initLink)
  const [note, setNote] = useState(initNote)

  const hasChanges =
    title !== initTitle || imageLink !== initImageLink || link !== initLink || note !== initNote

  const hasTitle = title.trim() !== ''

  const restoreOriginalValues = () => {
    setTitle(initTitle)
    setImageLink(initImageLink)
    setLink(initLink)
    setNote(initNote)
  }

  return (
    <div style={{display: "flex", gap: 15, marginTop: "0.5em", marginBottom: "2em"}} key={id}>
      <div style={{display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1}}>
        <p>Title <span className={'required'}>*</span></p>
        <input type={"text"} value={title} onChange={e => setTitle(e.target.value)}/>

        <p>Link</p>
        <input type={"text"} value={link} onChange={e => setLink(e.target.value)}/>

        <p>Image link</p>
        <input type={"text"} value={imageLink} onChange={e => setImageLink(e.target.value)}/>

        <p>Note</p>
        <input type={"text"} value={note} onChange={e => setNote(e.target.value)}/>

        <div style={{display: "flex", gap: 15, marginTop: "0.5em"}} key={title}>
          <button
            style={{cursor: hasTitle ? 'pointer' : 'not-allowed'}}
            disabled={!hasTitle}
            onClick={async () => {
              try {
                await editWish(userName, id, title, imageLink, link, note)
              } catch (error) {
                console.error("Could not edit wish", error)
              }
            }}>
            Save
          </button>
          <button
            className={'danger'}
            style={{cursor: hasChanges ? 'pointer' : 'not-allowed'}}
            disabled={!hasChanges}
            onClick={restoreOriginalValues}>
            Restore
          </button>
          <button
            className={'danger'}
            style={{cursor: 'pointer'}}
            onClick={async () => {
              try {
                await deleteWish(userName, id)
                await onWishDeleted()
              } catch (error) {
                console.error("Could not delete wish", error)
              }
            }}>
            Delete
          </button>
        </div>
      </div>
      {imageLink
        ? <img src={imageLink} style={wishImageStyle} alt={`Image of ${title}`}/>
        : <></>
      }
    </div>
  )
}
/* TODO
* Fix login funkynality
*/

export default EditWishComponent