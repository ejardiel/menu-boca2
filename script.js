'use strict';

function crearProducto(item) {
  const bebida = item.icono === 'bebida';
  const producto = document.createElement(bebida ? 'div' : 'details');
  producto.className = 'product' + (bebida ? ' drink' : '') + (item.anchoCompleto ? ' wide' : '');
  producto.innerHTML = bebida ? `
    <div class="drink-row">
      <div class="product-name"><h3></h3></div>
      <span class="price"></span>
      <svg class="drink-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 8h14M6 8l1.4 12a2 2 0 0 0 2 1.8h5.2a2 2 0 0 0 2-1.8L18 8M13 8l1.5-5H18"/>
      </svg>
    </div>` : `
    <summary>
      <div class="product-name"><h3></h3></div>
      <span class="price"></span>
      <span class="burger${item.icono === 'lechon' ? ' bread lechon' : ''}" aria-hidden="true">
        <span class="burger-top"></span>
        <span class="burger-fill"></span>
        <span class="burger-bottom"></span>
      </span>
    </summary>
    <div class="product-body">
      <span class="ingredients-label">INGREDIENTES</span>
      <p class="description"></p>
    </div>`;
  producto.querySelector('h3').textContent = item.nombre;
  producto.querySelector('.price').textContent = String(item.precio);
  if (!bebida) producto.querySelector('.description').textContent = item.ingredientes;
  return producto;
}

async function cargarMenu() {
  try {
    const respuesta = await fetch('./menu.json', { cache: 'no-store' });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const menu = await respuesta.json();
    const secciones = ['hamburguesas', 'panes', 'bebidas'];
    const contenido = secciones.map(id => {
      if (!Array.isArray(menu[id])) throw new Error(`Categoría inválida: ${id}`);
      return menu[id].map(item => {
        if (typeof item.nombre !== 'string' || !Number.isFinite(item.precio) || item.precio < 0 || !['bebida', 'lechon', 'hamburguesa'].includes(item.icono) || (item.icono !== 'bebida' && typeof item.ingredientes !== 'string')) throw new Error('Producto inválido');
        return crearProducto(item);
      });
    });
    secciones.forEach((id, i) => document.querySelector(`#${id} .grid`).replaceChildren(...contenido[i]));
  } catch (error) {
    document.getElementById('menu-error').hidden = false;
    console.error('Error al cargar el menú:', error);
  }
}

cargarMenu();
