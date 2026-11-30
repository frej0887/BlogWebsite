import {MyNote, MyText} from "../../components/SingleProjectComponents.tsx";
import {useState} from "react";

type LogInOrOutPanelProps = {
  isAdmin: boolean;
  isLoggedIn: boolean;
  savedUserName: string;
  loginError: string;
  logIn: (name: string) => Promise<void>;
  logOut: () => void;
}

type LogInComponentProps = Pick<LogInOrOutPanelProps, 'savedUserName' | 'loginError' | 'logIn'>

const LogInComponent = ({savedUserName, loginError, logIn}: LogInComponentProps) => {
  const [name, setName] = useState(savedUserName);

  return (
    <>
      <MyText>Input your name to see the list.</MyText>
      <MyNote>Text me if you think you should have access.</MyNote>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void logIn(name)
        }}
        className={'login-form'}
      >
        <input
          type={'text'}
          name={'username'}
          autoComplete={'username'}
          onChange={(e) => setName(e.target.value)}
          value={name}
          autoFocus={true}
        />
        <button type={'submit'}>Log in
        </button>
      </form>
      {loginError
        ? <MyNote>{loginError}</MyNote>
        : <></>
      }
    </>)
};

type LogOutComponentProps = Pick<LogInOrOutPanelProps, 'logOut'>

const LogOutComponent = ({logOut}: LogOutComponentProps) => {
  return (
    <button
      className={"danger"}
      onClick={logOut}
    >
      Log out
    </button>
  )
}

const LogInOrOutComponent = (props: LogInOrOutPanelProps) => {
  const {isAdmin, isLoggedIn, savedUserName} = props

  // Keyed on the saved name so the input resets when it changes (e.g. cleared on log out)
  if (isAdmin)
    return (
      <>
        <LogInComponent key={savedUserName} {...props}/>
        <LogOutComponent {...props}/>
      </>
    )
  if (isLoggedIn)
    return <LogOutComponent {...props}/>
  return <LogInComponent key={savedUserName} {...props}/>
}

export default LogInOrOutComponent;
