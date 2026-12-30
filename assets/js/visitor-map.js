// Visitor totals and map markers come from the same worker snapshot.
class VisitorWorldMap {
  constructor(container) {
    this.container = container;
    this.config = window.VisitorMapConfig;
    this.counted = false;
    this.initMap();
    this.refresh(true);
    setInterval(() => this.refresh(false), this.config.data.updateInterval);
  }

  initMap() {
    if (!window.L) {
      this.container.textContent = 'Map unavailable';
      return;
    }

    // Leaflet's world is 256 pixels wide at zoom 0. Fit the entire world
    // to the sidebar, including when the layout switches to a mobile footer.
    const worldZoom = () => Math.log2(this.container.clientWidth / 256);
    const zoom = worldZoom();
    this.map = L.map(this.container, { ...this.config.map, zoom, minZoom: zoom });
    this.map.attributionControl.setPrefix(false);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      minZoom: -1,
      minNativeZoom: 0,
      noWrap: true,
      maxZoom: this.config.map.maxZoom
    }).addTo(this.map);
    this.map.on('resize', () => {
      const showingWorld = this.map.getZoom() <= this.map.getMinZoom();
      const minimum = worldZoom();
      this.map.setMinZoom(minimum);
      if (showingWorld) this.map.setView(this.config.map.center, minimum, { animate: false });
    });
    this.markers = L.layerGroup().addTo(this.map);
  }

  async refresh(recordVisit) {
    const tracker = window.visitorTracker;
    try {
      let data;
      if (recordVisit) {
        data = await tracker.trackVisit().catch(() => tracker.getStats());
        this.counted = data.counted === true;
      } else {
        data = await tracker.getStats();
      }
      document.getElementById('total-visitors').textContent = data.total.toLocaleString();
      document.getElementById('countries-count').textContent = data.countries;
      document.getElementById('online-visitors').textContent = this.counted ? '1' : '0';
      if (this.markers) this.renderMapMarkers(data.locations);
    } catch (error) {
      console.warn('Visitor statistics unavailable', error);
    }
  }

  renderMapMarkers(locations) {
    this.markers.clearLayers();
    let unlocated = 0;
    // Draw the busiest places last so smaller dots don't cover them.
    const ordered = [...locations].sort((a, b) => a.visits - b.visits);
    for (const location of ordered) {
      const { latitude, longitude, visits } = location;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        unlocated += Number(visits) || 0;
        continue;
      }
      const level = visits >= 50 ? 'high' : visits >= 11 ? 'medium' : 'low';
      const marker = L.circleMarker([latitude, longitude], {
        ...this.config.markers[level],
        color: '#fff',
        weight: 0.75,
        fillOpacity: 0.84
      });
      const popup = document.createElement('div');
      const place = document.createElement('strong');
      place.textContent = [location.city, location.country].filter(Boolean).join(', ');
      popup.append(place, document.createElement('br'), Number(visits).toLocaleString() + (visits === 1 ? ' visit' : ' visits'));
      if (location.lastVisit) {
        const last = new Date(Number(location.lastVisit));
        popup.append(document.createElement('br'), 'Last visit ' + last.toLocaleDateString('en-GB'));
      }
      marker.bindPopup(popup, { maxWidth: 145, autoPanPadding: [8, 8] });
      marker.addTo(this.markers);
    }
    const note = document.getElementById('unlocated-visitors');
    note.hidden = unlocated === 0;
    note.textContent = unlocated.toLocaleString() + ' visits without location data';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('visitor-world-map');
  if (container) new VisitorWorldMap(container);
});
