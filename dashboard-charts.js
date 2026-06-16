document.addEventListener('DOMContentLoaded', () => {
    // Array to hold all active Chart instances for theme updates
    const activeCharts = [];

    // Helper: Determine if light mode is active
    const isLightMode = () => document.body.classList.contains('light-mode');

    // Helper: Get theme-specific colors
    function getThemeColors() {
        const light = isLightMode();
        return {
            text: light ? '#475569' : '#94a3b8',
            grid: light ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)',
            tooltipBg: light ? '#0f172a' : '#1e293b',
            tooltipText: '#ffffff'
        };
    }

    // Helper: Generate common options for cartesian charts
    function getCartesianOptions(colors) {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: colors.text,
                        font: { family: "'Inter', sans-serif", size: 11, weight: '500' }
                    }
                },
                tooltip: {
                    backgroundColor: colors.tooltipBg,
                    titleColor: colors.tooltipText,
                    bodyColor: colors.tooltipText,
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    titleFont: { family: "'Outfit', sans-serif", weight: '600' },
                    bodyFont: { family: "'Inter', sans-serif" }
                }
            },
            scales: {
                x: {
                    grid: { color: colors.grid },
                    ticks: { color: colors.text, font: { family: "'Inter', sans-serif", size: 10 } }
                },
                y: {
                    grid: { color: colors.grid },
                    ticks: { color: colors.text, font: { family: "'Inter', sans-serif", size: 10 } }
                }
            }
        };
    }

    // Helper: Generate common options for doughnut charts
    function getDoughnutOptions(colors) {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: colors.text,
                        font: { family: "'Inter', sans-serif", size: 11, weight: '500' }
                    }
                },
                tooltip: {
                    backgroundColor: colors.tooltipBg,
                    titleColor: colors.tooltipText,
                    bodyColor: colors.tooltipText,
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    titleFont: { family: "'Outfit', sans-serif", weight: '600' },
                    bodyFont: { family: "'Inter', sans-serif" }
                }
            }
        };
    }

    // Initialize User Dashboard Charts
    function initUserCharts(colors) {
        // Chart 1: Fleet DPF Health Distribution (Doughnut)
        const ctx1 = document.getElementById('user-chart-1');
        if (ctx1) {
            const chart1 = new Chart(ctx1, {
                type: 'doughnut',
                data: {
                    labels: ['Optimal Flow', 'Moderate Ash', 'Urgent Action'],
                    datasets: [{
                        data: [18, 4, 2],
                        backgroundColor: [
                            'rgba(16, 185, 129, 0.85)', // Green
                            'rgba(245, 158, 11, 0.85)', // Amber
                            'rgba(239, 68, 68, 0.85)'   // Red
                        ],
                        borderWidth: 0
                    }]
                },
                options: getDoughnutOptions(colors)
            });
            activeCharts.push(chart1);
        }

        // Chart 2: Monthly Ash Removed (Bar)
        const ctx2 = document.getElementById('user-chart-2');
        if (ctx2) {
            const chart2 = new Chart(ctx2, {
                type: 'bar',
                data: {
                    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                    datasets: [{
                        label: 'Ash Purged (lbs)',
                        data: [32, 45, 50, 38, 55, 62],
                        backgroundColor: 'rgba(234, 88, 12, 0.85)', // Orange accent
                        borderRadius: 4
                    }]
                },
                options: getCartesianOptions(colors)
            });
            activeCharts.push(chart2);
        }

        // Chart 3: Pre- vs Post-Clean Backpressure (Bar)
        const ctx3 = document.getElementById('user-chart-3');
        if (ctx3) {
            const chart3 = new Chart(ctx3, {
                type: 'bar',
                data: {
                    labels: ['TRK-109', 'TRK-214', 'TRK-105', 'TRK-302', 'TRK-111'],
                    datasets: [
                        {
                            label: 'Pre-Clean (inHg)',
                            data: [2.1, 1.8, 2.5, 1.5, 2.2],
                            backgroundColor: 'rgba(239, 68, 68, 0.8)'
                        },
                        {
                            label: 'Post-Clean (inHg)',
                            data: [0.4, 0.3, 0.5, 0.3, 0.4],
                            backgroundColor: 'rgba(16, 185, 129, 0.8)'
                        }
                    ]
                },
                options: getCartesianOptions(colors)
            });
            activeCharts.push(chart3);
        }

        // Chart 4: Maintenance Expenses vs Savings (Line)
        const ctx4 = document.getElementById('user-chart-4');
        if (ctx4) {
            const chart4 = new Chart(ctx4, {
                type: 'line',
                data: {
                    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                    datasets: [
                        {
                            label: 'OEM Savings ($)',
                            data: [6000, 8500, 9000, 7500, 11000, 12450],
                            borderColor: 'rgba(16, 185, 129, 1)',
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            fill: true,
                            tension: 0.3
                        },
                        {
                            label: 'Cleaning Cost ($)',
                            data: [1200, 1600, 1750, 1400, 2100, 2400],
                            borderColor: 'rgba(234, 88, 12, 1)',
                            backgroundColor: 'rgba(234, 88, 12, 0.1)',
                            fill: true,
                            tension: 0.3
                        }
                    ]
                },
                options: getCartesianOptions(colors)
            });
            activeCharts.push(chart4);
        }
    }

    // Initialize Admin Dashboard Charts
    function initAdminCharts(colors) {
        // Chart 1: Service Volume by Month (Bar)
        const ctx1 = document.getElementById('admin-chart-1');
        if (ctx1) {
            const chart1 = new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                    datasets: [{
                        label: 'Completed Cleanings',
                        data: [120, 145, 180, 165, 210, 235],
                        backgroundColor: 'rgba(234, 88, 12, 0.85)',
                        borderRadius: 4
                    }]
                },
                options: getCartesianOptions(colors)
            });
            activeCharts.push(chart1);
        }

        // Chart 2: Revenue by Service Level (Doughnut)
        const ctx2 = document.getElementById('admin-chart-2');
        if (ctx2) {
            const chart2 = new Chart(ctx2, {
                type: 'doughnut',
                data: {
                    labels: ['Premium Bake (65%)', 'Standard Air (25%)', 'Emergency (10%)'],
                    datasets: [{
                        data: [65, 25, 10],
                        backgroundColor: [
                            'rgba(234, 88, 12, 0.85)', // Orange accent
                            'rgba(59, 130, 246, 0.85)', // Blue
                            'rgba(239, 68, 68, 0.85)'   // Red
                        ],
                        borderWidth: 0
                    }]
                },
                options: getDoughnutOptions(colors)
            });
            activeCharts.push(chart2);
        }

        // Chart 3: Technician Productivity (Horizontal Bar)
        const ctx3 = document.getElementById('admin-chart-3');
        if (ctx3) {
            const chart3 = new Chart(ctx3, {
                type: 'bar',
                data: {
                    labels: ['Dave S.', 'Marc L.', 'Sarah K.', 'John D.', 'Pete R.'],
                    datasets: [{
                        label: 'Jobs Completed (YTD)',
                        data: [145, 132, 128, 115, 98],
                        backgroundColor: 'rgba(59, 130, 246, 0.85)',
                        borderRadius: 4
                    }]
                },
                options: {
                    ...getCartesianOptions(colors),
                    indexAxis: 'y' // Makes the bar chart horizontal
                }
            });
            activeCharts.push(chart3);
        }

        // Chart 4: Average Service Duration (Line)
        const ctx4 = document.getElementById('admin-chart-4');
        if (ctx4) {
            const chart4 = new Chart(ctx4, {
                type: 'line',
                data: {
                    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                    datasets: [{
                        label: 'Avg Job Time (mins)',
                        data: [92, 88, 85, 82, 78, 72],
                        borderColor: 'rgba(16, 185, 129, 1)',
                        backgroundColor: 'rgba(16, 185, 129, 0.15)',
                        fill: true,
                        tension: 0.3
                    }]
                },
                options: getCartesianOptions(colors)
            });
            activeCharts.push(chart4);
        }
    }

    // Update styling variables on all active charts
    function updateAllChartsTheme() {
        const colors = getThemeColors();
        activeCharts.forEach(chart => {
            // Update legend labels
            if (chart.options.plugins && chart.options.plugins.legend) {
                chart.options.plugins.legend.labels.color = colors.text;
            }
            // Update tooltip styling
            if (chart.options.plugins && chart.options.plugins.tooltip) {
                chart.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
            }
            // Update axes grid & ticks for line/bar charts
            if (chart.options.scales) {
                if (chart.options.scales.x) {
                    chart.options.scales.x.grid.color = colors.grid;
                    chart.options.scales.x.ticks.color = colors.text;
                }
                if (chart.options.scales.y) {
                    chart.options.scales.y.grid.color = colors.grid;
                    chart.options.scales.y.ticks.color = colors.text;
                }
            }
            chart.update();
        });
    }

    // Initialize everything
    const currentColors = getThemeColors();
    initUserCharts(currentColors);
    initAdminCharts(currentColors);

    // Initialize User Dashboard Map
    const userMapContainer = document.getElementById('map');
    if (userMapContainer && typeof L !== 'undefined') {
        const companyLat = 34.045;
        const companyLng = -118.44;
        
        const map = L.map('map', { zoomControl: false }).setView([companyLat + 0.005, companyLng + 0.005], 14);
        L.control.zoom({ position: 'topright' }).addTo(map);

        const darkTiles = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
        const lightTiles = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
        const attribution = '&copy; OpenStreetMap contributors &copy; CARTO';
        
        let tileLayer = L.tileLayer(isLightMode() ? lightTiles : darkTiles, {
            maxZoom: 20,
            attribution: attribution
        }).addTo(map);

        const vanIcon = L.divIcon({
            className: 'custom-van-marker',
            html: `
                <div style="
                    background: var(--dash-accent, #ea580c);
                    color: white;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 15px var(--dash-accent, #ea580c);
                    border: 3px solid white;
                    animation: pulse-marker 2s infinite;
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5.05a1.003 1.003 0 0 0-.293-.707L18.414 8.5A1 1 0 0 0 17.707 8H15"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </div>
            `,
            iconSize: [36, 36],
            iconAnchor: [18, 18]
        });

        const vanMarker = L.marker([companyLat + 0.008, companyLng + 0.008], { icon: vanIcon }).addTo(map);
        vanMarker.bindPopup("<strong>Van #42 (Mike S.)</strong><br/>Status: Arriving in 15 mins").openPopup();

        const destIcon = L.divIcon({
            className: 'custom-dest-marker',
            html: `
                <div style="
                    background: #10b981;
                    color: white;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 2px solid white;
                    box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
            `,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
        const destMarker = L.marker([companyLat, companyLng], { icon: destIcon }).addTo(map);
        destMarker.bindPopup("<strong>Your Depot</strong><br/>100 Clean Air Blvd").openPopup();

        const routePoints = [
            [companyLat + 0.008, companyLng + 0.008],
            [companyLat + 0.006, companyLng + 0.004],
            [companyLat + 0.002, companyLng + 0.002],
            [companyLat, companyLng]
        ];
        const routeLine = L.polyline(routePoints, {
            color: 'var(--dash-accent, #ea580c)',
            weight: 4,
            dashArray: '5, 8',
            opacity: 0.8
        }).addTo(map);

        map.fitBounds(routeLine.getBounds(), { padding: [30, 30] });

        // Setup theme toggle tile swapper
        const themeObserver = new MutationObserver(() => {
            map.removeLayer(tileLayer);
            tileLayer = L.tileLayer(isLightMode() ? lightTiles : darkTiles, {
                maxZoom: 20,
                attribution: attribution
            }).addTo(map);
        });
        themeObserver.observe(document.body, { attributes: true });

        // Add marker keyframe pulse style inline
        if (!document.getElementById('map-marker-pulse-style')) {
            const style = document.createElement('style');
            style.id = 'map-marker-pulse-style';
            style.textContent = `
                @keyframes pulse-marker {
                    0% { box-shadow: 0 0 0 0 rgba(234, 88, 12, 0.7); }
                    70% { box-shadow: 0 0 0 12px rgba(234, 88, 12, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(234, 88, 12, 0); }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => map.invalidateSize(), 250);
    }

    // Initialize Admin Dashboard Map
    const adminMapContainer = document.getElementById('admin-map');
    if (adminMapContainer && typeof L !== 'undefined') {
        const depotLat = 34.045;
        const depotLng = -118.44;

        const map = L.map('admin-map', { zoomControl: false }).setView([depotLat, depotLng], 13);
        L.control.zoom({ position: 'topright' }).addTo(map);

        const darkTiles = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
        const lightTiles = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
        const attribution = '&copy; OpenStreetMap contributors &copy; CARTO';

        let tileLayer = L.tileLayer(isLightMode() ? lightTiles : darkTiles, {
            maxZoom: 20,
            attribution: attribution
        }).addTo(map);

        const van42Icon = L.divIcon({
            className: 'custom-van-marker-42',
            html: `
                <div style="
                    background: var(--dash-success, #10b981);
                    color: white;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 15px var(--dash-success, #10b981);
                    border: 3px solid white;
                    animation: pulse-marker-green 2s infinite;
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5.05a1.003 1.003 0 0 0-.293-.707L18.414 8.5A1 1 0 0 0 17.707 8H15"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </div>
            `,
            iconSize: [36, 36],
            iconAnchor: [18, 18]
        });

        const van11Icon = L.divIcon({
            className: 'custom-van-marker-11',
            html: `
                <div style="
                    background: var(--dash-warning, #f59e0b);
                    color: white;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 10px var(--dash-warning, #f59e0b);
                    border: 3px solid white;
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5.05a1.003 1.003 0 0 0-.293-.707L18.414 8.5A1 1 0 0 0 17.707 8H15"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </div>
            `,
            iconSize: [36, 36],
            iconAnchor: [18, 18]
        });

        const destIcon = L.divIcon({
            className: 'custom-depot-marker',
            html: `
                <div style="
                    background: #3b82f6;
                    color: white;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 2px solid white;
                    box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-warehouse"><path d="M3 22V12h18v10H3Z"/><path d="m2 12 10-9 10 9M9 22V15h6v7"/></svg>
                </div>
            `,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

        const marker42 = L.marker([depotLat + 0.012, depotLng - 0.01], { icon: van42Icon }).addTo(map);
        marker42.bindPopup("<strong>Van #42 (Mike S.)</strong><br/>Status: Moving - 55mph<br/>Active Job: Midwest Freight").openPopup();

        const marker11 = L.marker([depotLat - 0.015, depotLng + 0.02], { icon: van11Icon }).addTo(map);
        marker11.bindPopup("<strong>Van #11 (Dave R.)</strong><br/>Status: Stationary - Independent Yard<br/>Job: Idle/Standby");

        const depotMarker = L.marker([depotLat, depotLng], { icon: destIcon }).addTo(map);
        depotMarker.bindPopup("<strong>Central Operations Depot</strong><br/>100 Clean Air Blvd");

        L.circle([depotLat, depotLng], {
            color: 'rgba(59, 130, 246, 0.2)',
            fillColor: 'rgba(59, 130, 246, 0.05)',
            fillOpacity: 0.5,
            radius: 1500
        }).addTo(map);

        const group = L.featureGroup([marker42, marker11, depotMarker]);
        map.fitBounds(group.getBounds().pad(0.1));

        const themeObserver = new MutationObserver(() => {
            map.removeLayer(tileLayer);
            tileLayer = L.tileLayer(isLightMode() ? lightTiles : darkTiles, {
                maxZoom: 20,
                attribution: attribution
            }).addTo(map);
        });
        themeObserver.observe(document.body, { attributes: true });

        if (!document.getElementById('admin-marker-pulse-style')) {
            const style = document.createElement('style');
            style.id = 'admin-marker-pulse-style';
            style.textContent = `
                @keyframes pulse-marker-green {
                    0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
                    70% { box-shadow: 0 0 0 12px rgba(16, 185, 129, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => map.invalidateSize(), 250);
    }

    // Set up MutationObserver to react to body class ('light-mode') changes
    const themeObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                updateAllChartsTheme();
            }
        });
    });
    themeObserver.observe(document.body, { attributes: true });
});
