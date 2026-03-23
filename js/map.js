var map = L.map('map').setView([-6.597, 106.80], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

let jalanData;

fetch('data/jalan.geojson')
    .then(res => res.json())
    .then(data => {
        jalanData = data;

        L.geoJSON(jalanData, {
            style: { color: 'red' }
        }).addTo(map);
    });

fetch('data/pasar.geojson')
    .then(res => res.json())
    .then(data => {

        L.geoJSON(data, {
            onEachFeature: function (feature, layer) {

                layer.on('click', function () {

                    let point = turf.point(feature.geometry.coordinates);

                    let minDistance = Infinity;

                    jalanData.features.forEach(jalan => {
                        let line = turf.lineString(jalan.geometry.coordinates);

                        let snapped = turf.nearestPointOnLine(line, point);
                        let dist = turf.distance(point, snapped, { units: 'kilometers' });

                        if (dist < minDistance) {
                            minDistance = dist;
                        }
                    });

                    layer.bindPopup(
                        `<b>${feature.properties.name}</b><br>
                         Jarak ke jalan utama: ${minDistance.toFixed(3)} km`
                    ).openPopup();
                });

            }
        }).addTo(map);

    });
