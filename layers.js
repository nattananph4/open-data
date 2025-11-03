var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_updat0868shpupdat0868_1 = new ol.format.GeoJSON();
var features_updat0868shpupdat0868_1 = format_updat0868shpupdat0868_1.readFeatures(json_updat0868shpupdat0868_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_updat0868shpupdat0868_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_updat0868shpupdat0868_1.addFeatures(features_updat0868shpupdat0868_1);
var lyr_updat0868shpupdat0868_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_updat0868shpupdat0868_1, 
                style: style_updat0868shpupdat0868_1,
                popuplayertitle: '‡¢µ√—°…“æ—π∏ÿÏupdat0868.shp — updat0868',
                interactive: true,
                title: '<img src="styles/legend/updat0868shpupdat0868_1.png" /> ‡¢µ√—°…“æ—π∏ÿÏupdat0868.shp — updat0868'
            });
var format_updat0868_2 = new ol.format.GeoJSON();
var features_updat0868_2 = format_updat0868_2.readFeatures(json_updat0868_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_updat0868_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_updat0868_2.addFeatures(features_updat0868_2);
var lyr_updat0868_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_updat0868_2, 
                style: style_updat0868_2,
                popuplayertitle: '‡¢µ√—°…“æ—π∏ÿÏupdat0868',
                interactive: true,
                title: '<img src="styles/legend/updat0868_2.png" /> ‡¢µ√—°…“æ—π∏ÿÏupdat0868'
            });
var format_updat0868_3 = new ol.format.GeoJSON();
var features_updat0868_3 = format_updat0868_3.readFeatures(json_updat0868_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_updat0868_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_updat0868_3.addFeatures(features_updat0868_3);
var lyr_updat0868_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_updat0868_3, 
                style: style_updat0868_3,
                popuplayertitle: '‡¢µ√—°…“æ—π∏ÿÏupdat0868',
                interactive: true,
                title: '<img src="styles/legend/updat0868_3.png" /> ‡¢µ√—°…“æ—π∏ÿÏupdat0868'
            });
var format_updat0868_4 = new ol.format.GeoJSON();
var features_updat0868_4 = format_updat0868_4.readFeatures(json_updat0868_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_updat0868_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_updat0868_4.addFeatures(features_updat0868_4);
var lyr_updat0868_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_updat0868_4, 
                style: style_updat0868_4,
                popuplayertitle: '‡¢µ√—°…“æ—π∏ÿÏupdat0868',
                interactive: true,
                title: '<img src="styles/legend/updat0868_4.png" /> ‡¢µ√—°…“æ—π∏ÿÏupdat0868'
            });
var format_updat0868_5 = new ol.format.GeoJSON();
var features_updat0868_5 = format_updat0868_5.readFeatures(json_updat0868_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_updat0868_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_updat0868_5.addFeatures(features_updat0868_5);
var lyr_updat0868_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_updat0868_5, 
                style: style_updat0868_5,
                popuplayertitle: '‡¢µ√—°…“æ—π∏ÿÏupdat0868',
                interactive: true,
                title: '<img src="styles/legend/updat0868_5.png" /> ‡¢µ√—°…“æ—π∏ÿÏupdat0868'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_updat0868shpupdat0868_1.setVisible(true);lyr_updat0868_2.setVisible(true);lyr_updat0868_3.setVisible(true);lyr_updat0868_4.setVisible(true);lyr_updat0868_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_updat0868shpupdat0868_1,lyr_updat0868_2,lyr_updat0868_3,lyr_updat0868_4,lyr_updat0868_5];
lyr_updat0868shpupdat0868_1.set('fieldAliases', {'fid': 'fid', 'db_vk7cl_h': 'db_vk7cl_h', 'p': 'p', 'category': 'category', 'type': 'type', 'name': 'name', 'tam': 'tam', 'amp': 'amp', 'prov': 'prov', 'title': 'title', 'title2': 'title2', 'date_sing': 'date_sing', 'date_racha': 'date_racha', 'book': 'book', 'section': 'section', 'page': 'page', 'map_total': 'map_total', 'map_no': 'map_no', 'area_no': 'area_no', 'year': 'year', 'zone': 'zone', 'area_sqm': 'area_sqm', 'area_rai': 'area_rai', 'link': 'link', 'link2': 'link2', 'p_1': 'p_1', 'objectid': 'objectid', 'objectid_1': 'objectid_1', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', });
lyr_updat0868_2.set('fieldAliases', {'db_vk7cl_h': 'db_vk7cl_h', 'p': 'p', 'category': 'category', 'type': 'type', 'name': 'name', 'tam': 'tam', 'amp': 'amp', 'prov': 'prov', 'title': 'title', 'title2': 'title2', 'date_sing': 'date_sing', 'date_racha': 'date_racha', 'book': 'book', 'section': 'section', 'page': 'page', 'map_total': 'map_total', 'map_no': 'map_no', 'area_no': 'area_no', 'year': 'year', 'zone': 'zone', 'area_sqm': 'area_sqm', 'area_rai': 'area_rai', 'link': 'link', 'link2': 'link2', 'p_1': 'p_1', 'objectid': 'objectid', 'objectid_1': 'objectid_1', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', });
lyr_updat0868_3.set('fieldAliases', {'db_vk7cl_h': 'db_vk7cl_h', 'p': 'p', 'category': 'category', 'type': 'type', 'name': 'name', 'tam': 'tam', 'amp': 'amp', 'prov': 'prov', 'title': 'title', 'title2': 'title2', 'date_sing': 'date_sing', 'date_racha': 'date_racha', 'book': 'book', 'section': 'section', 'page': 'page', 'map_total': 'map_total', 'map_no': 'map_no', 'area_no': 'area_no', 'year': 'year', 'zone': 'zone', 'area_sqm': 'area_sqm', 'area_rai': 'area_rai', 'link': 'link', 'link2': 'link2', 'p_1': 'p_1', 'objectid': 'objectid', 'objectid_1': 'objectid_1', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', });
lyr_updat0868_4.set('fieldAliases', {'db_vk7cl_h': 'db_vk7cl_h', 'p': 'p', 'category': 'category', 'type': 'type', 'name': 'name', 'tam': 'tam', 'amp': 'amp', 'prov': 'prov', 'title': 'title', 'title2': 'title2', 'date_sing': 'date_sing', 'date_racha': 'date_racha', 'book': 'book', 'section': 'section', 'page': 'page', 'map_total': 'map_total', 'map_no': 'map_no', 'area_no': 'area_no', 'year': 'year', 'zone': 'zone', 'area_sqm': 'area_sqm', 'area_rai': 'area_rai', 'link': 'link', 'link2': 'link2', 'p_1': 'p_1', 'objectid': 'objectid', 'objectid_1': 'objectid_1', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', });
lyr_updat0868_5.set('fieldAliases', {'db_vk7cl_h': 'db_vk7cl_h', 'p': 'p', 'category': 'category', 'type': 'type', 'name': 'name', 'tam': 'tam', 'amp': 'amp', 'prov': 'prov', 'title': 'title', 'title2': 'title2', 'date_sing': 'date_sing', 'date_racha': 'date_racha', 'book': 'book', 'section': 'section', 'page': 'page', 'map_total': 'map_total', 'map_no': 'map_no', 'area_no': 'area_no', 'year': 'year', 'zone': 'zone', 'area_sqm': 'area_sqm', 'area_rai': 'area_rai', 'link': 'link', 'link2': 'link2', 'p_1': 'p_1', 'objectid': 'objectid', 'objectid_1': 'objectid_1', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', });
lyr_updat0868shpupdat0868_1.set('fieldImages', {'fid': '', 'db_vk7cl_h': '', 'p': '', 'category': '', 'type': '', 'name': '', 'tam': '', 'amp': '', 'prov': '', 'title': '', 'title2': '', 'date_sing': '', 'date_racha': '', 'book': '', 'section': '', 'page': '', 'map_total': '', 'map_no': '', 'area_no': '', 'year': '', 'zone': '', 'area_sqm': '', 'area_rai': '', 'link': '', 'link2': '', 'p_1': '', 'objectid': '', 'objectid_1': '', 'st_area_sh': '', 'st_length_': '', });
lyr_updat0868_2.set('fieldImages', {'db_vk7cl_h': '', 'p': '', 'category': '', 'type': '', 'name': '', 'tam': '', 'amp': '', 'prov': '', 'title': '', 'title2': '', 'date_sing': '', 'date_racha': '', 'book': '', 'section': '', 'page': '', 'map_total': '', 'map_no': '', 'area_no': '', 'year': '', 'zone': '', 'area_sqm': '', 'area_rai': '', 'link': '', 'link2': '', 'p_1': '', 'objectid': '', 'objectid_1': '', 'st_area_sh': '', 'st_length_': '', });
lyr_updat0868_3.set('fieldImages', {'db_vk7cl_h': '', 'p': '', 'category': '', 'type': '', 'name': '', 'tam': '', 'amp': '', 'prov': '', 'title': '', 'title2': '', 'date_sing': '', 'date_racha': '', 'book': '', 'section': '', 'page': '', 'map_total': '', 'map_no': '', 'area_no': '', 'year': '', 'zone': '', 'area_sqm': '', 'area_rai': '', 'link': '', 'link2': '', 'p_1': '', 'objectid': '', 'objectid_1': '', 'st_area_sh': '', 'st_length_': '', });
lyr_updat0868_4.set('fieldImages', {'db_vk7cl_h': '', 'p': '', 'category': '', 'type': '', 'name': '', 'tam': '', 'amp': '', 'prov': '', 'title': '', 'title2': '', 'date_sing': '', 'date_racha': '', 'book': '', 'section': '', 'page': '', 'map_total': '', 'map_no': '', 'area_no': '', 'year': '', 'zone': '', 'area_sqm': '', 'area_rai': '', 'link': '', 'link2': '', 'p_1': '', 'objectid': '', 'objectid_1': '', 'st_area_sh': '', 'st_length_': '', });
lyr_updat0868_5.set('fieldImages', {'db_vk7cl_h': '', 'p': '', 'category': '', 'type': '', 'name': '', 'tam': '', 'amp': '', 'prov': '', 'title': '', 'title2': '', 'date_sing': '', 'date_racha': '', 'book': '', 'section': '', 'page': '', 'map_total': '', 'map_no': '', 'area_no': '', 'year': '', 'zone': '', 'area_sqm': '', 'area_rai': '', 'link': '', 'link2': '', 'p_1': '', 'objectid': '', 'objectid_1': '', 'st_area_sh': '', 'st_length_': '', });
lyr_updat0868shpupdat0868_1.set('fieldLabels', {'fid': 'no label', 'db_vk7cl_h': 'no label', 'p': 'no label', 'category': 'no label', 'type': 'no label', 'name': 'no label', 'tam': 'no label', 'amp': 'no label', 'prov': 'no label', 'title': 'no label', 'title2': 'no label', 'date_sing': 'no label', 'date_racha': 'no label', 'book': 'no label', 'section': 'no label', 'page': 'no label', 'map_total': 'no label', 'map_no': 'no label', 'area_no': 'no label', 'year': 'no label', 'zone': 'no label', 'area_sqm': 'no label', 'area_rai': 'no label', 'link': 'no label', 'link2': 'no label', 'p_1': 'no label', 'objectid': 'no label', 'objectid_1': 'no label', 'st_area_sh': 'no label', 'st_length_': 'no label', });
lyr_updat0868_2.set('fieldLabels', {'db_vk7cl_h': 'no label', 'p': 'no label', 'category': 'no label', 'type': 'no label', 'name': 'no label', 'tam': 'no label', 'amp': 'no label', 'prov': 'no label', 'title': 'no label', 'title2': 'no label', 'date_sing': 'no label', 'date_racha': 'no label', 'book': 'no label', 'section': 'no label', 'page': 'no label', 'map_total': 'no label', 'map_no': 'no label', 'area_no': 'no label', 'year': 'no label', 'zone': 'no label', 'area_sqm': 'no label', 'area_rai': 'no label', 'link': 'no label', 'link2': 'no label', 'p_1': 'no label', 'objectid': 'no label', 'objectid_1': 'no label', 'st_area_sh': 'no label', 'st_length_': 'no label', });
lyr_updat0868_3.set('fieldLabels', {'db_vk7cl_h': 'no label', 'p': 'no label', 'category': 'no label', 'type': 'no label', 'name': 'no label', 'tam': 'no label', 'amp': 'no label', 'prov': 'no label', 'title': 'no label', 'title2': 'no label', 'date_sing': 'no label', 'date_racha': 'no label', 'book': 'no label', 'section': 'no label', 'page': 'no label', 'map_total': 'no label', 'map_no': 'no label', 'area_no': 'no label', 'year': 'no label', 'zone': 'no label', 'area_sqm': 'no label', 'area_rai': 'no label', 'link': 'no label', 'link2': 'no label', 'p_1': 'no label', 'objectid': 'no label', 'objectid_1': 'no label', 'st_area_sh': 'no label', 'st_length_': 'no label', });
lyr_updat0868_4.set('fieldLabels', {'db_vk7cl_h': 'no label', 'p': 'no label', 'category': 'no label', 'type': 'no label', 'name': 'no label', 'tam': 'no label', 'amp': 'no label', 'prov': 'no label', 'title': 'no label', 'title2': 'no label', 'date_sing': 'no label', 'date_racha': 'no label', 'book': 'no label', 'section': 'no label', 'page': 'no label', 'map_total': 'no label', 'map_no': 'no label', 'area_no': 'no label', 'year': 'no label', 'zone': 'no label', 'area_sqm': 'no label', 'area_rai': 'no label', 'link': 'no label', 'link2': 'no label', 'p_1': 'no label', 'objectid': 'no label', 'objectid_1': 'no label', 'st_area_sh': 'no label', 'st_length_': 'no label', });
lyr_updat0868_5.set('fieldLabels', {'db_vk7cl_h': 'no label', 'p': 'no label', 'category': 'no label', 'type': 'no label', 'name': 'no label', 'tam': 'no label', 'amp': 'no label', 'prov': 'no label', 'title': 'no label', 'title2': 'no label', 'date_sing': 'no label', 'date_racha': 'no label', 'book': 'no label', 'section': 'no label', 'page': 'no label', 'map_total': 'no label', 'map_no': 'no label', 'area_no': 'no label', 'year': 'no label', 'zone': 'no label', 'area_sqm': 'no label', 'area_rai': 'no label', 'link': 'no label', 'link2': 'no label', 'p_1': 'no label', 'objectid': 'no label', 'objectid_1': 'no label', 'st_area_sh': 'no label', 'st_length_': 'no label', });
lyr_updat0868_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});