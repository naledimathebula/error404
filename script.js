const plane = document.querySelector(".plane");

let x = -300;

function animate(){

    x += 2;

    if(x > window.innerWidth + 300){

        x = -300;

    }

    plane.style.left = x + "px";

    requestAnimationFrame(animate);

}

animate();