import {useEffect, useState} from "react";
import {fetchIsAdmin, fetchWishes} from "./ApiCalls.ts";
import {MyHeader1, MyNote, MyText} from "../../components/SingleProjectComponents.tsx";
import LogInOrOutComponent from "./LogInOrOutComponent.tsx";
import EditWishComponent from "./EditWishComponent.tsx";
import AddWishComponent from "./AddWish.tsx";
import { useLocalStorage } from 'usehooks-ts'
import './wishlist.sass'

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
          <div key={title} className={'wish-row'}>
            <div className={'wish-details'}>
              <div>
                <MyText>{title}</MyText>
                {note
                  ? <MyNote>{note}</MyNote>
                  : <></>
                }
              </div>
              {link
                ? <a href={link} target={"_blank"} rel={"noopener noreferrer"}>
                  <button>Link</button>
                </a>
                : <></>
              }
            </div>
            {image_link
              ? <img src={image_link} className={'wish-image'} alt={`Image of ${title}`}/>
              : <></>
            }
          </div>
        )
      })}
    </div>
  )
}

type EditAbleWishlistProps = {
  wishes: Wish[];
  userName: string;
  refreshWishes: () => Promise<void>;
}

const EditAbleWishlist = ({wishes, userName, refreshWishes}: EditAbleWishlistProps) => {
  return (
    <div>
      {wishes.map(({title, link, image_link, note, id}) => {
        return (
          <EditWishComponent
            key={id}
            userName={userName}
            id={id}
            initImageLink={image_link}
            initLink={link}
            initNote={note}
            initTitle={title}
            onWishDeleted={refreshWishes}
          />
        )
      })}
      <AddWishComponent
        userName={userName}
        onWishAdded={refreshWishes}
      />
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
  isEditing: boolean;
  refreshWishes: () => Promise<void>;
}

const WishlistSelector = ({wishes, userName, isAdmin, isLoggedIn, isEditing, refreshWishes}: WishlistSelectorProps) => {
  if (isAdmin && isEditing)
    return <EditAbleWishlist
      wishes={wishes}
      userName={userName}
      refreshWishes={refreshWishes}
    />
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
  const [isEditing, setIsEditing] = useState(false)

  const logOut = () => {
    removeUserName()
    setWishes([])
    setIsLoggedIn(false)
    setIsAdmin(false)
    setIsEditing(false)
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

  const refreshWishes = async () => {
    const {wishes} = await fetchWishes(userName)
    setWishes(wishes)
  }

  // Log in once with the saved name when the page loads
  useEffect(() => {
    if (userName)
      void logIn(userName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={'wishlist'}>
      <MyHeader1>Wishlist</MyHeader1>
      <LogInOrOutComponent
        isAdmin={isAdmin}
        isLoggedIn={isLoggedIn}
        savedUserName={userName}
        loginError={loginError}
        logIn={logIn}
        logOut={logOut}
      />

      {isAdmin
        ? <button
          onClick={() => setIsEditing(!isEditing)}
          className={'edit-toggle'}
        >
          {isEditing ? "View" : "Edit"}
        </button>
        : <></>
      }

      <div>
        <WishlistSelector
          wishes={wishes}
          userName={userName}
          isAdmin={isAdmin}
          isLoggedIn={isLoggedIn}
          isEditing={isEditing}
          refreshWishes={refreshWishes}
        />
      </div>
    </div>
  )
}

export default Wishlist;
