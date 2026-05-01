
const BASE_URL = import.meta.env.VITE_API_URL
function getAuthHeaders(token){
    return {
        'Content-Type': 'application/json',
        'Authorization' : `Bearer ${token}`
    }
}
export async function getNotes(token){
    const res = await fetch(`${BASE_URL}/api/notes`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      return res;
}

export async function createNote(token, title, body){
    const res = await fetch(`${BASE_URL}/api/notes`, {
        method: 'POST',
        headers: getAuthHeaders(token),
        body: JSON.stringify({ title, body })
      })
      return res;
}
export async function deleteNote(token,id){
    const res = await fetch (`${BASE_URL}/api/notes/${id}`,{
        method: 'DELETE',
        headers: getAuthHeaders(token)
      })
      return res;
}

export async function updateNote(token,id,title,body){
    const res = await fetch(`${BASE_URL}/api/notes/${id}`,{
        method:'PUT',
        headers: getAuthHeaders(token),
        body: JSON.stringify({title,body})
    })
    return res;
}