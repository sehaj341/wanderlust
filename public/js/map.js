  mapboxgl.accessToken=mapToken;
   const map = new mapboxgl.Map({
    container: 'map', // container ID
    center:coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom:8 // starting zoom
  });
       
const marker=new mapboxgl.Marker( {color:"red"})
    .setLngLat(coordinates)
    .setPopup(new mapboxgl.Popup({offset:30, className:"custom-popup",closeButton:false}).setHTML("<p>Exact location after booking<p>"))
    .addTo(map);
