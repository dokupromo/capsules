document.addEventListener("DOMContentLoaded", () => {
  loadContent();
  loadLinks();
  loadClicks();

  // FORM KONTEN
  document.getElementById("content-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    fetch("save.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        if (data.status === "success") {
          loadContent();
          this.reset();
        }
      })
      .catch(err => console.error(err));
  });

  // FORM LINK SOSIAL
  document.getElementById("link-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    formData.append("type", "link");

    fetch("save.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        if (data.status === "success") {
          loadLinks();
          this.reset();
        }
      })
      .catch(err => console.error(err));
  });
});

function loadContent() {
  fetch("content.json?t=" + new Date().getTime())
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("content-list-admin");
      list.innerHTML = "";
      data.forEach(item => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = `${item.title} - ${item.url}`;
        list.appendChild(li);
      });
    })
    .catch(err => console.error("Gagal memuat konten:", err));
}

function loadLinks() {
  fetch("links.json?t=" + new Date().getTime())
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("links-list-admin");
      list.innerHTML = "";
      data.forEach(item => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = `${item.name} - ${item.url}`;
        list.appendChild(li);
      });
    })
    .catch(err => console.error("Gagal memuat link sosial:", err));
}

function loadClicks() {
  fetch('get_clicks.php?t=' + new Date().getTime())
    .then(res => res.json())
    .then(data => {
      // Hitung jumlah klik per link dan waktu klik terakhir
      const stats = {};

      data.forEach(click => {
        if (!stats[click.link]) {
          stats[click.link] = { count: 1, lastTime: click.time };
        } else {
          stats[click.link].count += 1;
          if (click.time > stats[click.link].lastTime) {
            stats[click.link].lastTime = click.time;
          }
        }
      });

      const container = document.getElementById('clicks-list-admin');
      container.innerHTML = '';

      const table = document.createElement('table');
      table.className = 'table table-striped table-bordered';

      table.innerHTML = `
        <thead>
          <tr>
            <th>Link</th>
            <th>Jumlah Klik</th>
            <th>Terakhir Klik</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;

      const tbody = table.querySelector('tbody');

      for (const [link, { count, lastTime }] of Object.entries(stats)) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><a class="text-decoration-none text-secondary small" href="${link}" target="_blank">${link}</a></td>
          <td class="text-center">${count}</td>
          <td class="text-center small">${lastTime}</td>
        `;
        tbody.appendChild(tr);
      }

      container.appendChild(table);

      // Update total klik konten dan link
      Promise.all([
  fetch('content.json').then(r => r.json()),
  fetch('links.json').then(r => r.json())
]).then(([contents, links]) => {
  // Buat fungsi untuk hanya ambil origin + pathname (tanpa query string)
  function normalizeUrl(url) {
    try {
      const u = new URL(url);
      return u.origin + u.pathname;
    } catch {
      return url;
    }
  }

  const contentUrls = new Set(contents.map(c => normalizeUrl(c.url)));
  const linkUrls = new Set(links.map(l => normalizeUrl(l.url)));

  let totalContentClicks = 0;
  let totalLinkClicks = 0;

  for (const [link, { count }] of Object.entries(stats)) {
    const normLink = normalizeUrl(link);
    if (contentUrls.has(normLink)) totalContentClicks += count;
    else if (linkUrls.has(normLink)) totalLinkClicks += count;
  }

  const totalContentBadge = document.querySelector('#total-content-clicks .badge');
  const totalLinkBadge = document.querySelector('#total-link-clicks .badge');

  if (totalContentBadge) totalContentBadge.textContent = totalContentClicks;
  if (totalLinkBadge) totalLinkBadge.textContent = totalLinkClicks;

}).catch(err => {
  console.error('Gagal memuat content.json atau links.json untuk total klik:', err);
});


    })
    .catch(err => console.error('Gagal memuat data klik:', err));
}
