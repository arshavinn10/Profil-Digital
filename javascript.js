
    function toggleInfo() {
      let info = document.getElementById("extraInfo");
      if (info.style.display === "block") {
        info.style.display = "none";
      } else {
        info.style.display = "block";
      }
      link.setAttribute("href","https://www.instagram.com/vinkedua_10/",);

      const name = document.getElementById("Nama");
      name.innerText = "M.FAJRIANSHAH.A"

      const gambar = document.getElementById("Gambar")
      gambar.setAttribute("src","fjr.jpg")
    }
 