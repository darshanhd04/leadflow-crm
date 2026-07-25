# LeadFlow CRM - Refactor Example

## Digital Heroes Task B

### Before & After Refactoring

---

# Objective

The purpose of this document is to demonstrate how an existing codebase can be improved without changing functionality.

Instead of rewriting the application, this example shows how business logic can be extracted from route handlers into dedicated controller functions, improving maintainability, readability, and testability.

---

# Problem Statement

Initially, the project contained business logic directly inside Express route handlers.

Although this approach works for small projects, it quickly becomes difficult to maintain as the application grows.

Problems include:

- Large route files
- Difficult testing
- Code duplication
- Poor readability
- Harder debugging

---

# Before Refactoring

```javascript
router.post("/leads", protect, async (req, res) => {
    try {

        const lead = await Lead.create({
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            company: req.body.company,
            status: "New",
            assignedTo: req.user._id
        });

        res.status(201).json({
            success: true,
            lead
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
});
```

---

# Problems with the Original Code

### Business Logic inside Routes

The route handles:

- validation
- database operations
- error handling
- response formatting

Everything is mixed together.

---

### Difficult to Test

Unit testing requires mocking the entire Express request and response objects.

---

### Poor Reusability

If another route needs the same logic, code must be duplicated.

---

### Large Route Files

As more endpoints are added, the route file becomes difficult to maintain.

---

# After Refactoring

## Route

```javascript
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    createLead
} = require("../controllers/leadController");

router.post("/", protect, createLead);

module.exports = router;
```

---

## Controller

```javascript
exports.createLead = async (req, res) => {

    try {

        const lead = await Lead.create({
            ...req.body,
            assignedTo: req.user._id
        });

        res.status(201).json({
            success: true,
            lead
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
```

---

# Benefits of Refactoring

## Separation of Concerns

Routes define endpoints.

Controllers handle business logic.

---

## Better Readability

Each file has a single responsibility.

Developers can quickly locate functionality.

---

## Easier Testing

Controllers can be tested independently using Jest and Supertest.

---

## Improved Maintainability

Future changes only affect controller logic.

Routes remain clean.

---

## Reusability

Business logic can be reused by:

- Scheduled jobs
- Background workers
- Future API versions

---

# Future Improvement

For larger applications, introduce a Service Layer.

Example

```
Routes
    ↓
Controllers
    ↓
Services
    ↓
Repositories
    ↓
MongoDB
```

This further separates:

- HTTP logic
- Business logic
- Database access

---

# Refactoring Principles Applied

- Single Responsibility Principle (SRP)
- Separation of Concerns
- Don't Repeat Yourself (DRY)
- Clean Code Practices
- Readability
- Maintainability

---

# Impact Assessment

| Area | Before | After |
|------|--------|-------|
| Readability | Medium | High |
| Testing | Difficult | Easy |
| Maintainability | Medium | High |
| Reusability | Low | High |
| Scalability | Medium | High |

---

# Conclusion

The refactoring preserves existing functionality while improving code organization, maintainability, and testability. This incremental approach reduces technical debt without requiring a risky full-system rewrite, aligning with modern software engineering best practices.

---

## Prepared For

Digital Heroes Training Task

https://digitalheroesco.com

---

**Author**

Darshan H D

LeadFlow CRM