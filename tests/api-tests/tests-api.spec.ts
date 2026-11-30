import { test, expect } from "@playwright/test";

function checkStructure(obj: any) {
  if (Array.isArray(obj)) {
    for (const post of obj) {
      expect(post).toHaveProperty("userId");
      expect(post).toHaveProperty("id");
      expect(post).toHaveProperty("title");
      expect(post).toHaveProperty("body");
    }
  } else {
    expect(obj).toHaveProperty("userId");
    expect(obj).toHaveProperty("id");
    expect(obj).toHaveProperty("title");
    expect(obj).toHaveProperty("body");
  }
}

test("list of posts", async ({ request }) => {
  const getList = await request.get(
    "https://jsonplaceholder.typicode.com/posts",
  );
  expect(getList.status()).toBe(200);
  const post = await getList.json();
  checkStructure(post);
});

test("one post", async ({ request }) => {
  const oneGet = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1",
  );
  expect(oneGet.status()).toBe(200);
  const post = await oneGet.json();
  checkStructure(post);
});

test("create post", async ({ request }) => {
  const createPost = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: {
        userId: 2,
        id: 2,
        title: "test",
        body: "for test",
      },
    },
  );
  expect(createPost.status()).toBe(201);
  const post = await createPost.json();
  checkStructure(post);
  expect(post.title).toBe("test");
  expect(post.body).toBe("for test");
});

test("test with mock", async ({ page }) => {
  await page.route(
    "https://demo.playwright.dev/api-mocking/api/v1/fruits",
    async (route) => {
      const fruits = [
        {
          name: "Tomato",
          id: 1,
        },
        {
          name: "Cucumber",
          id: 2,
        },
        {
          name: "Potato",
          id: 3,
        },
      ];
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        json: fruits,
      });
    },
  );
  await page.goto("https://demo.playwright.dev/api-mocking");
  await expect(page.getByText("Tomato")).toBeVisible();
  await expect(page.getByText("Cucumber")).toBeVisible();
  await expect(page.getByText("Potato")).toBeVisible();
});
