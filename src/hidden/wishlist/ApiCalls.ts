import type {Wish} from "./Wishlist.tsx";

type fetchData = {
  wishes: Wish[],
  loggedIn: boolean,
}

const authHeaders = (bearerToken: string) => new Headers({
  "Authorization": "Bearer " + bearerToken.trim()
})

const wishParams = (title: string, imageLink: string, link: string, note: string) =>
  new URLSearchParams({title, link, image_link: imageLink, note})

export const fetchWishes = async (
  bearerToken: string,
): Promise<fetchData> => {

  const response = await fetch("/wishes_api/wishes", {
    method: "GET",
    headers: authHeaders(bearerToken)
  })
  if (response.ok) {
    const data = await response.json() as {wishes: Wish[]}
    return {wishes: data.wishes, loggedIn: true};
  }
  if (response.status == 401)
    return {wishes: [], loggedIn: false}
  throw new Error(`Could not fetch wish: status code ${response.status}`);
}

export const fetchIsAdmin = async (
  bearerToken: string,
): Promise<boolean> => {
  const response = await fetch("/wishes_api/users/me", {
    method: "GET",
    headers: authHeaders(bearerToken)
  });
  if (response.ok) {
    const data = await response.json() as {is_admin: boolean};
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

  const params = wishParams(newTitle, newImageLink, newLink, newNote)
  const response = await fetch(`/wishes_api/wishes/${itemId}?${params}`, {
    method: "PUT",
    headers: authHeaders(bearerToken)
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

  const params = wishParams(newTitle, newImageLink, newLink, newNote)
  const response = await fetch(`/wishes_api/wishes?${params}`, {
    method: "POST",
    headers: authHeaders(bearerToken)
  })
  if (!response.ok)
    throw new Error("Could not add wish");
}

export const deleteWish = async (
  bearerToken: string,
  itemId: number,
): Promise<void> => {

  const response = await fetch(`/wishes_api/wishes/${itemId}`, {
    method: "DELETE",
    headers: authHeaders(bearerToken)
  })
  if (!response.ok)
    throw new Error("Could not delete wish");
}

export const status = async (): Promise<void> => {
  const response = await fetch("/wishes_api/status")
  if (!response.ok)
    throw new Error("Site down");
  return
}