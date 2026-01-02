const apiUrl = window.env.API_END_POINT; // safely access env

console.log(apiUrl)
export const getUsers = () => fetch(`${apiUrl}/users`).then(res => res.json())

export const createUser = (user) => fetch(`${apiUrl}/users`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
}).then(res => res.json())

export const updateUser = (id,data)=> fetch(`${apiUrl}/users/${id}`, {
    method: "PUT",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
}).then(res => res.json())

export const deleteUser = (id) => fetch(`${apiUrl}/users/${id}`, {
    method: "DELETE"
}).then(res => res.json())