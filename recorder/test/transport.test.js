'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('http');
const https = require('https');
const { transportFor } = require('../src/main/cloudflare/transport');

test('transport: https URL uses https on 443 by default', () => {
  const t = transportFor('https://mob.example.workers.dev/presign');
  assert.equal(t.client, https);
  assert.equal(t.port, 443);
});

test('transport: https URL keeps an explicit port', () => {
  assert.equal(transportFor('https://mob.example.dev:8443/x').port, 8443);
});

test('transport: http://localhost (wrangler dev) uses http and its port', () => {
  const t = transportFor('http://localhost:8787/presign');
  assert.equal(t.client, http);
  assert.equal(t.port, 8787);
});

test('transport: http loopback IPs are allowed', () => {
  assert.equal(transportFor('http://127.0.0.1:8787/x').client, http);
  assert.equal(transportFor('http://[::1]:8787/x').client, http);
});

test('transport: plain http to a non-loopback host is refused', () => {
  assert.throws(() => transportFor('http://mob.example.workers.dev/presign'), /Refusing plain http/);
});

test('transport: other protocols are refused', () => {
  assert.throws(() => transportFor('ftp://localhost/x'), /Unsupported/);
});
