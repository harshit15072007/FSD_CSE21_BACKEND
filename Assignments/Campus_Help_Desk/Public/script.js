const form = document.getElementById("requestForm");
const requestsDiv = document.getElementById("requests");

function loadRequests() {
    fetch("/api/requests")
        .then(res => res.json())
        .then(data => {
            requestsDiv.innerHTML = "";

            data.forEach(r => {
                requestsDiv.innerHTML += `
                    <div class="request">
                        <h3>${r.name}</h3>
                        <p>Email: ${r.email}</p>
                        <p>Category: ${r.category}</p>
                        <p>Description: ${r.description}</p>
                        <p>Priority: ${r.priority}</p>

                        <button onclick="updateRequest(${r.id})">
                            Update
                        </button>

                        <button onclick="deleteRequest(${r.id})">
                            Delete
                        </button>
                    </div>
                `;
            });
        });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        category: document.getElementById("category").value,
        description: document.getElementById("description").value,
        priority: document.getElementById("priority").value
    };

    fetch("/api/requests", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => {
        form.reset();
        loadRequests();
    });
});

function deleteRequest(id) {
    fetch(`/api/requests/${id}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(() => loadRequests());
}

function updateRequest(id) {
    const name = prompt("Student Name:");
    const email = prompt("Email:");
    const category = prompt("Category:");
    const description = prompt("Problem Description:");
    const priority = prompt("Priority:");

    const data = {
        name,
        email,
        category,
        description,
        priority
    };

    fetch(`/api/requests/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => loadRequests());
}

loadRequests();