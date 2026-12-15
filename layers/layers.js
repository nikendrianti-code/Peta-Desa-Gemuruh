var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaWiramastra_1 = new ol.format.GeoJSON();
var features_DesaWiramastra_1 = format_DesaWiramastra_1.readFeatures(json_DesaWiramastra_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaWiramastra_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaWiramastra_1.addFeatures(features_DesaWiramastra_1);
var lyr_DesaWiramastra_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaWiramastra_1, 
                style: style_DesaWiramastra_1,
                popuplayertitle: 'Desa Wiramastra',
                interactive: true,
                title: '<img src="styles/legend/DesaWiramastra_1.png" /> Desa Wiramastra'
            });
var format_BangunanDesaWiramastra_2 = new ol.format.GeoJSON();
var features_BangunanDesaWiramastra_2 = format_BangunanDesaWiramastra_2.readFeatures(json_BangunanDesaWiramastra_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaWiramastra_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaWiramastra_2.addFeatures(features_BangunanDesaWiramastra_2);
var lyr_BangunanDesaWiramastra_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaWiramastra_2,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaWiramastra_2,
                popuplayertitle: 'Bangunan Desa Wiramastra',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaWiramastra_2.png" /> Bangunan Desa Wiramastra'
            });
var format_PointDesaWiramastra_3 = new ol.format.GeoJSON();
var features_PointDesaWiramastra_3 = format_PointDesaWiramastra_3.readFeatures(json_PointDesaWiramastra_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaWiramastra_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaWiramastra_3.addFeatures(features_PointDesaWiramastra_3);
var lyr_PointDesaWiramastra_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaWiramastra_3,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaWiramastra_3,
                popuplayertitle: 'Point Desa Wiramastra',
                interactive: true,
                title: '<img src="styles/legend/PointDesaWiramastra_3.png" /> Point Desa Wiramastra'
            });
var format_JalanDesaWiramastra_4 = new ol.format.GeoJSON();
var features_JalanDesaWiramastra_4 = format_JalanDesaWiramastra_4.readFeatures(json_JalanDesaWiramastra_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaWiramastra_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaWiramastra_4.addFeatures(features_JalanDesaWiramastra_4);
var lyr_JalanDesaWiramastra_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaWiramastra_4,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaWiramastra_4,
                popuplayertitle: 'Jalan Desa Wiramastra',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaWiramastra_4.png" /> Jalan Desa Wiramastra'
            });
var format_Watuurip_5 = new ol.format.GeoJSON();
var features_Watuurip_5 = format_Watuurip_5.readFeatures(json_Watuurip_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Watuurip_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Watuurip_5.addFeatures(features_Watuurip_5);
var lyr_Watuurip_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Watuurip_5, 
                style: style_Watuurip_5,
                popuplayertitle: 'Watuurip',
                interactive: true,
                title: '<img src="styles/legend/Watuurip_5.png" /> Watuurip'
            });
var format_PointDesaWatuurip_6 = new ol.format.GeoJSON();
var features_PointDesaWatuurip_6 = format_PointDesaWatuurip_6.readFeatures(json_PointDesaWatuurip_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaWatuurip_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaWatuurip_6.addFeatures(features_PointDesaWatuurip_6);
var lyr_PointDesaWatuurip_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaWatuurip_6,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaWatuurip_6,
                popuplayertitle: 'Point Desa Watuurip',
                interactive: true,
                title: '<img src="styles/legend/PointDesaWatuurip_6.png" /> Point Desa Watuurip'
            });
var format_JalanDesaWatuurip_7 = new ol.format.GeoJSON();
var features_JalanDesaWatuurip_7 = format_JalanDesaWatuurip_7.readFeatures(json_JalanDesaWatuurip_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaWatuurip_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaWatuurip_7.addFeatures(features_JalanDesaWatuurip_7);
var lyr_JalanDesaWatuurip_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaWatuurip_7,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaWatuurip_7,
                popuplayertitle: 'Jalan Desa Watuurip',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaWatuurip_7.png" /> Jalan Desa Watuurip'
            });
var format_BangunanDesaWatuurip_8 = new ol.format.GeoJSON();
var features_BangunanDesaWatuurip_8 = format_BangunanDesaWatuurip_8.readFeatures(json_BangunanDesaWatuurip_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaWatuurip_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaWatuurip_8.addFeatures(features_BangunanDesaWatuurip_8);
var lyr_BangunanDesaWatuurip_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaWatuurip_8,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaWatuurip_8,
                popuplayertitle: 'Bangunan Desa Watuurip',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaWatuurip_8.png" /> Bangunan Desa Watuurip'
            });
var format_PointDesaWanadri_9 = new ol.format.GeoJSON();
var features_PointDesaWanadri_9 = format_PointDesaWanadri_9.readFeatures(json_PointDesaWanadri_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaWanadri_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaWanadri_9.addFeatures(features_PointDesaWanadri_9);
var lyr_PointDesaWanadri_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaWanadri_9,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaWanadri_9,
                popuplayertitle: 'Point Desa Wanadri',
                interactive: true,
                title: '<img src="styles/legend/PointDesaWanadri_9.png" /> Point Desa Wanadri'
            });
var format_DesaWanadri_10 = new ol.format.GeoJSON();
var features_DesaWanadri_10 = format_DesaWanadri_10.readFeatures(json_DesaWanadri_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaWanadri_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaWanadri_10.addFeatures(features_DesaWanadri_10);
var lyr_DesaWanadri_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaWanadri_10, 
                style: style_DesaWanadri_10,
                popuplayertitle: 'Desa Wanadri',
                interactive: true,
                title: '<img src="styles/legend/DesaWanadri_10.png" /> Desa Wanadri'
            });
var format_JalanDesaWanadri_11 = new ol.format.GeoJSON();
var features_JalanDesaWanadri_11 = format_JalanDesaWanadri_11.readFeatures(json_JalanDesaWanadri_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaWanadri_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaWanadri_11.addFeatures(features_JalanDesaWanadri_11);
var lyr_JalanDesaWanadri_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaWanadri_11,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaWanadri_11,
                popuplayertitle: 'Jalan Desa Wanadri',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaWanadri_11.png" /> Jalan Desa Wanadri'
            });
var format_BangunanDesaWanadri_12 = new ol.format.GeoJSON();
var features_BangunanDesaWanadri_12 = format_BangunanDesaWanadri_12.readFeatures(json_BangunanDesaWanadri_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaWanadri_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaWanadri_12.addFeatures(features_BangunanDesaWanadri_12);
var lyr_BangunanDesaWanadri_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaWanadri_12,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaWanadri_12,
                popuplayertitle: 'Bangunan Desa Wanadri',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaWanadri_12.png" /> Bangunan Desa Wanadri'
            });
var format_DesaSerang_13 = new ol.format.GeoJSON();
var features_DesaSerang_13 = format_DesaSerang_13.readFeatures(json_DesaSerang_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSerang_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSerang_13.addFeatures(features_DesaSerang_13);
var lyr_DesaSerang_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSerang_13, 
                style: style_DesaSerang_13,
                popuplayertitle: 'Desa Serang',
                interactive: true,
                title: '<img src="styles/legend/DesaSerang_13.png" /> Desa Serang'
            });
var format_BangunanDesaSerang_14 = new ol.format.GeoJSON();
var features_BangunanDesaSerang_14 = format_BangunanDesaSerang_14.readFeatures(json_BangunanDesaSerang_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaSerang_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaSerang_14.addFeatures(features_BangunanDesaSerang_14);
var lyr_BangunanDesaSerang_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaSerang_14,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaSerang_14,
                popuplayertitle: 'Bangunan Desa Serang',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaSerang_14.png" /> Bangunan Desa Serang'
            });
var format_PointDesaSerang_15 = new ol.format.GeoJSON();
var features_PointDesaSerang_15 = format_PointDesaSerang_15.readFeatures(json_PointDesaSerang_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaSerang_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaSerang_15.addFeatures(features_PointDesaSerang_15);
var lyr_PointDesaSerang_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaSerang_15,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaSerang_15,
                popuplayertitle: 'Point Desa Serang',
                interactive: true,
                title: '<img src="styles/legend/PointDesaSerang_15.png" /> Point Desa Serang'
            });
var format_JalanDesaSerang_16 = new ol.format.GeoJSON();
var features_JalanDesaSerang_16 = format_JalanDesaSerang_16.readFeatures(json_JalanDesaSerang_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaSerang_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaSerang_16.addFeatures(features_JalanDesaSerang_16);
var lyr_JalanDesaSerang_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaSerang_16,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaSerang_16,
                popuplayertitle: 'Jalan Desa Serang',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaSerang_16.png" /> Jalan Desa Serang'
            });
var format_DesaPucang_17 = new ol.format.GeoJSON();
var features_DesaPucang_17 = format_DesaPucang_17.readFeatures(json_DesaPucang_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPucang_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPucang_17.addFeatures(features_DesaPucang_17);
var lyr_DesaPucang_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPucang_17, 
                style: style_DesaPucang_17,
                popuplayertitle: 'Desa Pucang',
                interactive: true,
                title: '<img src="styles/legend/DesaPucang_17.png" /> Desa Pucang'
            });
var format_BangunanDesaPucang_18 = new ol.format.GeoJSON();
var features_BangunanDesaPucang_18 = format_BangunanDesaPucang_18.readFeatures(json_BangunanDesaPucang_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaPucang_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaPucang_18.addFeatures(features_BangunanDesaPucang_18);
var lyr_BangunanDesaPucang_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaPucang_18,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaPucang_18,
                popuplayertitle: 'Bangunan Desa Pucang',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaPucang_18.png" /> Bangunan Desa Pucang'
            });
var format_PointDesaPucang_19 = new ol.format.GeoJSON();
var features_PointDesaPucang_19 = format_PointDesaPucang_19.readFeatures(json_PointDesaPucang_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaPucang_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaPucang_19.addFeatures(features_PointDesaPucang_19);
var lyr_PointDesaPucang_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaPucang_19,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaPucang_19,
                popuplayertitle: 'Point Desa Pucang',
                interactive: true,
                title: '<img src="styles/legend/PointDesaPucang_19.png" /> Point Desa Pucang'
            });
var format_JalanDesaPucang_20 = new ol.format.GeoJSON();
var features_JalanDesaPucang_20 = format_JalanDesaPucang_20.readFeatures(json_JalanDesaPucang_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaPucang_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaPucang_20.addFeatures(features_JalanDesaPucang_20);
var lyr_JalanDesaPucang_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaPucang_20,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaPucang_20,
                popuplayertitle: 'Jalan Desa Pucang',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaPucang_20.png" /> Jalan Desa Pucang'
            });
var format_DesaMasaran_21 = new ol.format.GeoJSON();
var features_DesaMasaran_21 = format_DesaMasaran_21.readFeatures(json_DesaMasaran_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaMasaran_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaMasaran_21.addFeatures(features_DesaMasaran_21);
var lyr_DesaMasaran_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaMasaran_21, 
                style: style_DesaMasaran_21,
                popuplayertitle: 'Desa Masaran',
                interactive: true,
                title: '<img src="styles/legend/DesaMasaran_21.png" /> Desa Masaran'
            });
var format_BangunanDesaMasaran_22 = new ol.format.GeoJSON();
var features_BangunanDesaMasaran_22 = format_BangunanDesaMasaran_22.readFeatures(json_BangunanDesaMasaran_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaMasaran_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaMasaran_22.addFeatures(features_BangunanDesaMasaran_22);
var lyr_BangunanDesaMasaran_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaMasaran_22,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaMasaran_22,
                popuplayertitle: 'Bangunan Desa Masaran',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaMasaran_22.png" /> Bangunan Desa Masaran'
            });
var format_PointDesaMasaran_23 = new ol.format.GeoJSON();
var features_PointDesaMasaran_23 = format_PointDesaMasaran_23.readFeatures(json_PointDesaMasaran_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaMasaran_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaMasaran_23.addFeatures(features_PointDesaMasaran_23);
var lyr_PointDesaMasaran_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaMasaran_23,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaMasaran_23,
                popuplayertitle: 'Point Desa Masaran',
                interactive: true,
                title: '<img src="styles/legend/PointDesaMasaran_23.png" /> Point Desa Masaran'
            });
var format_JalanDesaMasaran_24 = new ol.format.GeoJSON();
var features_JalanDesaMasaran_24 = format_JalanDesaMasaran_24.readFeatures(json_JalanDesaMasaran_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaMasaran_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaMasaran_24.addFeatures(features_JalanDesaMasaran_24);
var lyr_JalanDesaMasaran_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaMasaran_24,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaMasaran_24,
                popuplayertitle: 'Jalan Desa Masaran',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaMasaran_24.png" /> Jalan Desa Masaran'
            });
var format_DesaMantrianom_25 = new ol.format.GeoJSON();
var features_DesaMantrianom_25 = format_DesaMantrianom_25.readFeatures(json_DesaMantrianom_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaMantrianom_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaMantrianom_25.addFeatures(features_DesaMantrianom_25);
var lyr_DesaMantrianom_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaMantrianom_25, 
                style: style_DesaMantrianom_25,
                popuplayertitle: 'Desa Mantrianom',
                interactive: true,
                title: '<img src="styles/legend/DesaMantrianom_25.png" /> Desa Mantrianom'
            });
var format_BangunanDesaMantrianom_26 = new ol.format.GeoJSON();
var features_BangunanDesaMantrianom_26 = format_BangunanDesaMantrianom_26.readFeatures(json_BangunanDesaMantrianom_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaMantrianom_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaMantrianom_26.addFeatures(features_BangunanDesaMantrianom_26);
var lyr_BangunanDesaMantrianom_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaMantrianom_26,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaMantrianom_26,
                popuplayertitle: 'Bangunan Desa Mantrianom',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaMantrianom_26.png" /> Bangunan Desa Mantrianom'
            });
var format_PointDesaMantrianom_27 = new ol.format.GeoJSON();
var features_PointDesaMantrianom_27 = format_PointDesaMantrianom_27.readFeatures(json_PointDesaMantrianom_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaMantrianom_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaMantrianom_27.addFeatures(features_PointDesaMantrianom_27);
var lyr_PointDesaMantrianom_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaMantrianom_27,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaMantrianom_27,
                popuplayertitle: 'Point Desa Mantrianom',
                interactive: true,
                title: '<img src="styles/legend/PointDesaMantrianom_27.png" /> Point Desa Mantrianom'
            });
var format_JalanDesaMantrianom_28 = new ol.format.GeoJSON();
var features_JalanDesaMantrianom_28 = format_JalanDesaMantrianom_28.readFeatures(json_JalanDesaMantrianom_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaMantrianom_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaMantrianom_28.addFeatures(features_JalanDesaMantrianom_28);
var lyr_JalanDesaMantrianom_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaMantrianom_28,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaMantrianom_28,
                popuplayertitle: 'Jalan Desa Mantrianom',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaMantrianom_28.png" /> Jalan Desa Mantrianom'
            });
var format_DesaMajalengka_29 = new ol.format.GeoJSON();
var features_DesaMajalengka_29 = format_DesaMajalengka_29.readFeatures(json_DesaMajalengka_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaMajalengka_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaMajalengka_29.addFeatures(features_DesaMajalengka_29);
var lyr_DesaMajalengka_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaMajalengka_29, 
                style: style_DesaMajalengka_29,
                popuplayertitle: 'Desa Majalengka',
                interactive: true,
                title: '<img src="styles/legend/DesaMajalengka_29.png" /> Desa Majalengka'
            });
var format_BangunanDesaMajalengka_30 = new ol.format.GeoJSON();
var features_BangunanDesaMajalengka_30 = format_BangunanDesaMajalengka_30.readFeatures(json_BangunanDesaMajalengka_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaMajalengka_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaMajalengka_30.addFeatures(features_BangunanDesaMajalengka_30);
var lyr_BangunanDesaMajalengka_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaMajalengka_30,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaMajalengka_30,
                popuplayertitle: 'Bangunan Desa Majalengka',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaMajalengka_30.png" /> Bangunan Desa Majalengka'
            });
var format_PointDesaMajalengka_31 = new ol.format.GeoJSON();
var features_PointDesaMajalengka_31 = format_PointDesaMajalengka_31.readFeatures(json_PointDesaMajalengka_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaMajalengka_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaMajalengka_31.addFeatures(features_PointDesaMajalengka_31);
var lyr_PointDesaMajalengka_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaMajalengka_31,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaMajalengka_31,
                popuplayertitle: 'Point Desa Majalengka',
                interactive: true,
                title: '<img src="styles/legend/PointDesaMajalengka_31.png" /> Point Desa Majalengka'
            });
var format_JalanDesaMajalengka_32 = new ol.format.GeoJSON();
var features_JalanDesaMajalengka_32 = format_JalanDesaMajalengka_32.readFeatures(json_JalanDesaMajalengka_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaMajalengka_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaMajalengka_32.addFeatures(features_JalanDesaMajalengka_32);
var lyr_JalanDesaMajalengka_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaMajalengka_32,
maxResolution:8.401339845678589,
 
                style: style_JalanDesaMajalengka_32,
                popuplayertitle: 'Jalan Desa Majalengka',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaMajalengka_32.png" /> Jalan Desa Majalengka'
            });
var format_DesaKutayasa_33 = new ol.format.GeoJSON();
var features_DesaKutayasa_33 = format_DesaKutayasa_33.readFeatures(json_DesaKutayasa_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaKutayasa_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaKutayasa_33.addFeatures(features_DesaKutayasa_33);
var lyr_DesaKutayasa_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaKutayasa_33, 
                style: style_DesaKutayasa_33,
                popuplayertitle: 'Desa Kutayasa',
                interactive: true,
                title: '<img src="styles/legend/DesaKutayasa_33.png" /> Desa Kutayasa'
            });
var format_BangunanDesaKutayasa_34 = new ol.format.GeoJSON();
var features_BangunanDesaKutayasa_34 = format_BangunanDesaKutayasa_34.readFeatures(json_BangunanDesaKutayasa_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaKutayasa_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaKutayasa_34.addFeatures(features_BangunanDesaKutayasa_34);
var lyr_BangunanDesaKutayasa_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaKutayasa_34,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaKutayasa_34,
                popuplayertitle: 'Bangunan Desa Kutayasa',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaKutayasa_34.png" /> Bangunan Desa Kutayasa'
            });
var format_PointDesaKutayasa_35 = new ol.format.GeoJSON();
var features_PointDesaKutayasa_35 = format_PointDesaKutayasa_35.readFeatures(json_PointDesaKutayasa_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaKutayasa_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaKutayasa_35.addFeatures(features_PointDesaKutayasa_35);
var lyr_PointDesaKutayasa_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaKutayasa_35,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaKutayasa_35,
                popuplayertitle: 'Point Desa Kutayasa',
                interactive: true,
                title: '<img src="styles/legend/PointDesaKutayasa_35.png" /> Point Desa Kutayasa'
            });
var format_JalanDesaKutayasa_36 = new ol.format.GeoJSON();
var features_JalanDesaKutayasa_36 = format_JalanDesaKutayasa_36.readFeatures(json_JalanDesaKutayasa_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaKutayasa_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaKutayasa_36.addFeatures(features_JalanDesaKutayasa_36);
var lyr_JalanDesaKutayasa_36 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaKutayasa_36,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaKutayasa_36,
                popuplayertitle: 'Jalan Desa Kutayasa',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaKutayasa_36.png" /> Jalan Desa Kutayasa'
            });
var format_DesaKebondalem_37 = new ol.format.GeoJSON();
var features_DesaKebondalem_37 = format_DesaKebondalem_37.readFeatures(json_DesaKebondalem_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaKebondalem_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaKebondalem_37.addFeatures(features_DesaKebondalem_37);
var lyr_DesaKebondalem_37 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaKebondalem_37, 
                style: style_DesaKebondalem_37,
                popuplayertitle: 'Desa Kebondalem',
                interactive: true,
                title: '<img src="styles/legend/DesaKebondalem_37.png" /> Desa Kebondalem'
            });
var format_BangunanDesaKebondalem_38 = new ol.format.GeoJSON();
var features_BangunanDesaKebondalem_38 = format_BangunanDesaKebondalem_38.readFeatures(json_BangunanDesaKebondalem_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaKebondalem_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaKebondalem_38.addFeatures(features_BangunanDesaKebondalem_38);
var lyr_BangunanDesaKebondalem_38 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaKebondalem_38,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaKebondalem_38,
                popuplayertitle: 'Bangunan Desa Kebondalem',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaKebondalem_38.png" /> Bangunan Desa Kebondalem'
            });
var format_PointDesaKebondalem_39 = new ol.format.GeoJSON();
var features_PointDesaKebondalem_39 = format_PointDesaKebondalem_39.readFeatures(json_PointDesaKebondalem_39, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaKebondalem_39 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaKebondalem_39.addFeatures(features_PointDesaKebondalem_39);
var lyr_PointDesaKebondalem_39 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaKebondalem_39,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaKebondalem_39,
                popuplayertitle: 'Point Desa Kebondalem',
                interactive: true,
                title: '<img src="styles/legend/PointDesaKebondalem_39.png" /> Point Desa Kebondalem'
            });
var format_JalanDesaKebondalem_40 = new ol.format.GeoJSON();
var features_JalanDesaKebondalem_40 = format_JalanDesaKebondalem_40.readFeatures(json_JalanDesaKebondalem_40, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaKebondalem_40 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaKebondalem_40.addFeatures(features_JalanDesaKebondalem_40);
var lyr_JalanDesaKebondalem_40 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaKebondalem_40,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaKebondalem_40,
                popuplayertitle: 'Jalan Desa Kebondalem',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaKebondalem_40.png" /> Jalan Desa Kebondalem'
            });
var format_DesaJoho_41 = new ol.format.GeoJSON();
var features_DesaJoho_41 = format_DesaJoho_41.readFeatures(json_DesaJoho_41, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaJoho_41 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaJoho_41.addFeatures(features_DesaJoho_41);
var lyr_DesaJoho_41 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaJoho_41, 
                style: style_DesaJoho_41,
                popuplayertitle: 'Desa Joho',
                interactive: true,
                title: '<img src="styles/legend/DesaJoho_41.png" /> Desa Joho'
            });
var format_BangunanDesaJ0ho_42 = new ol.format.GeoJSON();
var features_BangunanDesaJ0ho_42 = format_BangunanDesaJ0ho_42.readFeatures(json_BangunanDesaJ0ho_42, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaJ0ho_42 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaJ0ho_42.addFeatures(features_BangunanDesaJ0ho_42);
var lyr_BangunanDesaJ0ho_42 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaJ0ho_42,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaJ0ho_42,
                popuplayertitle: 'Bangunan Desa J0ho',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaJ0ho_42.png" /> Bangunan Desa J0ho'
            });
var format_PointDesaJohoo_43 = new ol.format.GeoJSON();
var features_PointDesaJohoo_43 = format_PointDesaJohoo_43.readFeatures(json_PointDesaJohoo_43, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaJohoo_43 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaJohoo_43.addFeatures(features_PointDesaJohoo_43);
var lyr_PointDesaJohoo_43 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaJohoo_43,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaJohoo_43,
                popuplayertitle: 'Point Desa Johoo',
                interactive: true,
                title: '<img src="styles/legend/PointDesaJohoo_43.png" /> Point Desa Johoo'
            });
var format_JalanDesaJoho_44 = new ol.format.GeoJSON();
var features_JalanDesaJoho_44 = format_JalanDesaJoho_44.readFeatures(json_JalanDesaJoho_44, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaJoho_44 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaJoho_44.addFeatures(features_JalanDesaJoho_44);
var lyr_JalanDesaJoho_44 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaJoho_44,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaJoho_44,
                popuplayertitle: 'Jalan Desa Joho',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaJoho_44.png" /> Jalan Desa Joho'
            });
var format_DesaDepok_45 = new ol.format.GeoJSON();
var features_DesaDepok_45 = format_DesaDepok_45.readFeatures(json_DesaDepok_45, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaDepok_45 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaDepok_45.addFeatures(features_DesaDepok_45);
var lyr_DesaDepok_45 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaDepok_45, 
                style: style_DesaDepok_45,
                popuplayertitle: 'Desa Depok',
                interactive: true,
                title: '<img src="styles/legend/DesaDepok_45.png" /> Desa Depok'
            });
var format_BangunanDesaDepok_46 = new ol.format.GeoJSON();
var features_BangunanDesaDepok_46 = format_BangunanDesaDepok_46.readFeatures(json_BangunanDesaDepok_46, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaDepok_46 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaDepok_46.addFeatures(features_BangunanDesaDepok_46);
var lyr_BangunanDesaDepok_46 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaDepok_46,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaDepok_46,
                popuplayertitle: 'Bangunan Desa Depok',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaDepok_46.png" /> Bangunan Desa Depok'
            });
var format_PointDesaDepok_47 = new ol.format.GeoJSON();
var features_PointDesaDepok_47 = format_PointDesaDepok_47.readFeatures(json_PointDesaDepok_47, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaDepok_47 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaDepok_47.addFeatures(features_PointDesaDepok_47);
var lyr_PointDesaDepok_47 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaDepok_47,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaDepok_47,
                popuplayertitle: 'Point Desa Depok',
                interactive: true,
                title: '<img src="styles/legend/PointDesaDepok_47.png" /> Point Desa Depok'
            });
var format_JalanDesaDepok_48 = new ol.format.GeoJSON();
var features_JalanDesaDepok_48 = format_JalanDesaDepok_48.readFeatures(json_JalanDesaDepok_48, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaDepok_48 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaDepok_48.addFeatures(features_JalanDesaDepok_48);
var lyr_JalanDesaDepok_48 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaDepok_48,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaDepok_48,
                popuplayertitle: 'Jalan Desa Depok',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaDepok_48.png" /> Jalan Desa Depok'
            });
var format_DesaBlambangan_49 = new ol.format.GeoJSON();
var features_DesaBlambangan_49 = format_DesaBlambangan_49.readFeatures(json_DesaBlambangan_49, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaBlambangan_49 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaBlambangan_49.addFeatures(features_DesaBlambangan_49);
var lyr_DesaBlambangan_49 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaBlambangan_49, 
                style: style_DesaBlambangan_49,
                popuplayertitle: 'Desa Blambangan',
                interactive: true,
                title: '<img src="styles/legend/DesaBlambangan_49.png" /> Desa Blambangan'
            });
var format_BangunanDesaBlambangan_50 = new ol.format.GeoJSON();
var features_BangunanDesaBlambangan_50 = format_BangunanDesaBlambangan_50.readFeatures(json_BangunanDesaBlambangan_50, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaBlambangan_50 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaBlambangan_50.addFeatures(features_BangunanDesaBlambangan_50);
var lyr_BangunanDesaBlambangan_50 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaBlambangan_50,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaBlambangan_50,
                popuplayertitle: 'Bangunan Desa Blambangan',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaBlambangan_50.png" /> Bangunan Desa Blambangan'
            });
var format_PointDesaBlambangan_51 = new ol.format.GeoJSON();
var features_PointDesaBlambangan_51 = format_PointDesaBlambangan_51.readFeatures(json_PointDesaBlambangan_51, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaBlambangan_51 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaBlambangan_51.addFeatures(features_PointDesaBlambangan_51);
var lyr_PointDesaBlambangan_51 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaBlambangan_51,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaBlambangan_51,
                popuplayertitle: 'Point Desa Blambangan',
                interactive: true,
                title: '<img src="styles/legend/PointDesaBlambangan_51.png" /> Point Desa Blambangan'
            });
var format_JalanDesaBlambangan_52 = new ol.format.GeoJSON();
var features_JalanDesaBlambangan_52 = format_JalanDesaBlambangan_52.readFeatures(json_JalanDesaBlambangan_52, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaBlambangan_52 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaBlambangan_52.addFeatures(features_JalanDesaBlambangan_52);
var lyr_JalanDesaBlambangan_52 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaBlambangan_52,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaBlambangan_52,
                popuplayertitle: 'Jalan Desa Blambangan',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaBlambangan_52.png" /> Jalan Desa Blambangan'
            });
var format_DesaGemuruh_53 = new ol.format.GeoJSON();
var features_DesaGemuruh_53 = format_DesaGemuruh_53.readFeatures(json_DesaGemuruh_53, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaGemuruh_53 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaGemuruh_53.addFeatures(features_DesaGemuruh_53);
var lyr_DesaGemuruh_53 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaGemuruh_53, 
                style: style_DesaGemuruh_53,
                popuplayertitle: 'Desa Gemuruh',
                interactive: true,
                title: '<img src="styles/legend/DesaGemuruh_53.png" /> Desa Gemuruh'
            });
var format_BangunanDesaGemuruh_54 = new ol.format.GeoJSON();
var features_BangunanDesaGemuruh_54 = format_BangunanDesaGemuruh_54.readFeatures(json_BangunanDesaGemuruh_54, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaGemuruh_54 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaGemuruh_54.addFeatures(features_BangunanDesaGemuruh_54);
var lyr_BangunanDesaGemuruh_54 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaGemuruh_54,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaGemuruh_54,
                popuplayertitle: 'Bangunan Desa Gemuruh',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaGemuruh_54.png" /> Bangunan Desa Gemuruh'
            });
var format_DesaBinorong_55 = new ol.format.GeoJSON();
var features_DesaBinorong_55 = format_DesaBinorong_55.readFeatures(json_DesaBinorong_55, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaBinorong_55 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaBinorong_55.addFeatures(features_DesaBinorong_55);
var lyr_DesaBinorong_55 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaBinorong_55, 
                style: style_DesaBinorong_55,
                popuplayertitle: 'Desa Binorong',
                interactive: true,
                title: '<img src="styles/legend/DesaBinorong_55.png" /> Desa Binorong'
            });
var format_BangunanDesaBinorong_56 = new ol.format.GeoJSON();
var features_BangunanDesaBinorong_56 = format_BangunanDesaBinorong_56.readFeatures(json_BangunanDesaBinorong_56, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaBinorong_56 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaBinorong_56.addFeatures(features_BangunanDesaBinorong_56);
var lyr_BangunanDesaBinorong_56 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaBinorong_56,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaBinorong_56,
                popuplayertitle: 'Bangunan Desa Binorong',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaBinorong_56.png" /> Bangunan Desa Binorong'
            });
var format_PointDesaBinorong_57 = new ol.format.GeoJSON();
var features_PointDesaBinorong_57 = format_PointDesaBinorong_57.readFeatures(json_PointDesaBinorong_57, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaBinorong_57 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaBinorong_57.addFeatures(features_PointDesaBinorong_57);
var lyr_PointDesaBinorong_57 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaBinorong_57,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaBinorong_57,
                popuplayertitle: 'Point Desa Binorong',
                interactive: true,
                title: '<img src="styles/legend/PointDesaBinorong_57.png" /> Point Desa Binorong'
            });
var format_JalanDesaBinorong_58 = new ol.format.GeoJSON();
var features_JalanDesaBinorong_58 = format_JalanDesaBinorong_58.readFeatures(json_JalanDesaBinorong_58, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaBinorong_58 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaBinorong_58.addFeatures(features_JalanDesaBinorong_58);
var lyr_JalanDesaBinorong_58 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaBinorong_58,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaBinorong_58,
                popuplayertitle: 'Jalan Desa Binorong',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaBinorong_58.png" /> Jalan Desa Binorong'
            });
var format_DesaBawang_59 = new ol.format.GeoJSON();
var features_DesaBawang_59 = format_DesaBawang_59.readFeatures(json_DesaBawang_59, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaBawang_59 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaBawang_59.addFeatures(features_DesaBawang_59);
var lyr_DesaBawang_59 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaBawang_59, 
                style: style_DesaBawang_59,
                popuplayertitle: 'Desa Bawang',
                interactive: true,
                title: '<img src="styles/legend/DesaBawang_59.png" /> Desa Bawang'
            });
var format_BangunanDesaBawang_60 = new ol.format.GeoJSON();
var features_BangunanDesaBawang_60 = format_BangunanDesaBawang_60.readFeatures(json_BangunanDesaBawang_60, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaBawang_60 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaBawang_60.addFeatures(features_BangunanDesaBawang_60);
var lyr_BangunanDesaBawang_60 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaBawang_60,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaBawang_60,
                popuplayertitle: 'Bangunan Desa Bawang',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaBawang_60.png" /> Bangunan Desa Bawang'
            });
var format_PointDesaBawang_61 = new ol.format.GeoJSON();
var features_PointDesaBawang_61 = format_PointDesaBawang_61.readFeatures(json_PointDesaBawang_61, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaBawang_61 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaBawang_61.addFeatures(features_PointDesaBawang_61);
var lyr_PointDesaBawang_61 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaBawang_61,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaBawang_61,
                popuplayertitle: 'Point Desa Bawang',
                interactive: true,
                title: '<img src="styles/legend/PointDesaBawang_61.png" /> Point Desa Bawang'
            });
var format_JalanDesaBawang_62 = new ol.format.GeoJSON();
var features_JalanDesaBawang_62 = format_JalanDesaBawang_62.readFeatures(json_JalanDesaBawang_62, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaBawang_62 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaBawang_62.addFeatures(features_JalanDesaBawang_62);
var lyr_JalanDesaBawang_62 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaBawang_62,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaBawang_62,
                popuplayertitle: 'Jalan Desa Bawang',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaBawang_62.png" /> Jalan Desa Bawang'
            });
var format_DesaBandingan_63 = new ol.format.GeoJSON();
var features_DesaBandingan_63 = format_DesaBandingan_63.readFeatures(json_DesaBandingan_63, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaBandingan_63 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaBandingan_63.addFeatures(features_DesaBandingan_63);
var lyr_DesaBandingan_63 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaBandingan_63, 
                style: style_DesaBandingan_63,
                popuplayertitle: 'Desa Bandingan',
                interactive: true,
                title: '<img src="styles/legend/DesaBandingan_63.png" /> Desa Bandingan'
            });
var format_BangunanDesaBandingan_64 = new ol.format.GeoJSON();
var features_BangunanDesaBandingan_64 = format_BangunanDesaBandingan_64.readFeatures(json_BangunanDesaBandingan_64, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaBandingan_64 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaBandingan_64.addFeatures(features_BangunanDesaBandingan_64);
var lyr_BangunanDesaBandingan_64 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaBandingan_64,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaBandingan_64,
                popuplayertitle: 'Bangunan Desa Bandingan',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaBandingan_64.png" /> Bangunan Desa Bandingan'
            });
var format_PointDesaBandingan_65 = new ol.format.GeoJSON();
var features_PointDesaBandingan_65 = format_PointDesaBandingan_65.readFeatures(json_PointDesaBandingan_65, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaBandingan_65 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaBandingan_65.addFeatures(features_PointDesaBandingan_65);
var lyr_PointDesaBandingan_65 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaBandingan_65,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaBandingan_65,
                popuplayertitle: 'Point Desa Bandingan',
                interactive: true,
                title: '<img src="styles/legend/PointDesaBandingan_65.png" /> Point Desa Bandingan'
            });
var format_JalanDesaBandingan_66 = new ol.format.GeoJSON();
var features_JalanDesaBandingan_66 = format_JalanDesaBandingan_66.readFeatures(json_JalanDesaBandingan_66, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaBandingan_66 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaBandingan_66.addFeatures(features_JalanDesaBandingan_66);
var lyr_JalanDesaBandingan_66 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaBandingan_66,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaBandingan_66,
                popuplayertitle: 'Jalan Desa Bandingan',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaBandingan_66.png" /> Jalan Desa Bandingan'
            });
var format_DesaWinong_67 = new ol.format.GeoJSON();
var features_DesaWinong_67 = format_DesaWinong_67.readFeatures(json_DesaWinong_67, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaWinong_67 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaWinong_67.addFeatures(features_DesaWinong_67);
var lyr_DesaWinong_67 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaWinong_67, 
                style: style_DesaWinong_67,
                popuplayertitle: 'Desa Winong',
                interactive: true,
                title: '<img src="styles/legend/DesaWinong_67.png" /> Desa Winong'
            });
var format_BangunanDesaWInong_68 = new ol.format.GeoJSON();
var features_BangunanDesaWInong_68 = format_BangunanDesaWInong_68.readFeatures(json_BangunanDesaWInong_68, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanDesaWInong_68 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanDesaWInong_68.addFeatures(features_BangunanDesaWInong_68);
var lyr_BangunanDesaWInong_68 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanDesaWInong_68,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_BangunanDesaWInong_68,
                popuplayertitle: 'Bangunan Desa WInong',
                interactive: true,
                title: '<img src="styles/legend/BangunanDesaWInong_68.png" /> Bangunan Desa WInong'
            });
var format_JalanDesaWinong_69 = new ol.format.GeoJSON();
var features_JalanDesaWinong_69 = format_JalanDesaWinong_69.readFeatures(json_JalanDesaWinong_69, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaWinong_69 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaWinong_69.addFeatures(features_JalanDesaWinong_69);
var lyr_JalanDesaWinong_69 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaWinong_69,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanDesaWinong_69,
                popuplayertitle: 'Jalan Desa Winong',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaWinong_69.png" /> Jalan Desa Winong'
            });
var format_PointDesaWinong_70 = new ol.format.GeoJSON();
var features_PointDesaWinong_70 = format_PointDesaWinong_70.readFeatures(json_PointDesaWinong_70, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaWinong_70 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaWinong_70.addFeatures(features_PointDesaWinong_70);
var lyr_PointDesaWinong_70 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaWinong_70,
maxResolution:0.14002233076130982,
 minResolution:0.14002233076130982,

                style: style_PointDesaWinong_70,
                popuplayertitle: 'Point Desa Winong',
                interactive: true,
                title: '<img src="styles/legend/PointDesaWinong_70.png" /> Point Desa Winong'
            });
var format_Extractedlocation_71 = new ol.format.GeoJSON();
var features_Extractedlocation_71 = format_Extractedlocation_71.readFeatures(json_Extractedlocation_71, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Extractedlocation_71 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Extractedlocation_71.addFeatures(features_Extractedlocation_71);
var lyr_Extractedlocation_71 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Extractedlocation_71, 
                style: style_Extractedlocation_71,
                popuplayertitle: 'Extracted (location)',
                interactive: true,
                title: '<img src="styles/legend/Extractedlocation_71.png" /> Extracted (location)'
            });
var format_Rw_72 = new ol.format.GeoJSON();
var features_Rw_72 = format_Rw_72.readFeatures(json_Rw_72, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rw_72 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rw_72.addFeatures(features_Rw_72);
var lyr_Rw_72 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rw_72,
maxResolution:14.00223307613098,
 minResolution:0.00028004466152261963,

                style: style_Rw_72,
                popuplayertitle: 'Rw',
                interactive: true,
    title: 'Rw<br />\
    <img src="styles/legend/Rw_72_0.png" /> Rw 01<br />\
    <img src="styles/legend/Rw_72_1.png" /> Rw 03<br />\
    <img src="styles/legend/Rw_72_2.png" /> Rw 04<br />\
    <img src="styles/legend/Rw_72_3.png" /> Rw 05<br />\
    <img src="styles/legend/Rw_72_4.png" /> Rw 06<br />\
    <img src="styles/legend/Rw_72_5.png" /> Rw 07<br />\
    <img src="styles/legend/Rw_72_6.png" /> Rw 09<br />\
    <img src="styles/legend/Rw_72_7.png" /> Rw 08<br />\
    <img src="styles/legend/Rw_72_8.png" /> Rw 10<br />\
    <img src="styles/legend/Rw_72_9.png" /> Rw 02<br />' });
var format_RtRw10_73 = new ol.format.GeoJSON();
var features_RtRw10_73 = format_RtRw10_73.readFeatures(json_RtRw10_73, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw10_73 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw10_73.addFeatures(features_RtRw10_73);
var lyr_RtRw10_73 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw10_73,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw10_73,
                popuplayertitle: 'Rt (Rw 10)',
                interactive: true,
    title: 'Rt (Rw 10)<br />\
    <img src="styles/legend/RtRw10_73_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw10_73_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw10_73_2.png" /> Rt 03<br />' });
var format_RtRw09_74 = new ol.format.GeoJSON();
var features_RtRw09_74 = format_RtRw09_74.readFeatures(json_RtRw09_74, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw09_74 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw09_74.addFeatures(features_RtRw09_74);
var lyr_RtRw09_74 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw09_74,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw09_74,
                popuplayertitle: 'Rt (Rw 09)',
                interactive: true,
    title: 'Rt (Rw 09)<br />\
    <img src="styles/legend/RtRw09_74_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw09_74_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw09_74_2.png" /> Rt 03<br />\
    <img src="styles/legend/RtRw09_74_3.png" /> Rt 04<br />' });
var format_RtRw08_75 = new ol.format.GeoJSON();
var features_RtRw08_75 = format_RtRw08_75.readFeatures(json_RtRw08_75, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw08_75 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw08_75.addFeatures(features_RtRw08_75);
var lyr_RtRw08_75 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw08_75,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw08_75,
                popuplayertitle: 'Rt (Rw 08)',
                interactive: true,
    title: 'Rt (Rw 08)<br />\
    <img src="styles/legend/RtRw08_75_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw08_75_1.png" /> Rt 03<br />\
    <img src="styles/legend/RtRw08_75_2.png" /> Rt 04<br />\
    <img src="styles/legend/RtRw08_75_3.png" /> Rt 05<br />\
    <img src="styles/legend/RtRw08_75_4.png" /> Rt 2<br />' });
var format_RtRw07_76 = new ol.format.GeoJSON();
var features_RtRw07_76 = format_RtRw07_76.readFeatures(json_RtRw07_76, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw07_76 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw07_76.addFeatures(features_RtRw07_76);
var lyr_RtRw07_76 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw07_76,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw07_76,
                popuplayertitle: 'Rt (Rw 07)',
                interactive: true,
    title: 'Rt (Rw 07)<br />\
    <img src="styles/legend/RtRw07_76_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw07_76_1.png" /> Rt 2<br />\
    <img src="styles/legend/RtRw07_76_2.png" /> Rt 3<br />\
    <img src="styles/legend/RtRw07_76_3.png" /> Rt 4<br />' });
var format_RtRw06_77 = new ol.format.GeoJSON();
var features_RtRw06_77 = format_RtRw06_77.readFeatures(json_RtRw06_77, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw06_77 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw06_77.addFeatures(features_RtRw06_77);
var lyr_RtRw06_77 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw06_77,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw06_77,
                popuplayertitle: 'Rt (Rw 06)',
                interactive: true,
    title: 'Rt (Rw 06)<br />\
    <img src="styles/legend/RtRw06_77_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw06_77_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw06_77_2.png" /> Rt 03<br />\
    <img src="styles/legend/RtRw06_77_3.png" /> Rt 04<br />\
    <img src="styles/legend/RtRw06_77_4.png" /> Rt 05<br />' });
var format_RtRw05_78 = new ol.format.GeoJSON();
var features_RtRw05_78 = format_RtRw05_78.readFeatures(json_RtRw05_78, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw05_78 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw05_78.addFeatures(features_RtRw05_78);
var lyr_RtRw05_78 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw05_78,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw05_78,
                popuplayertitle: 'Rt (Rw 05)',
                interactive: true,
    title: 'Rt (Rw 05)<br />\
    <img src="styles/legend/RtRw05_78_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw05_78_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw05_78_2.png" /> Rt 03<br />' });
var format_RtRw04_79 = new ol.format.GeoJSON();
var features_RtRw04_79 = format_RtRw04_79.readFeatures(json_RtRw04_79, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw04_79 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw04_79.addFeatures(features_RtRw04_79);
var lyr_RtRw04_79 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw04_79,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw04_79,
                popuplayertitle: 'Rt (Rw 04)',
                interactive: true,
    title: 'Rt (Rw 04)<br />\
    <img src="styles/legend/RtRw04_79_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw04_79_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw04_79_2.png" /> Rt 03<br />' });
var format_RtRw03_80 = new ol.format.GeoJSON();
var features_RtRw03_80 = format_RtRw03_80.readFeatures(json_RtRw03_80, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw03_80 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw03_80.addFeatures(features_RtRw03_80);
var lyr_RtRw03_80 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw03_80,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw03_80,
                popuplayertitle: 'Rt (Rw 03)',
                interactive: true,
    title: 'Rt (Rw 03)<br />\
    <img src="styles/legend/RtRw03_80_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw03_80_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw03_80_2.png" /> Rt 03<br />\
    <img src="styles/legend/RtRw03_80_3.png" /> Rt 04<br />' });
var format_RtRw02_81 = new ol.format.GeoJSON();
var features_RtRw02_81 = format_RtRw02_81.readFeatures(json_RtRw02_81, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw02_81 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw02_81.addFeatures(features_RtRw02_81);
var lyr_RtRw02_81 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw02_81,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw02_81,
                popuplayertitle: 'Rt (Rw 02)',
                interactive: true,
    title: 'Rt (Rw 02)<br />\
    <img src="styles/legend/RtRw02_81_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw02_81_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw02_81_2.png" /> Rt 03<br />' });
var format_RtRw01_82 = new ol.format.GeoJSON();
var features_RtRw01_82 = format_RtRw01_82.readFeatures(json_RtRw01_82, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RtRw01_82 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RtRw01_82.addFeatures(features_RtRw01_82);
var lyr_RtRw01_82 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RtRw01_82,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_RtRw01_82,
                popuplayertitle: 'Rt (Rw 01)',
                interactive: true,
    title: 'Rt (Rw 01)<br />\
    <img src="styles/legend/RtRw01_82_0.png" /> Rt 01<br />\
    <img src="styles/legend/RtRw01_82_1.png" /> Rt 02<br />\
    <img src="styles/legend/RtRw01_82_2.png" /> Rt 03<br />\
    <img src="styles/legend/RtRw01_82_3.png" /> Rt 04<br />' });
var format_point_pribadi_83 = new ol.format.GeoJSON();
var features_point_pribadi_83 = format_point_pribadi_83.readFeatures(json_point_pribadi_83, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_pribadi_83 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_pribadi_83.addFeatures(features_point_pribadi_83);
var lyr_point_pribadi_83 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_pribadi_83,
maxResolution:1.4002233076130983,
 minResolution:0.28004466152261964,

                style: style_point_pribadi_83,
                popuplayertitle: 'point_pribadi',
                interactive: true,
    title: 'point_pribadi<br />\
    <img src="styles/legend/point_pribadi_83_0.png" /> Kolam Ikan<br />\
    <img src="styles/legend/point_pribadi_83_1.png" /> Rumah<br />' });
var format_point_pemerintahan_84 = new ol.format.GeoJSON();
var features_point_pemerintahan_84 = format_point_pemerintahan_84.readFeatures(json_point_pemerintahan_84, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_pemerintahan_84 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_pemerintahan_84.addFeatures(features_point_pemerintahan_84);
var lyr_point_pemerintahan_84 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_pemerintahan_84,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_point_pemerintahan_84,
                popuplayertitle: 'point_pemerintahan',
                interactive: true,
    title: 'point_pemerintahan<br />\
    <img src="styles/legend/point_pemerintahan_84_0.png" /> Balai Desa<br />\
    <img src="styles/legend/point_pemerintahan_84_1.png" /> Gedung Serbaguna<br />\
    <img src="styles/legend/point_pemerintahan_84_2.png" /> Korwilcam<br />' });
var format_pointusahadanjasa_85 = new ol.format.GeoJSON();
var features_pointusahadanjasa_85 = format_pointusahadanjasa_85.readFeatures(json_pointusahadanjasa_85, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pointusahadanjasa_85 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pointusahadanjasa_85.addFeatures(features_pointusahadanjasa_85);
var lyr_pointusahadanjasa_85 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pointusahadanjasa_85,
maxResolution:2.240357292180957,
 minResolution:0.28004466152261964,

                style: style_pointusahadanjasa_85,
                popuplayertitle: 'point usaha dan jasa',
                interactive: true,
    title: 'point usaha dan jasa<br />\
    <img src="styles/legend/pointusahadanjasa_85_0.png" /> Bahan Bangunan<br />\
    <img src="styles/legend/pointusahadanjasa_85_1.png" /> Konveksi<br />\
    <img src="styles/legend/pointusahadanjasa_85_2.png" /> Perdagangan<br />\
    <img src="styles/legend/pointusahadanjasa_85_3.png" /> Otomotif/Bengkel<br />\
    <img src="styles/legend/pointusahadanjasa_85_4.png" /> Pariwisata<br />\
    <img src="styles/legend/pointusahadanjasa_85_5.png" /> Elektronik<br />\
    <img src="styles/legend/pointusahadanjasa_85_6.png" /> Barbershop/Salon<br />\
    <img src="styles/legend/pointusahadanjasa_85_7.png" /> Wedding Organizer<br />' });
var format_point_fasilitas_86 = new ol.format.GeoJSON();
var features_point_fasilitas_86 = format_point_fasilitas_86.readFeatures(json_point_fasilitas_86, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_fasilitas_86 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_fasilitas_86.addFeatures(features_point_fasilitas_86);
var lyr_point_fasilitas_86 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_fasilitas_86,
maxResolution:5.600893230452393,
 minResolution:0.28004466152261964,

                style: style_point_fasilitas_86,
                popuplayertitle: 'point_fasilitas',
                interactive: true,
    title: 'point_fasilitas<br />\
    <img src="styles/legend/point_fasilitas_86_0.png" /> Lapangan<br />\
    <img src="styles/legend/point_fasilitas_86_1.png" /> Lapangan Indoor<br />\
    <img src="styles/legend/point_fasilitas_86_2.png" /> Pemancingan<br />\
    <img src="styles/legend/point_fasilitas_86_3.png" /> Tpu<br />\
    <img src="styles/legend/point_fasilitas_86_4.png" /> Kolam Renang<br />\
    <img src="styles/legend/point_fasilitas_86_5.png" /> Penginapan<br />' });
var format_point_ekonomi_87 = new ol.format.GeoJSON();
var features_point_ekonomi_87 = format_point_ekonomi_87.readFeatures(json_point_ekonomi_87, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_ekonomi_87 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_ekonomi_87.addFeatures(features_point_ekonomi_87);
var lyr_point_ekonomi_87 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_ekonomi_87,
maxResolution:2.240357292180957,
 minResolution:0.28004466152261964,

                style: style_point_ekonomi_87,
                popuplayertitle: 'point_ekonomi',
                interactive: true,
    title: 'point_ekonomi<br />\
    <img src="styles/legend/point_ekonomi_87_0.png" /> Koperasi<br />\
    <img src="styles/legend/point_ekonomi_87_1.png" /> Minimarket<br />\
    <img src="styles/legend/point_ekonomi_87_2.png" /> Toko<br />\
    <img src="styles/legend/point_ekonomi_87_3.png" /> Warung<br />' });
var format_point_perusahaan_88 = new ol.format.GeoJSON();
var features_point_perusahaan_88 = format_point_perusahaan_88.readFeatures(json_point_perusahaan_88, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_perusahaan_88 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_perusahaan_88.addFeatures(features_point_perusahaan_88);
var lyr_point_perusahaan_88 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_perusahaan_88,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_point_perusahaan_88,
                popuplayertitle: 'point_perusahaan',
                interactive: true,
    title: 'point_perusahaan<br />\
    <img src="styles/legend/point_perusahaan_88_0.png" /> Transportasi<br />\
    <img src="styles/legend/point_perusahaan_88_1.png" /> Digital<br />' });
var format_point_kuliner_89 = new ol.format.GeoJSON();
var features_point_kuliner_89 = format_point_kuliner_89.readFeatures(json_point_kuliner_89, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_kuliner_89 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_kuliner_89.addFeatures(features_point_kuliner_89);
var lyr_point_kuliner_89 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_kuliner_89,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_point_kuliner_89,
                popuplayertitle: 'point_kuliner',
                interactive: true,
    title: 'point_kuliner<br />\
    <img src="styles/legend/point_kuliner_89_0.png" /> Angkringan<br />\
    <img src="styles/legend/point_kuliner_89_1.png" /> Warung Makan<br />\
    <img src="styles/legend/point_kuliner_89_2.png" /> Restoran<br />\
    <img src="styles/legend/point_kuliner_89_3.png" /> Rumah Makan<br />\
    <img src="styles/legend/point_kuliner_89_4.png" /> Cafe<br />' });
var format_TempatIbadah_90 = new ol.format.GeoJSON();
var features_TempatIbadah_90 = format_TempatIbadah_90.readFeatures(json_TempatIbadah_90, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TempatIbadah_90 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TempatIbadah_90.addFeatures(features_TempatIbadah_90);
var lyr_TempatIbadah_90 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TempatIbadah_90,
maxResolution:5.600893230452393,
 minResolution:0.28004466152261964,

                style: style_TempatIbadah_90,
                popuplayertitle: 'Tempat Ibadah',
                interactive: true,
    title: 'Tempat Ibadah<br />\
    <img src="styles/legend/TempatIbadah_90_0.png" /> Masjid<br />\
    <img src="styles/legend/TempatIbadah_90_1.png" /> Mushola<br />' });
var format_point_pendidikan_91 = new ol.format.GeoJSON();
var features_point_pendidikan_91 = format_point_pendidikan_91.readFeatures(json_point_pendidikan_91, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_pendidikan_91 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_pendidikan_91.addFeatures(features_point_pendidikan_91);
var lyr_point_pendidikan_91 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_pendidikan_91,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_point_pendidikan_91,
                popuplayertitle: 'point_pendidikan',
                interactive: true,
    title: 'point_pendidikan<br />\
    <img src="styles/legend/point_pendidikan_91_0.png" /> Sd<br />\
    <img src="styles/legend/point_pendidikan_91_1.png" /> Mts<br />\
    <img src="styles/legend/point_pendidikan_91_2.png" /> Paud<br />\
    <img src="styles/legend/point_pendidikan_91_3.png" /> Tk<br />\
    <img src="styles/legend/point_pendidikan_91_4.png" /> Tpq<br />\
    <img src="styles/legend/point_pendidikan_91_5.png" /> Pkl<br />' });
var format_point_kesehatan_92 = new ol.format.GeoJSON();
var features_point_kesehatan_92 = format_point_kesehatan_92.readFeatures(json_point_kesehatan_92, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_kesehatan_92 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_kesehatan_92.addFeatures(features_point_kesehatan_92);
var lyr_point_kesehatan_92 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_kesehatan_92,
maxResolution:5.600893230452393,
 minResolution:0.28004466152261964,

                style: style_point_kesehatan_92,
                popuplayertitle: 'point_kesehatan',
                interactive: true,
    title: 'point_kesehatan<br />\
    <img src="styles/legend/point_kesehatan_92_0.png" /> Apotik<br />\
    <img src="styles/legend/point_kesehatan_92_1.png" /> Bidan<br />\
    <img src="styles/legend/point_kesehatan_92_2.png" /> Dental Gigi<br />\
    <img src="styles/legend/point_kesehatan_92_3.png" /> Klinik<br />' });
var format_Sungai_93 = new ol.format.GeoJSON();
var features_Sungai_93 = format_Sungai_93.readFeatures(json_Sungai_93, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_93 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_93.addFeatures(features_Sungai_93);
var lyr_Sungai_93 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_93,
maxResolution:7.00111653806549,
 minResolution:0.00028004466152261963,

                style: style_Sungai_93,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_93.png" /> Sungai'
            });
var format_JalanRt_94 = new ol.format.GeoJSON();
var features_JalanRt_94 = format_JalanRt_94.readFeatures(json_JalanRt_94, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRt_94 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRt_94.addFeatures(features_JalanRt_94);
var lyr_JalanRt_94 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRt_94,
maxResolution:0.8401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanRt_94,
                popuplayertitle: 'Jalan Rt',
                interactive: true,
                title: '<img src="styles/legend/JalanRt_94.png" /> Jalan Rt'
            });
var format_JalanRw_95 = new ol.format.GeoJSON();
var features_JalanRw_95 = format_JalanRw_95.readFeatures(json_JalanRw_95, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRw_95 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRw_95.addFeatures(features_JalanRw_95);
var lyr_JalanRw_95 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRw_95,
maxResolution:2.240357292180957,
 minResolution:0.00028004466152261963,

                style: style_JalanRw_95,
                popuplayertitle: 'Jalan Rw',
                interactive: true,
                title: '<img src="styles/legend/JalanRw_95.png" /> Jalan Rw'
            });
var format_JalanDesa_96 = new ol.format.GeoJSON();
var features_JalanDesa_96 = format_JalanDesa_96.readFeatures(json_JalanDesa_96, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesa_96 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesa_96.addFeatures(features_JalanDesa_96);
var lyr_JalanDesa_96 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesa_96,
maxResolution:4.200669922839294,
 minResolution:0.00028004466152261963,

                style: style_JalanDesa_96,
                popuplayertitle: 'Jalan Desa',
                interactive: true,
                title: '<img src="styles/legend/JalanDesa_96.png" /> Jalan Desa'
            });
var format_JalanProvinsi_97 = new ol.format.GeoJSON();
var features_JalanProvinsi_97 = format_JalanProvinsi_97.readFeatures(json_JalanProvinsi_97, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanProvinsi_97 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanProvinsi_97.addFeatures(features_JalanProvinsi_97);
var lyr_JalanProvinsi_97 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanProvinsi_97,
maxResolution:8.401339845678589,
 minResolution:0.00028004466152261963,

                style: style_JalanProvinsi_97,
                popuplayertitle: 'Jalan Provinsi',
                interactive: true,
                title: '<img src="styles/legend/JalanProvinsi_97.png" /> Jalan Provinsi'
            });
var group_TugasLine = new ol.layer.Group({
                                layers: [lyr_Sungai_93,lyr_JalanRt_94,lyr_JalanRw_95,lyr_JalanDesa_96,lyr_JalanProvinsi_97,],
                                fold: 'open',
                                title: 'Tugas Line'});
var group_TugasPoint = new ol.layer.Group({
                                layers: [lyr_point_pribadi_83,lyr_point_pemerintahan_84,lyr_pointusahadanjasa_85,lyr_point_fasilitas_86,lyr_point_ekonomi_87,lyr_point_perusahaan_88,lyr_point_kuliner_89,lyr_TempatIbadah_90,lyr_point_pendidikan_91,lyr_point_kesehatan_92,],
                                fold: 'close',
                                title: 'Tugas Point'});
var group_TugasPolygon = new ol.layer.Group({
                                layers: [lyr_Rw_72,lyr_RtRw10_73,lyr_RtRw09_74,lyr_RtRw08_75,lyr_RtRw07_76,lyr_RtRw06_77,lyr_RtRw05_78,lyr_RtRw04_79,lyr_RtRw03_80,lyr_RtRw02_81,lyr_RtRw01_82,],
                                fold: 'open',
                                title: 'Tugas Polygon'});
var group_DesaWinong = new ol.layer.Group({
                                layers: [lyr_DesaWinong_67,lyr_BangunanDesaWInong_68,lyr_JalanDesaWinong_69,lyr_PointDesaWinong_70,],
                                fold: 'close',
                                title: 'Desa Winong'});
var group_DesaBandingan = new ol.layer.Group({
                                layers: [lyr_DesaBandingan_63,lyr_BangunanDesaBandingan_64,lyr_PointDesaBandingan_65,lyr_JalanDesaBandingan_66,],
                                fold: 'close',
                                title: 'Desa Bandingan'});
var group_DesaBawang = new ol.layer.Group({
                                layers: [lyr_DesaBawang_59,lyr_BangunanDesaBawang_60,lyr_PointDesaBawang_61,lyr_JalanDesaBawang_62,],
                                fold: 'close',
                                title: 'Desa Bawang'});
var group_DesaBinorong = new ol.layer.Group({
                                layers: [lyr_DesaBinorong_55,lyr_BangunanDesaBinorong_56,lyr_PointDesaBinorong_57,lyr_JalanDesaBinorong_58,],
                                fold: 'close',
                                title: 'Desa Binorong'});
var group_DesaGemuruh = new ol.layer.Group({
                                layers: [lyr_DesaGemuruh_53,lyr_BangunanDesaGemuruh_54,],
                                fold: 'open',
                                title: 'Desa Gemuruh'});
var group_DesaBlambangan = new ol.layer.Group({
                                layers: [lyr_DesaBlambangan_49,lyr_BangunanDesaBlambangan_50,lyr_PointDesaBlambangan_51,lyr_JalanDesaBlambangan_52,],
                                fold: 'close',
                                title: 'Desa Blambangan'});
var group_DesaDepok = new ol.layer.Group({
                                layers: [lyr_DesaDepok_45,lyr_BangunanDesaDepok_46,lyr_PointDesaDepok_47,lyr_JalanDesaDepok_48,],
                                fold: 'close',
                                title: 'Desa Depok'});
var group_DesaJoho = new ol.layer.Group({
                                layers: [lyr_DesaJoho_41,lyr_BangunanDesaJ0ho_42,lyr_PointDesaJohoo_43,lyr_JalanDesaJoho_44,],
                                fold: 'close',
                                title: 'Desa Joho'});
var group_DesaKebondalem = new ol.layer.Group({
                                layers: [lyr_DesaKebondalem_37,lyr_BangunanDesaKebondalem_38,lyr_PointDesaKebondalem_39,lyr_JalanDesaKebondalem_40,],
                                fold: 'close',
                                title: 'Desa Kebondalem'});
var group_DesaKutayasa = new ol.layer.Group({
                                layers: [lyr_DesaKutayasa_33,lyr_BangunanDesaKutayasa_34,lyr_PointDesaKutayasa_35,lyr_JalanDesaKutayasa_36,],
                                fold: 'close',
                                title: 'Desa Kutayasa'});
var group_DesaMajalengka = new ol.layer.Group({
                                layers: [lyr_DesaMajalengka_29,lyr_BangunanDesaMajalengka_30,lyr_PointDesaMajalengka_31,lyr_JalanDesaMajalengka_32,],
                                fold: 'close',
                                title: 'Desa Majalengka'});
var group_DesaMantrianom = new ol.layer.Group({
                                layers: [lyr_DesaMantrianom_25,lyr_BangunanDesaMantrianom_26,lyr_PointDesaMantrianom_27,lyr_JalanDesaMantrianom_28,],
                                fold: 'close',
                                title: 'Desa Mantrianom'});
var group_DesaMasaran = new ol.layer.Group({
                                layers: [lyr_DesaMasaran_21,lyr_BangunanDesaMasaran_22,lyr_PointDesaMasaran_23,lyr_JalanDesaMasaran_24,],
                                fold: 'close',
                                title: 'Desa Masaran'});
var group_DesaPucang = new ol.layer.Group({
                                layers: [lyr_DesaPucang_17,lyr_BangunanDesaPucang_18,lyr_PointDesaPucang_19,lyr_JalanDesaPucang_20,],
                                fold: 'close',
                                title: 'Desa Pucang'});
var group_DesaSerang = new ol.layer.Group({
                                layers: [lyr_DesaSerang_13,lyr_BangunanDesaSerang_14,lyr_PointDesaSerang_15,lyr_JalanDesaSerang_16,],
                                fold: 'close',
                                title: 'Desa Serang'});
var group_DesaWanadri = new ol.layer.Group({
                                layers: [lyr_DesaWanadri_10,lyr_JalanDesaWanadri_11,lyr_BangunanDesaWanadri_12,],
                                fold: 'open',
                                title: 'Desa Wanadri'});
var group_DesaWatuurip = new ol.layer.Group({
                                layers: [lyr_Watuurip_5,lyr_PointDesaWatuurip_6,lyr_JalanDesaWatuurip_7,lyr_BangunanDesaWatuurip_8,],
                                fold: 'open',
                                title: 'Desa Watuurip'});
var group_DesaWiramastra = new ol.layer.Group({
                                layers: [lyr_DesaWiramastra_1,lyr_BangunanDesaWiramastra_2,lyr_PointDesaWiramastra_3,lyr_JalanDesaWiramastra_4,],
                                fold: 'open',
                                title: 'Desa Wiramastra'});

lyr_GoogleMaps_0.setVisible(true);lyr_DesaWiramastra_1.setVisible(true);lyr_BangunanDesaWiramastra_2.setVisible(true);lyr_PointDesaWiramastra_3.setVisible(true);lyr_JalanDesaWiramastra_4.setVisible(true);lyr_Watuurip_5.setVisible(true);lyr_PointDesaWatuurip_6.setVisible(true);lyr_JalanDesaWatuurip_7.setVisible(true);lyr_BangunanDesaWatuurip_8.setVisible(true);lyr_PointDesaWanadri_9.setVisible(true);lyr_DesaWanadri_10.setVisible(true);lyr_JalanDesaWanadri_11.setVisible(true);lyr_BangunanDesaWanadri_12.setVisible(true);lyr_DesaSerang_13.setVisible(true);lyr_BangunanDesaSerang_14.setVisible(true);lyr_PointDesaSerang_15.setVisible(true);lyr_JalanDesaSerang_16.setVisible(true);lyr_DesaPucang_17.setVisible(true);lyr_BangunanDesaPucang_18.setVisible(true);lyr_PointDesaPucang_19.setVisible(true);lyr_JalanDesaPucang_20.setVisible(true);lyr_DesaMasaran_21.setVisible(true);lyr_BangunanDesaMasaran_22.setVisible(true);lyr_PointDesaMasaran_23.setVisible(true);lyr_JalanDesaMasaran_24.setVisible(true);lyr_DesaMantrianom_25.setVisible(true);lyr_BangunanDesaMantrianom_26.setVisible(true);lyr_PointDesaMantrianom_27.setVisible(true);lyr_JalanDesaMantrianom_28.setVisible(true);lyr_DesaMajalengka_29.setVisible(true);lyr_BangunanDesaMajalengka_30.setVisible(true);lyr_PointDesaMajalengka_31.setVisible(true);lyr_JalanDesaMajalengka_32.setVisible(true);lyr_DesaKutayasa_33.setVisible(true);lyr_BangunanDesaKutayasa_34.setVisible(true);lyr_PointDesaKutayasa_35.setVisible(true);lyr_JalanDesaKutayasa_36.setVisible(true);lyr_DesaKebondalem_37.setVisible(true);lyr_BangunanDesaKebondalem_38.setVisible(true);lyr_PointDesaKebondalem_39.setVisible(true);lyr_JalanDesaKebondalem_40.setVisible(true);lyr_DesaJoho_41.setVisible(true);lyr_BangunanDesaJ0ho_42.setVisible(true);lyr_PointDesaJohoo_43.setVisible(true);lyr_JalanDesaJoho_44.setVisible(true);lyr_DesaDepok_45.setVisible(true);lyr_BangunanDesaDepok_46.setVisible(true);lyr_PointDesaDepok_47.setVisible(true);lyr_JalanDesaDepok_48.setVisible(true);lyr_DesaBlambangan_49.setVisible(true);lyr_BangunanDesaBlambangan_50.setVisible(true);lyr_PointDesaBlambangan_51.setVisible(true);lyr_JalanDesaBlambangan_52.setVisible(true);lyr_DesaGemuruh_53.setVisible(true);lyr_BangunanDesaGemuruh_54.setVisible(true);lyr_DesaBinorong_55.setVisible(true);lyr_BangunanDesaBinorong_56.setVisible(true);lyr_PointDesaBinorong_57.setVisible(true);lyr_JalanDesaBinorong_58.setVisible(true);lyr_DesaBawang_59.setVisible(true);lyr_BangunanDesaBawang_60.setVisible(true);lyr_PointDesaBawang_61.setVisible(true);lyr_JalanDesaBawang_62.setVisible(true);lyr_DesaBandingan_63.setVisible(true);lyr_BangunanDesaBandingan_64.setVisible(true);lyr_PointDesaBandingan_65.setVisible(true);lyr_JalanDesaBandingan_66.setVisible(true);lyr_DesaWinong_67.setVisible(true);lyr_BangunanDesaWInong_68.setVisible(true);lyr_JalanDesaWinong_69.setVisible(true);lyr_PointDesaWinong_70.setVisible(true);lyr_Extractedlocation_71.setVisible(true);lyr_Rw_72.setVisible(true);lyr_RtRw10_73.setVisible(true);lyr_RtRw09_74.setVisible(true);lyr_RtRw08_75.setVisible(true);lyr_RtRw07_76.setVisible(true);lyr_RtRw06_77.setVisible(true);lyr_RtRw05_78.setVisible(true);lyr_RtRw04_79.setVisible(true);lyr_RtRw03_80.setVisible(true);lyr_RtRw02_81.setVisible(true);lyr_RtRw01_82.setVisible(true);lyr_point_pribadi_83.setVisible(true);lyr_point_pemerintahan_84.setVisible(true);lyr_pointusahadanjasa_85.setVisible(true);lyr_point_fasilitas_86.setVisible(true);lyr_point_ekonomi_87.setVisible(true);lyr_point_perusahaan_88.setVisible(true);lyr_point_kuliner_89.setVisible(true);lyr_TempatIbadah_90.setVisible(true);lyr_point_pendidikan_91.setVisible(true);lyr_point_kesehatan_92.setVisible(true);lyr_Sungai_93.setVisible(true);lyr_JalanRt_94.setVisible(true);lyr_JalanRw_95.setVisible(true);lyr_JalanDesa_96.setVisible(true);lyr_JalanProvinsi_97.setVisible(true);
var layersList = [lyr_GoogleMaps_0,group_DesaWiramastra,group_DesaWatuurip,lyr_PointDesaWanadri_9,group_DesaWanadri,group_DesaSerang,group_DesaPucang,group_DesaMasaran,group_DesaMantrianom,group_DesaMajalengka,group_DesaKutayasa,group_DesaKebondalem,group_DesaJoho,group_DesaDepok,group_DesaBlambangan,group_DesaGemuruh,group_DesaBinorong,group_DesaBawang,group_DesaBandingan,group_DesaWinong,lyr_Extractedlocation_71,group_TugasPolygon,group_TugasPoint,group_TugasLine];
lyr_DesaWiramastra_1.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaWiramastra_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaWiramastra_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaWiramastra_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_Watuurip_5.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'jml_penddk', 'luas': 'luas', });
lyr_PointDesaWatuurip_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaWatuurip_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_BangunanDesaWatuurip_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaWanadri_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaWanadri_10.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_JalanDesaWanadri_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_BangunanDesaWanadri_12.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaSerang_13.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_pnddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaSerang_14.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaSerang_15.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaSerang_16.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaPucang_17.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaPucang_18.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaPucang_19.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaPucang_20.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaMasaran_21.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaMasaran_22.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaMasaran_23.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaMasaran_24.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaMantrianom_25.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'laus_ha': 'Luas wilayah', });
lyr_BangunanDesaMantrianom_26.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaMantrianom_27.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaMantrianom_28.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaMajalengka_29.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaMajalengka_30.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaMajalengka_31.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaMajalengka_32.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaKutayasa_33.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaKutayasa_34.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaKutayasa_35.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaKutayasa_36.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaKebondalem_37.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaKebondalem_38.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaKebondalem_39.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaKebondalem_40.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaJoho_41.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'jml_penddk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaJ0ho_42.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaJohoo_43.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaJoho_44.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaDepok_45.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas Wilayah', });
lyr_BangunanDesaDepok_46.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaDepok_47.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaDepok_48.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaBlambangan_49.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaBlambangan_50.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaBlambangan_51.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaBlambangan_52.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaGemuruh_53.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaGemuruh_54.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaBinorong_55.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaBinorong_56.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaBinorong_57.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaBinorong_58.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaBawang_59.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah penduduk', 'luas_ha': 'Luas wilayah', });
lyr_BangunanDesaBawang_60.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaBawang_61.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaBawang_62.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaBandingan_63.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'jml_penddk': 'Jumlah Penduduk', 'luas_ha': 'Luas Wilayah', });
lyr_BangunanDesaBandingan_64.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaBandingan_65.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaBandingan_66.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaWinong_67.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'Kecamatan', 'kel_desa': 'kel_desa', 'kab_kota': 'Kabupaten', 'provinsi': 'Provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'Jml_pndduk': 'Jumlah Penduduk', 'luas_ha': 'Luas Wilayah', });
lyr_BangunanDesaWInong_68.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_JalanDesaWinong_69.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointDesaWinong_70.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_Extractedlocation_71.set('fieldAliases', {'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_Rw_72.set('fieldAliases', {'Nama Rw': 'Nama Rw', 'Jumlah Rt': 'Jumlah Rt', 'Luas Rw': 'Luas Rw', });
lyr_RtRw10_73.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw09_74.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw08_75.set('fieldAliases', {'id': 'id', 'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw07_76.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw06_77.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw05_78.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw04_79.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw03_80.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw02_81.set('fieldAliases', {'id': 'id', 'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_RtRw01_82.set('fieldAliases', {'Nama Rt': 'Nama Rt', 'Jumlah Kk': 'Jumlah Kk', 'Luas': 'Luas', });
lyr_point_pribadi_83.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_point_pemerintahan_84.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_pointusahadanjasa_85.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_point_fasilitas_86.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_point_ekonomi_87.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_point_perusahaan_88.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_point_kuliner_89.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_TempatIbadah_90.set('fieldAliases', {'Jenis': 'Jenis', 'Alamat': 'Alamat', 'NamaTempat': 'NamaTempat', });
lyr_point_pendidikan_91.set('fieldAliases', {'Jenis': 'Jenis', 'Namatempat': 'Namatempat', 'Alamat': 'Alamat', });
lyr_point_kesehatan_92.set('fieldAliases', {'Jenis': 'Jenis', 'Alamat': 'Alamat', 'NamaTempat': 'NamaTempat', });
lyr_Sungai_93.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'Lebar': 'Lebar', 'Kedalaman': 'Kedalaman', 'Jarak': 'Jarak', 'Jenis': 'Jenis', });
lyr_JalanRt_94.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JalanRw_95.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JalanDesa_96.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JalanProvinsi_97.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_DesaWiramastra_1.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaWiramastra_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaWiramastra_3.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaWiramastra_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'TextEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'TextEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_Watuurip_5.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas': 'TextEdit', });
lyr_PointDesaWatuurip_6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaWatuurip_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'TextEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_BangunanDesaWatuurip_8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaWanadri_9.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaWanadri_10.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_JalanDesaWanadri_11.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_BangunanDesaWanadri_12.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaSerang_13.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_pnddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaSerang_14.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaSerang_15.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaSerang_16.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaPucang_17.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaPucang_18.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaPucang_19.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaPucang_20.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaMasaran_21.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaMasaran_22.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaMasaran_23.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaMasaran_24.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaMantrianom_25.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'laus_ha': 'TextEdit', });
lyr_BangunanDesaMantrianom_26.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaMantrianom_27.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaMantrianom_28.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaMajalengka_29.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaMajalengka_30.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaMajalengka_31.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaMajalengka_32.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'TextEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaKutayasa_33.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaKutayasa_34.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaKutayasa_35.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaKutayasa_36.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'TextEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaKebondalem_37.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaKebondalem_38.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaKebondalem_39.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaKebondalem_40.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaJoho_41.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaJ0ho_42.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaJohoo_43.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaJoho_44.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaDepok_45.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaDepok_46.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaDepok_47.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaDepok_48.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'TextEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaBlambangan_49.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaBlambangan_50.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaBlambangan_51.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaBlambangan_52.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaGemuruh_53.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaGemuruh_54.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaBinorong_55.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaBinorong_56.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaBinorong_57.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaBinorong_58.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'TextEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaBawang_59.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaBawang_60.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaBawang_61.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaBawang_62.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'TextEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaBandingan_63.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'jml_penddk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaBandingan_64.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaBandingan_65.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaBandingan_66.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaWinong_67.set('fieldImages', {'fid': 'Hidden', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'Jml_pndduk': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr_BangunanDesaWInong_68.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_JalanDesaWinong_69.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'JsonEdit', 'connectors': 'TextEdit', 'road_surface': 'JsonEdit', 'road_flags': 'JsonEdit', 'rail_flags': 'JsonEdit', 'width_rules': 'JsonEdit', 'level_rules': 'JsonEdit', 'access_restrictions': 'JsonEdit', 'speed_limits': 'JsonEdit', 'prohibited_transitions': 'JsonEdit', 'routes': 'JsonEdit', 'destinations': 'JsonEdit', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_PointDesaWinong_70.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'JsonEdit', 'emails': 'List', 'socials': 'List', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'JsonEdit', 'brand.names.rules': 'JsonEdit', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'JsonEdit', 'names.rules': 'JsonEdit', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'List', 'taxonomy.alternates': 'JsonEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_Extractedlocation_71.set('fieldImages', {'id': '', 'names.primary': '', 'names.common': '', 'names.rules': '', 'sources': '', 'level': '', 'height': '', 'min_height': '', 'is_underground': '', 'num_floors': '', 'num_floors_underground': '', 'min_floor': '', 'subtype': '', 'class': '', 'facade_color': '', 'facade_material': '', 'roof_material': '', 'roof_shape': '', 'roof_direction': '', 'roof_orientation': '', 'roof_color': '', 'roof_height': '', 'has_parts': '', 'version': '', 'theme': '', 'type': '', });
lyr_Rw_72.set('fieldImages', {'Nama Rw': 'TextEdit', 'Jumlah Rt': 'TextEdit', 'Luas Rw': 'TextEdit', });
lyr_RtRw10_73.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw09_74.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw08_75.set('fieldImages', {'id': 'TextEdit', 'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw07_76.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw06_77.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw05_78.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw04_79.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw03_80.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw02_81.set('fieldImages', {'id': 'TextEdit', 'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_RtRw01_82.set('fieldImages', {'Nama Rt': 'TextEdit', 'Jumlah Kk': 'TextEdit', 'Luas': 'TextEdit', });
lyr_point_pribadi_83.set('fieldImages', {'NamaTempat': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_point_pemerintahan_84.set('fieldImages', {'NamaTempat': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_pointusahadanjasa_85.set('fieldImages', {'NamaTempat': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_point_fasilitas_86.set('fieldImages', {'NamaTempat': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_point_ekonomi_87.set('fieldImages', {'NamaTempat': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_point_perusahaan_88.set('fieldImages', {'NamaTempat': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_point_kuliner_89.set('fieldImages', {'NamaTempat': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_TempatIbadah_90.set('fieldImages', {'Jenis': 'ValueMap', 'Alamat': 'TextEdit', 'NamaTempat': 'TextEdit', });
lyr_point_pendidikan_91.set('fieldImages', {'Jenis': 'TextEdit', 'Namatempat': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_point_kesehatan_92.set('fieldImages', {'Jenis': 'ValueMap', 'Alamat': 'TextEdit', 'NamaTempat': 'TextEdit', });
lyr_Sungai_93.set('fieldImages', {'NamaSungai': 'TextEdit', 'Lebar': 'TextEdit', 'Kedalaman': 'TextEdit', 'Jarak': 'TextEdit', 'Jenis': 'TextEdit', });
lyr_JalanRt_94.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JalanRw_95.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JalanDesa_96.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JalanProvinsi_97.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_DesaWiramastra_1.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaWiramastra_2.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaWiramastra_3.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaWiramastra_4.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_Watuurip_5.set('fieldLabels', {'fid': 'hidden field', 'ori_name': 'hidden field', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'no label', 'jml_penddk': 'inline label - always visible', 'luas': 'inline label - always visible', });
lyr_PointDesaWatuurip_6.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaWatuurip_7.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_BangunanDesaWatuurip_8.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaWanadri_9.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaWanadri_10.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_JalanDesaWanadri_11.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_BangunanDesaWanadri_12.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaSerang_13.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_pnddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaSerang_14.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaSerang_15.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaSerang_16.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaPucang_17.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaPucang_18.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaPucang_19.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaPucang_20.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaMasaran_21.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaMasaran_22.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaMasaran_23.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaMasaran_24.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaMantrianom_25.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'laus_ha': 'inline label - always visible', });
lyr_BangunanDesaMantrianom_26.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaMantrianom_27.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaMantrianom_28.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaMajalengka_29.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaMajalengka_30.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaMajalengka_31.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaMajalengka_32.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaKutayasa_33.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaKutayasa_34.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaKutayasa_35.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaKutayasa_36.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaKebondalem_37.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaKebondalem_38.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaKebondalem_39.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaKebondalem_40.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaJoho_41.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaJ0ho_42.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaJohoo_43.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaJoho_44.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaDepok_45.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaDepok_46.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaDepok_47.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaDepok_48.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaBlambangan_49.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaBlambangan_50.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaBlambangan_51.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaBlambangan_52.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaGemuruh_53.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaGemuruh_54.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaBinorong_55.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaBinorong_56.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaBinorong_57.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaBinorong_58.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaBawang_59.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaBawang_60.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaBawang_61.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaBawang_62.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaBandingan_63.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'jml_penddk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaBandingan_64.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaBandingan_65.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaBandingan_66.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_DesaWinong_67.set('fieldLabels', {'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'Jml_pndduk': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BangunanDesaWInong_68.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_JalanDesaWinong_69.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'subclass': 'inline label - always visible', 'subclass_rules': 'inline label - always visible', 'connectors': 'inline label - always visible', 'road_surface': 'inline label - always visible', 'road_flags': 'inline label - always visible', 'rail_flags': 'inline label - always visible', 'width_rules': 'inline label - always visible', 'level_rules': 'inline label - always visible', 'access_restrictions': 'inline label - always visible', 'speed_limits': 'inline label - always visible', 'prohibited_transitions': 'inline label - always visible', 'routes': 'inline label - always visible', 'destinations': 'inline label - always visible', 'sources': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_PointDesaWinong_70.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'confidence': 'inline label - always visible', 'websites': 'inline label - always visible', 'emails': 'inline label - always visible', 'socials': 'inline label - always visible', 'phones': 'inline label - always visible', 'brand.wikidata': 'inline label - always visible', 'brand.names.primary': 'inline label - always visible', 'brand.names.common': 'inline label - always visible', 'brand.names.rules': 'inline label - always visible', 'addresses': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'operating_status': 'inline label - always visible', 'basic_category': 'inline label - always visible', 'taxonomy.primary': 'inline label - always visible', 'taxonomy.hierarchy': 'inline label - always visible', 'taxonomy.alternates': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_Extractedlocation_71.set('fieldLabels', {'id': 'inline label - always visible', 'names.primary': 'inline label - always visible', 'names.common': 'inline label - always visible', 'names.rules': 'inline label - always visible', 'sources': 'inline label - always visible', 'level': 'inline label - always visible', 'height': 'inline label - always visible', 'min_height': 'inline label - always visible', 'is_underground': 'inline label - always visible', 'num_floors': 'inline label - always visible', 'num_floors_underground': 'inline label - always visible', 'min_floor': 'inline label - always visible', 'subtype': 'inline label - always visible', 'class': 'inline label - always visible', 'facade_color': 'inline label - always visible', 'facade_material': 'inline label - always visible', 'roof_material': 'inline label - always visible', 'roof_shape': 'inline label - always visible', 'roof_direction': 'inline label - always visible', 'roof_orientation': 'inline label - always visible', 'roof_color': 'inline label - always visible', 'roof_height': 'inline label - always visible', 'has_parts': 'inline label - always visible', 'version': 'inline label - always visible', 'theme': 'inline label - always visible', 'type': 'inline label - always visible', });
lyr_Rw_72.set('fieldLabels', {'Nama Rw': 'inline label - always visible', 'Jumlah Rt': 'inline label - always visible', 'Luas Rw': 'inline label - always visible', });
lyr_RtRw10_73.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw09_74.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw08_75.set('fieldLabels', {'id': 'inline label - always visible', 'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw07_76.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw06_77.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw05_78.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw04_79.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw03_80.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw02_81.set('fieldLabels', {'id': 'inline label - always visible', 'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_RtRw01_82.set('fieldLabels', {'Nama Rt': 'inline label - always visible', 'Jumlah Kk': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_point_pribadi_83.set('fieldLabels', {'NamaTempat': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_point_pemerintahan_84.set('fieldLabels', {'NamaTempat': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_pointusahadanjasa_85.set('fieldLabels', {'NamaTempat': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_point_fasilitas_86.set('fieldLabels', {'NamaTempat': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_point_ekonomi_87.set('fieldLabels', {'NamaTempat': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_point_perusahaan_88.set('fieldLabels', {'NamaTempat': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_point_kuliner_89.set('fieldLabels', {'NamaTempat': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_TempatIbadah_90.set('fieldLabels', {'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'NamaTempat': 'inline label - always visible', });
lyr_point_pendidikan_91.set('fieldLabels', {'Jenis': 'inline label - always visible', 'Namatempat': 'inline label - always visible', 'Alamat': 'inline label - always visible', });
lyr_point_kesehatan_92.set('fieldLabels', {'Jenis': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'NamaTempat': 'inline label - always visible', });
lyr_Sungai_93.set('fieldLabels', {'NamaSungai': 'inline label - always visible', 'Lebar': 'inline label - always visible', 'Kedalaman': 'inline label - always visible', 'Jarak': 'inline label - always visible', 'Jenis': 'inline label - always visible', });
lyr_JalanRt_94.set('fieldLabels', {'Nama Jalan': 'inline label - always visible', 'LebarJalan': 'inline label - always visible', 'JenisJalan': 'inline label - always visible', 'JarakJalan': 'inline label - always visible', });
lyr_JalanRw_95.set('fieldLabels', {'Nama Jalan': 'inline label - always visible', 'LebarJalan': 'inline label - always visible', 'JenisJalan': 'inline label - always visible', 'JarakJalan': 'inline label - always visible', });
lyr_JalanDesa_96.set('fieldLabels', {'Nama Jalan': 'inline label - always visible', 'LebarJalan': 'inline label - always visible', 'JenisJalan': 'inline label - always visible', 'JarakJalan': 'inline label - always visible', });
lyr_JalanProvinsi_97.set('fieldLabels', {'Nama Jalan': 'inline label - always visible', 'LebarJalan': 'header label - visible with data', 'JenisJalan': 'inline label - always visible', 'JarakJalan': 'inline label - always visible', });
lyr_JalanProvinsi_97.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});