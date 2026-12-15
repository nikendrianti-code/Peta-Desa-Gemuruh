/* Header Kecamatan Bawang dan pencarian desa. Data serta geometri peta tetap asli. */
(function () {
    'use strict';

    var villages = [
        { name: 'Bandingan', layer: lyr_DesaBandingan_63 },
        { name: 'Bawang', layer: lyr_DesaBawang_59 },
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

    function init() {
        var mapEl = document.getElementById('map');
        if (!mapEl || typeof map === 'undefined') return;

        var panel = document.createElement('section');
        panel.id = 'map-tools-panel';
        panel.innerHTML =
            '<div class="map-tools-heading">' +
              '<span class="map-tools-mark" aria-hidden="true">⌖</span>' +
              '<div><strong>Kecamatan Bawang</strong><small>Peta Wilayah Administrasi dan Informasi Desa</small></div>' +
            '</div>' +
            '<div id="map-tools-content">' +
              '<label class="map-tools-label" for="village-search">Cari desa</label>' +
              '<input id="village-search" type="search" list="village-options" placeholder="Cari nama desa..." autocomplete="off">' +
              '<datalist id="village-options"></datalist>' +
              '<p id="village-status">Ketik nama desa, lalu pilih hasil pencarian.</p>' +
            '</div>';
        mapEl.appendChild(panel);

        var search = panel.querySelector('#village-search');
        var options = panel.querySelector('#village-options');
        var status = panel.querySelector('#village-status');

        villages.forEach(function (v) {
            var option = document.createElement('option');
            option.value = 'Desa ' + v.name;
            options.appendChild(option);
        });

        function zoomToVillage() {
            var query = search.value.trim().toLocaleLowerCase('id').replace(/^desa\s+/, '');
            if (!query) {
                status.textContent = 'Ketik nama desa untuk mencari wilayah.';
                return;
            }
            var village = villages.find(function (v) {
                return v.name.toLocaleLowerCase('id') === query;
            });
            if (!village) {
                status.textContent = 'Desa tidak ditemukan. Coba nama desa lainnya.';
                return;
            }
            var source = village.layer && village.layer.getSource();
            if (!source) return;
            var extent = source.getExtent();
            if (!extent || !isFinite(extent[0]) || extent[0] === Infinity) {
                status.textContent = 'Batas wilayah desa tidak ditemukan.';
                return;
            }
            map.getView().fit(extent, {
                padding: [160, 45, 45, 45],
                maxZoom: 16,
                duration: 650
            });
            status.textContent = 'Menampilkan wilayah Desa ' + village.name + '.';
        }

        search.addEventListener('change', zoomToVillage);
        search.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                zoomToVillage();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
