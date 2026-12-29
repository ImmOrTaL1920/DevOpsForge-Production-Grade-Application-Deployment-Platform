import request from 'supertest';
import app from '../app.js';

describe('NexaCart API Health Check', () => {
  test('GET / should return HTTP 200', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
  });

  test('GET / should return the correct message', async () => {
    const response = await request(app).get('/');

    expect(response.body).toEqual({
      message: 'NexaCart API is running...',
    });
  });

  test('GET / should include Helmet security headers', async () => {
    const response = await request(app).get('/');

    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-frame-options']).toBe('SAMEORIGIN');
  });

  test('Unknown routes should return HTTP 404', async () => {
    const response = await request(app).get('/unknown-route');

    expect(response.statusCode).toBe(404);
  });
});
