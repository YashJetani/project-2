const API_URL = "http://backend:5000";

async function fetchUsers() {
    const res = await fetch(`${API_URL}/users`);
    const users = await res.json();
    const list = document.getElementById("userList");
    list.innerHTML = "";

    users.forEach(user => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${user.name} (${user.email})
            <button onclick="deleteUser(${user.id})">Delete</button>
        `;
        list.appendChild(li);
    });
}

async function addUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
    });

    fetchUsers();
}

async function deleteUser(id) {
    await fetch(`${API_URL}/users/${id}`, { method: "DELETE" });
    fetchUsers();
}

fetchUsers();
