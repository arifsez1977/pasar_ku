var map = L.map('map').setView([-6.597, 106.80], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

let umkmData;
let radiusLayer;

fetch('data/umkm.geojson')
    .then(res => res.json())
    .then(data => {
        umkmData = data;

        L.geoJSON(umkmData, {
            pointToLayer: (f, latlng) => L.circleMarker(latlng, { radius: 5, color: 'green' })
        }).addTo(map);
    });

fetch('data/pasar.geojson')
    .then(res => res.json())
    .then(data => {

        L.geoJSON(data, {
            onEachFeature: function (feature, layer) {

                layer.on('click', function () {

                    let point = turf.point(feature.geometry.coordinates);
                    let buffer = turf.buffer(point, 0.5, { units: 'kilometers' });

                    let count = 0;

                    umkmData.features.forEach(u => {
                        let pt = turf.point(u.geometry.coordinates);

                        if (turf.booleanPointInPolygon(pt, buffer)) {
                            count++;
                        }
                    });

                    document.getElementById("info").innerHTML =
                        `<b>${feature.properties.name}</b><br>
                         UMKM dalam 500m: ${count}`;

                    updateChart(count);

                    if (radiusLayer) map.removeLayer(radiusLayer);

                    radiusLayer = L.geoJSON(buffer, {
                        style: { color: 'blue', fillOpacity: 0.2 }
                    }).addTo(map);

                });

            }
        }).addTo(map);

    });
