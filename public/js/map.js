
// Run after window load to ensure mapboxgl exists
window.addEventListener("load", function () {
  //   const mapToken = mapToken;
  //   console.log("Mapbox token:", mapToken);
  mapboxgl.accessToken = mapToken;

  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: listing.geometry.coordinates, // replace with listing coordinates if available
    zoom: 9,
  });
  const marker = new mapboxgl.Marker({color:"red"})
  .setLngLat(listing.geometry.coordinates)
  .setPopup(new mapboxgl.Popup({offset: 25}).setHTML(`<h4>${listing.location}</h4><p>Exact location provided after booking</p>`))
  .addTo(map);

});

// console.log(coordinates);


