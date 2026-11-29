import {useState} from "react";
import {MyHeader1, MyNote, MyText} from "../components/SingleProjectComponents.tsx";

type Wish = {
  id: number,
  title: string,
  link: string,
  image_link: string,
  note: string,
}

const Wishlist = () => {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [userName, setUserName] = useState('')
  // const [isAdmin, setIsAdmin] = useState(false)

  const fetchWishes = () => {
    fetch("/wishes_api/wishes", {
      method: "GET",
      headers: new Headers({
        "Authorization": "Bearer " + userName.toLocaleLowerCase().trim()
      })
    })
      .then((data) => data.json())
      .then((data) => {
        console.log(data.wishes)
        if (data.message)
          setWishes([])
        else
          setWishes(data.wishes);
      });
  }

  // const checkIsAdmin = () => {
  //   fetch("/wishes_api/users/me", {
  //     method: "GET",
  //     headers: new Headers({
  //       "Authorization": "Bearer " + userName
  //     })
  //   })
  //   .then((data) => data.json())
  //   .then((data) => {
  //     setIsAdmin(data.is_admin == true)
  //   });
  // }


  return (
    <>
      <MyHeader1>Wishlist</MyHeader1>
      <MyText>Input your name to see the list.</MyText>
      <MyNote>Text me if you think you should have access.</MyNote>
      <div style={{display: "flex", gap: 15, marginTop: "0.5em", marginBottom: "1em"}}>
        <input
          type={'text'}
          onChange={(e) => setUserName(e.target.value)}
          value={userName}
        />
        <button
          onClick={() => {
            fetchWishes()
            // checkIsAdmin()
          }}
          style={{cursor: 'pointer'}}
        >Log in</button>
      </div>

      <div>
        {wishes ===undefined || wishes.length == 0
          ? <MyText>You don't have access</MyText>
          : wishes.map(({title, link, image_link, note}) => {
            return (
              <div style={{display: "flex", gap: 15, marginTop: "0.5em", marginBottom: "2em"}}>
                <img src={image_link} style={{width: '30%'}} alt={`Image of ${title}`}/>
                <div style={{display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
                  <div>
                    <MyText>{title}</MyText>
                    {note
                      ? <MyNote>{note}</MyNote>
                      : <></>
                    }
                  </div>
                  <a href={link} target={"_blank"}><button style={{cursor: 'pointer'}}>Link</button></a>
                </div>
              </div>
            )
          })
        }
      </div>
    </>
  )
}

export default Wishlist;
