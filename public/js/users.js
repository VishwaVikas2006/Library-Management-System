const API = "/api/users";

async function addUser() {
  const memberId = document.getElementById("memberId").value.trim();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!memberId || !name || !phone) {
    alert("Please fill in member ID, name, and phone.");
    return;
  }

  try {
    const response = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ memberId, name, phone })
    });

    const data = await response.json();
    if (!response.ok) {
      alert(data.message || "Unable to add user.");
      return;
    }

    document.getElementById("memberId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    alert("User Added");
    loadUsers();
  } catch (error) {
    alert("Network error while adding user.");
  }
}

async function loadUsers() {
  try {
    const response = await fetch(API);
    if (!response.ok) {
      throw new Error("Failed to load users.");
    }

    const users = await response.json();
    let html = "";

    users.forEach(user => {
      html += `
        <div class="user-item">
            <strong>${user.memberId}</strong> - ${user.name} - ${user.phone}
        </div>`;
    });

    document.getElementById("userList").innerHTML = html;
  } catch (error) {
    document.getElementById("userList").innerHTML = "<p>Error loading users.</p>";
  }
}

loadUsers();