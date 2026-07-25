const request = require("supertest");
const app = require("../src/app");
const User = require("../src/models/User");
const Lead = require("../src/models/Lead");

describe("Lead APIs", () => {

    let token = "";

    beforeAll(async () => {
        await User.deleteMany({});
        await Lead.deleteMany({});

        // Register admin user so login succeeds
        await request(app)
            .post("/api/auth/register")
            .send({
                fullName: "Admin User",
                email: "admin@gmail.com",
                password: "123456",
                role: "admin"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "admin@gmail.com",
                password: "123456"
            });

        token = login.body.token;
    });

    test("Create Lead", async () => {

        const res = await request(app)
            .post("/api/leads")
            .set("Authorization", `Bearer ${token}`)
            .send({
                name: "John",
                email: "john@test.com",
                phone: "9999999999"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.success).toBe(true);

    });

    test("Get Leads", async () => {

        const res = await request(app)
            .get("/api/leads")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);
        expect(Array.isArray(res.body.leads)).toBe(true);

    });

});