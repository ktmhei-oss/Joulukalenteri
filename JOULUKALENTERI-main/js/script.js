const tasks = {
    1: '<img src="image/joulupukki.jpg" alt="joulupukki" width="500"><br>🎅 Ho ho ho! Joulukuu on täällä! Laita joulumusiikki soimaan 🎁❄️',
    2: 'Hymyile kolmelle ihmiselle 😊',
    3: '<img src="image/joulumeme.jpg" alt="joulumeme" width="500"><br>Kun luulet että joululoma alkaa huomenna mutta opettaja antaa vielä yhden projektin 😂',
    4: 'Syö pipari 🍪',
    5: 'Käy kävelyllä 🚶',
    6: 'Juo enemmän vettä 💧',
    7: '<img src="image/kakku.jpg" alt="kakku" width="500"><br>🎉 Rey ja Amritin syntymäpäivä! Paljon onnea! 🎂',
    8: 'Auta jotakuta 🤝',
    9: '<img src="image/enkeli.jpg" alt="enkeli" width="500"><br>❄️ Haaste! Mene ulos ja tee yksi lumienkeli tai hyppää kolme kertaa hankeen! 😆',
    10: '<img src="image/nobel.jpg" alt="nobel" width="500"><br>Nobelin päivä. 10.12. on Alfred Nobelin kuolinpäivä, jolloin jaetaan vuoden Nobel-palkinnot.',
    11: 'Lue kirjaa 10 minuuttia 📚',
    12: 'Pidä pieni tauko ☕',
    13: '<img src="image/homealone.jpg" alt="homealone" width="500"><br>🎬 Jouluelokuvahaaste: valitse jouluelokuva, tee herkkuja ja vietä rento leffailta!',
    14: 'Kerro vitsi 😄',
    15: '<img src="image/rovaniemi.jpg" alt="rovaniemi" width="500"><br>🎄 Tiesitkö? Suomessa joulupukin virallinen kotipaikka on Rovaniemi, ja siellä käy joka vuosi tuhansia vierailijoita ympäri maailmaa!',
    16: 'Pulma: 4 × 4?<br><input type="text" id="pulmaVastaus"><button onclick="tarkistaPulma()">Tarkista</button><div id="pulmaTulos"></div>',
    17: 'Katso jouluvaloja ✨',
    18: '<h1>60 years of an iconic hater</h1>
    <img src="https://64.media.tumblr.com/f3c4d973a08daf1ba14bfe9ec84f3c17/15566fa78b54b2dc-b7/s540x810/a7b14afcbdc0e755dfd77414ec4b0e9241561494.gifv">
    <p>
        Tiesitkö että Dr. Seussin kirjaan perustuva elokuva sai ensi-iltansa 18.12.1966? 
        <br><br>Nyt tiedät.
        <br><br>Juhli siis Grinchin syntymäpäivää! 
        <br> Pukeudu vihreään, kaiva tonttulakki korville ja katso vuoden 1966 klassikko "How the Grinch Stole Christmas!" 
    </p>',
    19: '<img src="image/piparkakku.jpg" alt="piparkakku" width="500"><br>🍪 Leivo jotain hyvää!',
    20: 'Käy ulkona 🌳',
    21: '<img src="image/poro.jpg" alt="poro" width="500"><br>🦌 Tiesitkö? Joulupukin porojen nimet ovat Rudolf, Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner ja Blitzen!',
    22: '<img src="image/Talvipaivanseisaus.jpg" alt="Talvipaivanseisaus" width="500"><br>Talvipäivänseisaus on pohjoisella pallonpuoliskolla vuoden pimein päivä. Eli vuoden lyhin päivä ja pisin yö.',
    23: 'Kerro läheiselle että välität ❤️',
    24: 'Hyvää joulua! 🎅🎄'
};

const doors = document.querySelectorAll(".door");
const message = document.getElementById("message");

doors.forEach((door) => {
    door.addEventListener("click", () => {
        const number = door.textContent.trim();

        door.classList.add("open");
        message.innerHTML = tasks[number];

        door.innerHTML = "🎁";
    });
});
