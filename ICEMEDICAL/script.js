// Lightweight frontend to load products and track basic analytics events

async function fetchProducts(){
  try{
    const res = await fetch('products.json');
    const products = await res.json();
    renderProducts(products);
  }catch(e){
    console.error('No products', e);
  }
}

function renderProducts(products){
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'product';
    card.innerHTML = `
      <picture>
        <source srcset="images/${p.image_webp}" type="image/webp">
        <img src="images/${p.image_jpg}" alt="${p.title}" loading="lazy">
      </picture>
      <h3>${p.title}</h3>
      <p class="price">${p.price}</p>
      <p><a class="button" href="#contacto" data-product="${p.title}">Cotizar</a></p>
    `;
    grid.appendChild(card);
  });
}

// Track form submission as conversion (GA event)
const form = document.getElementById('contact-form');
if(form){
  form.addEventListener('submit', (e)=>{
    // send analytics event
    if(window.gtag){
      gtag('event', 'conversion', {"send_to":"G-XXXXXXXXXX", "event_category":"contact","event_label":"cotizacion"});
    }
  });
}

fetchProducts();