const request = require("supertest");
const app = require("../src/server");

describe("API Tests", () => {

    test("GET /inventory returns data", async () => {
        const res = await request(app).get("/api/inventory");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test("POST /ask-ai requires a question", async () => {
        const res = await request(app).post("/api/ask-ai").send({});
        expect(res.statusCode).toBe(400);
    });

});
