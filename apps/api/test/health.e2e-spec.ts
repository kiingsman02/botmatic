import "reflect-metadata";
import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AppModule } from "../src/app.module";

describe("Botmatic API Health (HTTP)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();

    app.setGlobalPrefix("api");

    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it("GET /api/health should return HTTP 200", async () => {
    await request(app.getHttpServer()).get("/api/health").expect(200);
  });

  it("should return the expected health response", async () => {
    const response = await request(app.getHttpServer()).get("/api/health").expect(200);

    expect(response.body).toEqual({
      status: "ok",
      service: "botmatic-api",
      version: "0.1.0",
      timestamp: expect.any(String),
    });
  });

  it("should return a JSON response", async () => {
    await request(app.getHttpServer()).get("/api/health").expect("Content-Type", /json/);
  });

  it("should reject unknown endpoints with HTTP 404", async () => {
    await request(app.getHttpServer()).get("/api/nonexistent").expect(404);
  });

  it("should enforce the global API prefix", async () => {
    await request(app.getHttpServer()).get("/health").expect(404);
  });
});
