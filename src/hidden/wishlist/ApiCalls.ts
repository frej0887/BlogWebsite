import type {Wish} from "./Wishlist.tsx";

type fetchData = {
  wishes: Wish[],
  loggedIn: boolean,
}

export const fetchWishes = async (
  bearerToken: string,
): Promise<fetchData> => {

  const response = await fetch("/wishes_api/wishes", {
    method: "GET",
    headers: new Headers({
      "Authorization": "Bearer " + bearerToken.toLocaleLowerCase().trim()
    })
  })
  if (response.ok) {
    const data = await response.json()
    return {wishes: data.wishes, loggedIn: true};
  }
  return {wishes: [], loggedIn: false};
}

export const fetchIsAdmin = async (
  bearerToken: string,
): Promise<boolean> => {
  const response = await fetch("/wishes_api/users/me", {
    method: "GET",
    headers: new Headers({
      "Authorization": "Bearer " + bearerToken
    })
  });
  if (response.ok) {
    const data = await response.json();
    console.log("Admin", data.is_admin);
    return data.is_admin
  }
  return false
}

export const editWish = async (
  bearerToken: string,
  itemId: number,
  newTitle: string,
  newImageLink: string,
  newLink: string,
  newNote: string,
): Promise<void> => {

  const response = await fetch(`/wishes_api/wishes/${itemId}?title=${newTitle}&link=${newLink}&image_link=${newImageLink}&note=${newNote}`, {
    method: "PUT",
    headers: new Headers({
      "Authorization": "Bearer " + bearerToken
    })
  })
  if (!response.ok)
    throw new Error("Could not edit wish");
}

export const addWish = async (
  bearerToken: string,
  newTitle: string,
  newImageLink: string,
  newLink: string,
  newNote: string,
): Promise<void> => {

  const response = await fetch(`/wishes_api/wishes?title=${newTitle}&link=${newLink}&image_link=${newImageLink}&note=${newNote}`, {
    method: "POST",
    headers: new Headers({
      "Authorization": "Bearer " + bearerToken
    })
  })
  if (!response.ok)
    throw new Error("Could not edit wish");
}

export const deleteWish = async (
  bearerToken: string,
  itemId: number,
): Promise<void> => {

  const response = await fetch(`/wishes_api/wishes/${itemId}`, {
    method: "DELETE",
    headers: new Headers({
      "Authorization": "Bearer " + bearerToken
    })
  })
  if (!response.ok)
    throw new Error("Could not delete wish");
}