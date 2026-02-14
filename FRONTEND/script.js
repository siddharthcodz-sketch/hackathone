/**
 * ChronicleMap - Main Application Script
 * Firebase + Leaflet + Auth + Upload + Timeline Filter + Collections
 */

// Uses HERITAGE_PLACES from heritage-data.js as fallback when Firestore is empty

// State
let map, markersLayer;
let allEntries = [];
let currentRole = 'visitor';
let firebaseReady = false;
let db, auth, storage;

// Initialize Firebase
function initFirebase() {
  if (typeof firebase === 'undefined') return false;
  try {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = firebase.auth();
    storage = firebase.storage();
    firebaseReady = true;
    return true;
  } catch (e) {
    console.warn('Firebase init failed:', e);
    return false;
  }
}

// Parse year to number for filtering
function parseYear(y) {
  if (!y) return null;
  const s = String(y);
  let m = s.match(/(\d{1,2})(?:st|nd|rd|th)?\s*(?:century|CE|BCE|BC)/i);
  if (m) {
    const num = parseInt(m[1], 10);
    return s.toLowerCase().includes('bc') ? -num * 100 : (num - 1) * 100 + 50;
  }
  m = s.match(/(\d{3,4})/);
  return m ? parseInt(m[1], 10) : null;
}

// Era presets
const ERA_RANGES = {
  all: [null, null],
  ancient: [null, 500],
  medieval: [500, 1700],
  colonial: [1700, 1950]
};

// Initialize Map
function initMap() {
  map = L.map('map', { zoomControl: true }).setView([20.5937, 78.9629], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);

  const coordsEl = document.getElementById('map-coords');
  if (coordsEl) {
    map.on('mousemove', (e) => {
      coordsEl.textContent = `${e.latlng.lat.toFixed(5)}, ${e.latlng.lng.toFixed(5)}`;
      coordsEl.style.opacity = '1';
    });
    map.on('mouseout', () => {
      coordsEl.style.opacity = '0';
    });
  }
}

const heritageIcon = L.divIcon({
  html: '<div style="background:#d4a017;color:#4a0e2e;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;border:2px solid #ff9933;box-shadow:0 2px 6px rgba(74,14,46,0.4);">🪔</div>',
  iconSize: [34, 34],
  iconAnchor: [17, 17]
});

// Render markers
function renderMarkers(entries) {
  markersLayer.clearLayers();
  entries.forEach(place => {
    const m = L.marker([place.lat, place.lng], { icon: heritageIcon }).addTo(markersLayer);
    const year = place.year || '—';
    const lat = parseFloat(place.lat);
    const lng = parseFloat(place.lng);
    m.bindTooltip(`<b>${place.name}</b><br>Est. ${year}<br><small>📍 ${!isNaN(lat) ? lat.toFixed(4) : place.lat}, ${!isNaN(lng) ? lng.toFixed(4) : place.lng}</small>`, { direction: 'top' });
    m.on('click', () => window.open(`detail.html?id=${place.id}`, '_blank'));
  });
}

// Filter entries by timeline
function filterByTimeline(entries, yearMin, yearMax, era) {
  if (era && ERA_RANGES[era]) {
    const [a, b] = ERA_RANGES[era];
    yearMin = yearMin != null ? yearMin : a;
    yearMax = yearMax != null ? yearMax : b;
  }
  return entries.filter(e => {
    const y = parseYear(e.year);
    if (y == null) return yearMin == null && yearMax == null;
    if (yearMin != null && y < yearMin) return false;
    if (yearMax != null && y > yearMax) return false;
    return true;
  });
}

// Load entries from Firestore or fallback
async function loadEntries() {
  if (firebaseReady && db) {
    try {
      const snap = await db.collection('entries').where('verified', '==', true).get();
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      if (list.length > 0) {
        allEntries = list;
      } else {
        allEntries = typeof HERITAGE_PLACES !== 'undefined' ? [...HERITAGE_PLACES] : [];
      }
    } catch (e) {
      console.warn('Firestore load failed:', e);
      allEntries = typeof HERITAGE_PLACES !== 'undefined' ? [...HERITAGE_PLACES] : [];
    }
  } else {
    allEntries = typeof HERITAGE_PLACES !== 'undefined' ? [...HERITAGE_PLACES] : [];
  }
  applyFiltersAndRender();
}

// Apply current filters and render sidebar + markers
function applyFiltersAndRender() {
  const yearMin = document.getElementById('filter-year-min')?.value ? parseInt(document.getElementById('filter-year-min').value, 10) : null;
  const yearMax = document.getElementById('filter-year-max')?.value ? parseInt(document.getElementById('filter-year-max').value, 10) : null;
  const era = document.querySelector('.timeline-presets button.active')?.dataset.era || 'all';
  const search = document.getElementById('search-input')?.value?.toLowerCase().trim() || '';

  let filtered = filterByTimeline(allEntries, yearMin, yearMax, era);
  if (search) {
    filtered = filtered.filter(p =>
      (p.name || '').toLowerCase().includes(search) ||
      (String(p.year || '')).toLowerCase().includes(search) ||
      (p.desc || '').toLowerCase().includes(search)
    );
  }

  renderMarkers(filtered);
  renderEntriesList(filtered);
  renderTrending(filtered.slice(0, 5));
}

// Render entries list in sidebar
function renderEntriesList(entries) {
  const el = document.getElementById('entries-list');
  if (!el) return;
  el.innerHTML = entries.map(place => `
    <div class="entry" data-id="${place.id}">
      <h3>${place.name}</h3>
      <small>Est. ${place.year || '—'}</small>
      <div class="entry-actions">
        <button class="btn-add-collection" title="Add to collection">+</button>
      </div>
    </div>
  `).join('') || '<p class="no-results">No entries match the filters.</p>';

  el.querySelectorAll('.entry').forEach(div => {
    div.onclick = (e) => {
      if (!e.target.closest('.btn-add-collection')) {
        window.open(`detail.html?id=${div.dataset.id}`, '_blank');
      }
    };
  });
  el.querySelectorAll('.btn-add-collection').forEach(btn => {
    const entryEl = btn.closest('.entry');
    if (!entryEl) return;
    const entryId = entryEl.dataset.id;
    btn.onclick = (e) => {
      e.stopPropagation();
      addToCollection(entryId);
    };
  });
}

// Render trending
function renderTrending(entries) {
  const el = document.getElementById('trending-list');
  if (!el) return;
  el.innerHTML = entries.map(place => `
    <button data-id="${place.id}">${place.name}</button>
  `).join('');
  el.querySelectorAll('button').forEach(btn => {
    const id = btn.dataset.id;
    btn.onclick = () => window.open(`detail.html?id=${id}`, '_blank');
  });
}

// Collections
async function addToCollection(entryId) {
  if (!auth?.currentUser) {
    alert('Sign in to save to collections.');
    window.location.href = 'auth.html?redirect=' + encodeURIComponent(window.location.href);
    return;
  }
  const name = prompt('Collection name (or create new):');
  if (!name) return;
  if (!db) {
    alert('Firebase not configured. Add your config to firebase-config.js');
    return;
  }
  const uid = auth.currentUser.uid;
  const colRef = db.collection('users').doc(uid).collection('collections');
  const snap = await colRef.where('name', '==', name).limit(1).get();
  let colId;
  if (snap.empty) {
    const doc = await colRef.add({ name, entries: [entryId], createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    colId = doc.id;
  } else {
    colId = snap.docs[0].id;
    const data = snap.docs[0].data();
    const entries = data.entries || [];
    if (!entries.includes(entryId)) entries.push(entryId);
    await colRef.doc(colId).update({ entries });
  }
  alert('Added to collection: ' + name);
}

// Search
function setupSearch() {
  const input = document.getElementById('search-input');
  const suggestions = document.getElementById('search-suggestions');
  if (!input || !suggestions) return;

  input.addEventListener('input', () => {
    applyFiltersAndRender();
    const term = input.value.toLowerCase().trim();
    suggestions.innerHTML = '';
    if (term.length < 2) {
      suggestions.style.display = 'none';
      return;
    }
    const matches = allEntries.filter(p =>
      (p.name || '').toLowerCase().includes(term) ||
      (String(p.year || '')).toLowerCase().includes(term) ||
      (p.desc || '').toLowerCase().includes(term)
    ).slice(0, 6);
    matches.forEach(p => {
      const btn = document.createElement('button');
      btn.textContent = `${p.name} (${p.year || '—'})`;
      btn.onclick = () => {
        window.open(`detail.html?id=${p.id}`, '_blank');
        input.value = p.name;
        suggestions.style.display = 'none';
      };
      suggestions.appendChild(btn);
    });
    suggestions.style.display = matches.length ? 'block' : 'none';
  });
  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !suggestions.contains(e.target)) suggestions.style.display = 'none';
  });
}

// Timeline filter UI
function setupTimelineFilter() {
  const minIn = document.getElementById('filter-year-min');
  const maxIn = document.getElementById('filter-year-max');
  const presets = document.querySelectorAll('.timeline-presets button');

  const apply = () => {
    applyFiltersAndRender();
  };
  if (minIn) minIn.addEventListener('change', apply);
  if (maxIn) maxIn.addEventListener('change', apply);

  presets.forEach(btn => {
    btn.addEventListener('click', () => {
      presets.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      apply();
    });
  });
  const allBtn = document.querySelector('.timeline-presets button[data-era="all"]');
  if (allBtn) allBtn.classList.add('active');
}

// Upload form
async function handleUpload(e) {
  e.preventDefault();
  if (!auth?.currentUser) {
    alert('Please sign in to contribute.');
    window.location.href = 'auth.html?redirect=' + encodeURIComponent(window.location.href);
    return;
  }
  if (!firebaseReady || !db) {
    alert('Firebase not configured. Add your config to firebase-config.js');
    return;
  }

  const name = document.getElementById('input-name').value.trim();
  const coords = document.getElementById('input-coords').value.trim();
  const year = document.getElementById('input-year').value.trim();
  const desc = document.getElementById('input-desc').value.trim();
  const fileInput = document.getElementById('input-image');

  const [lat, lng] = coords.split(',').map(s => parseFloat(s.trim()));
  if (isNaN(lat) || isNaN(lng)) {
    alert('Invalid coordinates. Use format: 27.1751, 78.0421');
    return;
  }

  const btn = document.getElementById('btn-submit');
  btn.disabled = true;
  btn.textContent = 'Submitting...';

  try {
    let imageUrl = null;
    if (fileInput?.files?.length) {
      const file = fileInput.files[0];
      const ref = storage.ref(`images/${Date.now()}_${file.name}`);
      await ref.put(file);
      imageUrl = await ref.getDownloadURL();
    }

    const entry = {
      name,
      lat,
      lng,
      year,
      desc,
      imageUrl: imageUrl || '',
      verified: false,
      createdBy: auth.currentUser.email,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await db.collection('entries').add(entry);

    e.target.reset();
    alert('Submitted for historian review. धन्यवाद!');
  } catch (err) {
    alert('Upload failed: ' + err.message);
  }
  btn.disabled = false;
  btn.textContent = 'Submit for Review';
}

// Auth UI
function setupAuthUI() {
  const statusEl = document.getElementById('auth-status');
  if (!statusEl) return;

  function updateUI(user) {
    if (auth && user) {
      statusEl.innerHTML = `<span class="user-email">${user.email}</span> <button id="btn-signout" class="dropdown-btn">Sign Out</button>`;
      document.getElementById('btn-signout')?.addEventListener('click', () => auth.signOut());
    } else {
      statusEl.innerHTML = '<a href="auth.html" class="dropdown-auth-link">Sign In</a>';
    }
  }

  if (auth) {
    auth.onAuthStateChanged(updateUI);
    updateUI(auth.currentUser);
  }
}

// Role toggle
function setupRoleToggle() {
  const sidebar = document.getElementById('sidebar');
  document.getElementById('sidebar-toggle')?.addEventListener('click', () => sidebar?.classList.toggle('hidden'));

  const userToggle = document.getElementById('user-toggle');
  const userDropdown = document.getElementById('user-dropdown');
  userToggle?.addEventListener('click', () => {
    userDropdown.style.display = userDropdown.style.display === 'block' ? 'none' : 'block';
  });
  document.addEventListener('click', e => {
    if (userToggle && !userToggle.contains(e.target) && !userDropdown?.contains(e.target)) {
      userDropdown.style.display = 'none';
    }
  });

  document.querySelectorAll('.role-select').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const role = btn.dataset.role || 'visitor';
      currentRole = role;
      userToggle.innerHTML = `${btn.textContent} <span class="arrow">▼</span>`;
      document.getElementById('visitor-view').style.display = role === 'visitor' ? 'block' : 'none';
      document.getElementById('educator-view').style.display = role === 'educator' ? 'block' : 'none';
      document.getElementById('contributor-view').style.display = role === 'contributor' ? 'block' : 'none';
      userDropdown.style.display = 'none';
    });
  });
}

// Entry list click handlers
document.addEventListener('DOMContentLoaded', () => {
  const entriesList = document.getElementById('entries-list');
  if (entriesList) {
    entriesList.addEventListener('click', (e) => {
      const entryEl = e.target.closest('.entry');
      if (!entryEl || e.target.closest('.btn-add-collection')) return;
      const id = entryEl.dataset.id;
      window.open(`detail.html?id=${id}`, '_blank');
    });
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initFirebase();
  initMap();
  setupRoleToggle();
  setupSearch();
  setupTimelineFilter();
  setupAuthUI();

  document.getElementById('upload-form')?.addEventListener('submit', handleUpload);

  loadEntries();

});

async function loadHeritagePlaces() {
  try {
    const response = await fetch('http://localhost:5000/api/entries');
    if (!response.ok) throw new Error('Failed to fetch');
    const places = await response.json();

    places.forEach(place => {
      L.marker([place.lat, place.lng], { icon: heritageIcon })
        .addTo(map)
        .bindPopup(`
          <b>${place.name}</b><br>
          ${place.year}<br>
          <a href="details.html?id=${place._id}" target="_blank">View Details →</a>
        `);
      // also add to sidebar list if you want
    });
  } catch (err) {
    console.error('Could not load places from backend', err);
    // fallback: use your static HERITAGE_PLACES array
  }
}
document.getElementById('upload-form')?.addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const formData = new FormData(this);
  
  // coords → lat,lng split
  const coords = formData.get('coords')?.split(',').map(c => c.trim());
  if (coords?.length === 2) {
    formData.set('lat', coords[0]);
    formData.set('lng', coords[1]);
    formData.delete('coords');
  }

  try {
    const res = await fetch('http://localhost:5000/api/entries', {
      method: 'POST',
      body: formData
    });
    
    const data = await res.json();
    if (res.ok) {
      alert('Thank you! Your contribution was submitted and will appear after review.');
      this.reset();
    } else {
      alert('Error: ' + (data.error || 'Something went wrong'));
    }
  } catch (err) {
    alert('Network error: ' + err.message);
  }
});
