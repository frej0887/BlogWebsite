import {useState} from "react";
import {addWish} from "./ApiCalls.ts";
import {MyHeader2} from "../../components/SingleProjectComponents.tsx";

type AddWishComponentProps = {
  userName: string;
  onWishAdded: () => Promise<void>;
}

const AddWishComponent = ({userName, onWishAdded}: AddWishComponentProps) => {
  const [title, setTitle] = useState('')
  const [imageLink, setImageLink] = useState('')
  const [link, setLink] = useState('')
  const [note, setNote] = useState('')

  const hasTitle = title.trim() !== ''
  const hasInput =title !== '' || imageLink !== '' || link !== '' || note !== ''

  const clearFields = () => {
    setTitle('')
    setImageLink('')
    setLink('')
    setNote('')
  }

  return (
    <>
      <MyHeader2>Add new wish</MyHeader2>
      <div className={'wish-row'}>
        <div className={'wish-details'}>
          <p>Title <span className={'required'}>*</span></p>
          <input
            type={"text"}
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <p>Link</p>
          <input
            type={"text"}
            value={link}
            onChange={e => setLink(e.target.value)}
          />

          <p>Image link</p>
          <input
            type={"text"}
            value={imageLink}
            onChange={e => setImageLink(e.target.value)}
          />

          <p>Note</p>
          <input
            type={"text"}
            value={note}
            onChange={e => setNote(e.target.value)}
          />

          <div className={'wish-buttons'}>
            <button
              disabled={!hasTitle}
              onClick={async () => {
                try {
                  await addWish(userName, title, imageLink, link, note)
                  clearFields()
                  await onWishAdded()
                } catch (error) {
                  console.error("Could not add wish", error)
                }
              }}
            >
              Save
            </button>
            <button
              className={'danger'}
              disabled={!hasInput}
              onClick={clearFields}
            >
              Clear
            </button>
          </div>
        </div>
        {imageLink
          ? <img
            src={imageLink}
            className={'wish-image'}
            alt={`Image comes with valid image url`}
          />
          : <></>
        }
      </div>
    </>
  )
}

export default AddWishComponent