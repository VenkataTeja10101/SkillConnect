const express = require("express");
const router = express.Router();
const driver = require("../database/db");

router.get("/seed", async (req, res) => {
    const session = driver.session();

    try {

        // Delete all existing nodes and relationships
        await session.run(`
            MATCH (n)
            DETACH DELETE n
        `);

        // Insert fresh sample data
        await session.run(`
            CREATE
            (u1:User {name:'Teja', email:'teja@gmail.com', experience:'Fresher'}),
            (u2:User {name:'Rahul', email:'rahul@gmail.com', experience:'2 Years'}),
            (u3:User {name:'Priya', email:'priya@gmail.com', experience:'1 Year'}),

            (s1:Skill {name:'Java'}),
            (s2:Skill {name:'SQL'}),
            (s3:Skill {name:'Node.js'}),

            (c1:Company {name:'Google', location:'Hyderabad'}),
            (c2:Company {name:'Amazon', location:'Bangalore'}),

            (u1)-[:HAS_SKILL]->(s1),
            (u1)-[:HAS_SKILL]->(s2),

            (u2)-[:HAS_SKILL]->(s1),
            (u2)-[:HAS_SKILL]->(s3),

            (u3)-[:HAS_SKILL]->(s2),

            (c1)-[:REQUIRES]->(s1),
            (c1)-[:REQUIRES]->(s2),

            (c2)-[:REQUIRES]->(s3),

            (u1)-[:KNOWS]->(u2),
            (u2)-[:KNOWS]->(u3)
        `);

        res.send("Sample data loaded successfully.");

    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    } finally {
        await session.close();
    }
});

module.exports = router;