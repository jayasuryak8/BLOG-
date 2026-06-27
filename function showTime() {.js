function showTime() {
  const timeEl = document.getElementById('currentTime');
  if (timeEl) timeEl.textContent = new Date().toUTCString();
}

showTime();
setInterval(showTime, 1000);

const postList = document.getElementById('postList');
const addPostBtn = document.getElementById('addPostBtn');
const postTitle = document.getElementById('postTitle');
const postContent = document.getElementById('postContent');

if (addPostBtn && postList && postTitle && postContent) {
  addPostBtn.addEventListener('click', function () {
    const title = postTitle.value.trim();
    const content = postContent.value.trim();
    if (!title || !content) return;

    const post = document.createElement('div');
    post.className = 'post-item';
    post.innerHTML = `<h3>${title}</h3><p>${content}</p>`;

    postList.innerHTML = '';
    postList.appendChild(post);

    postTitle.value = '';
    postContent.value = '';
  });
}

const form = document.getElementById('commentForm');
const list = document.getElementById('commentList');

if (form && list) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const comment = document.getElementById('comment').value.trim();

    if (!name || !comment) return;

    const item = document.createElement('div');
    item.className = 'comment';
    item.innerHTML = `<strong>${name}</strong><p>${comment}</p>`;

    list.appendChild(item);
    form.reset();
  });
}