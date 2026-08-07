const express = require("express");
const router = express.Router();
const driver = require("../database/db");

router.get("/recommend/:name", async (req, res) => {

    const session = driver.session();

    try {

        const name = req.params.name;

        const result = await session.run(
            `
            MATCH (u:User {name:$name})-[:HAS_SKILL]->(s:Skill)<-[:REQUIRES]-(c:Company)
            RETURN DISTINCT c.name AS company, c.location AS location
            `,
            { name }
        );

        const companies = result.records.map(record => ({
            company: record.get("company"),
            location: record.get("location")
        }));

        res.json(companies);

    } catch (err) {

        console.error(err);
        res.status(500).send(err.message);

    } finally {

        await session.close();

    }

});

module.exports = router;