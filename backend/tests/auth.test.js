const request = require("supertest");
const app = require("../src/app");
const User = require("../src/models/User");

describe("Authentication", () => {
    beforeEach(async () => {
        await User.deleteMany({});
    });

    test("Register User", async () => {
        const res = await request(app)
            .post("/api/auth/register")
            .send({
                fullName: "Test User",
                email: "test@test.com",
                password: "123456"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.token).toBeDefined();
    });

    test("Login User", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                fullName: "Test User",
                email: "test@test.com",
                password: "123456"
            });

        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@test.com",
                password: "123456"
            });

        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.token).toBeDefined();
    });
});