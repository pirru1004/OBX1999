// Initialize Map (Center on Europe)
const map = L.map('map').setView([50.0, 10.0], 4);

// Use CartoDB Dark Matter tiles for Mission Control theme
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 20
}).addTo(map);

const tbody = document.querySelector('#esaTable tbody');

// Keep track of markers to open popups if clicked in table
const markers = {};

// Populate Data & Markers
esaMembers.forEach((agency, index) => {
    // 1. Add Marker
    const marker = L.marker([agency.lat, agency.lng]).addTo(map);
    
    // Popup content
    const popupContent = `
        <div style="min-width: 200px;">
            <div class="agency-name">${agency.name}</div>
            <div style="font-size: 0.85em; color: #ccc;">${agency.country}</div>
            <hr style="border: 0; border-top: 1px solid #444; margin: 5px 0;">
            <div style="font-size: 0.8em; color: #aaa;">${agency.address}</div>
        </div>
    `;
    marker.bindPopup(popupContent);
    markers[index] = marker;

    // 2. Add Row to Table
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td style="font-weight: 600;">${agency.country}</td>
        <td>${agency.name}<br><small style="color:#aaa;">${agency.city}</small></td>
        <td style="color:#aaa; font-size: 0.8em;">${agency.address}</td>
        <td style="font-size: 0.8em; font-family: monospace;">${agency.lat.toFixed(4)}, ${agency.lng.toFixed(4)}</td>
    `;
    
    // 3. Add Interaction
    tr.addEventListener('click', () => {
        // Pan to location and open popup
        map.setView([agency.lat, agency.lng], 13, { animate: true });
        marker.openPopup();
    });

    tbody.appendChild(tr);
});
