async function loadUsers() {
    const res = await fetch("/users");
    const users = await res.json();

    let html = "<h2>Users</h2><ul>";

    users.forEach(user => {
        html += `<li><b>${user.name}</b><br>
        ${user.email}<br>
        Experience: ${user.experience}</li><br>`;
    });

    html += "</ul>";

    document.getElementById("output").innerHTML = html;
}

async function loadCompanies() {
    const res = await fetch("/companies");
    const companies = await res.json();

    let html = "<h2>Companies</h2><ul>";

    companies.forEach(company => {
        html += `<li><b>${company.name}</b><br>
        ${company.location}</li><br>`;
    });

    html += "</ul>";

    document.getElementById("output").innerHTML = html;
}

async function recommend() {
    const res = await fetch("/recommend/Teja");
    const companies = await res.json();

    let html = "<h2>Recommended Companies for Teja</h2><ul>";

    companies.forEach(company => {
        html += `<li><b>${company.company}</b><br>
        ${company.location}</li><br>`;
    });

    html += "</ul>";

    document.getElementById("output").innerHTML = html;
}

async function friends() {
    const res = await fetch("/friends/Teja");
    const friends = await res.json();

    let html = "<h2>Friends of Friends</h2><ul>";

    friends.forEach(friend => {
        html += `<li>${friend.friend}</li>`;
    });

    html += "</ul>";

    document.getElementById("output").innerHTML = html;
}