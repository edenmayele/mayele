document.body.innerHTML +=
    `
     <header>
        <img class="menu" src="img/menu.png" alt="">
        <nav class="liens">
            <a href="index.html">Accueil</a>
            <a href="projets.html"> mes projets</a>
            <a href="apropos.html">A propos</a>
        </nav>
    </header>
    `

let open = false;
document.body.onload = () => {
    document.querySelector('.menu').onclick = () => {
        document.querySelector('.liens').classList.toggle('open')
        open = !open
        if (open) {
            document.querySelector('.menu').src = "img/close.png";
        } else {
            document.querySelector('.menu').src = "img/menu.png";
        }

    }
}