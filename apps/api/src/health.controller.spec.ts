import { HealthController } from "./health.controller";

describe("HealthController", () => {
  let controller: HealthController;

  beforeEach(() => {
    controller = new HealthController();
  });

  it("should instantiate the health controller", () => {
    expect(controller).toBeDefined();
  });

  it("should report a healthy application", () => {
    expect(controller.getHealth().status).toBe("ok");
  });

  it("should identify the Botmatic API service", () => {
    expect(controller.getHealth().service).toBe("botmatic-api");
  });

  it("should report the correct API version", () => {
    expect(controller.getHealth().version).toBe("0.1.0");
  });

  it("should return a valid ISO timestamp", () => {
    const { timestamp } = controller.getHealth();

    expect(new Date(timestamp).toISOString()).toBe(timestamp);
  });

  it("should return the expected response contract", () => {
    expect(controller.getHealth()).toEqual({
      status: "ok",
      service: "botmatic-api",
      version: "0.1.0",
      timestamp: expect.any(String),
    });
  });
});
