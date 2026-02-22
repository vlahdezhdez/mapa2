ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-106.936392, 31.338317, -106.277076, 31.785387]);
var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRISatellite_1 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_DensidadKernel_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Densidad Kernel<br />\
    <img src="styles/legend/DensidadKernel_2_0.png" /> 0<br />\
    <img src="styles/legend/DensidadKernel_2_1.png" /> 59<br />\
    <img src="styles/legend/DensidadKernel_2_2.png" /> 118<br />\
    <img src="styles/legend/DensidadKernel_2_3.png" /> 177<br />\
    <img src="styles/legend/DensidadKernel_2_4.png" /> 236<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DensidadKernel_2.png",
            attributions: ' ',
            projection: 'EPSG:4326',
            alwaysInRange: true,
            imageExtent: [-106.592325, 31.523655, -106.294076, 31.783907]
        })
    });
var format_ndicedeAccesibilidadaCentrosEducativos_3 = new ol.format.GeoJSON();
var features_ndicedeAccesibilidadaCentrosEducativos_3 = format_ndicedeAccesibilidadaCentrosEducativos_3.readFeatures(json_ndicedeAccesibilidadaCentrosEducativos_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ndicedeAccesibilidadaCentrosEducativos_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ndicedeAccesibilidadaCentrosEducativos_3.addFeatures(features_ndicedeAccesibilidadaCentrosEducativos_3);
var lyr_ndicedeAccesibilidadaCentrosEducativos_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ndicedeAccesibilidadaCentrosEducativos_3, 
                style: style_ndicedeAccesibilidadaCentrosEducativos_3,
                popuplayertitle: 'Índice de Accesibilidad a Centros Educativos',
                interactive: true,
    title: 'Índice de Accesibilidad a Centros Educativos<br />\
    <img src="styles/legend/ndicedeAccesibilidadaCentrosEducativos_3_0.png" /> 0 - 2.5<br />\
    <img src="styles/legend/ndicedeAccesibilidadaCentrosEducativos_3_1.png" /> 2.5 - 6.2<br />\
    <img src="styles/legend/ndicedeAccesibilidadaCentrosEducativos_3_2.png" /> 6.2 - 12.7<br />\
    <img src="styles/legend/ndicedeAccesibilidadaCentrosEducativos_3_3.png" /> 12.7 - 26.2<br />\
    <img src="styles/legend/ndicedeAccesibilidadaCentrosEducativos_3_4.png" /> 26.2 - 57.9<br />' });
var format_Transportepblico_4 = new ol.format.GeoJSON();
var features_Transportepblico_4 = format_Transportepblico_4.readFeatures(json_Transportepblico_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Transportepblico_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Transportepblico_4.addFeatures(features_Transportepblico_4);
var lyr_Transportepblico_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Transportepblico_4, 
                style: style_Transportepblico_4,
                popuplayertitle: 'Transporte público',
                interactive: true,
                title: '<img src="styles/legend/Transportepblico_4.png" /> Transporte público'
            });
var format_Siniestros_5 = new ol.format.GeoJSON();
var features_Siniestros_5 = format_Siniestros_5.readFeatures(json_Siniestros_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Siniestros_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Siniestros_5.addFeatures(features_Siniestros_5);
var lyr_Siniestros_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Siniestros_5, 
                style: style_Siniestros_5,
                popuplayertitle: 'Siniestros',
                interactive: false,
                title: '<img src="styles/legend/Siniestros_5.png" /> Siniestros'
            });
var format_Bachilleratos_6 = new ol.format.GeoJSON();
var features_Bachilleratos_6 = format_Bachilleratos_6.readFeatures(json_Bachilleratos_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Bachilleratos_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bachilleratos_6.addFeatures(features_Bachilleratos_6);
var lyr_Bachilleratos_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bachilleratos_6, 
                style: style_Bachilleratos_6,
                popuplayertitle: 'Bachilleratos',
                interactive: true,
                title: '<img src="styles/legend/Bachilleratos_6.png" /> Bachilleratos'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_ESRISatellite_1.setVisible(true);lyr_DensidadKernel_2.setVisible(true);lyr_ndicedeAccesibilidadaCentrosEducativos_3.setVisible(true);lyr_Transportepblico_4.setVisible(true);lyr_Siniestros_5.setVisible(true);lyr_Bachilleratos_6.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_ESRISatellite_1,lyr_DensidadKernel_2,lyr_ndicedeAccesibilidadaCentrosEducativos_3,lyr_Transportepblico_4,lyr_Siniestros_5,lyr_Bachilleratos_6];
lyr_ndicedeAccesibilidadaCentrosEducativos_3.set('fieldAliases', {'fid': 'fid', 'CVE_AGEB': 'CVE_AGEB', 'POBTOT': 'POBTOT', 'IACE': 'IACE', });
lyr_Transportepblico_4.set('fieldAliases', {'fid': 'fid', 'R_NOMBRE': 'Ruta', 'ID': 'ID', 'Disolve': 'Disolve', });
lyr_Siniestros_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'PUNTOS_ID': 'PUNTOS_ID', 'NOMBRE1': 'NOMBRE1', 'NOMBRE2': 'NOMBRE2', 'DicSegPub': 'DicSegPub', 'SECTOR': 'SECTOR', 'ACCI2024': 'ACCI2024', });
lyr_Bachilleratos_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'clee': 'clee', 'nom_estab': 'nom_estab', 'raz_social': 'raz_social', 'codigo_act': 'codigo_act', 'nombre_act': 'nombre_act', 'per_ocu': 'per_ocu', 'tipo_vial': 'tipo_vial', 'nom_vial': 'nom_vial', 'tipo_v_e_1': 'tipo_v_e_1', 'nom_v_e_1': 'nom_v_e_1', 'tipo_v_e_2': 'tipo_v_e_2', 'nom_v_e_2': 'nom_v_e_2', 'tipo_v_e_3': 'tipo_v_e_3', 'nom_v_e_3': 'nom_v_e_3', 'numero_ext': 'numero_ext', 'letra_ext': 'letra_ext', 'edificio': 'edificio', 'edificio_e': 'edificio_e', 'numero_int': 'numero_int', 'letra_int': 'letra_int', 'tipo_asent': 'tipo_asent', 'nomb_asent': 'nomb_asent', 'tipoCenCom': 'tipoCenCom', 'nom_CenCom': 'nom_CenCom', 'num_local': 'num_local', 'cod_postal': 'cod_postal', 'cve_ent': 'cve_ent', 'entidad': 'entidad', 'cve_mun': 'cve_mun', 'municipio': 'municipio', 'cve_loc': 'cve_loc', 'localidad': 'localidad', 'ageb': 'ageb', 'manzana': 'manzana', 'telefono': 'telefono', 'correoelec': 'correoelec', 'www': 'www', 'tipoUniEco': 'tipoUniEco', 'latitud': 'latitud', 'longitud': 'longitud', 'fecha_alta': 'fecha_alta', 'id_bach': 'id_bach', 'pers_aprox': 'pers_aprox', });
lyr_ndicedeAccesibilidadaCentrosEducativos_3.set('fieldImages', {'fid': '', 'CVE_AGEB': '', 'POBTOT': '', 'IACE': '', });
lyr_Transportepblico_4.set('fieldImages', {'fid': 'TextEdit', 'R_NOMBRE': 'TextEdit', 'ID': 'Range', 'Disolve': 'Range', });
lyr_Siniestros_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'PUNTOS_ID': 'TextEdit', 'NOMBRE1': 'TextEdit', 'NOMBRE2': 'TextEdit', 'DicSegPub': 'TextEdit', 'SECTOR': 'TextEdit', 'ACCI2024': 'TextEdit', });
lyr_Bachilleratos_6.set('fieldImages', {'fid': '', 'id': '', 'clee': '', 'nom_estab': '', 'raz_social': '', 'codigo_act': '', 'nombre_act': '', 'per_ocu': '', 'tipo_vial': '', 'nom_vial': '', 'tipo_v_e_1': '', 'nom_v_e_1': '', 'tipo_v_e_2': '', 'nom_v_e_2': '', 'tipo_v_e_3': '', 'nom_v_e_3': '', 'numero_ext': '', 'letra_ext': '', 'edificio': '', 'edificio_e': '', 'numero_int': '', 'letra_int': '', 'tipo_asent': '', 'nomb_asent': '', 'tipoCenCom': '', 'nom_CenCom': '', 'num_local': '', 'cod_postal': '', 'cve_ent': '', 'entidad': '', 'cve_mun': '', 'municipio': '', 'cve_loc': '', 'localidad': '', 'ageb': '', 'manzana': '', 'telefono': '', 'correoelec': '', 'www': '', 'tipoUniEco': '', 'latitud': '', 'longitud': '', 'fecha_alta': '', 'id_bach': '', 'pers_aprox': '', });
lyr_ndicedeAccesibilidadaCentrosEducativos_3.set('fieldLabels', {'fid': 'hidden field', 'CVE_AGEB': 'inline label - always visible', 'POBTOT': 'inline label - always visible', 'IACE': 'inline label - always visible', });
lyr_Transportepblico_4.set('fieldLabels', {'fid': 'no label', 'R_NOMBRE': 'inline label - always visible', 'ID': 'no label', 'Disolve': 'no label', });
lyr_Siniestros_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'PUNTOS_ID': 'no label', 'NOMBRE1': 'no label', 'NOMBRE2': 'no label', 'DicSegPub': 'no label', 'SECTOR': 'no label', 'ACCI2024': 'no label', });
lyr_Bachilleratos_6.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'clee': 'hidden field', 'nom_estab': 'hidden field', 'raz_social': 'inline label - always visible', 'codigo_act': 'hidden field', 'nombre_act': 'hidden field', 'per_ocu': 'inline label - always visible', 'tipo_vial': 'hidden field', 'nom_vial': 'hidden field', 'tipo_v_e_1': 'hidden field', 'nom_v_e_1': 'hidden field', 'tipo_v_e_2': 'hidden field', 'nom_v_e_2': 'hidden field', 'tipo_v_e_3': 'hidden field', 'nom_v_e_3': 'hidden field', 'numero_ext': 'hidden field', 'letra_ext': 'hidden field', 'edificio': 'hidden field', 'edificio_e': 'hidden field', 'numero_int': 'hidden field', 'letra_int': 'hidden field', 'tipo_asent': 'hidden field', 'nomb_asent': 'hidden field', 'tipoCenCom': 'hidden field', 'nom_CenCom': 'hidden field', 'num_local': 'hidden field', 'cod_postal': 'hidden field', 'cve_ent': 'hidden field', 'entidad': 'hidden field', 'cve_mun': 'hidden field', 'municipio': 'hidden field', 'cve_loc': 'hidden field', 'localidad': 'hidden field', 'ageb': 'hidden field', 'manzana': 'hidden field', 'telefono': 'hidden field', 'correoelec': 'hidden field', 'www': 'hidden field', 'tipoUniEco': 'hidden field', 'latitud': 'hidden field', 'longitud': 'hidden field', 'fecha_alta': 'hidden field', 'id_bach': 'hidden field', 'pers_aprox': 'hidden field', });
lyr_Bachilleratos_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});