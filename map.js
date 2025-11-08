// River Locations Data
const locations = [
    // Clean Rivers (5)
    { id: 1, name: 'Achanakmar', river: 'Mahanadi (Upper)', x: 450, y: 180, status: 'clean', description: 'Pristine upper Mahanadi in wildlife sanctuary', district: 'Bilaspur' },
    { id: 2, name: 'Mainpat', river: 'Hasdo', x: 380, y: 150, status: 'clean', description: 'Clean mountain stream, protected area', district: 'Surguja' },
    { id: 3, name: 'Kanger Valley', river: 'Kanger', x: 420, y: 550, status: 'clean', description: 'Crystal clear river in national park', district: 'Bastar' },
    { id: 4, name: 'Chitrakote Falls', river: 'Indravati', x: 380, y: 520, status: 'clean', description: 'Well-preserved river ecosystem', district: 'Bastar' },
    { id: 5, name: 'Tirathgarh', river: 'Mugabahar', x: 450, y: 580, status: 'clean', description: 'Protected waterfall region', district: 'Bastar' },
    
    // Moderate Pollution (6)
    { id: 6, name: 'Korba', river: 'Hasdo', x: 480, y: 240, status: 'moderate', description: 'Coal mining affecting water quality', district: 'Korba' },
    { id: 7, name: 'Bilaspur', river: 'Arpa', x: 500, y: 270, status: 'moderate', description: 'Urban development impacting river', district: 'Bilaspur' },
    { id: 8, name: 'Dhamtari', river: 'Mahanadi', x: 520, y: 380, status: 'moderate', description: 'Agricultural runoff concerns', district: 'Dhamtari' },
    { id: 9, name: 'Durg', river: 'Shivnath', x: 550, y: 360, status: 'moderate', description: 'Industrial area affecting water', district: 'Durg' },
    { id: 10, name: 'Rajnandgaon', river: 'Shivnath', x: 520, y: 420, status: 'moderate', description: 'Moderate pollution from industries', district: 'Rajnandgaon' },
    { id: 11, name: 'Janjgir', river: 'Mahanadi', x: 540, y: 310, status: 'moderate', description: 'Agricultural impact on water quality', district: 'Janjgir-Champa' },
    
    // Highly Polluted (4)
    { id: 12, name: 'Raipur City', river: 'Kharun', x: 580, y: 380, status: 'polluted', description: 'Severe urban pollution and sewage', district: 'Raipur' },
    { id: 13, name: 'Bhilai', river: 'Shivnath', x: 570, y: 350, status: 'polluted', description: 'Steel plant industrial discharge', district: 'Durg' },
    { id: 14, name: 'Raigarh', river: 'Kelo', x: 620, y: 260, status: 'polluted', description: 'Coal and industrial pollution', district: 'Raigarh' },
    { id: 15, name: 'Champa', river: 'Mahanadi', x: 560, y: 300, status: 'polluted', description: 'Industrial waste affecting river', district: 'Janjgir-Champa' }
];

// State
let currentFilter = 'all';
let selectedLocation = null;

// Helper Functions
function getStatusColor(status) {
    const colors = {
        clean: '#10b981',
        moderate: '#f59e0b',
        polluted: '#ef4444'
    };
    return colors[status] || '#6b7280';
}

function getStatusGradient(status) {
    const gradients = {
        clean: 'linear-gradient(135deg, #34d399, #10b981)',
        moderate: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
        polluted: 'linear-gradient(135deg, #f87171, #dc2626)'
    };
    return gradients[status] || 'linear-gradient(135deg, #e5e7eb, #d1d5db)';
}

function getStatusLabel(status) {
    const labels = {
        clean: 'Clean / Well Maintained',
        moderate: 'Moderate Pollution',
        polluted: 'Highly Polluted'
    };
    return labels[status] || status;
}

// Create Background Effects
function createBackgroundEffects() {
    const container = document.getElementById('background-effects');
    
    // Add some animated elements
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(34, 211, 238, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${5 + Math.random() * 10}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
    }
}

// Create Statistics
function createStatistics() {
    const container = document.getElementById('stats-container');
    const clean = locations.filter(l => l.status === 'clean').length;
    const moderate = locations.filter(l => l.status === 'moderate').length;
    const polluted = locations.filter(l => l.status === 'polluted').length;
    
    const stats = [
        { value: clean, label: 'Clean Rivers', gradient: 'linear-gradient(135deg, #34d399, #10b981)', icon: '✨' },
        { value: moderate, label: 'Moderate Pollution', gradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)', icon: '⚡' },
        { value: polluted, label: 'Highly Polluted', gradient: 'linear-gradient(135deg, #f87171, #dc2626)', icon: '🚨' },
        { value: 15, label: 'Total Locations', gradient: 'linear-gradient(135deg, #60a5fa, #2563eb)', icon: '📍' }
    ];
    
    stats.forEach(stat => {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.innerHTML = `
            <div class="stat-icon" style="background: ${stat.gradient}">
                ${stat.icon}
            </div>
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        `;
        container.appendChild(card);
    });
}

// Create Map
function createMap() {
    const container = document.getElementById('map-container');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 800 700');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    
    // Add state outline
    const stateOutline = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    stateOutline.setAttribute('d', 'M 300 100 L 350 90 L 450 100 L 550 110 L 650 130 L 700 180 L 720 260 L 710 340 L 680 410 L 640 480 L 580 550 L 520 600 L 450 630 L 380 620 L 320 580 L 280 520 L 250 440 L 240 360 L 250 280 L 270 200 L 280 140 Z');
    stateOutline.setAttribute('fill', 'rgba(96, 165, 250, 0.2)');
    stateOutline.setAttribute('stroke', '#60a5fa');
    stateOutline.setAttribute('stroke-width', '3');
    svg.appendChild(stateOutline);
    
    // Add river paths
    const rivers = [
        { d: 'M 450 180 Q 480 220 500 270 Q 520 340 540 380 Q 560 420 580 460', color: '#ef4444' },
        { d: 'M 380 150 Q 420 190 480 240 Q 500 260 520 280', color: '#f59e0b' },
        { d: 'M 520 300 Q 540 330 560 360 Q 575 375 590 390', color: '#ef4444' },
        { d: 'M 380 520 Q 400 540 420 550 Q 440 570 460 590', color: '#10b981' }
    ];
    
    rivers.forEach(river => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', river.d);
        path.setAttribute('stroke', river.color);
        path.setAttribute('stroke-width', '6');
        path.setAttribute('fill', 'none');
        path.setAttribute('opacity', '0.6');
        svg.appendChild(path);
    });
    
    // Add location markers
    locations.forEach(location => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.style.cursor = 'pointer';
        
        // Outer glow
        const glow = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        glow.setAttribute('cx', location.x);
        glow.setAttribute('cy', location.y);
        glow.setAttribute('r', '15');
        glow.setAttribute('fill', getStatusColor(location.status));
        glow.setAttribute('opacity', '0.3');
        
        const glowAnim = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        glowAnim.setAttribute('attributeName', 'r');
        glowAnim.setAttribute('values', '15;25;15');
        glowAnim.setAttribute('dur', '2s');
        glowAnim.setAttribute('repeatCount', 'indefinite');
        glow.appendChild(glowAnim);
        
        group.appendChild(glow);
        
        // Main marker
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        marker.setAttribute('cx', location.x);
        marker.setAttribute('cy', location.y);
        marker.setAttribute('r', '8');
        marker.setAttribute('fill', getStatusColor(location.status));
        marker.setAttribute('stroke', 'white');
        marker.setAttribute('stroke-width', '2');
        group.appendChild(marker);
        
        // Click handler
        group.addEventListener('click', () => selectLocation(location));
        group.addEventListener('mouseenter', () => {
            marker.setAttribute('r', '12');
        });
        group.addEventListener('mouseleave', () => {
            marker.setAttribute('r', '8');
        });
        
        svg.appendChild(group);
    });
    
    container.appendChild(svg);
}

// Select Location
function selectLocation(location) {
    selectedLocation = location;
    updateInfoPanel(location);
    updateLocationCards();
}

// Update Info Panel
function updateInfoPanel(location) {
    const panel = document.getElementById('info-panel');
    const gradient = getStatusGradient(location.status);
    
    panel.innerHTML = `
        <div class="location-details">
            <div class="location-header">
                <div class="location-marker-icon" style="background: ${gradient}">
                    🌊
                </div>
                <div>
                    <div class="location-name">${location.name}</div>
                    <div class="location-river">${location.river}</div>
                    <div class="location-district">${location.district}</div>
                </div>
            </div>
            
            <div class="location-status">
                <div class="status-label">Pollution Status</div>
                <div class="status-badge" style="background: ${gradient}">
                    ${getStatusLabel(location.status)}
                </div>
            </div>
            
            <div class="location-description">
                ${location.description}
            </div>
        </div>
    `;
}

// Filter Buttons
function setupFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            currentFilter = button.dataset.filter;
            
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            updateLocationCards();
            updateLocationCount();
        });
    });
}

// Update Location Count
function updateLocationCount() {
    const filtered = getFilteredLocations();
    document.getElementById('location-count').textContent = 
        `${filtered.length} location${filtered.length !== 1 ? 's' : ''}`;
}

// Get Filtered Locations
function getFilteredLocations() {
    if (currentFilter === 'all') return locations;
    return locations.filter(l => l.status === currentFilter);
}

// Create Location Cards
function updateLocationCards() {
    const grid = document.getElementById('locations-grid');
    grid.innerHTML = '';
    
    const filtered = getFilteredLocations();
    
    filtered.forEach(location => {
        const card = document.createElement('div');
        card.className = 'location-card';
        if (selectedLocation && selectedLocation.id === location.id) {
            card.classList.add('active');
        }
        
        const color = getStatusColor(location.status);
        
        card.innerHTML = `
            <div class="location-card-header">
                <div class="location-card-name">${location.name}</div>
                <div class="location-status-dot" style="background: ${color}"></div>
            </div>
            <div class="location-card-river">${location.river}</div>
            <div class="location-card-district">${location.district}</div>
        `;
        
        card.addEventListener('click', () => selectLocation(location));
        grid.appendChild(card);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createBackgroundEffects();
    createStatistics();
    createMap();
    setupFilters();
    updateLocationCards();
    
    console.log('🌊 River Conservation Portal Loaded!');
});
