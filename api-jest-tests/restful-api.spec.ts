import superagent from "superagent";

describe("GET objects", () => {
  it("check if response 200", async () => {
    const result = await superagent.get("https://api.restful-api.dev/objects");
    expect(result.status).toBe(200);
  });

  it("check object with ID 7", async () => {
    const result = await superagent.get(
      "https://api.restful-api.dev/objects/7",
    );
    expect(result.status).toBe(200);
    expect(result.body.id).toBe("7");
    expect(result.body.name).toBe("Apple MacBook Pro 16");
    expect(result.body.data.year).toBe(2019);
    expect(result.body.data.price).toBe(1849.99);
    expect(result.body.data["CPU model"]).toBe("Intel Core i9");
    expect(result.body.data["Hard disk size"]).toBe("1 TB");
  });

  it("POST some object", async () => {
    const data = {
      name: "Orange juce",
      data: {
        year: 2026,
        price: 25.25,
        "CPU model": "package",
        "Hard disk size": "1 L",
      },
    };
    const result = await superagent
      .post("https://api.restful-api.dev/objects")
      .set("content-type", "application/json")
      .send(data);
    expect(result.body.id).toBeTruthy();
    expect(result.body.name).toBe("Orange juce");
    expect(result.body.data.year).toBe(2026);
    expect(result.body.data.price).toBe(25.25);
    expect(result.body.data["CPU model"]).toBe("package");
    expect(result.body.data["Hard disk size"]).toBe("1 L");
  });
  /*
  it("PUT change some object", async () => {
    const data = {
      name: "Apple juce",
      data: {
        year: 2027,
        price: 77.25,
        "CPU model": "bottle",
        "Hard disk size": "2 L",
      },
    };
    const result = await superagent
      .put("https://api.restful-api.dev/objects/7")
      .set("content-type", "application/json")
      .send(data);
    expect(result.body.id).toBeTruthy();
    expect(result.body.name).toBe("Apple juce");
    expect(result.body.data.year).toBe(2027);
    expect(result.body.data.price).toBe(77.25);
    expect(result.body.data["CPU model"]).toBe("bottle");
    expect(result.body.data["Hard disk size"]).toBe("2 L");
  });

  it("PATCH change some data in the object", async () => {
    const data = {
      data: {
        price: 107.25,
      },
    };
    const result = await superagent
      .patch("https://api.restful-api.dev/objects/7")
      .set("content-type", "application/json")
      .send(data);
    expect(result.body.id).toBeTruthy();
    expect(result.body.name).toBe("Apple juce");
    expect(result.body.data.year).toBe(2027);
    expect(result.body.data.price).toBe(107.25);
    expect(result.body.data["CPU model"]).toBe("bottle");
    expect(result.body.data["Hard disk size"]).toBe("2 L");
  });

  it("DELETE the object", async () => {
    const result = await superagent.delete(
      "https://api.restful-api.dev/objects/6",
    );
    expect(result.body.message).toContain(
      "Object with id = 6, has been deleted.",
    );
  });
  */
});
