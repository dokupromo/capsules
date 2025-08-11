function truncateTextByWords(text, maxWords) {
  const words = text.split(' ');
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(' ') + '...';
}


function getSocialIcon(name) {
  const lower = name.toLowerCase();
  if (lower.includes('instagram')) {
    return '<i class="bi bi-instagram me-2"></i>';
  } else if (lower.includes('facebook')) {
    return '<i class="bi bi-facebook me-2"></i>';
  } else if (lower.includes('twitter')) {
    return '<i class="bi bi-twitter me-2"></i>';
  } else if (lower.includes('youtube')) {
    return '<i class="bi bi-youtube me-2"></i>';
  } else if (lower.includes('tiktok')) {
    return '<i class="bi bi-tiktok me-2"></i>';
  } else if (lower.includes('website')) {
    return '<i class="bi bi-globe2 me-2"></i>';
  } else if (lower.includes('linkedin')) {
    return '<i class="bi bi-linkedin me-2"></i>';
  }
  return '';
}


function buildUtmUrl(item) {
  try {
    const url = new URL(item.url);
    if (item.utm_source) url.searchParams.set('utm_source', item.utm_source);
    if (item.utm_medium) url.searchParams.set('utm_medium', item.utm_medium);
    if (item.utm_campaign) url.searchParams.set('utm_campaign', item.utm_campaign);
    return url.toString();
  } catch (e) {
    console.error('Invalid URL', item.url);
    return item.url;
  }
}

function sendClick(url) {
  fetch('tracker.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: `link=${encodeURIComponent(url)}`
  }).catch(err => console.error('Error sending click:', err));
}

// Render konten utama dari content.json
fetch('content.json')
  .then(res => res.json())
  .then(data => {
    console.log("Content loaded:", data);
    const contentContainer = document.getElementById('content-list');
    contentContainer.innerHTML = '';

    data.forEach(item => {
  const truncatedDesc = truncateTextByWords(item.description, 8);
  const truncatedTitle = truncateTextByWords(item.title, 5);
  const utmUrl = buildUtmUrl(item);
  const html = `
        <a class="text-decoration-none text-dark" href="${utmUrl}" target="_blank" onclick="sendClick('${utmUrl}')">
        <div class="d-flex mx-2">
          <div class="flex-shrink-0">
            <img src="${item.image}" alt="${item.title}" class="square-image img-fluid">
          </div>
          <div class="flex-grow-1 ms-3">
            <span class="fw-bold">${truncatedTitle}</span><br>
            <span class="small">${truncatedDesc}</span>
          </div>
        </div>
        </a>
      `;
  contentContainer.innerHTML += html;
});
  })
  .catch(err => console.error("Error loading content.json", err));

// Render daftar link dari links.json
fetch('links.json')
  .then(res => res.json())
  .then(data => {
    console.log("Links loaded:", data);
    const linkContainer = document.getElementById('link-list');
    linkContainer.innerHTML = '';

    data.forEach(link => {
  const icon = getSocialIcon(link.name);
  const listItem = `
    <a href="${link.url}" target="_blank" class="text-uppercase py-2 btn rounded-pill btn-light w-100 mb-3" onclick="sendClick('${link.url}')">
      ${icon}&nbsp;${link.name}
    </a>
  `;
  linkContainer.innerHTML += listItem;
});
  })
  .catch(err => console.error("Error loading links.json", err));
