import {useEffect, useState} from "react";
import {fetchIsAdmin, fetchWishes} from "./ApiCalls.ts";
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

type ReadOnlyWishlistProps = {
  wishes: Wish[];
}

const ReadOnlyWishlist = ({wishes}: ReadOnlyWishlistProps) => {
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

type EditAbleWishlistProps = {
  wishes: Wish[];
  userName: string;
}

const EditAbleWishlist = ({wishes, userName}: EditAbleWishlistProps) => {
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

type WishlistSelectorProps = {
  wishes: Wish[];
  userName: string;
  isAdmin: boolean;
  isLoggedIn: boolean;
}

const WishlistSelector = ({wishes, userName, isAdmin, isLoggedIn}: WishlistSelectorProps) => {
  if (isAdmin)
    return <EditAbleWishlist wishes={wishes} userName={userName}/>
  if (isLoggedIn && (wishes === undefined || wishes.length == 0))
    return <NotAbleWishlist/>
  return <ReadOnlyWishlist wishes={wishes}/>
}

const Wishlist = () => {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [userName, setUserName, removeUserName] = useLocalStorage('username', '')
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginError, setLoginError] = useState('')

  const logOut = () => {
    removeUserName()
    setWishes([])
    setIsLoggedIn(false)
    setIsAdmin(false)
  }

  const logIn = async (name: string) => {
    setLoginError('')
    try {
      const {wishes, loggedIn} = await fetchWishes(name)
      if (!loggedIn) {
        logOut()
        setLoginError("Could not log in with that name.")
        return
      }
      setWishes(wishes)
      setIsLoggedIn(true)
      setIsAdmin(await fetchIsAdmin(name))
      setUserName(name)
    } catch (error) {
      console.error("Login failed", error)
      setLoginError("Could not reach the server. Try again later.")
    }
  }

  // Log in once with the saved name when the page loads
  useEffect(() => {
    if (userName)
      logIn(userName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <MyHeader1>Wishlist</MyHeader1>
      <LogInOrOutComponent
        isAdmin={isAdmin}
        isLoggedIn={isLoggedIn}
        savedUserName={userName}
        loginError={loginError}
        logIn={logIn}
        logOut={logOut}
      />

      <div>
        <WishlistSelector wishes={wishes} userName={userName} isAdmin={isAdmin} isLoggedIn={isLoggedIn}/>
      </div>
    </>
  )
}

export default Wishlist;
