import { test, expect } from '@playwright/test';

test('should return articles when requesting the global feed @smoke', async ({ request }) => {
  const response = await request.get('articles?limit=1');

  expect(response.status()).toBe(200);
  const body: unknown = await response.json();
  expect(body).toMatchObject({
    articles: expect.any(Array),
    articlesCount: expect.any(Number),
  });
});
