"use strict";

window.onload = function() {
    var params = new URLSearchParams(window.location.search);
    var imgSrc = params.get("src");

    if (imgSrc) {
        document.getElementById("zoomedImg").src = imgSrc;
    }

    document.getElementById("addToFav").addEventListener("click", function() {
        window.opener.addToFavorites(imgSrc);
        window.close();
    });
};
