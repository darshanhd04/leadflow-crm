const request = require("supertest");
const app = require("../src/app");
const Lead = require("../src/models/Lead");

describe("Public Lead", () => {

    beforeEach(async () => {
        await Lead.deleteMany({});
    });

    test("Submit Lead", async () => {

        const res = await request(app)
            .post("/api/public/leads")
            .send({
                name: "Visitor",
                email: "visitor@test.com",
                phone: "9999999999",
                company: "ABC Pvt Ltd"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.success).toBe(true);

    });

});