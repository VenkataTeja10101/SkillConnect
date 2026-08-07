const express = require("express");
const router = express.Router();
const driver = require("../database/db");

router.get("/users", async (req, res) => {

    const session = driver.session();

    try {

        const result = await session.run(
            "MATCH (u:User) RETURN u.name AS name, u.email AS email, u.experience AS experience"
        );

        const users = result.records.map(record => ({
            name: record.get("name"),
            email: record.get("email"),
            experience: record.get("experience")
        }));

        res.json(users);

    } catch (err) {

        console.error(err);
        res.status(500).send(err.message);

    } finally {

        await session.close();

    }

});

module.exports = router;