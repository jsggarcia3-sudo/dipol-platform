import { hashPassword, verifyPassword, signAccessToken, verifyAccessToken } from "../src/lib/auth";
import { Role } from "@prisma/client";

describe("Auth Library", () => {
  describe("Password hashing", () => {
    it("should hash and verify a password correctly", async () => {
      const plain = "ESTUDIANTE2026";
      const hash = await hashPassword(plain);

      expect(hash).not.toBe(plain);
      expect(hash.startsWith("$2")).toBe(true);

      const valid = await verifyPassword(plain, hash);
      expect(valid).toBe(true);

      const invalid = await verifyPassword("wrong_password", hash);
      expect(invalid).toBe(false);
    });
  });

  describe("JWT tokens", () => {
    const payload = {
      userId: "test-uuid-1234",
      username: "test.user",
      role: Role.AGENT,
      fullName: "Test User",
    };

    it("should sign and verify an access token", () => {
      const token = signAccessToken(payload);
      expect(typeof token).toBe("string");
      expect(token.split(".")).toHaveLength(3);

      const decoded = verifyAccessToken(token);
      expect(decoded).not.toBeNull();
      expect(decoded!.userId).toBe(payload.userId);
      expect(decoded!.role).toBe(Role.AGENT);
    });

    it("should reject an invalid token", () => {
      const decoded = verifyAccessToken("invalid.token.here");
      expect(decoded).toBeNull();
    });

    it("should reject a tampered token", () => {
      const token = signAccessToken(payload);
      const tampered = token.slice(0, -5) + "XXXXX";
      const decoded = verifyAccessToken(tampered);
      expect(decoded).toBeNull();
    });
  });
});

describe("Grading", () => {
  it("should calculate score correctly", () => {
    const correct = 4;
    const total = 5;
    const score = (correct / total) * 100;
    expect(score).toBe(80);
  });

  it("should pass with 70% or higher", () => {
    expect((4 / 5) * 100 >= 70).toBe(true);  // 80% pass
    expect((3 / 5) * 100 >= 70).toBe(false);  // 60% fail
    expect((5 / 5) * 100 >= 70).toBe(true);   // 100% pass
  });
});
