// app.js - Incremento 7: Vista de detalle

let todosLosConceptos = [];

async function cargarConceptos() {
  try {
    const respuesta = await fetch('data/html-concepts.json');

    if (!respuesta.ok) {
      throw new Error('No se pudo cargar el archivo JSON');
    }

    todosLosConceptos = await respuesta.json();
    
    llenarFiltroCategorias();
    mostrarConceptos(todosLosConceptos);
    activarEventosFiltros();

  } catch (error) {
    console.error('Error al cargar los conceptos:', error);
    document.getElementById('lista-conceptos').innerHTML =
      '<p style="color: red;">Error al cargar los conceptos. Revisa la consola.</p>';
  }
}

function llenarFiltroCategorias() {
  const selectCategoria = document.getElementById('filtro-categoria');
  const categorias = [...new Set(todosLosConceptos.map(c => c.categoria))];
  
  categorias.forEach(categoria => {
    const option = document.createElement('option');
    option.value = categoria;
    option.textContent = categoria;
    selectCategoria.appendChild(option);
  });
}

function mostrarConceptos(conceptos) {
  const contenedor = document.getElementById('lista-conceptos');

  if (conceptos.length === 0) {
    contenedor.innerHTML = '<p class="sin-resultados">No se encontraron conceptos con esos filtros.</p>';
    return;
  }

  let html = '<div class="grid-conceptos">';

  conceptos.forEach(concepto => {
    html += `
      <article class="tarjeta-concepto" data-id="${concepto.id}">
        <h2> ${concepto.nombre}</h2>
        <div class="meta">
          <span class="categoria">${concepto.categoria}</span>
          <span class="nivel nivel-${concepto.nivel.toLowerCase()}">${concepto.nivel}</span>
        </div>
        <p class="descripcion-corta">${concepto.descripcion.substring(0, 120)}.</p>
        <span class="card-more">Ver más →</span>
      </article>
    `;
  });

  html += '</div>';
  contenedor.innerHTML = html;

  // Activar clic en las tarjetas
  document.querySelectorAll('.tarjeta-concepto').forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
      const id = parseInt(tarjeta.dataset.id);
      mostrarDetalle(id);
    });
  });
}

function mostrarDetalle(id) {
  const concepto = todosLosConceptos.find(c => c.id === id);
  if (!concepto) return;

  // Ocultar lista y filtros
  document.getElementById('lista-conceptos').classList.add('oculto');
  document.getElementById('seccion-filtros').classList.add('oculto');

  const detalle = document.getElementById('detalle-concepto');
  detalle.classList.remove('oculto');

  detalle.innerHTML = `
    <button id="btn-volver" class="btn-volver">← Volver al listado</button>

    <article class="detalle-contenido">
      <h1>${concepto.nombre}</h1>
      
      <div class="meta">
        <span class="categoria">${concepto.categoria}</span>
        <span class="nivel nivel-${concepto.nivel.toLowerCase()}">${concepto.nivel}</span>
      </div>

      <section>
        <h2>Descripción</h2>
        <p>${concepto.descripcion}</p>
      </section>

      <section>
        <h2>Analogía de la vida real</h2>
        <p>${concepto.analogia_vida_real}</p>
      </section>

      <section>
        <h2>Usos comunes</h2>
        <ul>
          ${concepto.usos_comunes.map(uso => `<li>${uso}</li>`).join('')}
        </ul>
      </section>

      <section>
        <h2>Sintaxis básica</h2>
        <pre><code>${concepto.sintaxis_basica}</code></pre>
      </section>

      <section>
        <h2>¿Cuándo no usarlo?</h2>
        <p>${concepto.cuando_no_usar}</p>
      </section>

      <section>
        <h2>Ejemplo de código</h2>
        <pre><code>${concepto.codigo_ejemplo}</code></pre>
      </section>
    </article>
  `;

  // Evento del botón volver
  document.getElementById('btn-volver').addEventListener('click', volverAlListado);
}

function volverAlListado() {
  document.getElementById('detalle-concepto').classList.add('oculto');
  document.getElementById('lista-conceptos').classList.remove('oculto');
  document.getElementById('seccion-filtros').classList.remove('oculto');
}

function aplicarFiltros() {
  const textoBusqueda = document.getElementById('busqueda').value.toLowerCase().trim();
  const nivelSeleccionado = document.getElementById('filtro-nivel').value;
  const categoriaSeleccionada = document.getElementById('filtro-categoria').value;

  let conceptosFiltrados = todosLosConceptos;

  if (textoBusqueda !== '') {
    conceptosFiltrados = conceptosFiltrados.filter(concepto => {
      const nombre = concepto.nombre.toLowerCase();
      const palabrasClave = concepto.palabras_clave.join(' ').toLowerCase();
      return nombre.includes(textoBusqueda) || palabrasClave.includes(textoBusqueda);
    });
  }

  if (nivelSeleccionado !== 'todos') {
    conceptosFiltrados = conceptosFiltrados.filter(c => c.nivel === nivelSeleccionado);
  }

  if (categoriaSeleccionada !== 'todos') {
    conceptosFiltrados = conceptosFiltrados.filter(c => c.categoria === categoriaSeleccionada);
  }

  mostrarConceptos(conceptosFiltrados);
}

function activarEventosFiltros() {
  document.getElementById('filtro-nivel').addEventListener('change', aplicarFiltros);
  document.getElementById('filtro-categoria').addEventListener('change', aplicarFiltros);
  document.getElementById('busqueda').addEventListener('input', aplicarFiltros);
}

// Iniciar la aplicación
cargarConceptos();