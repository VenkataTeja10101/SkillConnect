const express = require("express");
const router = express.Router();
const driver = require("../database/db");

router.get("/friends/:name", async (req, res) => {

    const session = driver.session();

    try {

        const result = await session.run(
            `
            MATCH (u:User {name:$name})-[:KNOWS]->(:User)-[:KNOWS]->(friend:User)
            RETURN DISTINCT friend.name AS friend
            `,
            { name: req.params.name }
        );

        const friends = result.records.map(record => ({
            friend: record.get("friend")
        }));

        res.json(friends);

    } catch (err) {

        console.error(err);
        res.status(500).send(err.message);

    } finally {

        await session.close();

    }

});

module.exports = router;