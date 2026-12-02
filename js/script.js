const tasks = {
    1: '<img src="image/joulupukki.jpg" alt="joulupukki" width="500"><br>🎅 Ho ho ho! Joulukuu on täällä! Laita joulumusiikki soimaan 🎁❄️',
    2: '<img src="image/joulu.jpg" alt="joulu" width="500"><br>Kerro yksi hauska joulumuisto!🎅',
    3: '<img src="image/joulumeme.jpg" alt="joulumeme" width="500"><br>Kun luulet että joululoma alkaa huomenna mutta opettaja antaa vielä yhden projektin 😂',
    4: 'Syö pipari 🍪',
    5: '<img src="image/depressed.png" alt="Musta kissa joulutunnelmissa" width="500"><br>Kun opettaja sanoo, että joululomaan on vielä kolme viikkoa.',
    6:  `<img src="https://upload.wikimedia.org/wikipedia/commons/f/f0/Suomineito_%281906%29.jpg?utm_source=fi.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled" alt="neito" width="200"><br>
    Suomi juhlii tänä vuonna 109 vuotta itsenäisyyttä!
        <br><br>Nauti juhlahumusta kera Linnan boolin sekä kerää ikonisimmat hetket Itsenäisyyspäivän Bingoon.
        <br><br> Hyvää itsenäisyyspäivää!`,
    7: '<img src="image/kakku.jpg" alt="kakku" width="500"><br>🎉 Rey ja Amritin syntymäpäivä! Paljon onnea! 🎂',
    8: '<img src="image/jouluruoka.jpg" alt="jouluruoka" width="500"><br>Keksi oma jouluruoka! Kerro sen nimi ja ainekset 🍽️',
    9: '<img src="image/enkeli.jpg" alt="enkeli" width="500"><br>❄️ Haaste! Mene ulos ja tee yksi lumienkeli tai hyppää kolme kertaa hankeen! 😆',
    10: '<img src="image/nobel.jpg" alt="nobel" width="500"><br>Nobelin päivä. 10.12. on Alfred Nobelin kuolinpäivä, jolloin jaetaan vuoden Nobel-palkinnot.',
    11: '<img src="image/excited.png" alt="Innostunut kissa joulutunnelmissa" width="500"><br>En odota joulua yhtään.<br><strong>Minä 1. joulukuuta klo 00.01</strong>',
    12:  '12 yötä jouluun; Nyt on erinomainen aika rakentaa oma piparkakkutalo, joka kestää jouluun saakka!'+
        '<br><br>Ohjeet helppoon piparkakkutaloon löydät '+
        '<a href= "https://www.valio.fi/reseptit/piparkakkutalo/">täältä</a>.'+
        ' Lähes 100 vuotiaan ohjeen prinsessojen piparkakkutaikinaan löydät <a href="linkit/Piparitaikina.html"> täältä</a>! ',
    13: '<img src="image/homealone.jpg" alt="homealone" width="500"><br>🎬 Jouluelokuvahaaste: valitse jouluelokuva, tee herkkuja ja vietä rento leffailta!',
    14: '<img src="image/joulukirje.jpg" alt="joulukirje" width="500"><br>Kirjoita käsin  kirje tai joulutervehdys jollekulle 💌',
    15: '<img src="image/rovaniemi.jpg" alt="rovaniemi" width="500"><br>🎄 Tiesitkö? Suomessa joulupukin virallinen kotipaikka on Rovaniemi, ja siellä käy joka vuosi tuhansia vierailijoita ympäri maailmaa!',
    16: 'Pulma: 4 × 4?<br><input type="text" id="pulmaVastaus"><button onclick="tarkistaPulma()">Tarkista</button><div id="pulmaTulos"></div>',
    17: 'Venytä vartaloasi rauhallisesti 2 minuuttia 🧘',
    18: '<img src="https://64.media.tumblr.com/f3c4d973a08daf1ba14bfe9ec84f3c17/15566fa78b54b2dc-b7/s540x810/a7b14afcbdc0e755dfd77414ec4b0e9241561494.gif" alt="grinch" width="500">' +'<br>60 years of an iconic hater' +
        '<br>Tiesitkö että Dr. Seussin kirjaan perustuva elokuva sai ensi-iltansa 18.12.1966?' +
        '<br><br>Nyt tiedät.' + '<br><br>Juhli siis Grinchin syntymäpäivää!' + '<br> Pukeudu vihreään, kaiva tonttulakki korville ja katso vuoden 1966 klassikko "How the Grinch Stole Christmas!" ',
    19: '<img src="image/piparkakku.jpg" alt="piparkakku" width="500"><br>🍪 Leivo jotain hyvää!',
    20: '<img src="image/unelmat.jpg" alt="unelmat" width="500"><br>Kirjoita 3 unelmaa tai tavoitetta vuodelle 2027 ✨',
    21: '<img src="image/poro.jpg" alt="poro" width="500"><br>🦌 Tiesitkö? Joulupukin porojen nimet ovat Rudolf, Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner ja Blitzen!',
    22: '<img src="image/Talvipaivanseisaus.jpg" alt="Talvipaivanseisaus" width="500"><br>Talvipäivänseisaus on pohjoisella pallonpuoliskolla vuoden pimein päivä. Eli vuoden lyhin päivä ja pisin yö.',
    23: '<div class="eve-preview"><span class="eve-sleigh" aria-hidden="true">🎅🛷🦌</span><span class="eve-gift" aria-hidden="true">🎁</span><span class="eve-text">Huomenna! Älä kurki vielä 😏</span></div>',
    24:  `<style>
    canvas#snow {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
    }
  </style>
  <canvas id="snow"></canvas>
  <h1>Hyvää ja iloista Joulua!</h1>
         <audio id="musiikki" loop>
            <source src="Walking-in-the-Air.mp3">
         </audio>`
    };

const doors = document.querySelectorAll(".door");
const message = document.getElementById("message");
const today = new Date();
const currentMonth = today.getMonth();
const currentDay = today.getDate();

doors.forEach((door) => {
    door.addEventListener("click", () => {
        if (door.classList.contains("open")) {
            return;
        }
        const doorNumber = parseInt(door.textContent.trim(), 10);
        if (currentMonth !==11) {
           door.classList.add("open");
            message.innerHTML = tasks[doorNumber] || "";
        door.innerHTML = "🎁";
        } else if (currentMonth === 11 && currentDay === doorNumber) {
        door.classList.add("open");
        message.innerHTML = tasks[doorNumber] || "";
        door.innerHTML = "🎁";
      
        } else {
            message.innerHTML = "Hiljaa hyvä tulee. Luukku " + doorNumber + " avautuu kyllä.. " + doorNumber + " joulukuuta!";
        }
    });
});
document.addEventListener('click', function() {
    const canvas = document.getElementById("snow");
    if (canvas && !canvas.dataset.running) {
        canvas.dataset.running = "true";

        const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const flakes = Array.from({ length: 120 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: i < 5 ? -Math.random() * 10: -Math.random() * canvas.height,
      r: Math.random() * 3 + 1.5,
      speedY: Math.random() * 1.5 + 0.5,
      driftX: Math.random() * 0.8 - 0.4
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.beginPath();

      for (const f of flakes) {
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

        f.y += f.speedY;
        f.x += f.driftX;

        if (f.y > canvas.height) {
          f.y = -5;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width) f.x = 0;
        if (f.x < 0) f.x = canvas.width;
      }

      ctx.fill();
      requestAnimationFrame(draw);
    }
    draw();
    document.getElementById('musiikki').play();
    }
});
function tarkistaPulma() {
  let vastaus = Number(document.getElementById("pulmaVastaus").value);
  let teksti = "";

  if (vastaus === 16) {
    teksti = "Oikea vastaus!";
  } else {
    teksti = "Väärä vastaus, kokeile uudestaan!";
  }

  document.getElementById("pulmaTulos").textContent = teksti;
}
