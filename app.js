(() => {
  'use strict';

  // ---------- Preferences & State ----------
  const STORAGE_KEYS = {
    theme: 'indiacore_theme',
    clock24h: 'indiacore_clock_24h',
    tempUnit: 'indiacore_temp_unit',
    city: 'indiacore_city',
  };

  const DEFAULT_CITY = {
    name: 'Mumbai',
    lat: 19.076,
    lon: 72.8777,
    label: 'Mumbai, Maharashtra, India',
  };

  const POPULAR_CITIES = [
    { name: 'Kolkata', lat: 22.5726, lon: 88.3639, label: 'Kolkata, West Bengal, India' },
    { name: 'Mumbai', lat: 19.076, lon: 72.8777, label: 'Mumbai, Maharashtra, India' },
    { name: 'New Delhi', lat: 28.6139, lon: 77.209, label: 'New Delhi, Delhi, India' },
    { name: 'Bengaluru', lat: 12.9716, lon: 77.5946, label: 'Bengaluru, Karnataka, India' },
    { name: 'Chennai', lat: 13.0827, lon: 80.2707, label: 'Chennai, Tamil Nadu, India' },
    { name: 'Hyderabad', lat: 17.385, lon: 78.4867, label: 'Hyderabad, Telangana, India' },
    { name: 'Guwahati', lat: 26.1445, lon: 91.7362, label: 'Guwahati, Assam, India' },
    { name: 'Pune', lat: 18.5204, lon: 73.8567, label: 'Pune, Maharashtra, India' },
    { name: 'Jaipur', lat: 26.9124, lon: 75.7873, label: 'Jaipur, Rajasthan, India' },
    { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714, label: 'Ahmedabad, Gujarat, India' },
  ];

  const PORTAL_SHORTCUTS = [
    { title: 'TOP NEWS', sub: 'Google News India', url: 'https://news.google.com/topstories?hl=en-IN&gl=IN&ceid=IN:en', type: 'Portal' },
    { title: 'LIVE SPORTS', sub: 'Cricket & Sports India', url: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFp1ZEdvU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en', type: 'Portal' },
    { title: 'MARKET', sub: 'Gold, Silver & Crypto India', url: 'https://news.google.com/search?q=gold+silver+bitcoin+price+india+today&hl=en-IN&gl=IN&ceid=IN:en', type: 'Portal' },
    { title: 'TRENDS', sub: 'Google Trends India', url: 'https://trends.google.com/trending?geo=IN', type: 'Portal' },
    { title: 'BEST DEALS', sub: 'Amazon India Deals', url: 'https://www.amazon.in/deals', type: 'Portal' },
  ];

  const NEWS_FEEDS = {
    top: {
      label: 'Open Top Stories on Google News India ↗',
      pageUrl: 'https://news.google.com/topstories?hl=en-IN&gl=IN&ceid=IN:en',
      rssUrl: 'https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en',
      fallback: [
        { title: 'India Top Stories — Live Headlines', source: 'Google News India', url: 'https://news.google.com/topstories?hl=en-IN&gl=IN&ceid=IN:en' },
        { title: 'National & Policy Updates Across India', source: 'Google News India', url: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx1YlY4U0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en' },
        { title: 'World Affairs & Global Headlines (IN Edition)', source: 'Google News India', url: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx1YlY4U0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en' },
      ],
    },
    sports: {
      label: 'Open Live Sports on Google News India ↗',
      pageUrl: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFp1ZEdvU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en',
      rssUrl: 'https://news.google.com/rss/headlines/section/topic/SPORTS?hl=en-IN&gl=IN&ceid=IN:en',
      fallback: [
        { title: 'Cricket Live Scores, Schedules & Match Reports', source: 'Google Sports India', url: 'https://news.google.com/search?q=cricket+india+live+score&hl=en-IN&gl=IN&ceid=IN:en' },
        { title: 'Indian Football, Badminton, Athletics & Hockey', source: 'Google Sports India', url: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFp1ZEdvU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en' },
      ],
    },
    business: {
      label: 'Open Business News on Google News India ↗',
      pageUrl: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx6YW5ZU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en',
      rssUrl: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-IN&gl=IN&ceid=IN:en',
      fallback: [
        { title: 'Sensex, Nifty 50 & Indian Markets Coverage', source: 'Google Business India', url: 'https://news.google.com/search?q=sensex+nifty+india&hl=en-IN&gl=IN&ceid=IN:en' },
        { title: 'Gold, Silver & Rupee Market Updates', source: 'Google Business India', url: 'https://news.google.com/search?q=gold+silver+bitcoin+price+india+today&hl=en-IN&gl=IN&ceid=IN:en' },
      ],
    },
    tech: {
      label: 'Open Tech News on Google News India ↗',
      pageUrl: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en',
      rssUrl: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-IN&gl=IN&ceid=IN:en',
      fallback: [
        { title: 'AI, Startups, Smartphones & Tech Launches in India', source: 'Google Tech India', url: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en' },
      ],
    },
  };

  let state = {
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'dark',
    clock24h: localStorage.getItem(STORAGE_KEYS.clock24h) !== 'false',
    tempUnit: localStorage.getItem(STORAGE_KEYS.tempUnit) || 'C',
    selectedCity: loadSavedCity(),
    weatherCache: null,
    activeFeed: 'top',
  };

  function loadSavedCity() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.city);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.lat === 'number' && typeof parsed.lon === 'number' && parsed.label) {
          return parsed;
        }
      }
    } catch (_) {}
    return DEFAULT_CITY;
  }

  // ---------- Theme Handling ----------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }

  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });
  applyTheme(state.theme);

  // ---------- Live IST Clock & Market Session ----------
  const timeEl = document.getElementById('ist-time');
  const dateEl = document.getElementById('ist-date');
  const nseEl = document.getElementById('nse-status');
  const clockFmtBtn = document.getElementById('clock-format-btn');

  function updateClock() {
    const now = new Date();
    const timeOpts = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !state.clock24h,
    };
    const dateOpts = {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };

    timeEl.textContent = new Intl.DateTimeFormat('en-IN', timeOpts).format(now).toUpperCase();
    dateEl.textContent = new Intl.DateTimeFormat('en-IN', dateOpts).format(now);
    clockFmtBtn.textContent = state.clock24h ? '24H' : '12H';

    // Determine NSE/BSE Market Status in IST
    const istParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const partMap = Object.fromEntries(istParts.map((p) => [p.type, p.value]));
    const day = partMap.weekday;
    const mins = Number(partMap.hour) * 60 + Number(partMap.minute);
    const isWeekday = !['Sat', 'Sun'].includes(day);

    if (isWeekday && mins >= 555 && mins <= 930) {
      nseEl.textContent = '● NSE / BSE Open';
      nseEl.classList.add('open');
    } else if (isWeekday && mins >= 540 && mins < 555) {
      nseEl.textContent = '◐ NSE Pre-Open Session';
      nseEl.classList.add('open');
    } else {
      nseEl.textContent = '○ NSE / BSE Closed';
      nseEl.classList.remove('open');
    }
  }

  clockFmtBtn.addEventListener('click', () => {
    state.clock24h = !state.clock24h;
    localStorage.setItem(STORAGE_KEYS.clock24h, String(state.clock24h));
    updateClock();
  });

  updateClock();
  setInterval(updateClock, 1000);

  // ---------- Weather Engine (Open-Meteo) ----------
  const weatherForm = document.getElementById('weather-search-form');
  const cityInput = document.getElementById('city-search-input');
  const locationResultsEl = document.getElementById('location-results');
  const weatherStatusEl = document.getElementById('weather-status-msg');
  const tempUnitBtn = document.getElementById('temp-unit-btn');

  function formatTemp(celsius) {
    if (celsius == null || Number.isNaN(celsius)) return '--';
    if (state.tempUnit === 'F') {
      return `${Math.round((celsius * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(celsius)}°C`;
  }

  function describeWmoCode(code) {
    const map = {
      0: { label: 'Clear sky', icon: 'sun' },
      1: { label: 'Mainly clear', icon: 'sun' },
      2: { label: 'Partly cloudy', icon: 'partly' },
      3: { label: 'Overcast', icon: 'cloud' },
      45: { label: 'Foggy', icon: 'fog' },
      48: { label: 'Rime fog', icon: 'fog' },
      51: { label: 'Light drizzle', icon: 'rain' },
      53: { label: 'Moderate drizzle', icon: 'rain' },
      55: { label: 'Dense drizzle', icon: 'rain' },
      61: { label: 'Light rain', icon: 'rain' },
      63: { label: 'Moderate rain', icon: 'rain' },
      65: { label: 'Heavy rain', icon: 'rain' },
      71: { label: 'Light snow', icon: 'snow' },
      73: { label: 'Moderate snow', icon: 'snow' },
      75: { label: 'Heavy snow', icon: 'snow' },
      80: { label: 'Rain showers', icon: 'rain' },
      81: { label: 'Heavy showers', icon: 'rain' },
      82: { label: 'Violent showers', icon: 'rain' },
      95: { label: 'Thunderstorm', icon: 'storm' },
      96: { label: 'Storm with hail', icon: 'storm' },
      99: { label: 'Severe storm', icon: 'storm' },
    };
    return map[code] || { label: 'Clear / Fair', icon: 'partly' };
  }

  function getWeatherSvg(kind, size = 32) {
    const svgs = {
      sun: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
      partly: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg>`,
      cloud: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
      fog: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 17H7"/><path d="M17 21H9"/></svg>`,
      rain: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`,
      snow: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/><path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/></svg>`,
      storm: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/></svg>`,
    };
    return svgs[kind] || svgs.partly;
  }

  function renderWeather() {
    const data = state.weatherCache;
    if (!data) return;
    const { city, current, daily, fetchedAt } = data;
    const info = describeWmoCode(current.weather_code);

    document.getElementById('weather-location-name').textContent = city.label;
    document.getElementById('weather-svg-icon').innerHTML = getWeatherSvg(info.icon, 32);
    document.getElementById('weather-temp-value').textContent = formatTemp(current.temperature_2m);
    document.getElementById('weather-condition-text').textContent = info.label;
    document.getElementById('metric-feels').textContent = formatTemp(current.apparent_temperature);
    document.getElementById('metric-humidity').textContent = `${Math.round(current.relative_humidity_2m)}%`;
    document.getElementById('metric-wind').textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    document.getElementById('metric-pressure').textContent = `${Math.round(current.surface_pressure)} hPa`;
    document.getElementById('weather-updated-at').textContent = `Updated at ${fetchedAt} IST · Open-Meteo`;

    const strip = document.getElementById('forecast-strip');
    strip.innerHTML = '';
    const daysCount = Math.min(5, (daily.time || []).length);
    for (let i = 0; i < daysCount; i += 1) {
      const dateObj = new Date(`${daily.time[i]}T00:00:00+05:30`);
      const dayLabel = i === 0 ? 'Today' : new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(dateObj);
      const dayInfo = describeWmoCode(daily.weather_code[i]);
      const rainProb = daily.precipitation_probability_max?.[i] ?? 0;

      const card = document.createElement('div');
      card.className = 'forecast-day';
      card.innerHTML = `
        <span class="forecast-name">${dayLabel}</span>
        <span>${getWeatherSvg(dayInfo.icon, 22)}</span>
        <span class="forecast-temps">${formatTemp(daily.temperature_2m_max[i])} <span class="forecast-low">/ ${formatTemp(daily.temperature_2m_min[i])}</span></span>
        <span class="forecast-rain">💧 ${rainProb}%</span>
      `;
      strip.appendChild(card);
    }

    // Highlight matching quick-city chip
    document.querySelectorAll('.chip[data-city]').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.city.toLowerCase() === city.name.toLowerCase());
    });
    tempUnitBtn.textContent = `°${state.tempUnit}`;
  }

  async function loadWeatherForCity(city) {
    state.selectedCity = city;
    localStorage.setItem(STORAGE_KEYS.city, JSON.stringify(city));
    weatherStatusEl.textContent = `Loading live weather for ${city.name}...`;

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=5`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Weather API unavailable');
      const json = await res.json();

      const fetchedAt = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date());

      state.weatherCache = {
        city,
        current: json.current,
        daily: json.daily,
        fetchedAt,
      };
      weatherStatusEl.textContent = '';
      renderWeather();
    } catch (err) {
      weatherStatusEl.textContent = 'Could not reach Open-Meteo right now. Please check your internet and click Refresh.';
    }
  }

  async function searchIndianCity(query) {
    const clean = query.trim();
    if (!clean) return;
    weatherStatusEl.textContent = `Searching "${clean}" in India...`;
    locationResultsEl.hidden = true;
    locationResultsEl.innerHTML = '';

    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(clean)}&count=8&language=en&format=json&countryCode=IN`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Geocoding failed');
      const data = await res.json();
      const results = (data.results || []).filter((item) => item.country_code === 'IN');

      if (results.length === 0) {
        weatherStatusEl.textContent = `No Indian city or town matched "${clean}". Try another spelling.`;
        return;
      }

      if (results.length === 1) {
        const r = results[0];
        const label = [r.name, r.admin1, 'India'].filter(Boolean).join(', ');
        loadWeatherForCity({ name: r.name, lat: r.latitude, lon: r.longitude, label });
        return;
      }

      weatherStatusEl.textContent = 'Select a matching location below:';
      const seenLabels = new Set();
      results.forEach((r) => {
        if (seenLabels.size >= 6) return;
        const parts = [r.name];
        if (r.admin2 && r.admin2 !== r.name && r.admin2 !== r.admin1) parts.push(r.admin2);
        if (r.admin1 && r.admin1 !== r.name) parts.push(r.admin1);
        parts.push('India');
        const label = parts.join(', ');
        if (seenLabels.has(label)) return;
        seenLabels.add(label);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'location-option';
        btn.textContent = label;
        btn.addEventListener('click', () => {
          locationResultsEl.hidden = true;
          loadWeatherForCity({ name: r.name, lat: r.latitude, lon: r.longitude, label });
        });
        locationResultsEl.appendChild(btn);
      });
      locationResultsEl.hidden = false;
    } catch (err) {
      weatherStatusEl.textContent = 'Location search failed. Check your connection and try again.';
    }
  }

  weatherForm.addEventListener('submit', (e) => {
    e.preventDefault();
    searchIndianCity(cityInput.value);
  });

  document.querySelectorAll('.chip[data-city]').forEach((chip) => {
    chip.addEventListener('click', () => {
      locationResultsEl.hidden = true;
      loadWeatherForCity({
        name: chip.dataset.city,
        lat: Number(chip.dataset.lat),
        lon: Number(chip.dataset.lon),
        label: chip.dataset.label,
      });
    });
  });

  tempUnitBtn.addEventListener('click', () => {
    state.tempUnit = state.tempUnit === 'C' ? 'F' : 'C';
    localStorage.setItem(STORAGE_KEYS.tempUnit, state.tempUnit);
    renderWeather();
  });

  document.getElementById('weather-refresh-btn').addEventListener('click', () => {
    loadWeatherForCity(state.selectedCity);
  });

  // ---------- Live Market & Forex Rates ----------
  function formatINR(value, decimals = 0) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
  }

  async function loadMarketRates() {
    const updatedEl = document.getElementById('market-updated-at');
    updatedEl.textContent = 'Refreshing live INR rates...';

    const cryptoPromise = fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=inr&include_24hr_change=true'
    ).then((r) => (r.ok ? r.json() : Promise.reject()));

    const forexPromise = fetch('https://open.er-api.com/v6/latest/USD').then((r) =>
      r.ok ? r.json() : Promise.reject()
    );

    const [cryptoRes, forexRes] = await Promise.allSettled([cryptoPromise, forexPromise]);

    if (cryptoRes.status === 'fulfilled' && cryptoRes.value.bitcoin) {
      const btc = cryptoRes.value.bitcoin;
      const eth = cryptoRes.value.ethereum;

      document.getElementById('btc-inr').textContent = formatINR(btc.inr, 0);
      setChangeBadge('btc-change', btc.inr_24h_change);

      document.getElementById('eth-inr').textContent = formatINR(eth.inr, 0);
      setChangeBadge('eth-change', eth.inr_24h_change);
    } else {
      document.getElementById('btc-inr').textContent = 'Tap link ↗';
      document.getElementById('eth-inr').textContent = 'Tap link ↗';
    }

    if (forexRes.status === 'fulfilled' && forexRes.value?.rates?.INR) {
      const rates = forexRes.value.rates;
      const inrPerUsd = rates.INR;
      document.getElementById('usd-inr').textContent = formatINR(inrPerUsd, 2);
      document.getElementById('eur-inr').textContent = formatINR(inrPerUsd / rates.EUR, 2);
      document.getElementById('gbp-inr').textContent = formatINR(inrPerUsd / rates.GBP, 2);
      document.getElementById('aed-inr').textContent = formatINR(inrPerUsd / rates.AED, 2);
    }

    const nowTime = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
    updatedEl.textContent = `Last synced at ${nowTime} IST`;
  }

  function setChangeBadge(elId, pct) {
    const el = document.getElementById(elId);
    if (typeof pct !== 'number' || Number.isNaN(pct)) {
      el.textContent = '--';
      el.className = 'rate-change';
      return;
    }
    const sign = pct >= 0 ? '+' : '';
    el.textContent = `${sign}${pct.toFixed(2)}% (24h)`;
    el.className = `rate-change ${pct >= 0 ? 'up' : 'down'}`;
  }

  document.getElementById('market-refresh-btn').addEventListener('click', loadMarketRates);

  // ---------- News & Live Sports Wire ----------
  const newsListEl = document.getElementById('news-list');
  const newsCtaEl = document.getElementById('news-external-cta');

  function formatRelTime(pubDateStr) {
    if (!pubDateStr) return 'Google News India';
    const d = new Date(pubDateStr.replace(' ', 'T') + (pubDateStr.includes('Z') ? '' : 'Z'));
    if (Number.isNaN(d.getTime())) return pubDateStr;
    const diffMins = Math.max(1, Math.round((Date.now() - d.getTime()) / 60000));
    if (diffMins < 60) return `${diffMins}m ago`;
    const hrs = Math.round(diffMins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.round(hrs / 24)}d ago`;
  }

  async function loadNewsFeed(feedKey) {
    state.activeFeed = feedKey;
    const cfg = NEWS_FEEDS[feedKey] || NEWS_FEEDS.top;
    newsCtaEl.textContent = cfg.label;
    newsCtaEl.href = cfg.pageUrl;
    newsListEl.innerHTML = '<div class="news-placeholder">Loading live headlines...</div>';

    document.querySelectorAll('.tab-btn[data-feed]').forEach((btn) => {
      const isSelected = btn.dataset.feed === feedKey;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    try {
      const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(cfg.rssUrl)}`;
      const res = await fetch(api);
      if (!res.ok) throw new Error('Feed fetch failed');
      const data = await res.json();
      if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
        throw new Error('Empty feed');
      }

      newsListEl.innerHTML = '';
      data.items.slice(0, 8).forEach((item) => {
        const a = document.createElement('a');
        a.className = 'news-item';
        a.href = item.link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const titleSpan = document.createElement('span');
        titleSpan.className = 'news-item-title';
        titleSpan.textContent = item.title;

        const metaSpan = document.createElement('span');
        metaSpan.className = 'news-item-meta';
        metaSpan.textContent = `${item.author || 'India Wire'} · ${formatRelTime(item.pubDate)}`;

        a.appendChild(titleSpan);
        a.appendChild(metaSpan);
        newsListEl.appendChild(a);
      });
    } catch (_) {
      newsListEl.innerHTML = '';
      cfg.fallback.forEach((item) => {
        const a = document.createElement('a');
        a.className = 'news-item';
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const titleSpan = document.createElement('span');
        titleSpan.className = 'news-item-title';
        titleSpan.textContent = item.title;

        const metaSpan = document.createElement('span');
        metaSpan.className = 'news-item-meta';
        metaSpan.textContent = `${item.source} · Tap to open live feed ↗`;

        a.appendChild(titleSpan);
        a.appendChild(metaSpan);
        newsListEl.appendChild(a);
      });
    }
  }

  document.querySelectorAll('.tab-btn[data-feed]').forEach((btn) => {
    btn.addEventListener('click', () => loadNewsFeed(btn.dataset.feed));
  });
  document.getElementById('news-refresh-btn').addEventListener('click', () => {
    loadNewsFeed(state.activeFeed);
  });

  // ---------- Trends & Deals Interactive Forms ----------
  document.getElementById('trends-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('trends-query-input').value.trim();
    const target = q
      ? `https://trends.google.com/trends/explore?geo=IN&q=${encodeURIComponent(q)}`
      : 'https://trends.google.com/trending?geo=IN';
    window.open(target, '_blank', 'noopener,noreferrer');
  });

  document.getElementById('deals-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('deals-query-input').value.trim();
    const target = q
      ? `https://www.amazon.in/s?k=${encodeURIComponent(q)}`
      : 'https://www.amazon.in/deals';
    window.open(target, '_blank', 'noopener,noreferrer');
  });

  // ---------- Global Command Search Modal ----------
  const searchModal = document.getElementById('search-modal');
  const globalSearchInput = document.getElementById('global-search-input');
  const globalSearchResults = document.getElementById('global-search-results');

  function openSearchModal() {
    searchModal.hidden = false;
    globalSearchInput.value = '';
    renderGlobalSearchResults('');
    setTimeout(() => globalSearchInput.focus(), 20);
  }

  function closeSearchModal() {
    searchModal.hidden = true;
  }

  function renderGlobalSearchResults(rawQuery) {
    const q = rawQuery.trim();
    const ql = q.toLowerCase();
    globalSearchResults.innerHTML = '';

    const items = [];

    if (q) {
      items.push({
        label: `Check Weather for "${q}" in India`,
        type: 'Weather',
        action: () => {
          closeSearchModal();
          cityInput.value = q;
          document.getElementById('weather-section').scrollIntoView({ behavior: 'smooth' });
          searchIndianCity(q);
        },
      });
      items.push({
        label: `Search "${q}" on Google News India`,
        type: 'News',
        action: () => window.open(`https://news.google.com/search?q=${encodeURIComponent(q)}&hl=en-IN&gl=IN&ceid=IN:en`, '_blank', 'noopener,noreferrer'),
      });
      items.push({
        label: `Explore "${q}" on Google Trends India`,
        type: 'Trends',
        action: () => window.open(`https://trends.google.com/trends/explore?geo=IN&q=${encodeURIComponent(q)}`, '_blank', 'noopener,noreferrer'),
      });
      items.push({
        label: `Search "${q}" Deals on Amazon.in`,
        type: 'Deals',
        action: () => window.open(`https://www.amazon.in/s?k=${encodeURIComponent(q)}`, '_blank', 'noopener,noreferrer'),
      });
    }

    PORTAL_SHORTCUTS.filter((p) => !ql || p.title.toLowerCase().includes(ql) || p.sub.toLowerCase().includes(ql)).forEach((p) => {
      items.push({
        label: `${p.title} — ${p.sub}`,
        type: p.type,
        action: () => window.open(p.url, '_blank', 'noopener,noreferrer'),
      });
    });

    POPULAR_CITIES.filter((c) => !ql || c.label.toLowerCase().includes(ql)).slice(0, 5).forEach((c) => {
      items.push({
        label: `Weather: ${c.label}`,
        type: 'City',
        action: () => {
          closeSearchModal();
          document.getElementById('weather-section').scrollIntoView({ behavior: 'smooth' });
          loadWeatherForCity(c);
        },
      });
    });

    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-item';
      btn.innerHTML = `<span>${escapeHtml(item.label)}</span><span class="search-result-type">${escapeHtml(item.type)}</span>`;
      btn.addEventListener('click', item.action);
      globalSearchResults.appendChild(btn);
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  document.getElementById('open-search-btn').addEventListener('click', openSearchModal);
  document.getElementById('close-search-btn').addEventListener('click', closeSearchModal);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearchModal();
  });
  globalSearchInput.addEventListener('input', (e) => renderGlobalSearchResults(e.target.value));

  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';
    if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape' && !searchModal.hidden) {
      closeSearchModal();
    }
  });

  // ---------- PWA Install & Service Worker ----------
  let deferredPrompt = null;
  const installBtn = document.getElementById('install-app-btn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.hidden = false;
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // ---------- Initial Boot ----------
  loadWeatherForCity(state.selectedCity);
  loadMarketRates();
  loadNewsFeed('top');
})();
