
$(document).ready(function(){
        AfiDialogs.show(document.getElementById('modal_discalmer'));
    });
/*
$.ajaxSetup({
    async: false
});
*/
var map;
var layers = [];
var layers_lots = {};
var layers_filtre = {};
var markers_zones = [];
var list_zones = Object.assign({}, window.LOCAL_ZONE_INDEX);


function initialize_map(){	
	if(map){
	map.remove();
	layers = [];
	layers_lots = {};
	layers_filtre = {};
	markers_zones = [];
	list_zones = Object.assign({}, window.LOCAL_ZONE_INDEX);
	}
	var sat = L.tileLayer('/offline-satellite/{z}/{y}/{x}.png');
	var osm = L.tileLayer("/_vendor/tile.openstreetmap.org/{z}/{x}/{y}.png", {attribution: "© OpenStreetMap contributors — capture locale"});

	var baseMaps = {
		"OpenStreetMap": osm,
		"Satellite (non capturé)": sat
	};

	var overlays =  {//add any overlays here

		};
	map = L.map('map', {
			center: [34.289970, 9.372845],
			zoom: 7,
			layers: osm
		});
	lc = L.control
	  .locate({
		strings: {
		  title: "Votre position actuelle"
		},
		returnToPrevBounds: true,
		flyTo: true,
		showPopup: true
	  })
	  .addTo(map);
	  

	L.control.layers(baseMaps,overlays, {position: 'topleft'}).addTo(map);


  var tooltipThreshold = 17;
map.on('load zoomend', function() {
//console.log(map.getZoom());
  if (map.getZoom() < tooltipThreshold) {
      $(".leaflet-tooltip").css("color","transparent")
  } else { 
      $(".leaflet-tooltip").css("color","#000")
  }
});


//////////// GET ALL ZONES
$.getJSON("apps-lots.php", function(data){
    $.each(data, function (index_zone, data_zone) {
		list_zones[data_zone.ZONE_ID] = data_zone;
	});
});
}
//initialize_map();

function EachZone(marker_zone, data_zone) {
	
		marker_zone.bindPopup("<center><strong>" + AfiSecurity.escapeHtml(data_zone["ZONE_NAME_FR"]) + "</strong></center>"
		+ '<div class="popup-zoneinfo">'
		+ '<div class="popup-zonebox pull-left">'
		+ '<span>' + AfiSecurity.escapeHtml(data_zone["nbr_lots"]) + '</span><br>Lots</div>'
		+ '<div class="popup-zonebox pull-left">'
		+ '<span>' + AfiSecurity.escapeHtml(data_zone["ZONE_PRIX"]) + '</span><sup>Dt</sup><br>A partir</div></div>'
		+ "<a class='btn_marker btn btn-sm btn-primary btn-block nopopup'"
		+ ' data-zoneid="' + AfiSecurity.escapeHtml(data_zone["ZONE_ID"]) + '"'
		+ ' data-lat="' + AfiSecurity.escapeHtml(data_zone["ZONE_LAT"])  + '"'
		+ ' data-long="' + AfiSecurity.escapeHtml(data_zone["ZONE_LONG"])  + '"'
		+ ' data-zonename="' + AfiSecurity.escapeHtml(data_zone["ZONE_NAME_FR"]) + ' [' + AfiSecurity.escapeHtml(data_zone["ZONE_ID"]) + ']"'
		+ ' data-zonegvt="' + AfiSecurity.escapeHtml(data_zone["GVT_LIB_FR"])  + '"'
		+ ' data-zoneprix="' + AfiSecurity.escapeHtml(data_zone["ZONE_PRIX"])  + '"'
		+ ' data-zonenbrlots="' + AfiSecurity.escapeHtml(data_zone["nbr_lots"])  + '"'
		+ ' data-zoneaeroport="' + AfiSecurity.escapeHtml(data_zone["ZONE_AEROPORT"])  + '"'
		+ ' data-zoneaeroportdist="' + AfiSecurity.escapeHtml(data_zone["ZONE_AEROPORT_DIST"])  + 'km"'
		+ ' data-zoneport="' + AfiSecurity.escapeHtml(data_zone["ZONE_PORT"])  + '"'
		+ ' data-zoneportdist="' + AfiSecurity.escapeHtml(data_zone["ZONE_PORT_DIST"])  + 'km"'
		+ ' data-zonegare="' + AfiSecurity.escapeHtml(data_zone["ZONE_GARE"])  + '"'
		+ ' data-zonegaredist="' + AfiSecurity.escapeHtml(data_zone["ZONE_GARE_DIST"])  + 'km"'
		+ ' data-zoneautoroute="' + AfiSecurity.escapeHtml(data_zone["ZONE_AUTOROUTE"])  + '"'
		+ ' data-zoneautoroutedist="' + AfiSecurity.escapeHtml(data_zone["ZONE_AUTOROUTE_DIST"])  + 'km"'
		+ ' data-zonegp="' + AfiSecurity.escapeHtml(data_zone["ZONE_GP"])  + '"'
		+ ' data-zonegpdist="' + AfiSecurity.escapeHtml(data_zone["ZONE_GP_DIST"])  + 'km"'
		+ ' data-zonepuissance="' + AfiSecurity.escapeHtml(data_zone["ZONE_PUISSANCE"])  + 'kva/hec"'
		+ ' data-zonedebit="' + AfiSecurity.escapeHtml(data_zone["ZONE_DEBIT"])  + 'm3/j/hec"'
		+ " href='#'>Voir plus</a>");
	
}

function show_zones(query=''){
$.getJSON("apps-lots.php?" + query, function(data){
    $.each(data, function (index_zone, data_zone) {
		//console.log(data_zone);
		var marker_zone = L.marker([data_zone["ZONE_LAT"], data_zone["ZONE_LONG"]]).addTo(map);
		markers_zones.push(marker_zone);
		EachZone(marker_zone, data_zone);
	});
	if(markers_zones.length){
	var group = L.featureGroup(markers_zones).addTo(map);
	map.fitBounds(group.getBounds());
	}
});
}

//show_zones();

$(document).on('click', '.zone_carte', function (e) {
	e.preventDefault();
	var position = new L.LatLng($(this).data('lat'), $(this).data('long'));
	//map.setView(position, 16, { animation: true, duration: 2000 });
	map.flyTo(position, 16, {
        animate: true,
        duration: 1
});
	$([document.documentElement, document.body]).animate({
		scrollTop: ($(document).find("#map").offset().top)
	}, 1000);
});

$(document).on('click', '#refresh_carte', function (e) {
	e.preventDefault();
	initialize_map();
	show_zones();
});


function onEachLot(feature, layer) {
		
		
		div_lot = '';
		
		try {
			switch(feature.properties.LOT_ETAPE) {
				case 1: // disponible
					/*
					div_lot += '<div class="apps_lot_elem" data-lotid="' + AfiSecurity.escapeHtml(feature.properties.LOT_ID) + '">'
					+ 	'<div class="apps_lot_title">Lot : ' + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) + '</div>'
					+ 	'<div class="apps_lot_superficie">' + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) + '<sup>m²</sup></div>'
					+ 	'<div class="apps_lot_prix"><span>' + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + '</span><sup>Dt/m²</sup></div>'
					+ 	'<div class="apps_lot_etape"><span class="badge bg-green">' + AfiSecurity.escapeHtml(feature.properties.LOT_LIB_ETAPE) + '</span></div>'
					+ '</div>';
					*/
					layer.bindPopup("<strong>LOT N°: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) 
							+ "<br>"
							+ '<span class="badge bg-green">' + AfiSecurity.escapeHtml(feature.properties.LOT_LIB_ETAPE) + '</span>'
							+ "<br>"
							+ "<strong>Superficie: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) +"<sup>m²</sup>"
							+ "<br>"
							+ "<strong>Prix m²: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + "<sup>Dt</sup>"
							+ "<br>"
							+ '<a class="btn btn-sm btn-primary" href="#" data-toggle="modal" data-target="#modal_' + AfiSecurity.numericId(feature.properties.LOT_ID) + '">je m\'intéresse</a>');
							/*
							+ '<div class="modal fade" id="modal_' + AfiSecurity.escapeHtml(feature.properties.LOT_ID) + '" tabindex="-1" role="dialog" aria-labelledby="ModalLabel_object">'
							+ '<div class="modal-dialog" role="document">'
							+ '	<div class="modal-content">'
							+ '	  <div class="modal-header">'
							+ '		<button type="button" class="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>'
							+ '		<h4 class="modal-title" id="ModalLabel_object">Réservation de Lot</h4>'
							+ '	  </div>'
							+ '		<div class="modal-body">'
							+ '		</div>'
							+ '  <div class="modal-footer">'
							+ '		<button type="button" class="btn btn-default" data-dismiss="modal">Fermer</button>'
							+ '		<button type="submit" name="frm_btn_submit_object" class="btn btn-primary">Ajouter</button>'
							+ '  </div>'
							+ '</div>'
							+ '</div>'
							+ '</div>');
							*/
					layer.setStyle({
								fillColor: 'green',
								color: '#000',
								weight: 2,
								opacity: 1,
								fillOpacity: 0.3
						});
					layers_filtre[layer.feature.properties.LOT_ID] = layer;
					//console.log(layers_filtre);
					break;
				case 2: // réservé
					/*
					div_lot = '<div class="apps_lot_elem" data-lotid="' + AfiSecurity.escapeHtml(feature.properties.LOT_ID) + '">'
					+ 	'<div class="apps_lot_title">Lot : ' + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) + '</div>'
					+ 	'<div class="apps_lot_superficie">' + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) + '<sup>m²</sup></div>'
					+ 	'<div class="apps_lot_prix"><span>' + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + '</span><sup>Dt/m²</sup></div>'
					+ 	'<div class="apps_lot_etape"><span class="badge bg-blue">' + AfiSecurity.escapeHtml(feature.properties.LOT_LIB_ETAPE) + '</span></div>'
					+ '</div>';
					*/
					layer.bindPopup("<strong>LOT N°: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) 
							+ "<br>"
							+ "<strong>Non disponible</strong>"
							);
					layer.setStyle({
								fillColor: 'blue',
								color: '#000',
								weight: 2,
								opacity: 1,
								fillOpacity: 0.3
						});
					break;
				case 3: // Attribué
					/*
					div_lot = '<div class="apps_lot_elem" data-lotid="' + AfiSecurity.escapeHtml(feature.properties.LOT_ID) + '">'
					+ 	'<div class="apps_lot_title">Lot : ' + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) + '</div>'
					+ 	'<div class="apps_lot_superficie">' + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) + '<sup>m²</sup></div>'
					+ 	'<div class="apps_lot_prix"><span>' + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + '</span><sup>Dt/m²</sup></div>'
					+ 	'<div class="apps_lot_etape"><span class="badge bg-red">' + AfiSecurity.escapeHtml(feature.properties.LOT_LIB_ETAPE) + '</span></div>'
					+ '</div>';
					*/
					layer.bindPopup("<strong>LOT N°: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) 
							+ "<br>"
							+ "<strong>Non disponible</strong>"
							);
					layer.setStyle({
								fillColor: 'red',
								color: '#000',
								weight: 2,
								opacity: 1,
								fillOpacity: 0.3
						});
					break;
				case 4: // Mis aux enchères
					/*
					div_lot += '<div class="apps_lot_elem" data-lotid="' + AfiSecurity.escapeHtml(feature.properties.LOT_ID) + '">'
					+ 	'<div class="apps_lot_title">Lot : ' + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) + '</div>'
					+ 	'<div class="apps_lot_superficie">' + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) + '<sup>m²</sup></div>'
					+ 	'<div class="apps_lot_prix"><span>' + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + '</span><sup>Dt/m²</sup></div>'
					+ 	'<div class="apps_lot_etape"><span class="badge bg-purple">' + AfiSecurity.escapeHtml(feature.properties.LOT_LIB_ETAPE) + '</span></div>'
					+ '</div>';
					*/
					layer.bindPopup("<strong>LOT N°: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) 
							+ "<br>"
							+ "<strong>Mis aux enchères</strong>"
							+ "<br>"
							+ "<strong>SUPERFICIE: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) +" m²"
							+ "<br>"
							+ "<strong>Prix m²: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + " Dt"
							+ "<br>"
							+ '<a class="btn btn-sm btn-primary" href="#">je m\'intéresse</a>'
							);
					layer.setStyle({
								fillColor: 'purple',
								color: '#000',
								weight: 2,
								opacity: 1,
								fillOpacity: 0.3
						});
					layers_filtre[layer.feature.properties.LOT_ID] = layer;
					//console.log(layers_filtre);
					break;
				case 5: // Non disponible
					/*
					div_lot = '<div class="apps_lot_elem" data-lotid="' + AfiSecurity.escapeHtml(feature.properties.LOT_ID) + '">'
					+ 	'<div class="apps_lot_title">Lot : ' + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) + '</div>'
					+ 	'<div class="apps_lot_superficie">' + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) + '<sup>m²</sup></div>'
					+ 	'<div class="apps_lot_prix"><span>' + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + '</span><sup>Dt/m²</sup></div>'
					+ 	'<div class="apps_lot_etape"><span class="badge bg-gray">' + AfiSecurity.escapeHtml(feature.properties.LOT_LIB_ETAPE) + '</span></div>'
					+ '</div>';
					*/
					layer.bindPopup("<strong>LOT N°: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) 
							+ "<br>"
							+ "<strong>Non disponible</strong>"
							);
					layer.setStyle({
								fillColor: 'grey',
								color: '#000',
								weight: 2,
								opacity: 1,
								fillOpacity: 0.3
						});
					break;
				default:
					/*
					div_lot = '<div class="apps_lot_elem" data-lotid="' + AfiSecurity.escapeHtml(feature.properties.LOT_ID) + '">'
					+ 	'<div class="apps_lot_title">Lot : ' + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) + '</div>'
					+ 	'<div class="apps_lot_superficie">' + AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS) + '<sup>m²</sup></div>'
					+ 	'<div class="apps_lot_prix"><span>' + AfiSecurity.escapeHtml(feature.properties.LOT_PRIX) + '</span><sup>Dt/m²</sup></div>'
					+ 	'<div class="apps_lot_etape"><span class="badge bg-default">' + AfiSecurity.escapeHtml(feature.properties.LOT_LIB_ETAPE) + '</span></div>'
					+ '</div>';
					*/
					layer.bindPopup("<strong>LOT N°: </strong> " + AfiSecurity.escapeHtml(feature.properties.LOT_NUM) 
							+ "<br>"
							+ "<strong>Non disponible</strong>"
							);
							layer.setStyle({
								fillColor: 'red',
								color: '#000',
								weight: 2,
								opacity: 1,
								fillOpacity: 0.3
						});
			}
			//console.log(feature.properties);
			if(feature.properties.LOT_ETAPE == 1){
  $("#app_modals").append('<div class="modal fade" id="modal_'+AfiSecurity.numericId(feature.properties.LOT_ID)+'" tabindex="-1"><div class="modal-dialog"><div class="modal-content"><div class="modal-header"><h4>Manifestation d’intérêt — démonstration locale</h4></div><div class="modal-body"><p>Lot '+AfiSecurity.escapeHtml(feature.properties.LOT_NUM)+' · '+AfiSecurity.escapeHtml(feature.properties.LOT_SUP_LOTIS)+' m² · '+AfiSecurity.escapeHtml(feature.properties.LOT_PRIX)+' Dt/m²</p><p>Cette copie non officielle ne transmet aucune demande ni donnée personnelle.</p></div><div class="modal-footer"><button class="btn btn-default" data-dismiss="modal">Fermer</button></div></div></div></div>');
}
//num = String(feature.properties.LOT_NUM);
		layer.bindTooltip(AfiSecurity.escapeHtml(feature.properties.LOT_NUM), {permanent:true,direction:'center',className: 'leaflet-tooltip'});	
		} catch (error) {
		  console.log(error);
		  // expected output: ReferenceError: nonExistentFunction is not defined
		  // Note - error messages will vary depending on browser
		}
	
	}
	
function addLotToMap(data, map) {
    $("#apps_boxresult").empty();
	//console.log(data);
	var layermap = L.geoJson(data, {
        onEachFeature: onEachLot
    }).addTo(map);
	//console.log(layermap.getLayers());
	$.each( layermap.getLayers(), function( key, layer ) {
		layers.push(layer);
		layers_lots[layer.feature.properties.LOT_ID] = layer;
	});
	if (layers.length > 0){
	var group2 = L.featureGroup(layers).addTo(map);
	map.fitBounds(group2.getBounds());
	}
	//console.log(Object.keys(layers_filtre).length);
	/*
	if(Object.keys(layers_filtre).length > 2){
		$("#apps_lots").prepend('<div class="apps_lot_elem">'
					+ Object.keys(layers_filtre).length + ' lots disponibles<br><button id="" class="btn btn-md btn-primary">Filtrer</button> <button id="" class="btn btn-md btn-default">Tous les lots</button></div>'
					+ '</div>');
	}
	*/
}


function show_lots(zoneid){
	
	$("#app_modals").empty();
	$.getJSON("../data/lots_kml.php?zone_id=" + zoneid, function(data){
			addLotToMap(data, map);
 if (!data.features.length) { $("#apps_lots").append('<div class="alert alert-warning">Géométries non capturées pour cette zone.</div>'); }
	});

	$("#apps_lots").fadeIn();
}

var div_zone = '';

function show_zone(zone){

div_zone = '';
div_zone = '<div class="apps_panel_name">ZONE :: ' + AfiSecurity.escapeHtml(zone.data('zonegvt')) + ' :: ' + AfiSecurity.escapeHtml(zone.data('zonename'))  + '</div>'
				+ '<div class="apps_panel_content">'
				+ '<div class="apps_panel_header">'
				+ '<div class="apps_pan">'
				+ '<div class="apps_pan_icon" id="zonenbrlots"><span>' + AfiSecurity.escapeHtml(zone.data('zonenbrlots')) + '</span></div>'
				+ '<div class="apps_pan_description">Lots</div>'
				+ '</div>'
				+ '<div class="apps_pan">'
				+ '<div class="apps_pan_icon"><span>' + AfiSecurity.escapeHtml(zone.data('zoneprix')) + '</span><sup>Dt/m²</sup></div>'
				+ '<div class="apps_pan_description">A partir de</div>'
				+ '</div>';
				

				

	div_zone = div_zone + '</div>'
				+ '</div>';
	console.log(div_zone);
	$("#apps_panels").append(div_zone);
	$("#apps_panels").fadeIn();
	
	$.getJSON("../data/zone-commodites.php?zone_id=" + encodeURIComponent(zone.data('zoneid')), function(data){
			if (!data.length) { $(".apps_panel_header").append('<div class="alert alert-warning">Commodités détaillées non capturées.</div>'); }
 $.each(data, function(index_com, data_com) {
				//console.log(data_com);
				$(".apps_panel_header").append('<div class="apps_pan">'
			+ '<div class="apps_pan_icon"><img src="' + AfiSecurity.localImage(data_com.COM_IMAGE) + '"></div>'
			+ '<div class="apps_pan_description">' + AfiSecurity.escapeHtml(data_com.LIB_FR) + '<br>' + AfiSecurity.escapeHtml(data_com.VALUE) + '</div>'
			+ '</div>');
			});
	});
}

function zoom_zone(zone){

	var marker_zone = L.marker([zone.data("lat"), zone.data("long")]).addTo(map);
	var position = new L.LatLng(zone.data("lat"), zone.data("long"));
	
	map.flyTo(position, 16, {
        animate: true,
        duration: 1
	});
	
	
	setTimeout(function(){
		$("#map").addClass("slideup");
		setTimeout(function(){ map.invalidateSize()}, 400);
		show_lots(zone.data("zoneid"));
		show_zone(zone);
	},
	900
	);
}

$(document).on('click', '.apps_lot_elem', function (e) {
	//console.log($(this).data('lot'));
	e.preventDefault();
	var current_layer = layers_lots[$(this).data('lotid')];
	if (!current_layer) { $("#local-notice").text("COPIE LOCALE · Géométrie de ce lot non capturée"); return; }
 current_layer.openPopup();
	map.setView(current_layer.getBounds().getCenter(), 18, { animation: true, duration: 2000 });

});

/*
$("body").on('click', '.btn_marker', function (e) {
	console.log($(this).data('lotid'));
	e.preventDefault();
	var current_layer = layers_lots[$(this).data('lotid')];
	if (!current_layer) { $("#local-notice").text("COPIE LOCALE · Géométrie de ce lot non capturée"); return; }
 current_layer.openPopup();
	map.setView(current_layer.getBounds().getCenter(), 18, { animation: true, duration: 2000 });
});
*/
		
function show_filter_lots(){
	
	var zones_unique = {};
	$.getJSON("../data/lots.php", function(data){
		$("#apps_filter_lots").empty();
		var div_lots = '';
		var div_zones = '';
		var count_zones = 0;
		var count_lots = 0;
		$.each(data, function(index_lot, lot) {
			div_lots +=	'<a class="btn_marker btn btn-default btn-block apps_result_elem"'
											+ ' data-zoneid="' + AfiSecurity.escapeHtml(lot.ZONE_ID) + '"'
											+ ' data-lat="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_LAT)  + '"'
											+ ' data-long="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_LONG)  + '"'
											+ ' data-zonename="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_NAME_FR)  + ' [' + AfiSecurity.escapeHtml(lot.ZONE_ID) + ']"'
											+ ' data-zonegvt="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].GVT_LIB_FR)  + '"'
											+ ' data-zoneprix="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PRIX)  + '"'
											+ ' data-zonenbrlots="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].nbr_lots)  + '"'
											+ ' data-zoneaeroport="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AEROPORT)  + '"'
											+ ' data-zoneaeroportdist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AEROPORT_DIST)  + 'km"'
											+ ' data-zoneport="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PORT)  + '"'
											+ ' data-zoneportdist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PORT_DIST)  + 'km"'
											+ ' data-zonegare="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GARE) + '"'
											+ ' data-zonegaredist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GARE_DIST) + 'km"'
											+ ' data-zoneautoroute="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AUTOROUTE) + '"'
											+ ' data-zoneautoroutedist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AUTOROUTE_DIST) + 'km"'
											+ ' data-zonegp="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GP) + '"'
											+ ' data-zonegpdist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GP_DIST) + 'km"'
											+ ' data-zonepuissance="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PUISSANCE) + 'kva/hec"'
											+ ' data-zonedebit="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_DEBIT) + 'm3/j/hec"'
											+ ' data-lotsup="' + AfiSecurity.escapeHtml(lot.LOT_SUP_LOTIS) + '"'
											+ ' data-lotnum="' + AfiSecurity.escapeHtml(lot.LOT_NUM) + '"'
											+ ' data-lotetape="' + AfiSecurity.escapeHtml(lot.LOT_ETAPE) + '"'
											+ ' data-lotid="' + AfiSecurity.escapeHtml(lot.LOT_ID) + '">'
											+ '<div class="row">'
											+ '<div class="col-xs-6 text-left"><b>' + AfiSecurity.escapeHtml(lot.GVT_LIB_FR) + '</b><br><small><small>' + AfiSecurity.escapeHtml(lot.ZONE_NAME_FR) + ' [' + AfiSecurity.escapeHtml(lot.ZONE_ID) + '], Lot N°:' + AfiSecurity.escapeHtml(lot.LOT_NUM) + '</small></small></div>'
											+ '<div class="col-xs-6">'
											+ '<span class="pull-right text-right"><b>' + AfiSecurity.escapeHtml(lot.ZONE_PRIX) + '</b> <small><sup>Dt/m2</sup></small>'
											+ '<br>'
											+ '<b>' + AfiSecurity.escapeHtml(lot.LOT_SUP_LOTIS) + '</b> <small><sup>m2</sup></small>'
											+ '</span>'
											+ '</div>'
											+ '</div>'
											+ '</a>';
			count_lots+=1;
			if (!zones_unique[lot.ZONE_ID]){
				zones_unique[lot.ZONE_ID] = lot.ZONE_ID;
				div_zones +=	'<a class="btn_marker_zone btn btn-default btn-block apps_result_elem nopopup"'
											+ ' data-zoneid="' + AfiSecurity.escapeHtml(lot.ZONE_ID) + '"'
											+ ' data-lat="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_LAT)  + '"'
											+ ' data-long="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_LONG)  + '"'
											+ ' data-zonename="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_NAME_FR)  + ' [' + AfiSecurity.escapeHtml(lot.ZONE_ID) + ']"'
											+ ' data-zonegvt="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].GVT_LIB_FR)  + '"'
											+ ' data-zoneprix="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PRIX)  + '"'
											+ ' data-zonenbrlots="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].nbr_lots)  + '"'
											+ ' data-zoneaeroport="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AEROPORT)  + '"'
											+ ' data-zoneaeroportdist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AEROPORT_DIST)  + 'km"'
											+ ' data-zoneport="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PORT)  + '"'
											+ ' data-zoneportdist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PORT_DIST)  + 'km"'
											+ ' data-zonegare="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GARE) + '"'
											+ ' data-zonegaredist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GARE_DIST) + 'km"'
											+ ' data-zoneautoroute="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AUTOROUTE) + '"'
											+ ' data-zoneautoroutedist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_AUTOROUTE_DIST) + 'km"'
											+ ' data-zonegp="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GP) + '"'
											+ ' data-zonegpdist="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_GP_DIST) + 'km"'
											+ ' data-zonepuissance="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_PUISSANCE) + 'kva/hec"'
											+ ' data-zonedebit="' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].ZONE_DEBIT) + 'm3/j/hec">'
											+ '<div class="row">'
											+ '<div class="col-xs-6 text-left"><b>' + AfiSecurity.escapeHtml(lot.GVT_LIB_FR) + '</b><br><small>' + AfiSecurity.escapeHtml(lot.ZONE_NAME_FR) + ' [' + AfiSecurity.escapeHtml(lot.ZONE_ID) + ']</small></div>'
											+ '<div class="col-xs-6">'
											+ '<span class="pull-right text-right"><b><span class="zone_lots_count">' + AfiSecurity.escapeHtml(list_zones[lot.ZONE_ID].nbr_lots) + '</span></b>'
											+ '<br>'
											+ '<small>Lots disponibles</small>'
											+ '</span>'
											+ '</div>'
											+ '</div>'
											+ '</a>';
				count_zones+=1;
			} 
		});
		
		apps_filter_html =	'<div class="nav-tabs-custom">'
										+ '	<ul class="nav nav-tabs">'
										+ '	  <li class="active"><a href="#tab_lots" data-toggle="tab"><span id="count_lots">' +  count_lots + '</span> Lots</a></li>'
										+ '	  <li><a href="#tab_zones" data-toggle="tab"><span id="count_zones">' +  count_zones + '</span> Zones</a></li>'
										+ '	</ul>'
										+ '	<div class="tab-content">'
										+ '	  <div class="tab-pane active" id="tab_lots">'
										+ div_lots
										+ '</div>'
										+ '<div class="tab-pane" id="tab_zones">'
										+ div_zones
										+ '</div>'
										+ '</div>'
										+ '</div>';
		$("#apps_filter_lots").append(apps_filter_html);
		$("#apps_filter_result").html("Résultat de recherche: <b>" + count_lots + "</b> lots disponibles");
			
	});
	
	
}

function trigger_filter(action){
	if (action == "filter_hide"){
		$("#apps_BtnFilter").show();
		$("#apps_BtnCancelFilter").hide();
	} else {
		$("#apps_BtnFilter").hide();
		$("#apps_BtnCancelFilter").show();	 
	}
}

function initialize_app(){
		$("#apps_SearchInput").val("");
		$("#apps_boxresult").empty();
		$("#apps_SearchResults").slideUp("fast");
		trigger_filter("filter_hide");
		$("#apps_lots").empty();
		$("#apps_lots").hide();
		$("#apps_panels").empty();
		$("#apps_panels").hide();
		$("#app_modals").empty();
		range_superficie.reset();
		range_prix.reset();
		$("#map").removeClass("slideup");
		setTimeout(function(){ map.invalidateSize()}, 400);
		initialize_map();
		show_zones();
		show_filter_lots();
}


function update_filter_lots(){
	 
	array_prix = $("#range-prix").val().split(";");
	array_sup = $("#range-superficie").val().split(";");
	terms = $("#apps_SearchInput").val().trim().toLowerCase();
	var count_lots = 0;
	var count_zones = 0;
	var div_lot = "";
	var this_zone = "";
	var list_zones_hide = {};
	var list_zones_show = {};
	$(".btn_marker", "#apps_filter_lots").each(function() {
		if (
		($(this).data("zoneprix") < array_prix[0]) 
		|| ($(this).data("zoneprix") > array_prix[1])
		|| ($(this).data("lotsup") < array_sup[0]) 
		|| ($(this).data("lotsup") > array_sup[1])
		|| (!($(this).text().toLowerCase().includes(terms)) && (terms.length >= 2))
		){
			$(this).hide("fast");
		} else {
			$(this).show("fast");
			if(list_zones_show[$(this).data("zoneid")]){
				list_zones_show[$(this).data("zoneid")] += 1;
			} else {
				list_zones_show[$(this).data("zoneid")] = 1;
			}

			this_zone = $(this);
			count_lots += 1;
			div_lot += '<div class="apps_lot_elem" data-lotid="' + AfiSecurity.escapeHtml($(this).data("lotid")) + '">'
				+ 	'<div class="apps_lot_title"><center>Lot : ' + AfiSecurity.escapeHtml($(this).data("lotnum")) + '</center></div>'
				+	'<div class="row">'
				+	'<div class="col-xs-6">'
				+ 	'<div class="apps_lot_superficie">' + AfiSecurity.escapeHtml($(this).data("lotsup")) + '<sup>m²</sup></div>'
				+	'</div>'
				+	'<div class="col-xs-6">'
				+ 	'<div class="apps_lot_prix"><span>' + AfiSecurity.escapeHtml($(this).data("zoneprix")) + '</span><sup>Dt/m²</sup></div>'
				+	'</div>'
				+	'</div>'
				+	'<a href="#" class="btn btn-sm btn-primary btn-block">je m\'intéresse</a>'
				+ '</div>';
		}
	});
	
	
	$(".btn_marker_zone", "#apps_filter_lots").each(function() {
		if (list_zones_show[$(this).data("zoneid")]){
			$(this).show("fast");
			$(".zone_lots_count", $(this)).text(list_zones_show[$(this).data("zoneid")]);
			count_zones += 1;
		} else {
			$(this).hide("fast");
		}
	});
		
	$("#apps_lots").append(div_lot);
	$("#count_lots").text(count_lots);
	$("#count_zones").text(count_zones);
	//console.log(this_zone.data("zoneid"));
	
	if(count_lots>0){
		$("#apps_lots").prepend('<div class="apps_lot_elem_filter">'
					+ '<div class="apps_lot_elem_filter_t">'
					+ count_lots + ' lots filtrés sur (' + AfiSecurity.escapeHtml(list_zones[this_zone.data("zoneid")].nbr_lots) + ')'
					+ '</div>'
					+ '<button id="apps_BtnFilter_slider" class="btn btn-md btn-primary">Filtrer</button>'
					//+ '<button id="apps_BtnCancel_filter_slider" class="btn btn-md btn-default">Tous les lots</button></div>'
					+ '</div>');
	} else {
		$("#apps_lots").empty();
	}
	
	
	
	
	
	
	if(count_lots > 1){
		$("#apps_filter_result").html("Résultat de recherche: <b>" + count_lots + "</b> lots disponibles");
	} else if(count_lots == 1) {
		$("#apps_filter_result").html("Résultat de recherche: <b>" + count_lots + "</b> lot disponible");
	} else {
		$("#apps_filter_result").html("Pas de lots disponibles selon vos critères de recheche");
	}
	
	
	

	
}



  $(function () {

initialize_app();

	$("#apps_BtnCancel , #btn_explore").on("click", function(event) {
		event.preventDefault();
		initialize_app();
	});
	
	
	
	/*
	$("#apps_BtnFilter, #btn_lots").click(function(){
		$("#apps_box_filter").show("fast");
	});
	*/
	$("#apps_cancel_filter").click(function(){
		$("#apps_box_filter").hide("fast");
		//console.log("FOCUSED");
	});
	
	
	
	$("#apps_SearchInput").focus(function(){
		$("#apps_SearchResults").slideDown("fast");
		trigger_filter("filter_show");
	});
	
	$("#apps_BtnFilter, #btn_lots").click(function(){
		$("#apps_SearchResults").slideDown("fast");
		trigger_filter("filter_show");
		$("#apps_SearchInput").focus();
	});
	
	$("#apps_BtnCancelFilter").click(function(){
		$("#apps_SearchResults").slideUp("fast");
		trigger_filter("filter_hide");
	});

	$("#apps_SearchInput").on("keyup", function(event) {
		if (
                (event.which && event.which == 39) || (event.keyCode && event.keyCode == 39) 	// right
                || (event.which && event.which == 37) || (event.keyCode && event.keyCode == 37) // left
				|| (event.which && event.which == 40) || (event.keyCode && event.keyCode == 40) // down
				|| (event.which && event.which == 38) || (event.keyCode && event.keyCode == 38) // up 
				|| (event.which && event.which == 37) || (event.keyCode && event.keyCode == 37)
			)
            {
				return;
            } else {
				
				var ajaxsearchitem = $(this).val().trim();
				if (ajaxsearchitem == '' || ajaxsearchitem.length <= 2) {
					//$("#apps_boxresult").empty();
					return;
				}
				
				//$("#apps_boxresult").empty();
				$("body").addClass("loading");
				setTimeout(function(){
                        update_filter_lots();
						$("body").removeClass("loading");
                    }, 300);
			}
	});
	
		
		$("body").on('click', '.btn_marker, .btn_marker_zone', function (e) {
		e.preventDefault();
		//console.log("OK");
		$("#apps_SearchResults").slideUp("fast");
		trigger_filter("filter_hide");
		$("#apps_SearchInput").val($(this).data("zonename"));
		$("body").addClass("loading");
		setTimeout(function(){
				update_filter_lots();
				$("body").removeClass("loading");
			}, 300);
		$("#apps_lots").empty();
		$("#apps_lots").hide();
		$("#apps_panels").empty();
		$("#apps_panels").hide();
		$("#apps_box_filter").hide();
		
		$("#map").removeClass("slideup");
		setTimeout(function(){ map.invalidateSize()}, 400);
		initialize_map();
		zoom_zone($(this));
		//console.log($(this).attr("class"));
        if (!$(this).attr("class").includes("nopopup")){
		this_id = $(this);
			setTimeout(function(){
				//console.log(this_id.data('lotid'));
				//console.log(layers_lots);
				var current_layer = layers_lots[this_id.data('lotid')];
				//console.log(current_layer);
				if (!current_layer) { $("#local-notice").text("COPIE LOCALE · Géométrie de ce lot non capturée"); return; }
 current_layer.openPopup();
				map.setView(current_layer.getBounds().getCenter(), 18, { animation: true, duration: 2000 });
			}, 1500);
		}
		});
		
		
		
		
		$("body").on('click', '#apps_BtnFilter_slider', function (e) {
			e.preventDefault();
			$("#apps_SearchResults").slideDown("fast");
			trigger_filter("filter_show");
			$("#apps_SearchInput").focus();
		});
	
		$("#apps_btn_filtre_go").click(function(e){
			
			e.preventDefault();
			
			$("#apps_SearchResults").slideUp("fast");
			trigger_filter("filter_hide");
			$("#apps_lots").empty();
			$("#apps_lots").hide();
			$("#apps_panels").empty();
			$("#apps_panels").hide();
			$("#map").removeClass("slideup");
			$("#apps_box_filter").hide("fast");
			setTimeout(function(){ map.invalidateSize()}, 400);
			initialize_map();
			show_zones("q_prix=" + $("#range_prix").val() + "&q_superficie=" + $("#range_superficie").val() );

		});
		
		

	
	
});
$("#range-superficie").ionRangeSlider({
        skin: "round",
		type: "double",
        min: 0,
        max: 50000,
		grid: true,
		step: 1000,
		onFinish: function (data) {
            $("body").addClass("loading");
		setTimeout(function(){
				update_filter_lots();
				$("body").removeClass("loading");
			}, 300);
        }
    });
var range_superficie = 	$("#range-superficie").data("ionRangeSlider");
$("#range-prix").ionRangeSlider({
        skin: "round",
		type: "double",
        min: 0,
        max: 200,
		grid: true,
		step: 10,
		onFinish: function (data) {
            $("body").addClass("loading");
		setTimeout(function(){
				update_filter_lots();
				$("body").removeClass("loading");
			}, 300);
        }
    });
var range_prix = 	$("#range-prix").data("ionRangeSlider");

$(document).on({
    ajaxStart: function(){
        $("body").addClass("loading"); 
    },
    ajaxStop: function(){ 
        $("body").removeClass("loading"); 
    }  
});


