const galleryData = [
    {
        id: 1,
        title: "Mountain Serenity",
        description: "Majestic peaks bathed in golden sunlight",
        category: "nature",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Majestic%20snow%20capped%20mountain%20range%20with%20golden%20sunlight%20at%20sunrise%20landscape%20photography&image_size=landscape_4_3"
    },
    {
        id: 2,
        title: "Urban Nights",
        description: "City lights painting the night sky",
        category: "city",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Vibrant%20city%20skyline%20at%20night%20with%20colorful%20neon%20lights%20and%20reflections%20urban%20photography&image_size=landscape_4_3"
    },
    {
        id: 3,
        title: "Wild Safari",
        description: "Majestic lion in its natural habitat",
        category: "animals",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Majestic%20male%20lion%20sitting%20proudly%20on%20savanna%20grassland%20at%20golden%20hour%20wildlife%20photography&image_size=landscape_4_3"
    },
    {
        id: 4,
        title: "Gourmet Delight",
        description: "Artfully plated culinary masterpiece",
        category: "food",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Elegant%20gourmet%20food%20plating%20with%20fresh%20ingredients%20fine%20dining%20photography&image_size=landscape_4_3"
    },
    {
        id: 5,
        title: "Enchanted Forest",
        description: "Mystical woodland with sunbeams filtering through",
        category: "nature",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Mystical%20enchanted%20forest%20with%20sunbeams%20filtering%20through%20tall%20trees%20magical%20atmosphere&image_size=landscape_4_3"
    },
    {
        id: 6,
        title: "Street Life",
        description: "Vibrant energy of the urban streets",
        category: "city",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Busy%20urban%20street%20scene%20with%20people%20walking%20shops%20and%20colorful%20storefronts%20street%20photography&image_size=landscape_4_3"
    },
    {
        id: 7,
        title: "Ocean Giants",
        description: "Graceful sea turtle gliding through the deep",
        category: "animals",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Graceful%20sea%20turtle%20swimming%20through%20crystal%20clear%20blue%20ocean%20underwater%20photography&image_size=landscape_4_3"
    },
    {
        id: 8,
        title: "Sweet Temptation",
        description: "Decadent dessert with fresh berries",
        category: "food",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Decadent%20chocolate%20dessert%20cake%20with%20fresh%20strawberries%20and%20cream%20food%20photography&image_size=landscape_4_3"
    },
    {
        id: 9,
        title: "Cascading Waters",
        description: "Powerful waterfall surrounded by lush greenery",
        category: "nature",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Powerful%20waterfall%20in%20lush%20tropical%20forest%20with%20emerald%20green%20pool%20nature%20photography&image_size=landscape_4_3"
    },
    {
        id: 10,
        title: "Skyline Dreams",
        description: "Modern architecture reaching for the clouds",
        category: "city",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Modern%20skyscraper%20architecture%20looking%20up%20with%20dramatic%20clouds%20architectural%20photography&image_size=landscape_4_3"
    },
    {
        id: 11,
        title: "Forest Friends",
        description: "Curious red fox in autumn foliage",
        category: "animals",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Cute%20red%20fox%20in%20autumn%20forest%20with%20colorful%20orange%20leaves%20wildlife%20photography&image_size=landscape_4_3"
    },
    {
        id: 12,
        title: "Mediterranean Feast",
        description: "Colorful assortment of fresh Mediterranean dishes",
        category: "food",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Colorful%20Mediterranean%20food%20spread%20with%20fresh%20vegetables%20olives%20bread%20and%20herbs%20food%20photography&image_size=landscape_4_3"
    },
    {
        id: 13,
        title: "Desert Dunes",
        description: "Endless sand dunes under a starlit sky",
        category: "nature",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Golden%20sand%20dunes%20at%20sunset%20with%20dramatic%20shadows%20desert%20landscape%20photography&image_size=landscape_4_3"
    },
    {
        id: 14,
        title: "Rainy Days",
        description: "Reflection of city lights on wet pavement",
        category: "city",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=City%20street%20at%20night%20in%20rain%20with%20neon%20light%20reflections%20on%20wet%20pavement%20cinematic%20photography&image_size=landscape_4_3"
    },
    {
        id: 15,
        title: "Tropical Paradise",
        description: "Colorful parrot among vibrant flowers",
        category: "animals",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Vibrant%20colorful%20macaw%20parrot%20perched%20on%20tropical%20branch%20with%20exotic%20flowers%20wildlife%20photography&image_size=landscape_4_3"
    },
    {
        id: 16,
        title: "Morning Brew",
        description: "Perfect cup of coffee with latte art",
        category: "food",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Perfect%20cup%20of%20coffee%20with%20beautiful%20latte%20art%20on%20wooden%20table%20with%20coffee%20beans%20cozy%20atmosphere&image_size=landscape_4_3"
    },
    {
        id: 17,
        title: "Speed Demon",
        description: "Ducati Panigale roaring on the open highway",
        category: "superbikes",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Red%20Ducati%20Panigale%20superbike%20on%20winding%20mountain%20road%20at%20golden%20hour%20professional%20motorcycle%20photography&image_size=landscape_4_3"
    },
    {
        id: 18,
        title: "Track Monster",
        description: "Kawasaki Ninja H2 unleashing raw power",
        category: "superbikes",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Kawasaki%20Ninja%20H2%20supercharged%20superbike%20on%20race%20track%20with%20dramatic%20lighting%20professional%20automotive%20photography&image_size=landscape_4_3"
    },
    {
        id: 19,
        title: "Midnight Rider",
        description: "Yamaha R1 cutting through the city night",
        category: "superbikes",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Blue%20Yamaha%20R1%20superbike%20parked%20on%20urban%20street%20at%20night%20with%20city%20lights%20reflections%20cinematic%20photography&image_size=landscape_4_3"
    },
    {
        id: 20,
        title: "Thunder Beast",
        description: "Suzuki Hayabusa in its full glory",
        category: "superbikes",
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Suzuki%20Hayabusa%20superbike%20on%20desert%20highway%20at%20sunset%20with%20dust%20trail%20dramatic%20motorcycle%20photography&image_size=landscape_4_3"
    }
];

const ITEMS_PER_PAGE = 8;

let currentFilter = 'all';
let currentPage = 1;
let currentLightboxIndex = 0;
let filteredImages = [];

const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');

function getFilteredImages() {
    if (currentFilter === 'all') {
        return [...galleryData];
    }
    return galleryData.filter(img => img.category === currentFilter);
}

function getPaginatedImages() {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredImages.slice(start, end);
}

function getTotalPages() {
    return Math.ceil(filteredImages.length / ITEMS_PER_PAGE);
}

function formatCategory(cat) {
    const names = {
        nature: 'Nature',
        city: 'City',
        animals: 'Animals',
        food: 'Food',
        superbikes: 'Super Bikes'
    };
    return names[cat] || cat.charAt(0).toUpperCase() + cat.slice(1);
}

function renderGallery() {
    const images = getPaginatedImages();
    galleryGrid.innerHTML = '';

    images.forEach((img, index) => {
        const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.index = globalIndex;
        item.innerHTML = `
            <img src="${img.image}" alt="${img.title}" loading="lazy">
            <div class="zoom-icon"></div>
            <span class="category-tag">${formatCategory(img.category)}</span>
            <div class="gallery-overlay">
                <h3>${img.title}</h3>
                <p>${img.description}</p>
            </div>
        `;
        item.addEventListener('click', () => openLightbox(globalIndex));
        galleryGrid.appendChild(item);
    });

    updatePagination();
}

function updatePagination() {
    const totalPages = getTotalPages();
    pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;
}

function filterGallery(filter) {
    currentFilter = filter;
    currentPage = 1;
    filteredImages = getFilteredImages();
    renderGallery();
}

function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxContent() {
    const img = filteredImages[currentLightboxIndex];
    if (!img) return;

    lightboxImage.src = img.image;
    lightboxImage.alt = img.title;
    lightboxCaption.innerHTML = `
        <h3>${img.title}</h3>
        <p>${img.description}</p>
    `;
}

function navigateLightbox(direction) {
    const total = filteredImages.length;
    currentLightboxIndex += direction;

    if (currentLightboxIndex < 0) {
        currentLightboxIndex = total - 1;
    } else if (currentLightboxIndex >= total) {
        currentLightboxIndex = 0;
    }

    updateLightboxContent();
}

function navigatePage(direction) {
    const totalPages = getTotalPages();
    const newPage = currentPage + direction;

    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        renderGallery();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterGallery(btn.dataset.filter);
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
lightboxNext.addEventListener('click', () => navigateLightbox(1));
prevBtn.addEventListener('click', () => navigatePage(-1));
nextBtn.addEventListener('click', () => navigatePage(1));

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    } else {
        if (e.key === 'ArrowLeft') navigatePage(-1);
        if (e.key === 'ArrowRight') navigatePage(1);
    }
});

let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            navigateLightbox(1);
        } else {
            navigateLightbox(-1);
        }
    }
}

filteredImages = getFilteredImages();
renderGallery();
