import {useState} from "react";
import {addWish} from "./ApiCalls.ts";
import {MyHeader2} from "../../components/SingleProjectComponents.tsx";

type AddWishComponentProps = {
  userName: string;
}

const AddWishComponent = ({userName}: AddWishComponentProps) => {
  const [title, setTitle] = useState('')
  const [imageLink, setImageLink] = useState('')
  const [link, setLink] = useState('')
  const [note, setNote] = useState('')

  return (
    <>
      <MyHeader2>Add new wish</MyHeader2>
      <div style={{display: "flex", gap: 15, marginTop: "0.5em", marginBottom: "2em"}} key={title}>
        <img src={imageLink} style={{width: '30%'}} alt={`Image comes with valid image url`}/>
        <div style={{display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
          <p>Title</p>
          <input type={"text"} value={title} onChange={e => setTitle(e.target.value)}/>

          <p>Link</p>
          <input type={"text"} value={link} onChange={e => setLink(e.target.value)}/>

          <p>Image link</p>
          <input type={"text"} value={imageLink} onChange={e => setImageLink(e.target.value)}/>

          <p>Note</p>
          <input type={"text"} value={note} onChange={e => setNote(e.target.value)}/>

          <button
            style={{cursor: 'pointer', marginTop: "0.5em"}}
            onClick={() => {
              addWish(userName, title, imageLink, link, note)
                .then(() => console.log("Added"))
            }}>
            Save
          </button>
        </div>
      </div>
    </>
  )
}

export default AddWishComponent