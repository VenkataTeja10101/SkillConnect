const express = require("express");
const router = express.Router();
const driver = require("../database/db");

router.get("/companies", async (req, res) => {

    const session = driver.session();

    try {

        const result = await session.run(
            "MATCH (c:Company) RETURN c.name AS name, c.location AS location"
        );

        const companies = result.records.map(record => ({
            name: record.get("name"),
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