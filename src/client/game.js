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

const feed = document.getElementById('feed');
const form = document.getElementById('compose-form');
const input = document.getElementById('compose-input');
const charCount = document.getElementById('char-count');
const publishButton = document.getElementById('publish-button');
const postCta = document.querySelector('.post-cta');

let posts = [
  {
    id: 'first-post',
    name: 'Lekha',
    handle: '@lekha',
    avatar: 'L',
    text: 'Hello from the new X-style portal. The first post is live.',
    time: 'now',
    replies: 3,
    reposts: 8,
    likes: 42,
    views: 1200,
    liked: false,
    reposted: false
  },
  {
    id: 'ship-room',
    name: 'Ship Room',
    handle: '@shiproom',
    avatar: 'S',
    text: 'A clean timeline, composer, trends, follows, reposts, and likes are all wired into this compact social portal.',
    time: '12m',
    replies: 14,
    reposts: 26,
    likes: 188,
    views: 8200,
    liked: false,
    reposted: false
  },
  {
    id: 'daily-build',
    name: 'Daily Build',
    handle: '@dailybuild',
    avatar: 'D',
    text: 'Small interfaces feel better when the core action is immediate. Open the composer, write a post, and the timeline updates in place.',
    time: '38m',
    replies: 9,
    reposts: 18,
    likes: 96,
    views: 4100,
    liked: false,
    reposted: false
  }
];

function formatCount(value) {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return String(value);
}

function actionButton(post, type, icon, count) {
  const activeClass = type === 'like' && post.liked ? ' liked' : type === 'repost' && post.reposted ? ' reposted' : '';
  return `<button class="action${activeClass}" type="button" data-action="${type}" data-id="${post.id}" aria-label="${type}">
    <span aria-hidden="true">${icon}</span><span>${formatCount(count)}</span>
  </button>`;
}

function renderPosts() {
  feed.innerHTML = posts.map((post) => `
    <article class="post">
      <div class="avatar">${post.avatar}</div>
      <div>
        <div class="post-header">
          <span class="name">${post.name}</span>
          <span class="handle">${post.handle}</span>
          <span class="dot">·</span>
          <time class="time">${post.time}</time>
        </div>
        <p class="post-text">${escapeHtml(post.text)}</p>
        <div class="post-actions">
          ${actionButton(post, 'reply', '○', post.replies)}
          ${actionButton(post, 'repost', '↻', post.reposts)}
          ${actionButton(post, 'like', '♡', post.likes)}
          ${actionButton(post, 'view', '◌', post.views)}
        </div>
      </div>
    </article>
  `).join('');
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function updateComposer() {
  const remaining = remainingCharacters(input.value);
  const hasText = input.value.trim().length > 0;

  charCount.textContent = String(remaining);
  charCount.classList.toggle('warning', remaining <= 40 && remaining >= 0);
  charCount.classList.toggle('over', remaining < 0);
  publishButton.disabled = !hasText || remaining < 0;
}

function publish(text) {
  posts = addPost(posts, text, {
    id: `post-${Date.now()}`,
    time: 'now'
  });
  renderPosts();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (publishButton.disabled) {
    return;
  }

  publish(input.value);
  input.value = '';
  updateComposer();
  input.focus();
});

input.addEventListener('input', updateComposer);

postCta.addEventListener('click', () => {
  input.focus();
});

feed.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    return;
  }

  const post = posts.find((item) => item.id === button.dataset.id);
  if (!post) {
    return;
  }

  if (button.dataset.action === 'like') {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }

  if (button.dataset.action === 'repost') {
    post.reposted = !post.reposted;
    post.reposts += post.reposted ? 1 : -1;
  }

  renderPosts();
});

input.maxLength = MAX_POST_LENGTH;
updateComposer();
renderPosts();
