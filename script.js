
/* =====================================
   BUBU GOM3N - PORTFOLIO
   MAIN JAVASCRIPT
===================================== */


/* ===== PORTFOLIO IMAGES ===== */

const portfolioItems = [

   
    // FANARTS

    {
        title: 'Artorias',
        desc: '',
        cat: 'Fanarts',
        img: 'images-02/artorias.png'
    },

    {
        title: 'Solaire',
        desc: '',
        cat: 'Fanarts',
        img: 'images-02/solaire.png'
    },

 // ORIGINAL CHARACTERS

    {
        title: 'Original Character',
        desc: '',
        cat: 'Oc´s',
        img: 'images-02/vhall-smoke.png'
    },
     {
        title: 'Original Character',
        desc: '',
        cat: 'Oc´s',
        img: 'images-02/vhall-purple.png'
    },
     {
        title: 'Original Character',
        desc: '',
        cat: 'Oc´s',
        img: 'images-02/vhall-redesign.png'
    },
     {
        title: 'Original Character',
        desc: '',
        cat: 'Oc´s',
        img: 'images-02/outono.png'
    },
    


    // REFERENCE SHEETS

    {
        title: 'Basic Reference Sheet',
        desc: '',
        cat: 'Reference Sheet',
        img: 'images-02/reference-sheet.png'
    },

    {
        title: 'Reference Sheet 02',
        desc: '',
        cat: 'Reference Sheet',
        img: 'images-02/reference-sheet-02.png'
    },


    // SELF-SHIP / COUPLE

    {
        title: 'Lovers',
        desc: '',
        cat: 'Self-Shipp/Couple',
        img: 'images-02/your-beloved-02.jpg'
    },

    {
        title: 'Alien Couple - Base',
        desc: '',
        cat: 'Self-Shipp/Couple',
        img: 'images-02/alien-base.jpg'
    },

    {
        title: 'Photo Frame - Base',
        desc: '',
        cat: 'Self-Shipp/Couple',
        img: 'images-02/fotos-base.jpg'
    },

    {
        title: 'Eyes - Base',
        desc: '',
        cat: 'Self-Shipp/Couple',
        img: 'images-02/olhos-base.jpg'
    },

    {
        title: 'Couple Music - Base',
        desc: '',
        cat: 'Self-Shipp/Couple',
        img: 'images-02/musica-base.jpg'
    },
   {
        title: 'Your Beloved',
        desc: '',
        cat: 'Oc´s',
        img: 'images-02/your-beloved.jpg'
    },


    // ICONS

    {
        title: 'Icons 01',
        desc: '',
        cat: 'Icons',
        img: 'images-02/icon-chibi.png'
    },

    {
        title: 'Icons 02',
        desc: '',
        cat: 'Icons',
        img: 'images-02/chibi.png'
    },
     {
        title: 'Icons 03',
        desc: '',
        cat: 'YCH Icons',
        img: 'images-02/ych-icons.png'
    },


    // TRADITIONAL ART

    {
        title: 'Traditional Art 01',
        desc: '',
        cat: 'Traditional Art',
        img: 'images-02/traditional-art.jpg'
    },

];


/* ===== ELEMENTS ===== */

const gallery = document.getElementById('gallery');
const galleryFilters = document.getElementById('galleryFilters');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxCat = document.getElementById('lightboxCat');
const lightboxClose = document.getElementById('lightboxClose');

const toTop = document.getElementById('toTop');


/* ===== LIGHTBOX OPEN ===== */

function openLightbox(image, title, description = '', category = '') {

    if (!lightbox) return;

    lightboxImg.src = image;
    lightboxImg.alt = title;

    lightboxTitle.textContent = title;
    lightboxDesc.textContent = description;
    lightboxCat.textContent = category;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';

    lightboxClose.focus();

}


/* ===== LIGHTBOX CLOSE ===== */

function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';

}


if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}


if (lightbox) {

    lightbox.addEventListener('click', event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}


document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {
        closeLightbox();
    }

});


/* ===== CREATE GALLERY ===== */

function renderGallery(filter = 'all') {

    if (!gallery) return;

    const filteredItems = portfolioItems.filter(item => {

        return filter === 'all' || item.cat === filter;

    });


    gallery.innerHTML = filteredItems.map((item, index) => `

        <article class="art gallery__item"
                 tabindex="0"
                 data-index="${index}">

            <img
                src="${item.img}"
                alt="${item.title}"
                loading="lazy"
            >

            <div class="gallery-info">

                <strong>${item.title}</strong>

                <p>${item.cat}</p>

            </div>

        </article>

    `).join('');


    // Add lightbox events

    gallery.querySelectorAll('.gallery__item').forEach((card, index) => {

        const item = filteredItems[index];

        function openItem() {

            openLightbox(
                item.img,
                item.title,
                item.desc,
                item.cat
            );

        }


        card.addEventListener('click', openItem);


        card.addEventListener('keydown', event => {

            if (event.key === 'Enter' || event.key === ' ') {

                event.preventDefault();
                openItem();

            }

        });

    });

}


/* ===== CREATE FILTER BUTTONS ===== */

function createFilters() {

    if (!galleryFilters) return;

    const categories = [
        'all',
        ...new Set(portfolioItems.map(item => item.cat))
    ];


    galleryFilters.innerHTML = categories.map(category => `

        <button
            class="filter ${category === 'all' ? 'active' : ''}"
            data-filter="${category}"
            type="button"
        >

            ${category === 'all' ? 'All Works' : category}

        </button>

    `).join('');


    galleryFilters.querySelectorAll('.filter').forEach(button => {

        button.addEventListener('click', () => {

            galleryFilters.querySelectorAll('.filter')
                .forEach(filter => filter.classList.remove('active'));

            button.classList.add('active');

            renderGallery(button.dataset.filter);

        });

    });

}


/* ===== INITIALIZE GALLERY ===== */

createFilters();
renderGallery();


/* ===== COMMISSION IMAGE LIGHTBOX ===== */

document.querySelectorAll('.service img').forEach(img => {

    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');

    function openServiceImage() {

        const service = img.closest('.service');
        const title = service.querySelector('h3')?.textContent || 'Commission';

        openLightbox(
            img.src,
            title,
            '',
            'Commission Service'
        );

    }


    img.addEventListener('click', openServiceImage);


    img.addEventListener('keydown', event => {

        if (event.key === 'Enter' || event.key === ' ') {

            event.preventDefault();
            openServiceImage();

        }

    });

});


/* ===== SCROLL REVEAL ===== */

const revealElements = document.querySelectorAll(
    '.section-heading, .gallery, .info'
);

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    revealElements.forEach(element => {

        element.classList.add('reveal');
        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add('visible');
    });

}


/* ===== BACK TO TOP ===== */

if (toTop) {

    window.addEventListener('scroll', () => {

        toTop.classList.toggle(
            'show',
            window.scrollY > 400
        );

    });


    toTop.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}
/* ===== DISCORD COPY BUTTON ===== */

const discordButton = document.getElementById("discordButton");

if (discordButton) {

    const discordUser = "bubugom33n";

    discordButton.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(bubugom33n);

            discordButton.textContent = "Copied!";

            discordButton.classList.add("copied");

            setTimeout(() => {
                discordButton.textContent = `Discord: ${bubugom33n}`;
                discordButton.classList.remove("copied");
            }, 2000);

        } catch (error) {

            console.error("Erro ao copiar usuário do Discord:", error);

            discordButton.textContent = "Copied ID";

        }

    });

}