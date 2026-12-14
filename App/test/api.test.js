const test = require("node:test")
const assert = require("node:assert")

test("/admin sans token renvoie 401", async function () {
    const res = await fetch("http://localhost:3000/admin");
    assert.strictEqual(res.status, 401)
});

test("/login mauvais mot de passe = 401", async function () {
    const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email : "test@test.com", password: "faux" })
    });
    assert.strictEqual(res.status, 401);
});

test("/admin avec user simple = 403", async function () {
    const compte = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "user@test.com", password: "motdepasse"})
    };
    await fetch("http://localhost:3000/register", compte);
    const login = await fetch("http://localhost:3000/login", compte);
    const data = await login.json();

    const res = await fetch("http://localhost:3000/admin", {
        headers: { Authorization: "Bearer " + data.token }
    });
    assert.strictEqual(res.status, 403)
});

test("/db-check = 200", async function () {
    const res = await fetch ("http://localhost:3000/db-check");
    assert.strictEqual(res.status, 200);
});