import test from 'node:test';
import assert from 'node:assert/strict';
import { parseApiError, defaultMessageForStatus } from './api-error.util';

test('parseApiError handles unreachable server (status 0)', () => {
  const result = parseApiError({ status: 0 });
  assert.equal(result.status, 0);
  assert.equal(result.title, 'Server Unavailable');
  assert.match(result.message, /Unable to reach/);
});

test('parseApiError extracts ASP.NET Core ProblemDetails validation errors', () => {
  const result = parseApiError({
    status: 400,
    error: {
      title: 'One or more validation errors occurred.',
      status: 400,
      errors: {
        Email: ['Email is already registered.'],
        Password: ['Password must contain a digit.'],
      },
    },
  });

  assert.equal(result.status, 400);
  assert.equal(result.message, 'Email is already registered.');
  assert.deepEqual(result.errors?.['Email'], ['Email is already registered.']);
});

test('parseApiError falls back to status default messages for 401/403/404/500', () => {
  assert.match(parseApiError({ status: 401 }).message, /session has expired/i);
  assert.match(parseApiError({ status: 403 }).message, /permission/i);
  assert.match(parseApiError({ status: 404 }).message, /not be found/i);
  assert.match(parseApiError({ status: 500 }).message, /internal error/i);
  assert.equal(defaultMessageForStatus(503), 'The server encountered an internal error. Please try again shortly.');
});
