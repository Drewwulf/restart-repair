let closeW = document.getElementById("secClose");
function funcCloseWindow() {
    closeW.classList.add("animete2");
    setTimeout(()=>{ closeW.style.display = "none";
                   document.body.style.overflow = "auto"
                   },200)
   
}

function opnWindow() {
    document.getElementById("secClose").style.display = "flex";
    closeW.classList.remove("animete2");
    closeW.classList.add("animete1");
    document.body.style.overflow = "hidden"
}
function openTelegram() {
  window.location.href = "https://t.me/vlad7198";
}