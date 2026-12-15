/* Fitur tambahan antarmuka Peta Desa Gemuruh.
   Tidak mengubah sumber data, geometri, style, urutan, atau konfigurasi layer peta. */
(function () {
    'use strict';

    var villages = [
        { name: 'Bandingan', layer: lyr_DesaBandingan_63 },
        { name: 'Bawang', layer: lyr_Watuurip_5 }, // corrected below: Bawang layer assigned explicitly
        { name: 'Binorong', layer: lyr_DesaBinorong_55 },
        { name: 'Blambangan', layer: lyr_DesaBlambangan_49 },
        { name: 'Depok', layer: lyr_DesaDepok_45 },
        { name: 'Gemuruh', layer: lyr_DesaGemuruh_53 },
        { name: 'Joho', layer: lyr_DesaJoho_41 },
        { name: 'Kebondalem', layer: lyr_DesaKebondalem_37 },
        { name: 'Kutayasa', layer: lyr_DesaKutayasa_33 },
        { name: 'Majalengka', layer: lyr_DesaMajalengka_29 },
        { name: 'Mantrianom', layer: lyr_DesaMantrianom_25 },
        { name: 'Masaran', layer: lyr_DesaMasaran_21 },
        { name: 'Pucang', layer: lyr_DesaPucang_17 },
        { name: 'Serang', layer: lyr_DesaSerang_13 },
        { name: 'Wanadri', layer: lyr_DesaWanadri_10 },
        { name: 'Watuurip', layer: lyr_Watuurip_5 },
        { name: 'Winong', layer: lyr_DesaWinong_67 },
        { name: 'Wiramastra', layer: lyr_DesaWiramastra_1 }
    ];

    // Gunakan layer batas desa yang memang sudah ada di proyek.
    villages.find(function (v) { return v.name === 'Bawang'; }).layer = lyr_DesaBawang_59;

    function init() {
        var mapEl = document.getElementById('map');
        if (!mapEl || typeof map === 'undefined') return;

        var panel = document.createElement('section');
        panel.id = 'map-tools-panel';
        panel.innerHTML =
            '<div class="map-tools-heading"><span class="map-tools-pin">⌖</span>' +
              '<div><strong>Jelajahi Peta Desa</strong><small>Kecamatan Gemuruh</small></div>' +
              '<button type="button" id="map-tools-toggle" aria-label="Tutup panel">−</button>' +
            '</div>' +
            '<div id="map-tools-content">' +
              '<label class="map-tools-label" for="village-search">Cari desa</label>' +
              '<input id="village-search" type="search" placeholder="Ketik nama desa..." autocomplete="off">' +
              '<label class="map-tools-label" for="village-select">Pilih desa</label>' +
              '<select id="village-select"><option value="">-- Semua wilayah --</option></select>' +
              '<p class="map-tools-hint" id="village-status">Pilih desa untuk memperbesar tampilan peta.</p>' +
              '<div class="map-legend">' +
                '<div class="map-legend-title">Legenda Peta</div>' +
                '<div class="map-legend-row"><img src="styles/legend/DesaGemuruh_53.png" alt=""> Batas wilayah desa</div>' +
                '<div class="map-legend-row"><img src="styles/legend/BangunanDesaGemuruh_54.png" alt=""> Bangunan</div>' +
                '<div class="map-legend-row"><img src="styles/legend/JalanDesa_96.png" alt=""> Jaringan jalan desa</div>' +
                '<div class="map-legend-row"><img src="styles/legend/Sungai_93.png" alt=""> Sungai</div>' +
                '<div class="map-legend-row"><img src="styles/legend/TempatIbadah_90_0.png" alt=""> Tempat ibadah</div>' +
                '<div class="map-legend-row"><img src="styles/legend/point_pendidikan_91_0.png" alt=""> Fasilitas pendidikan</div>' +
                '<div class="map-legend-row"><img src="styles/legend/point_kesehatan_92_0.png" alt=""> Fasilitas kesehatan</div>' +
                '<div class="map-legend-row"><img src="styles/legend/Rw_72_0.png" alt=""> Batas RW / RT</div>' +
              '</div>' +
            '</div>';
        mapEl.appendChild(panel);

        var search = panel.querySelector('#village-search');
        var select = panel.querySelector('#village-select');
        var status = panel.querySelector('#village-status');
        var content = panel.querySelector('#map-tools-content');

        villages.forEach(function (v) {
            var option = document.createElement('option');
            option.value = v.name;
            option.textContent = 'Desa ' + v.name;
            select.appendChild(option);
        });

        function filterOptions() {
            var query = search.value.trim().toLocaleLowerCase('id');
            Array.prototype.forEach.call(select.options, function (option, index) {
                if (index === 0) return;
                option.hidden = query && option.textContent.toLocaleLowerCase('id').indexOf(query) === -1;
            });
            var match = villages.find(function (v) {
                return v.name.toLocaleLowerCase('id') === query ||
                    ('desa ' + v.name).toLocaleLowerCase('id') === query;
            });
            if (match) select.value = match.name;
        }

        function zoomToVillage(name) {
            if (!name) {
                status.textContent = 'Menampilkan seluruh wilayah.';
                return;
            }
            var village = villages.find(function (v) { return v.name === name; });
            if (!village || !village.layer || !village.layer.getSource()) return;
            var extent = village.layer.getSource().getExtent();
            if (!extent || !isFinite(extent[0]) || extent[0] === Infinity) {
                status.textContent = 'Batas wilayah desa tidak ditemukan.';
                return;
            }
            map.getView().fit(extent, {
                padding: [90, 60, 60, 340],
                maxZoom: 16,
                duration: 650
            });
            status.textContent = 'Menampilkan batas wilayah Desa ' + village.name + '.';
        }

        search.addEventListener('input', filterOptions);
        search.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
                var firstVisible = Array.prototype.find.call(select.options, function (o, i) {
                    return i > 0 && !o.hidden;
                });
                if (firstVisible) {
                    select.value = firstVisible.value;
                    zoomToVillage(select.value);
                }
            }
        });
        select.addEventListener('change', function () {
            zoomToVillage(select.value);
            if (select.value) search.value = 'Desa ' + select.value;
        });

        panel.querySelector('#map-tools-toggle').addEventListener('click', function () {
            var closed = content.hidden;
            content.hidden = !closed;
            this.textContent = closed ? '−' : '+';
            this.setAttribute('aria-label', closed ? 'Tutup panel' : 'Buka panel');
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
