import {MyNote, MyText} from "../../components/SingleProjectComponents.tsx";
import {fetchIsAdmin, fetchWishes} from "./ApiCalls.ts";
import type {Wish} from "./Wishlist.tsx";
import {useState} from "react";

type LogInOrOutPanelProps = {
  isAdmin: boolean;
  isLoggedIn: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  savedUserName: string;
  saveUserName: (name: string) => void;
  clearUserName: () => void;
  setWishes: (wishes: Wish[]) => void;
}

const LogInOrOutComponent = (
  {
    isAdmin,
    setIsAdmin,
    isLoggedIn,
    setIsLoggedIn,
    savedUserName,
    saveUserName,
    clearUserName,
    setWishes
  }: LogInOrOutPanelProps) => {
  const LogInComponent = () => {
    const [name, setName] = useState(savedUserName);

    const logIn = async () => {
      const {wishes, loggedIn} = await fetchWishes(name)
      setWishes(wishes)
      setIsLoggedIn(loggedIn)
      setIsAdmin(await fetchIsAdmin(name))
      saveUserName(name)
    }

    if (!isLoggedIn && savedUserName) {
      logIn().then(() => console.log("Successfully logged in!"));
    }

    return (
      <>
        <MyText>Input your name to see the list.</MyText>
        <MyNote>Text me if you think you should have access.</MyNote>
        <div style={{display: "flex", gap: 15, marginTop: "0.5em", marginBottom: "1em"}}>
          <input
            type={'text'}
            onChange={(e) => {
              setIsAdmin(false)
              setIsLoggedIn(false)
              setName(e.target.value)
            }}
            value={name}
            autoFocus={true}
          />
          <button
            onClick={async () => logIn()}
            style={{cursor: 'pointer'}}
          >Log in
          </button>
        </div>
      </>)
  };

  const LogOutComponent = () => {
    return (
      <button
        className={"danger"}
        onClick={() => {
          clearUserName();
          setIsLoggedIn(false);
          setIsAdmin(false);
        }}
        style={{cursor: 'pointer'}}
      >
        Log out
      </button>
    )
  }

  if (isAdmin)
    return (
      <>
        <LogInComponent/>
        <LogOutComponent/>
      </>
    )
  if (isLoggedIn)
    return <LogOutComponent/>
  return <LogInComponent/>
}

export default LogInOrOutComponent;

