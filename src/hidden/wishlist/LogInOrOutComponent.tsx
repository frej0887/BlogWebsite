import {MyNote, MyText} from "../../components/SingleProjectComponents.tsx";
import {fetchIsAdmin, fetchWishes} from "./ApiCalls.ts";
import type {Wish} from "./Wishlist.tsx";

type LogInOrOutPanelProps = {
  isAdmin: boolean;
  isLoggedIn: boolean;
  userName: string;
  setIsAdmin: (isAdmin: boolean) => void;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  setUserName: (name: string) => void;
  setWishes: (wishes: Wish[]) => void;
}

const LogInOrOutComponent = ({
                           isAdmin,
                           isLoggedIn,
                           userName,
                           setIsAdmin,
                           setIsLoggedIn,
                           setUserName,
                           setWishes
                         }: LogInOrOutPanelProps) => {
  const LogInComponent = () => {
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
              setUserName(e.target.value)
            }}
            value={userName}
            autoFocus={true}
          />
          <button
            onClick={async () => {
              const {wishes, loggedIn} = await fetchWishes(userName)
              setWishes(wishes)
              setIsLoggedIn(loggedIn)
              setIsAdmin(await fetchIsAdmin(userName))
            }}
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
          setUserName("");
          setIsLoggedIn(false);
          setIsAdmin(false)
        }}
        style={{cursor: 'pointer'}}
      >Log out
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

