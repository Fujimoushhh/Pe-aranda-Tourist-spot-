// ============================================================================
// CONFIGURATION & GLOBAL VARIABLES
// ============================================================================
const CONFIG = {
  defaultCenter: [15.351389, 121.011389],
  defaultZoom: 14,
  mapThemes: {
    dark: {
      url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      attribution: '&copy; OpenStreetMap contributors'
    },
    light: {
      url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      attribution: '&copy; OpenStreetMap contributors'
    },
    satellite: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      attribution: '&copy; Esri'
    }
  },
  placeholderImages: [
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
  ]
};

// Attractions data
const ATTRACTIONS = [
  {
    name: "Penaranda River Irrigation System",
    lat: 15.348471,
    lng: 121.009922,
    type: "Landmark",
    description: "The historic Penaranda River Irrigation System is a vital agricultural infrastructure that has supported local farming communities for decades. This engineering marvel provides water to thousands of hectares of rice fields, making it a cornerstone of Nueva Ecija's agricultural economy.",
    image: "dam.jpg",
    markerImage: "dam.jpg",
    galleryImages: [
      "iri.png",
      "dams1.jpg",
      "dams2.jpg",
      "dams3.jpg",
      "dams4.jpg"
    ],
    hours: "6:00 AM - 7:00 PM",
    bestTime: "Morning",
    contact: "NIA Regional Office III - (044) 463-0256",
    address: "Penaranda River, Peñaranda, Nueva Ecija",
    visited: false
  },
  {
    name: "St. Francis of Assisi Parish Church",
    lat: 15.353790,
    lng: 121.002106,
    type: "Church",
    description: "The St. Francis of Assisi Parish Church stands as a historical and spiritual landmark in Peñaranda. Built during the Spanish colonial era, this beautiful church features traditional Filipino-Spanish architecture.",
    image: "st.francis.jpg",
    markerImage: "st.francis.jpg",
    galleryImages: [
      "st1.jpg",
      "st2.jpg",
      "st3.jpg",
      "st4.jpg",
      "st5.jpg"
    ],
    hours: "6:00 AM - 7:00 PM",
    bestTime: "Weekends",
    contact: "Parish Office - (044) 463-1123",
    address: "Poblacion, Peñaranda, Nueva Ecija",
    visited: false
  },
  {
    name: "D'Mariner's Resort",
    lat: 15.324268,
    lng: 121.026410,
    type: "Resort",
    description: "D'Mariner's Resort is a popular family destination offering various recreational facilities including swimming pools, picnic areas, and function halls.",
    image: "mariners.jpg",
    markerImage: "mariners.jpg",
    galleryImages: [
      "mariners1.jpg",
      "mariners2.jpg",
      "mariners3.jpg",
      "mariners4.jpg",
      "mariners5.jpg"
    ],
    hours: "8:00 AM - 10:00 PM",
    bestTime: "Weekends",
    contact: "(0917) 123-4567 | (044) 463-4567",
    address: "Barangay Santo Tomas, Peñaranda, Nueva Ecija",
    visited: false
  },
  {
    name: "Kristine Rica Resort",
    lat: 15.369800,
    lng: 121.014040,
    type: "Resort",
    description: "Kristine Rica Resort offers a tranquil environment perfect for relaxation and family bonding.",
    image: "kristinerica.jpg",
    markerImage: "kristine.jpg",
    galleryImages: [
      "kristine1.jpg",
      "kristine2.jpg",
      "kristine3.jpg",
      "kristine4.jpg",
      "kristine5.jpg"
    ],
    hours: "7:00 AM - 8:00 PM",
    bestTime: "Afternoon",
    contact: "0917 876 2312",
    address: "Barangay San Mariano, Peñaranda, Nueva Ecija",
    visited: false
  },
  {
    name: "Razon Farm",
    lat: 15.373033,
    lng: 121.002719,
    type: "Farm",
    description: "Razon Farm offers visitors a unique agricultural experience where they can learn about local farming practices and enjoy fresh farm produce.",
    image: "razonfarm.jpg",
    markerImage: "razon.jpg",
    galleryImages: [
      "razon1.jpg",
      "razon2.jpg",
      "razon3.jpg",
      "razon4.jpg",
      "razon5.jpg"
    ],
    hours: "7:00 AM - 5:00 PM",
    bestTime: "Morning",
    contact: "(0918) 888-9999 | Farm Office: (044) 463-3333",
    address: "Barangay San Josef, Peñaranda, Nueva Ecija",
    visited: false
  },
  {
    name: "Balong's Kitchenete",
    lat: 15.357245,
    lng: 120.986996,
    type: "Restaurant",
    description: "Balong's Kitchenete is famous for its delicious Filipino comfort food, particularly their specialty grilled dishes and home-style cooking.",
    image: "balongs.jpg",
    markerImage: "balongs.jpg",
    galleryImages: [
      "balongs1.jpg",
      "balongs2.jpg",
      "balongs3.jpg",
      "balongs4.jpg",
      "balongs5.jpg"
    ],
    hours: "Open 24/7",
    bestTime: "Lunch/Dinner",
    contact: "(0920) 123-4567",
    address: "National Highway, Poblacion, Peñaranda, Nueva Ecija",
    visited: false
  },
  {
    name: "KSweeTea",
    lat: 15.357746,
    lng: 120.988891,
    type: "Restaurant",
    description: "KSweeTea is a popular spot for refreshing beverages and light snacks, offering a wide variety of milk teas, fruit teas, and coffee drinks.",
    image: "ks.jpg",
    markerImage: "ksweetea.jpg",
    galleryImages: [
      "ksweetea1.jpg",
      "ksweetea2.jpg",
      "ksweetea3.jpg",
      "ksweetea4.jpg",
      "ksweetea5.jpg"
    ],
    hours: "4:00 PM - 10:00 PM",
    bestTime: "Afternoon",
    contact: "(0915) 555-1234",
    address: "Poblacion, Peñaranda, Nueva Ecija",
    visited: false
  },
  {
    name: "Grainsmart Cafe",
    lat: 15.352544,
    lng: 121.003850,
    type: "Cafe",
    description: "Grainsmart Cafe offers a cozy atmosphere perfect for coffee lovers and those seeking a quiet place to work or relax.",
    image: "grainsmart.jpg",
    markerImage: "grainsmart.jpg",
    galleryImages: [
      "gsmart1.jpg",
      "gsmart2.jpg",
      "gsmart3.jpg",
      "gsmart4.jpg",
      "gsmart5.jpg"
    ],
    hours: "3:00 PM - 11:00 PM",
    bestTime: "Afternoon/Evening",
    contact: "(0917) 777-8888 | (044) 463-4444",
    address: "Poblacion, Peñaranda, Nueva Ecija",
    visited: false
  }
];

// Emoji mapping for different attraction types
const EMOJI_MAP = {
  'Landmark': '🏞️',
  'Resort': '🏖️',
  'Restaurant': '🍽️',
  'Church': '⛪',
  'Farm': '🚜',
  'Cafe': '☕'
};

// Global state variables
let map = null;
let userMarker = null;
let routingControl = null;
let markers = [];
let currentMapTheme = 'dark';
let currentTileLayer = null;
let currentZoomLevel = 14;
let activePopup = null;

// Gallery variables
let currentGalleryImages = [];
let currentImageIndex = 0;
let currentSpotName = '';

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function getEmojiForType(type) {
  return EMOJI_MAP[type] || '📍';
}

function haversine(lat1, lon1, lat2, lon2) {
  const toRad = v => v * Math.PI / 180;
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function setStatus(msg, type = 'info') {
  const status = document.getElementById("status");
  if (!status) return;
  
  const icons = { 
    info: 'fa-info-circle', 
    success: 'fa-check-circle', 
    warning: 'fa-exclamation-triangle', 
    error: 'fa-times-circle' 
  };
  const colors = { 
    info: 'var(--primary)', 
    success: 'var(--success)', 
    warning: 'var(--secondary)', 
    error: 'var(--accent)' 
  };
  
  status.innerHTML = `<i class="fas ${icons[type]}"></i> ${msg}`;
  status.style.borderLeftColor = colors[type];
}

function updateStats() {
  const totalSpots = document.getElementById('totalSpots');
  const nearbySpots = document.getElementById('nearbySpots');
  const visitedSpots = document.getElementById('visitedSpots');
  
  if (!totalSpots || !nearbySpots || !visitedSpots) return;
  
  let visitedCount = 0;
  ATTRACTIONS.forEach(spot => {
    if (spot.visited) visitedCount++;
  });
  
  visitedSpots.textContent = visitedCount;
  totalSpots.textContent = ATTRACTIONS.length;
  
  if (window.__userPos) {
    let nearbyCount = 0;
    ATTRACTIONS.forEach(spot => {
      const d = haversine(window.__userPos.lat, window.__userPos.lng, spot.lat, spot.lng);
      if (d < 2000) nearbyCount++;
    });
    nearbySpots.textContent = nearbyCount;
  }
}

// ============================================================================
// MAP FUNCTIONS
// ============================================================================
function initMap() {
  if (!L) {
    console.error('Leaflet library not loaded');
    setStatus("Map library failed to load. Please check your internet connection.", 'error');
    return;
  }
  
  map = L.map("map").setView(CONFIG.defaultCenter, CONFIG.defaultZoom);
  changeMapTheme('dark');
  
  // Add zoom change listener
  map.on('zoomend', function() {
    currentZoomLevel = map.getZoom();
    updatePopupSizeForZoom(currentZoomLevel);
  });
  
  // Handle map resize
  function refreshMapSize() { 
    try { 
      if (map) map.invalidateSize(); 
    } catch (e) {
      console.error('Error refreshing map size:', e);
    }
  }
  
  setTimeout(refreshMapSize, 200);
  window.addEventListener("resize", refreshMapSize);
}

function changeMapTheme(theme) {
  if (!map) return;
  
  if (currentTileLayer) {
    map.removeLayer(currentTileLayer);
  }
  
  const themeConfig = CONFIG.mapThemes[theme];
  if (!themeConfig) {
    console.error('Invalid theme:', theme);
    return;
  }
  
  currentTileLayer = L.tileLayer(themeConfig.url, {
    attribution: themeConfig.attribution,
    maxZoom: 20
  }).addTo(map);
  
  currentMapTheme = theme;
  
  // Update UI buttons
  const mapThemeButtons = document.querySelectorAll('.map-theme-btn');
  mapThemeButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
}

function makePictureIcon(imageUrl) {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="picture-marker">
        <img src="${imageUrl}" alt="Location marker" onerror="this.onerror=null; this.src='${CONFIG.placeholderImages[0]}'">
      </div>
    `,
    iconSize: [60, 60],
    popupAnchor: [0, -30]
  });
}

function makeUserIcon() {
  return L.divIcon({
    className: 'user-location-marker',
    html: '<div class="user-marker"><i class="fas fa-user"></i></div>',
    iconSize: [50, 50],
    popupAnchor: [0, -25]
  });
}

function detectLocation() {
  const locateBtnMap = document.getElementById('locateBtnMap');
  
  if (!navigator.geolocation) {
    setStatus("Geolocation is not supported by your browser.", 'error');
    return;
  }
  
  locateBtnMap.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
  locateBtnMap.disabled = true;
  
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      window.__userPos = { lat, lng };

      if (userMarker) {
        map.removeLayer(userMarker);
      }
      
      userMarker = L.marker([lat, lng], { icon: makeUserIcon() })
        .addTo(map)
        .bindPopup('<strong>You are here</strong><br>Your current location')
        .openPopup();

      map.flyTo([lat, lng], 16, { duration: 1.5 });
      setStatus(`Location found!`, 'success');
      updateStats();
      
      locateBtnMap.innerHTML = '<i class="fas fa-location-crosshairs"></i> Detect My Location';
      locateBtnMap.disabled = false;
    },
    (error) => {
      let errorMsg = "Location access denied or unavailable.";
      switch(error.code) {
        case error.PERMISSION_DENIED:
          errorMsg = "Location permission denied. Please enable location services.";
          break;
        case error.POSITION_UNAVAILABLE:
          errorMsg = "Location information unavailable.";
          break;
        case error.TIMEOUT:
          errorMsg = "Location request timed out.";
          break;
      }
      setStatus(errorMsg, 'error');
      locateBtnMap.innerHTML = '<i class="fas fa-location-crosshairs"></i> Detect My Location';
      locateBtnMap.disabled = false;
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
  );
}

function createMarkers() {
  if (!map) {
    console.error('Map not initialized');
    return;
  }
  
  markers = ATTRACTIONS.map((spot, idx) => {
    const icon = makePictureIcon(spot.markerImage);
    const marker = L.marker([spot.lat, spot.lng], { icon }).addTo(map);
    
    const popupContent = createResponsivePopupContent(spot, idx);
    const popup = L.popup({
      className: 'responsive-popup',
      autoPan: true,
      closeButton: true,
      maxWidth: 450,
      minWidth: 250
    }).setContent(popupContent);
    
    marker.bindPopup(popup);
    
    marker.on('popupopen', function() {
      activePopup = this;
    });
    
    marker.on('click', function(e) {
      if (e.originalEvent && e.originalEvent.target.closest('.leaflet-popup-content')) {
        return;
      }
      ATTRACTIONS[idx].visited = true;
      updateStats();
      showPlaceDetailsOnMarkerClick(spot, idx);
    });
    
    return { spot, marker };
  });
}

function calculateRoute(destinationLat, destinationLng, destinationName, destinationIndex) {
  if (!window.__userPos) {
    setStatus("Please detect your location first to calculate route.", 'warning');
    return;
  }

  clearRoute();

  const start = L.latLng(window.__userPos.lat, window.__userPos.lng);
  const end = L.latLng(destinationLat, destinationLng);

  routingControl = L.Routing.control({
    waypoints: [start, end],
    routeWhileDragging: false,
    showAlternatives: false,
    fitSelectedRoutes: false,
    show: false,
    createMarker: () => null,
    lineOptions: { 
      styles: [{ 
        color: '#8b5cf6', 
        opacity: 0.8, 
        weight: 6,
        dashArray: '5, 10'
      }] 
    }
  }).addTo(map);

  routingControl.on('routesfound', function(e) {
    const routes = e.routes;
    if (routes && routes.length > 0) {
      const route = routes[0];
      const distance = (route.summary.totalDistance / 1000).toFixed(1) + ' km';
      const time = Math.round(route.summary.totalTime / 60) + ' mins';
      
      showRouteInfo(distance, time);
      setStatus(`Route to ${destinationName} calculated: ${distance} (${time})`, 'success');
    }
  });
  
  routingControl.on('routingerror', function(e) {
    setStatus("Unable to calculate route. Please try again.", 'error');
  });
}

function clearRoute() {
  if (routingControl) {
    map.removeControl(routingControl);
    routingControl = null;
  }
  
  const routeInfo = document.getElementById('routeInfo');
  if (routeInfo) {
    routeInfo.classList.remove('active');
  }
  
  const destinationPanel = document.getElementById('destinationPanel');
  if (destinationPanel) {
    destinationPanel.classList.remove('active');
  }
  
  setStatus('Route cleared', 'info');
}

// ============================================================================
// UI FUNCTIONS
// ============================================================================
function getPopupClassForZoom(zoom) {
  if (zoom <= 12) {
    return 'zoom-level-small';
  } else if (zoom <= 16) {
    return 'zoom-level-medium';
  } else {
    return 'zoom-level-large';
  }
}

function createResponsivePopupContent(spot, idx) {
  const zoomClass = getPopupClassForZoom(currentZoomLevel);
  const escapedName = spot.name.replace(/'/g, "\\'");
  
  return `
    <div class="leaflet-popup-custom ${zoomClass}">
      <div class="leaflet-popup-header">
        <div class="leaflet-popup-emoji">${getEmojiForType(spot.type)}</div>
        <div class="leaflet-popup-content-container">
          <h3 class="leaflet-popup-title">${spot.name}</h3>
          <div class="leaflet-popup-type-badge">
            <span class="leaflet-popup-type">${spot.type}</span>
          </div>
        </div>
      </div>
      <div class="leaflet-popup-buttons">
        <button class="leaflet-popup-button route" onclick="app.calculateRoute(${spot.lat}, ${spot.lng}, '${escapedName}', ${idx})">
          <i class="fas fa-route"></i> Get Route
        </button>
        <button class="leaflet-popup-button details" onclick="app.showPlaceDetailsOnMarkerClick(${idx})">
          <i class="fas fa-info-circle"></i> Details
        </button>
      </div>
    </div>
  `;
}

function updatePopupSizeForZoom(zoom) {
  currentZoomLevel = zoom;
  const zoomClass = getPopupClassForZoom(zoom);
  
  document.querySelectorAll('.leaflet-popup').forEach(popup => {
    const contentWrapper = popup.querySelector('.leaflet-popup-content-wrapper');
    if (contentWrapper) {
      contentWrapper.classList.remove('zoom-level-small', 'zoom-level-medium', 'zoom-level-large');
      contentWrapper.classList.add(zoomClass);
      
      const customContent = contentWrapper.querySelector('.leaflet-popup-custom');
      if (customContent) {
        customContent.classList.remove('zoom-level-small', 'zoom-level-medium', 'zoom-level-large');
        customContent.classList.add(zoomClass);
      }
    }
  });
}

function showPlaceDetailsOnMarkerClick(idx) {
  if (!ATTRACTIONS[idx]) return;
  
  ATTRACTIONS[idx].visited = true;
  updateStats();
  showDestinationPanel(ATTRACTIONS[idx]);
  
  if (map) {
    map.flyTo([ATTRACTIONS[idx].lat, ATTRACTIONS[idx].lng], 16, { duration: 1 });
  }
  
  setStatus(`Now viewing: ${ATTRACTIONS[idx].name}`, 'success');
}

function showDestinationPanel(spot) {
  const destinationPanel = document.getElementById('destinationPanel');
  const destinationBody = document.getElementById('destinationBody');
  
  if (!destinationPanel || !destinationBody) return;
  
  const emoji = getEmojiForType(spot.type);
  const galleryImages = spot.galleryImages || CONFIG.placeholderImages;
  
  // Create gallery HTML (5 images)
  let galleryHTML = '';
  if (galleryImages.length > 0) {
    galleryHTML = `
      <div class="destination-gallery">
        ${galleryImages.slice(0, 5).map((img, index) => `
          <div class="destination-gallery-item" data-index="${index}" onclick="app.openImageGallery('${img}', '${spot.name.replace(/'/g, "\\'")} - Image ${index + 1}', ${JSON.stringify(galleryImages)}, ${index})">
            <img src="${img}" alt="${spot.name} Image ${index + 1}" onerror="this.onerror=null; this.src='${CONFIG.placeholderImages[index % CONFIG.placeholderImages.length]}'">
          </div>
        `).join('')}
      </div>
    `;
  }
  
  // Create info grid HTML with contact information
  const infoGridHTML = `
    <div class="destination-info-grid">
      <div class="info-card">
        <div class="info-icon"><i class="fas fa-clock"></i></div>
        <div class="info-label">Operating Hours</div>
        <div class="info-value">${spot.hours || 'Not specified'}</div>
      </div>
      <div class="info-card">
        <div class="info-icon"><i class="fas fa-sun"></i></div>
        <div class="info-label">Best Time to Visit</div>
        <div class="info-value">${spot.bestTime || 'Anytime'}</div>
      </div>
      <div class="info-card">
        <div class="info-icon"><i class="fas fa-phone"></i></div>
        <div class="info-label">Contact Number</div>
        <div class="info-value">${spot.contact || 'Not available'}</div>
      </div>
      <div class="info-card">
        <div class="info-icon"><i class="fas fa-map-marker-alt"></i></div>
        <div class="info-label">Address</div>
        <div class="info-value">${spot.address || 'Not specified'}</div>
      </div>
    </div>
  `;
  
  // Create action buttons HTML
  const spotIndex = ATTRACTIONS.indexOf(spot);
  const actionButtonsHTML = `
    <div class="destination-actions">
      <button class="action-btn primary" onclick="app.calculateRoute(${spot.lat}, ${spot.lng}, '${spot.name.replace(/'/g, "\\'")}', ${spotIndex})">
        <i class="fas fa-route"></i> Get Route
      </button>
      <button class="action-btn secondary" onclick="app.clearRoute()">
        <i class="fas fa-times"></i> Close Panel
      </button>
    </div>
  `;
  
  destinationBody.innerHTML = `
    <div class="destination-title">
      <h2 class="destination-name">${emoji} ${spot.name}</h2>
      <span class="destination-type">${spot.type}</span>
    </div>
    
    <div class="destination-main-image">
      <img src="${spot.image}" alt="${spot.name}" onclick="app.openImageGallery('${spot.image}', '${spot.name.replace(/'/g, "\\'")} - Main Image', ${JSON.stringify(galleryImages)}, 0)" onerror="this.onerror=null; this.src='${CONFIG.placeholderImages[0]}'">
    </div>
    
    ${galleryHTML}
    
    <div class="destination-description">
      <p>${spot.description}</p>
    </div>
    
    ${infoGridHTML}
    ${actionButtonsHTML}
  `;
  
  destinationPanel.classList.add('active');
  
  // Add event listeners for gallery images
  setTimeout(() => {
    const galleryItems = document.querySelectorAll('.destination-gallery-item');
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', function(e) {
        e.stopPropagation();
        app.openImageGallery(
          galleryImages[index] || CONFIG.placeholderImages[index], 
          `${spot.name} - Image ${index + 1}`, 
          galleryImages, 
          index
        );
      });
    });
    
    // Add click to main image
    const mainImage = document.querySelector('.destination-main-image img');
    if (mainImage) {
      mainImage.style.cursor = 'pointer';
      mainImage.addEventListener('click', function() {
        app.openImageGallery(spot.image, `${spot.name} - Main Image`, galleryImages, 0);
      });
    }
  }, 100);
}

function showRouteInfo(distance, time) {
  const routeInfo = document.getElementById('routeInfo');
  const routeDistance = document.getElementById('routeDistance');
  const routeTime = document.getElementById('routeTime');
  
  if (!routeInfo || !routeDistance || !routeTime) return;
  
  routeDistance.textContent = distance;
  routeTime.textContent = time;
  routeInfo.classList.add('active');
}

function searchPlaces(query) {
  const results = [];
  const lowerQuery = query.toLowerCase().trim();
  
  if (lowerQuery === '') {
    return results;
  }
  
  ATTRACTIONS.forEach((spot, idx) => {
    const nameMatch = spot.name.toLowerCase().includes(lowerQuery);
    const typeMatch = spot.type.toLowerCase().includes(lowerQuery);
    const descMatch = spot.description.toLowerCase().includes(lowerQuery);
    const contactMatch = spot.contact && spot.contact.toLowerCase().includes(lowerQuery);
    const addressMatch = spot.address && spot.address.toLowerCase().includes(lowerQuery);
    
    if (nameMatch || typeMatch || descMatch || contactMatch || addressMatch) {
      results.push({ spot, idx });
    }
  });
  
  return results;
}

function displaySearchResults(results) {
  const searchResults = document.getElementById('searchResults');
  if (!searchResults) return;
  
  if (results.length === 0) {
    searchResults.innerHTML = `
      <div class="search-result-item" style="text-align: center; padding: 20px;">
        <p style="color: var(--text-muted);">No results found</p>
      </div>
    `;
    searchResults.classList.add('active');
    return;
  }
  
  let html = '';
  results.forEach(({ spot, idx }) => {
    const emoji = getEmojiForType(spot.type);
    html += `
      <div class="search-result-item" data-index="${idx}">
        <div class="search-result-emoji">${emoji}</div>
        <div class="search-result-content">
          <h4>${spot.name}</h4>
          <span class="search-result-type">${spot.type}</span>
        </div>
      </div>
    `;
  });
  
  searchResults.innerHTML = html;
  searchResults.classList.add('active');
  
  const resultItems = searchResults.querySelectorAll('.search-result-item');
  resultItems.forEach(item => {
    item.addEventListener('click', function() {
      const idx = parseInt(this.getAttribute('data-index'));
      if (ATTRACTIONS[idx]) {
        ATTRACTIONS[idx].visited = true;
        updateStats();
        showDestinationPanel(ATTRACTIONS[idx]);
        if (map) {
          map.flyTo([ATTRACTIONS[idx].lat, ATTRACTIONS[idx].lng], 16, { duration: 1 });
        }
        
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
          searchInput.value = '';
        }
        
        searchResults.classList.remove('active');
        setStatus(`Now viewing: ${ATTRACTIONS[idx].name}`, 'success');
      }
    });
  });
}

function changeUITheme(theme) {
  document.body.className = `${theme}-mode`;
  
  const themeButtons = document.querySelectorAll('.theme-btn');
  themeButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
}

function focusPlace(idx) {
  if (!ATTRACTIONS[idx]) return;
  
  const spot = ATTRACTIONS[idx];
  spot.visited = true;
  updateStats();
  
  if (map) {
    map.flyTo([spot.lat, spot.lng], 16, { duration: 1 });
  }
  
  showDestinationPanel(spot);
  setStatus(`Now viewing: ${spot.name}`, 'success');
}

// ============================================================================
// GALLERY FUNCTIONS
// ============================================================================
function openImageGallery(imageSrc, caption, galleryImages = [], startIndex = 0) {
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  const imageModal = document.getElementById('imageModal');
  
  if (!modalImage || !modalCaption || !imageModal) return;
  
  modalImage.src = imageSrc;
  modalCaption.textContent = caption;
  
  // Store current gallery info for navigation
  currentGalleryImages = galleryImages;
  currentImageIndex = startIndex;
  currentSpotName = caption.split(' - ')[0];
  
  // Update image counter
  updateImageCounter();
  
  imageModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Add keyboard navigation
  document.addEventListener('keydown', handleKeyboardNavigation);
}

function closeImageModal() {
  const imageModal = document.getElementById('imageModal');
  if (!imageModal) return;
  
  imageModal.classList.remove('active');
  document.body.style.overflow = 'auto';
  
  // Remove keyboard navigation
  document.removeEventListener('keydown', handleKeyboardNavigation);
  
  // Reset gallery variables
  currentGalleryImages = [];
  currentImageIndex = 0;
  currentSpotName = '';
}

function handleKeyboardNavigation(e) {
  if (!document.getElementById('imageModal').classList.contains('active')) return;
  
  switch(e.key) {
    case 'ArrowLeft':
      prevImage();
      break;
    case 'ArrowRight':
      nextImage();
      break;
    case 'Escape':
      closeImageModal();
      break;
  }
}

function prevImage() {
  if (currentGalleryImages.length === 0) return;
  
  currentImageIndex--;
  if (currentImageIndex < 0) {
    currentImageIndex = currentGalleryImages.length - 1;
  }
  
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  
  if (modalImage && modalCaption) {
    modalImage.src = currentGalleryImages[currentImageIndex];
    modalCaption.textContent = `${currentSpotName} - Image ${currentImageIndex + 1}`;
    updateImageCounter();
  }
}

function nextImage() {
  if (currentGalleryImages.length === 0) return;
  
  currentImageIndex++;
  if (currentImageIndex >= currentGalleryImages.length) {
    currentImageIndex = 0;
  }
  
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  
  if (modalImage && modalCaption) {
    modalImage.src = currentGalleryImages[currentImageIndex];
    modalCaption.textContent = `${currentSpotName} - Image ${currentImageIndex + 1}`;
    updateImageCounter();
  }
}

function updateImageCounter() {
  const imageCounter = document.getElementById('imageCounter');
  if (!imageCounter) return;
  
  if (currentGalleryImages.length > 0) {
    imageCounter.textContent = `${currentImageIndex + 1} / ${currentGalleryImages.length}`;
  } else {
    imageCounter.textContent = '';
  }
}

// ============================================================================
// INITIALIZATION & EVENT LISTENERS
// ============================================================================
function initEventListeners() {
  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const query = this.value;
      if (query.length >= 1) {
        const results = searchPlaces(query);
        displaySearchResults(results);
      } else {
        const searchResults = document.getElementById('searchResults');
        if (searchResults) {
          searchResults.classList.remove('active');
        }
      }
    });
  }
  
  // Close search results when clicking outside
  document.addEventListener('click', function(e) {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput && searchResults && 
        !searchInput.contains(e.target) && 
        !searchResults.contains(e.target)) {
      searchResults.classList.remove('active');
    }
  });
  
  // Nearest button
  const nearestBtn = document.getElementById('nearestBtn');
  if (nearestBtn) {
    nearestBtn.addEventListener('click', function() {
      if (!window.__userPos) {
        setStatus("Please detect your location first to find the nearest place.", 'warning');
        return;
      }
      
      const ul = window.__userPos.lat;
      const uln = window.__userPos.lng;
      let best = null;
      let bestD = Infinity;
      
      markers.forEach(({spot}, idx) => {
        const d = haversine(ul, uln, spot.lat, spot.lng);
        if (d < bestD) { 
          bestD = d; 
          best = { idx, d }; 
        }
      });
      
      if (best) {
        ATTRACTIONS[best.idx].visited = true;
        updateStats();
        showDestinationPanel(ATTRACTIONS[best.idx]);
        
        if (map) {
          map.flyTo([ATTRACTIONS[best.idx].lat, ATTRACTIONS[best.idx].lng], 16, { duration: 1 });
        }
        
        setStatus(`Nearest spot: ${markers[best.idx].spot.name} (${(best.d/1000).toFixed(2)} km away)`, 'success');
      }
    });
  }
  
  // Location detection
  const locateBtnMap = document.getElementById('locateBtnMap');
  if (locateBtnMap) {
    locateBtnMap.addEventListener('click', detectLocation);
  }
  
  // Reset view
  const resetViewBtn = document.getElementById('resetViewBtn');
  if (resetViewBtn) {
    resetViewBtn.addEventListener('click', function() {
      if (map) {
        map.flyTo(CONFIG.defaultCenter, CONFIG.defaultZoom, { duration: 1 });
        setStatus("Map centered on Peñaranda", 'info');
      }
    });
  }
  
  // Clear route
  const clearRouteBtn = document.getElementById('clearRouteBtn');
  const closeRouteBtn = document.getElementById('closeRouteBtn');
  const closePanelBtn = document.getElementById('closePanelBtn');
  
  if (clearRouteBtn) {
    clearRouteBtn.addEventListener('click', clearRoute);
  }
  
  if (closeRouteBtn) {
    closeRouteBtn.addEventListener('click', clearRoute);
  }
  
  if (closePanelBtn) {
    closePanelBtn.addEventListener('click', clearRoute);
  }
  
  // Theme buttons
  const themeButtons = document.querySelectorAll('.theme-btn');
  themeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      changeUITheme(this.dataset.theme);
    });
  });
  
  // Map theme buttons
  const mapThemeButtons = document.querySelectorAll('.map-theme-btn');
  mapThemeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      changeMapTheme(this.dataset.theme);
    });
  });
  
  // Gallery navigation buttons
  const closeModalBtn = document.getElementById('closeModalBtn');
  const prevImageBtn = document.getElementById('prevImageBtn');
  const nextImageBtn = document.getElementById('nextImageBtn');
  
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeImageModal);
  }
  
  if (prevImageBtn) {
    prevImageBtn.addEventListener('click', prevImage);
  }
  
  if (nextImageBtn) {
    nextImageBtn.addEventListener('click', nextImage);
  }
  
  // Close modal when clicking outside
  const imageModal = document.getElementById('imageModal');
  if (imageModal) {
    imageModal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeImageModal();
      }
    });
  }
}

function initApp() {
  // Initialize map
  initMap();
  
  // Initialize event listeners
  initEventListeners();
  
  // Create markers
  if (map) {
    createMarkers();
  }
  
  // Update stats
  updateStats();
  
  setStatus("Welcome to Peñaranda Explorer! Click any marker to see details or use 'Get Route' for directions.", 'info');
}

// ============================================================================
// APP OBJECT (Public API)
// ============================================================================
const app = {
  focusPlace,
  calculateRoute,
  showPlaceDetailsOnMarkerClick,
  openImageGallery,
  closeImageModal,
  prevImage,
  nextImage,
  clearRoute,
  init: function() {
    document.addEventListener('DOMContentLoaded', initApp);
  }
};

// Initialize the app
app.init();

// Make app globally available
window.app = app;