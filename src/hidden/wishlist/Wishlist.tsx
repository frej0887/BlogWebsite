import {useState} from "react";
import {MyHeader1, MyNote, MyText} from "../../components/SingleProjectComponents.tsx";
import LogInOrOutComponent from "./LogInOrOutComponent.tsx";
import EditWishComponent from "./EditWishComponent.tsx";
import AddWishComponent from "./AddWish.tsx";
import { useLocalStorage } from 'usehooks-ts'

export type Wish = {
  id: number,
  title: string,
  link: string,
  image_link: string,
  note: string,
}

const Wishlist = () => {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [userName, setUserName, removeUserName] = useLocalStorage('username', '')
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const Wishlist = () => {
    return (
      <div>
        {wishes.map(({title, link, image_link, note}) => {
          return (
            <div style={{display: "flex", gap: 15, marginTop: "0.5em", marginBottom: "2em"}} key={title}>
              <img src={image_link} style={{width: '30%'}} alt={`Image of ${title}`}/>
              <div style={{display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
                <div>
                  <MyText>{title}</MyText>
                  {note
                    ? <MyNote>{note}</MyNote>
                    : <></>
                  }
                </div>
                <a href={link} target={"_blank"}>
                  <button style={{cursor: 'pointer'}}>Link</button>
                </a>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  const EditAbleWishlist = () => {
    return (
      <div>
        {wishes.map(({title, link, image_link, note, id}) => {
          return (
            <EditWishComponent userName={userName} id={id} initImageLink={image_link} initLink={link} initNote={note} initTitle={title}/>
          )
        })}
        <AddWishComponent userName={userName}/>
      </div>
    )
  }

  const NotAbleWishlist = () => {
    return (<MyText>You don't have access</MyText>)
  }

  const WishlistSelector = () => {
    if (isAdmin)
      return <EditAbleWishlist/>
    if (isLoggedIn && (wishes === undefined || wishes.length == 0))
      return <NotAbleWishlist/>
    return <Wishlist/>
  }

  return (
    <>
      <MyHeader1>Wishlist</MyHeader1>
      <LogInOrOutComponent
        isAdmin={isAdmin}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        savedUserName={userName}
        saveUserName={setUserName}
        clearUserName={removeUserName}
        setIsAdmin={setIsAdmin}
        setWishes={setWishes}
      />

      <div>
        <WishlistSelector/>
      </div>
    </>
  )
}

export default Wishlist;
