async function permissionsCheck() {
    if (!navigator.permissions || !navigator.permissions.query) return "unsupported"

    try {
        const status = await navigator.permissions.query({ name: 'geolocation' })
        return status.state

    } catch {
        return "unsupported"
    }
}


async function requestLocation() {
    const permissionsValue = await permissionsCheck();
    let message;

    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    }

    if (permissionsValue === "unsupported") {
        message = "Browser does not support use my location, please input location manually"
        response({ Error: message });
        return;
    }  
    else if (permissionsValue === "denied") {
        message = "User Has previously denied to use location,please enable in browser settings or input location manually"
        response({ Error: message });
        return;
    }
    //options is optional, only used here for high accuracy and timeout testing
    navigator.geolocation.getCurrentPosition(successCallback, errorCallback,options);
}

function successCallback(geoData) {
    const info = {
        Latitude: geoData.coords.latitude,
        Longitude: geoData.coords.longitude,
    };

    response(info)
}

function errorCallback(error) {
    let message;

    switch (error.code) {
        case error.PERMISSION_DENIED:
            message = "User denied use my location request,please input manually to continue.";
            break;
        case error.POSITION_UNAVAILABLE:
            message = "Location information is unavailable, please input location manually to continue.";
            break;
        case error.TIMEOUT:
            message = "use my location request timed out,please try again.";
            break;
        default:
            message = "Unknown geolocation error.";
    }

    const info = {Error: message}
    response(info)
}
function response(info) {
    fetch('/Home/Location', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(info)
    })
    .then(response => response.text())
    .then(html => {
       document.getElementById("locationResult").innerHTML = html;
     });
}

window.requestLocation = requestLocation;
