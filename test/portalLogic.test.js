const test = require('node:test');
const assert = require('node:assert/strict');

const {
  MAX_POST_LENGTH,
  addPost,
  createPost,
  remainingCharacters
} = require('../src/client/portalLogic');

test('createPost trims and stores the message body', () => {
  const post = createPost('  Hello from the new portal  ', { id: 'test-post' });

  assert.equal(post.id, 'test-post');
  assert.equal(post.text, 'Hello from the new portal');
  assert.equal(post.handle, '@lekha');
});

test('addPost puts the newest post at the top of the timeline', () => {
  const existing = [createPost('Older message', { id: 'older' })];
  const timeline = addPost(existing, 'Newly posted message', { id: 'newer' });

  assert.equal(timeline[0].id, 'newer');
  assert.equal(timeline[0].text, 'Newly posted message');
  assert.equal(timeline[1].id, 'older');
});

test('empty and oversized posts are rejected', () => {
  assert.throws(() => createPost('   '), /required/);
  assert.throws(() => createPost('x'.repeat(MAX_POST_LENGTH + 1)), /280/);
});

test('remainingCharacters reports the composer budget', () => {
  assert.equal(remainingCharacters('hello'), MAX_POST_LENGTH - 5);
});
