const API_URL = "http://192.168.50.97:8080/api";

export async function login(username: string, password: string) {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });
    console.log(res)
    return res.json();
}

export async function register(username: string, password: string) {
    const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });
    return res.json();
}

export async function fetchItems(token: string) {
    const res = await fetch(`${API_URL}/items`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
}

export async function createItem(token: string, item: { name: string; description: string }) {
    console.log(token, item.name, item.description)
    const res = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(item),
    });
    console.log(res)
    return res.json();
}

export async function updateItem(token: string, id: number, item: { name: string; description: string }) {
    const res = await fetch(`${API_URL}/items/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(item),
    });
    return res.json();
}

export async function deleteItem(token: string, id: number) {
    const res = await fetch(`${API_URL}/items/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
}
