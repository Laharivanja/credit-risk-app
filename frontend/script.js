let token = "";

document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (data.token) {
        token = data.token;
        window.location.href = "dashboard.html";
    } else {
        alert("Login failed");
    }
});

async function signup() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    await fetch("http://localhost:4000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });
    alert("User registered! Please login.");
}

async function uploadJson() {
    const file = document.getElementById("jsonFile").files[0];
    const text = await file.text();
    const json = JSON.parse(text);

    const res = await fetch("http://localhost:4000/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
        body: JSON.stringify(json)
    });

    const data = await res.json();
    document.getElementById("result").innerText = JSON.stringify(data, null, 2);
}
