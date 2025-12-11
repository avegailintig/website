// (No functional change needed — keep the same script you already have.)
// The previously provided scripts.js already implements multi-image modal, thumbnails, arrows and keyboard navigation.
// Ensure you are using the latest version you accepted earlier. For convenience, here's the same script with no changes:
document.addEventListener('DOMContentLoaded', ()=> {
  const toggle = document.querySelector('#navToggle');
  const links = document.querySelector('.nav-links');
  if(toggle){
    toggle.addEventListener('click', ()=> {
      links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
      links.style.flexDirection = 'column';
      links.style.background = 'rgba(255,255,255,0.98)';
      links.style.padding = '12px';
      links.style.position = 'absolute';
      links.style.right = '18px';
      links.style.top = '66px';
      links.style.borderRadius = '10px';
      links.style.boxShadow = '0 10px 30px rgba(2,20,40,0.08)';
    });
  }

  // set active nav link
  const navAnchors = document.querySelectorAll('.nav-links a');
  const path = location.pathname.split('/').pop() || 'index.html';
  navAnchors.forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });

  // gallery modal (existing behavior)
  const galleryImgs = document.querySelectorAll('.gallery-grid img');
  if(galleryImgs.length){
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,10,20,0.6);z-index:9999;opacity:0;transition:opacity 180ms;visibility:hidden;';
    modal.innerHTML = '<div style="max-width:90%;max-height:90%;"><img style="width:100%;height:auto;border-radius:12px;box-shadow:0 20px 40px rgba(0,0,0,0.5)"></div>';
    document.body.appendChild(modal);
    const modalImg = modal.querySelector('img');

    galleryImgs.forEach(img=>{
      img.addEventListener('click', ()=>{
        modalImg.src = img.src;
        modal.style.visibility = 'visible';
        setTimeout(()=> modal.style.opacity = '1',10);
      });
    });

    modal.addEventListener('click', ()=>{
      modal.style.opacity = '0';
      setTimeout(()=> modal.style.visibility = 'hidden',200);
    });
  }

  // simple contact form behavior (no backend) - show a nice alert
  const contactForm = document.querySelector('#contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Thanks! Your message has been noted locally (no backend). For submission, connect to a server or email handler.');
      contactForm.reset();
    });
  }

  // ---------------------------
  // Destination modal logic (multi-image + arrow navigation)
  // ---------------------------
  const destinationsData = {
    palawan: {
      title: "Palawan — El Nido & Coron",
      images: ["images/palawan.jpg", "images/palawan-2.jpg", "images/palawan-3.jpg"],
      tag: "Beaches & Islands",
      about: "Palawan is famed for its dramatic limestone karsts, emerald lagoons, and marine-rich waters. El Nido and Coron are gateways to island hopping and snorkelling.",
      culture: "Local communities depend on fishing and tourism; respect marine protected areas and local practices. You'll find Filipino hospitality, seafood-rich cuisine, and multi-lingual guides.",
      tips: [
        "Book island tours in advance during high season (Nov–May).",
        "Bring reef-safe sunscreen and a dry bag for electronics.",
        "Carry small cash for park fees and island vendors."
      ],
      cautions: [
        "Some lagoons have strict entry limits — follow guides' instructions.",
        "Weather can change quickly; check boat schedules and cancellations."
      ]
    },

    siargao: {
      title: "Siargao — Surf & Island Life",
      images: ["images/siargao.jpg", "images/siargao-2.jpg"],
      tag: "Surfing & Island Hops",
      about: "Siargao is the Philippines' surf capital, known for 'Cloud 9' wave, relaxed island vibe, and nearby islets perfect for day trips.",
      culture: "Laid-back island culture with many cafes, surf hostels, and community-driven tourism. Respect local surf etiquette and beachfront habitats.",
      tips: [
        "If you're surfing, rent boards locally or bring your own after checking airline rules.",
        "Rent a motorbike to explore the island; wear helmets and drive carefully.",
        "Peak surf season is Aug–Nov; book accommodations early then."
      ],
      cautions: [
        "Strong rip currents in some surf breaks — only surf within your skill level.",
        "Medical facilities are limited; bring a basic first-aid kit."
      ]
    },

    baguio: {
      title: "Baguio — Cool Highlands",
      images: ["images/baguio.jpg", "images/baguio-2.jpg"],
      tag: "Highlands & Chill",
      about: "Baguio offers cooler temperatures, parks (Burnham Park), weekend markets, and an abundance of cafés and pine-lined streets.",
      culture: "A mix of indigenous Cordilleran culture and urban Filipino influence. Support local handicrafts, and be mindful in heritage areas.",
      tips: [
        "Layer your clothing — mornings/evenings are cool.",
        "Try local strawberry preserves and ukay-ukay (thrift stalls).",
        "Visit weekday mornings to avoid weekend crowds at Burnham Park."
      ],
      cautions: [
        "Traffic can be heavy on holiday weekends; plan travel time accordingly.",
        "Altitude is mild but bring any medications you need."
      ]
    },

    // ... other destinations (images arrays, etc.)
    cebu: {
      title: "Cebu — History & Waterfalls",
      images: ["images/cebu.jpg", "images/cebu-2.jpg"],
      tag: "City & Nature",
      about: "Cebu blends historical sites in the city with nearby waterfalls, diving spots and northern beaches.",
      culture: "Cebuano language is widely spoken; visitors will find festive fiestas and strong culinary traditions (lechon).",
      tips: [
        "Explore both Cebu City sights and nearby natural attractions like Kawasan Falls.",
        "Public transpo is affordable; ride-hailing apps are also available.",
        "Sample local cuisine — try lechon and sutukil seafood."
      ],
      cautions: [
        "Beware of strong currents at some beach spots; follow lifeguard advice.",
        "Avoid flaunting valuables in crowded urban areas."
      ]
    },

    bohol: {
      title: "Bohol — Chocolate Hills & Tarsiers",
      images: ["images/bohol.jpg", "images/bohol-2.jpg"],
      tag: "Nature & Wildlife",
      about: "Bohol is known for the Chocolate Hills, the tiny tarsier primates, and slow river cruises on the Loboc River.",
      culture: "Locals are friendly and family-oriented; eco-tourism is important — choose ethical wildlife encounters.",
      tips: [
        "Visit tarsier sanctuaries that follow ethical viewing rules (no flash, quiet).",
        "Renting a scooter or hiring a guide is an easy way to see Chocolate Hills and nearby sites."
      ],
      cautions: [
        "Tarsiers are sensitive — do not touch or use flash photography.",
        "Roads outside main towns can be narrow — drive carefully."
      ]
    },

    // other destination entries unchanged...
  };

  // Modal elements (from destinations.html)
  const destModal = document.getElementById('destModal');
  const destModalImage = document.getElementById('modalImage');
  const destModalTitle = document.getElementById('modalTitle');
  const destModalAbout = document.getElementById('modalAbout');
  const destModalCulture = document.getElementById('modalCulture');
  const destModalTips = document.getElementById('modalTips');
  const destModalTag = document.getElementById('modalTag');
  const destModalThumbs = document.getElementById('modalThumbs');
  const modalPrevBtn = document.getElementById('modalPrev');
  const modalNextBtn = document.getElementById('modalNext');

  // state for current images
  let currentImages = [];
  let currentIndex = 0;

  // Helper: clear thumbnails
  function clearThumbs() {
    if (!destModalThumbs) return;
    destModalThumbs.innerHTML = '';
  }

  // Helper: set main image and update active thumb
  function setMainImageByIndex(index) {
    if (!destModalImage) return;
    if (!Array.isArray(currentImages) || currentImages.length === 0) {
      destModalImage.src = '';
      destModalImage.alt = '';
      return;
    }
    // wrap index
    currentIndex = ((index % currentImages.length) + currentImages.length) % currentImages.length;
    const src = currentImages[currentIndex];
    destModalImage.src = src || '';
    destModalImage.alt = destModalTitle.textContent || '';

    // update active thumb highlight
    if (destModalThumbs) {
      const thumbs = destModalThumbs.querySelectorAll('img');
      thumbs.forEach(t => t.classList.remove('active'));
      const active = destModalThumbs.querySelector(`img[data-index="${currentIndex}"]`);
      if (active) active.classList.add('active');
    }
  }

  // Helper: create thumbnail elements and wire click to change main image
  function populateThumbs(images) {
    clearThumbs();
    if (!Array.isArray(images) || !destModalThumbs) return;
    images.forEach((src, idx) => {
      const t = document.createElement('img');
      t.src = src;
      t.alt = `Photo ${idx + 1}`;
      t.dataset.index = idx;
      t.addEventListener('click', () => {
        setMainImageByIndex(idx);
      });
      destModalThumbs.appendChild(t);
    });
    // mark first active if exists
    const first = destModalThumbs.querySelector('img');
    if (first) first.classList.add('active');
  }

  function openDestModal(id) {
    const data = destinationsData[id];
    if (!data || !destModal) return;
    destModalTitle.textContent = data.title || '';
    destModalTag.textContent = data.tag || '';
    destModalTag.style.display = data.tag ? 'inline-block' : 'none';
    destModalAbout.textContent = data.about || '';
    destModalCulture.textContent = data.culture || '';

    // images: use images[] array
    currentImages = Array.isArray(data.images) && data.images.length ? data.images.slice() : (data.image ? [data.image] : []);
    if (currentImages.length) {
      populateThumbs(currentImages);
      setMainImageByIndex(0);
    } else {
      clearThumbs();
      setMainImageByIndex(0);
    }

    destModalTips.innerHTML = '';
    if (Array.isArray(data.tips)) {
      data.tips.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t;
        destModalTips.appendChild(li);
      });
    }
    if (Array.isArray(data.cautions)) {
      data.cautions.forEach(c => {
        const li = document.createElement('li');
        li.textContent = c;
        destModalTips.appendChild(li);
      });
    }

    destModal.classList.add('open');
    destModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // focus close button briefly
    const closeBtn = destModal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDestModal() {
    if (!destModal) return;
    destModal.classList.remove('open');
    destModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // next / prev handlers
  function showNextImage() {
    if (!currentImages || currentImages.length === 0) return;
    setMainImageByIndex(currentIndex + 1);
  }
  function showPrevImage() {
    if (!currentImages || currentImages.length === 0) return;
    setMainImageByIndex(currentIndex - 1);
  }

  // Attach click handlers to destination cards (only if they exist on the page)
  const destCards = document.querySelectorAll('.dest-card');
  if(destCards.length && destModal){
    destCards.forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        if (id) openDestModal(id);
      });
    });

    // close modal on overlay click or close button
    destModal.addEventListener('click', (e) => {
      if (e.target.matches('[data-close]') || e.target.classList.contains('modal-close')) {
        closeDestModal();
      }
    });

    // wire arrows
    if (modalPrevBtn) modalPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showPrevImage();
    });
    if (modalNextBtn) modalNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showNextImage();
    });

    // keyboard handling: ESC to close, left/right to navigate images
    document.addEventListener('keydown', (e) => {
      if (!destModal.classList.contains('open')) return;
      if (e.key === 'Escape') {
        closeDestModal();
      } else if (e.key === 'ArrowRight') {
        showNextImage();
      } else if (e.key === 'ArrowLeft') {
        showPrevImage();
      }
    });
  }

});