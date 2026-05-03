let map;//ruhet objekti hartes google maps
const message = document.getElementById("message");//behet shfaqja mesazheve ndryshuara

//vendosja thesarit,pikat sekrete bazuar ne koord tiranes
const secretLat = 41.3275 + (Math.random() - 0.5) * 0.05;
const secretLng = 19.8187 + (Math.random() - 0.5) * 0.05;

console.log("Sekret:", secretLat, secretLng);


function initMap() {//inicializ hartes
    map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 41.3275, lng: 19.8187 },
        zoom: 13
    });

   //klikimi n harte,merr koord klikimit,llogarit dist dhe drejtimin
    map.addListener("click", function(e) {
        const clickLat = e.latLng.lat();
        const clickLng = e.latLng.lng();

        const distance = getDistance(clickLat, clickLng, secretLat, secretLng);
        const direction = getDirection(clickLat, clickLng, secretLat, secretLng);

        if (distance < 0.2) {
            message.textContent = " E gjete thesarin!";
            
            new google.maps.Marker({
                position: { lat: secretLat, lng: secretLng },
                map: map
            });

        } else if (distance < 1) {
            message.textContent = "Afer! (" + direction + ")";
        } else {
            message.textContent = "Shume larg! (" + direction + ")";
        }
    });
}


function getDistance(lat1, lng1, lat2, lng2) {
    const R = 6371;//rrezja Tokes ne km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
//formula haversine per llog dista
    const a =
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI/180) *
        Math.cos(lat2 * Math.PI/180) *
        Math.sin(dLng/2) * Math.sin(dLng/2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));//llog harkun mes  pikave

    return R * c;
}


function getDirection(clickLat, clickLng, targetLat, targetLng) {
    let vertical = clickLat < targetLat ? "veri" : "jug";
    let horizontal = clickLng < targetLng ? "lindje" : "perendim";

    return vertical + "-" + horizontal;
}
