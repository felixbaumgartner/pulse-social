const MAX_POST_LENGTH = 280;

function createPost(text, options = {}) {
  const body = String(text || '').trim();

  if (!body) {
    throw new Error('Post text is required');
  }

  if (body.length > MAX_POST_LENGTH) {
    throw new Error(`Post text must be ${MAX_POST_LENGTH} characters or fewer`);
  }

  return {
    id: options.id || `post-${Date.now()}`,
    name: options.name || 'Lekha',
    handle: options.handle || '@lekha',
    avatar: options.avatar || 'L',
    text: body,
    time: options.time || 'now',
    replies: options.replies || 0,
    reposts: options.reposts || 0,
    likes: options.likes || 0,
    views: options.views || 1,
    liked: Boolean(options.liked),
    reposted: Boolean(options.reposted)
  };
}

function addPost(posts, text, options = {}) {
  return [createPost(text, options), ...posts];
}

function remainingCharacters(text) {
  return MAX_POST_LENGTH - String(text || '').length;
}

module.exports = {
  MAX_POST_LENGTH,
  addPost,
  createPost,
  remainingCharacters
};
