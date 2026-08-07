# SkillConnect

SkillConnect is a graph-based skill and professional networking application built using Node.js, Express.js, and Neo4j/CognoDB.

The application connects users, their skills, and companies using a graph database. It provides company recommendations based on user skills and demonstrates friends-of-friends relationship discovery.

---

## 🚀 Live Demo

https://skillconnect-nzvr.onrender.com

---

## 📂 GitHub Repository

https://github.com/VenkataTeja10101/SkillConnect

---

## 📌 Project Overview

SkillConnect demonstrates how graph databases can be used to model relationships between users, skills, companies, and professional connections.

The application contains three main types of nodes:

- Users
- Skills
- Companies

These nodes are connected using relationships such as:

- `HAS_SKILL`
- `REQUIRES`
- `KNOWS`

The graph structure allows the application to perform relationship-based operations such as skill-based company recommendations and friends-of-friends discovery.

---

## ✨ Features

### 1. User Listing

Displays users stored in the graph database along with:

- Name
- Email
- Experience

### 2. Company Listing

Displays companies stored in the graph database along with:

- Company name
- Location

### 3. Skill-Based Company Recommendation

Recommends companies to a user based on the skills the user possesses and the skills required by companies.

For example, the application can recommend companies for **Teja** by traversing:

```text
User → HAS_SKILL → Skill ← REQUIRES ← Company

---

## 🗃️ Data Model

SkillConnect uses a graph data model with three main node types:

- **User**
- **Skill**
- **Company**

The relationships between these nodes are:

```text
User ──HAS_SKILL──> Skill
Company ──REQUIRES──> Skill
User ──KNOWS──> User

### Data Model Diagram

```mermaid
graph LR
    U[User]
    S[Skill]
    C[Company]

    U -->|HAS_SKILL| S
    C -->|REQUIRES| S
    U -->|KNOWS| U
```