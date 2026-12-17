import { describe, expect, it } from "vitest";
import { formatValue, parseValue } from "@/components/proof-band";

describe("parseValue / formatValue (proof)", () => {
  it("parsea prefijo, número y sufijo", () => {
    expect(parseValue("291")).toEqual({ prefix: "", target: 291, suffix: "", pad: 3 });
    expect(parseValue("05")).toEqual({ prefix: "", target: 5, suffix: "", pad: 2 });
    expect(parseValue("19+")).toEqual({ prefix: "", target: 19, suffix: "+", pad: 2 });
    expect(parseValue("≈ 40")).toEqual({ prefix: "≈ ", target: 40, suffix: "", pad: 2 });
  });

  it("sin dígitos devuelve target 0 y el texto como sufijo", () => {
    expect(parseValue("abc")).toEqual({ prefix: "", target: 0, suffix: "abc", pad: 0 });
  });

  it("formatValue interpola con padding a ceros", () => {
    expect(formatValue(parseValue("05"), 0)).toBe("00");
    expect(formatValue(parseValue("05"), 1)).toBe("05");
    expect(formatValue(parseValue("291"), 0.5)).toBe("146");
    expect(formatValue(parseValue("291"), 1)).toBe("291");
  });

  it("roundtrip completo a progreso 1", () => {
    for (const v of ["05", "01", "291", "19"]) {
      expect(formatValue(parseValue(v), 1)).toBe(v);
    }
  });
});
