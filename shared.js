/*
 * shared.js
 *
 * Common functionality for the Jamia Al Hafsah website. This script powers
 * navigation, prayer time display, events and gallery pages. It relies on
 * static datasets and runs entirely on the client side. Prayer times are
 * based on the Jafari calculation method for London during August 2025.
 */

// Prayer times for London (Shia Ithna‑Ashari/Jafari calculation) for August 2025.
// Each key is an ISO date string (yyyy-mm-dd) and contains times in 24‑hour
// notation. These values are drawn from Sajda’s published timetable【965524193838451†L27-L38】.
const prayerTimes = {
  "2025-08-01": { fajr: "03:07", sunrise: "05:25", dhuhr: "13:07", asr: "18:24", maghrib: "21:13", isha: "22:44" },
  "2025-08-02": { fajr: "03:08", sunrise: "05:26", dhuhr: "13:07", asr: "18:23", maghrib: "21:11", isha: "22:41" },
  "2025-08-03": { fajr: "03:10", sunrise: "05:28", dhuhr: "13:07", asr: "18:21", maghrib: "21:09", isha: "22:39" },
  "2025-08-04": { fajr: "03:13", sunrise: "05:29", dhuhr: "13:07", asr: "18:20", maghrib: "21:07", isha: "22:36" },
  "2025-08-05": { fajr: "03:16", sunrise: "05:31", dhuhr: "13:06", asr: "18:19", maghrib: "21:05", isha: "22:33" },
  "2025-08-06": { fajr: "03:19", sunrise: "05:32", dhuhr: "13:06", asr: "18:18", maghrib: "21:03", isha: "22:30" },
  "2025-08-07": { fajr: "03:22", sunrise: "05:34", dhuhr: "13:06", asr: "18:17", maghrib: "21:01", isha: "22:28" },
  "2025-08-08": { fajr: "03:25", sunrise: "05:35", dhuhr: "13:06", asr: "18:16", maghrib: "21:00", isha: "22:25" },
  "2025-08-09": { fajr: "03:28", sunrise: "05:37", dhuhr: "13:06", asr: "18:15", maghrib: "20:58", isha: "22:22" },
  "2025-08-10": { fajr: "03:30", sunrise: "05:38", dhuhr: "13:06", asr: "18:13", maghrib: "20:56", isha: "22:19" },
  "2025-08-11": { fajr: "03:33", sunrise: "05:40", dhuhr: "13:06", asr: "18:12", maghrib: "20:54", isha: "22:17" },
  "2025-08-12": { fajr: "03:36", sunrise: "05:42", dhuhr: "13:06", asr: "18:11", maghrib: "20:52", isha: "22:14" },
  "2025-08-13": { fajr: "03:39", sunrise: "05:43", dhuhr: "13:05", asr: "18:09", maghrib: "20:49", isha: "22:11" },
  "2025-08-14": { fajr: "03:41", sunrise: "05:45", dhuhr: "13:05", asr: "18:08", maghrib: "20:47", isha: "22:08" },
  "2025-08-15": { fajr: "03:44", sunrise: "05:46", dhuhr: "13:05", asr: "18:07", maghrib: "20:45", isha: "22:06" },
  "2025-08-16": { fajr: "03:47", sunrise: "05:48", dhuhr: "13:05", asr: "18:05", maghrib: "20:43", isha: "22:03" },
  "2025-08-17": { fajr: "03:49", sunrise: "05:50", dhuhr: "13:05", asr: "18:04", maghrib: "20:41", isha: "22:00" },
  "2025-08-18": { fajr: "03:52", sunrise: "05:51", dhuhr: "13:04", asr: "18:02", maghrib: "20:39", isha: "21:57" },
  "2025-08-19": { fajr: "03:54", sunrise: "05:53", dhuhr: "13:04", asr: "18:01", maghrib: "20:37", isha: "21:55" },
  "2025-08-20": { fajr: "03:57", sunrise: "05:54", dhuhr: "13:04", asr: "18:00", maghrib: "20:35", isha: "21:52" },
  "2025-08-21": { fajr: "03:59", sunrise: "05:56", dhuhr: "13:04", asr: "17:58", maghrib: "20:32", isha: "21:49" },
  "2025-08-22": { fajr: "04:02", sunrise: "05:57", dhuhr: "13:03", asr: "17:56", maghrib: "20:30", isha: "21:46" },
  "2025-08-23": { fajr: "04:04", sunrise: "05:59", dhuhr: "13:03", asr: "17:55", maghrib: "20:28", isha: "21:44" },
  "2025-08-24": { fajr: "04:06", sunrise: "06:01", dhuhr: "13:03", asr: "17:53", maghrib: "20:26", isha: "21:41" },
  "2025-08-25": { fajr: "04:09", sunrise: "06:02", dhuhr: "13:03", asr: "17:52", maghrib: "20:24", isha: "21:38" },
  "2025-08-26": { fajr: "04:11", sunrise: "06:04", dhuhr: "13:02", asr: "17:50", maghrib: "20:21", isha: "21:35" },
  "2025-08-27": { fajr: "04:14", sunrise: "06:05", dhuhr: "13:02", asr: "17:49", maghrib: "20:19", isha: "21:33" },
  "2025-08-28": { fajr: "04:16", sunrise: "06:07", dhuhr: "13:02", asr: "17:47", maghrib: "20:17", isha: "21:30" },
  "2025-08-29": { fajr: "04:18", sunrise: "06:09", dhuhr: "13:01", asr: "17:45", maghrib: "20:15", isha: "21:27" },
  "2025-08-30": { fajr: "04:20", sunrise: "06:10", dhuhr: "13:01", asr: "17:44", maghrib: "20:12", isha: "21:24" },
  "2025-08-31": { fajr: "04:23", sunrise: "06:12", dhuhr: "13:01", asr: "17:42", maghrib: "20:10", isha: "21:22" }
};

// Example events schedule. Each event has a date, time, title and description.
const events = [
  {
    date: "Every Friday",
    time: "13:00",
    title: "Jummah Prayer",
    description:
      "Join the congregation for the weekly Friday prayer (Jummah). The sermon begins at 13:00; please arrive early to find a seat.",
  },
  {
    date: "Wednesdays",
    time: "19:00",
    title: "Qur’an Study Circle",
    description:
      "A weekly halaqa focusing on understanding the teachings of the Qur’an. Open to all ages and levels of knowledge.",
  },
  {
    date: "15 August 2025",
    time: "10:00",
    title: "Community Sports Day",
    description:
      "Bring your family and friends to our sports day in the nearby park. Activities include football, cricket and children’s games, followed by refreshments.",
  },
  {
    date: "27 August 2025",
    time: "18:00",
    title: "Inter‑Faith Dialogue",
    description:
      "An open forum bringing together people of different faiths to discuss community cohesion and shared values.",
  },
];

// Gallery images (abstract decorative patterns). Feel free to replace these file names
// with your own photos in the assets folder. Each entry has a src and alt text.
const gallery = [
  { src: 'assets/gallery1.png', alt: 'Abstract Islamic pattern in green tones' },
  { src: 'assets/gallery2.png', alt: 'Modern geometric motif in emerald and teal' },
  { src: 'assets/gallery3.png', alt: 'Elegant dark green pattern with gold highlights' },
];

// Utility: parse a HH:mm time string into a Date object on a given date.
function parseTime(dateStr, timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  const d = new Date(dateStr);
  d.setHours(h, m, 0, 0);
  return d;
}

/**
 * Populate a grid with prayer times for today. The container should be
 * identified by an id (e.g. "prayerHomeGrid" or "prayerGrid"). Cards are
 * created for Fajr, Sunrise, Dhuhr, Asr, Maghrib and Isha. The next
 * upcoming prayer is highlighted.
 */
function populatePrayerGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  // Clear previous children
  container.innerHTML = '';
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const key = `${yyyy}-${mm}-${dd}`;
  const times = prayerTimes[key];
  if (!times) {
    const msg = document.createElement('p');
    msg.className = 'text-center text-slate-400';
    msg.textContent = 'Prayer timetable not available for today.';
    container.appendChild(msg);
    return;
  }
  // Determine next prayer
  const order = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  let next = null;
  for (const p of order) {
    const t = parseTime(key, times[p]);
    if (now < t) {
      next = p;
      break;
    }
  }
  order.forEach((p) => {
    const card = document.createElement('div');
    card.className = `card p-6 bg-white text-gray-800 rounded-xl${next === p ? ' ring-4 ring-brand' : ''}`;
    const title = document.createElement('h3');
    title.className = 'text-xl font-semibold capitalize mb-2';
    title.textContent = p;
    const timeEl = document.createElement('p');
    timeEl.className = 'text-2xl font-bold mb-1';
    timeEl.textContent = times[p];
    card.appendChild(title);
    card.appendChild(timeEl);
    if (next === p) {
      const note = document.createElement('p');
      note.className = 'text-sm text-green-600';
      note.textContent = 'Next prayer';
      card.appendChild(note);
    }
    container.appendChild(card);
  });
}

/**
 * Populate a container with a subset of events for the home page. Only
 * the first three events are displayed as a teaser. Each card shows the
 * date, time, title and a truncated description.
 */
function populateHomeEvents(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  events.slice(0, 3).forEach((evt) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'card p-6 bg-white text-gray-800 rounded-xl';
    const header = document.createElement('div');
    header.className = 'flex items-center justify-between mb-2 text-sm text-gray-600';
    header.innerHTML = `<span>${evt.date}</span><span>${evt.time}</span>`;
    const title = document.createElement('h3');
    title.className = 'text-xl font-bold mb-2';
    title.textContent = evt.title;
    const desc = document.createElement('p');
    desc.className = 'text-gray-700';
    desc.textContent = evt.description;
    wrapper.appendChild(header);
    wrapper.appendChild(title);
    wrapper.appendChild(desc);
    container.appendChild(wrapper);
  });
}

/**
 * Populate the events page with all events. Cards are similar to the
 * home page but show the full description for each entry.
 */
function populateEventsPage(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  events.forEach((evt) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'card p-6 bg-white text-gray-800 rounded-xl';
    const header = document.createElement('div');
    header.className = 'flex items-center justify-between mb-2 text-sm text-gray-600';
    header.innerHTML = `<span>${evt.date}</span><span>${evt.time}</span>`;
    const title = document.createElement('h3');
    title.className = 'text-xl font-bold mb-2';
    title.textContent = evt.title;
    const desc = document.createElement('p');
    desc.className = 'text-gray-700';
    desc.textContent = evt.description;
    wrapper.appendChild(header);
    wrapper.appendChild(title);
    wrapper.appendChild(desc);
    container.appendChild(wrapper);
  });
}

/**
 * Populate the gallery with images. Creates a responsive grid of
 * images with rounded corners. Each image element uses the file
 * specified in the gallery array.
 */
function populateGallery(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  gallery.forEach((img) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'overflow-hidden rounded-lg shadow-lg';
    const image = document.createElement('img');
    image.src = img.src;
    image.alt = img.alt;
    image.className = 'w-full h-full object-cover';
    wrapper.appendChild(image);
    container.appendChild(wrapper);
  });
}

/**
 * Toggle the mobile navigation menu on small screens. This attaches
 * a click handler to the menu button to show/hide the nav links.
 */
function setupMobileNav() {
  const btn = document.getElementById('menuBtn');
  const mobile = document.getElementById('mobileNav');
  if (!btn || !mobile) return;
  btn.addEventListener('click', () => {
    mobile.classList.toggle('hidden');
  });
  // Hide mobile nav when any link is clicked
  mobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobile.classList.add('hidden');
    });
  });
}

/**
 * Insert the current year into any span with the id "footerYear". This
 * keeps the copyright notice up to date.
 */
function insertCurrentYear() {
  const yearSpans = document.querySelectorAll('#footerYear');
  const year = new Date().getFullYear();
  yearSpans.forEach((span) => {
    span.textContent = year;
  });
}

// Initialize modules based on page content
document.addEventListener('DOMContentLoaded', () => {
  setupMobileNav();
  insertCurrentYear();
  // Prayer grid on home and prayer times page
  populatePrayerGrid('prayerHomeGrid');
  populatePrayerGrid('prayerGrid');
  // Events: home teaser and full page
  populateHomeEvents('homeEvents');
  populateEventsPage('eventsList');
  // Gallery
  populateGallery('galleryGrid');
});