// app.js - Incremento 5: Filtros por nivel y categoría

let todosLosConceptos = []; // Guardamos la lista completa aquí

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
  
  // Obtenemos las categorías únicas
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
      <article class="tarjeta-concepto">
        <h2>${concepto.nombre}</h2>
        <div class="meta">
          <span class="categoria">${concepto.categoria}</span>
          <span class="nivel nivel-${concepto.nivel.toLowerCase()}">${concepto.nivel}</span>
        </div>
        <p class="descripcion-corta">${concepto.descripcion.substring(0, 120)}...</p>
      </article>
    `;
  });

  html += '</div>';
  contenedor.innerHTML = html;
}


function aplicarFiltros() {
  const nivelSeleccionado = document.getElementById('filtro-nivel').value;
  const categoriaSeleccionada = document.getElementById('filtro-categoria').value;

  let conceptosFiltrados = todosLosConceptos;
  

  // Filtro por nivel
  if (nivelSeleccionado !== 'todos') {
    conceptosFiltrados = conceptosFiltrados.filter(c => c.nivel === nivelSeleccionado);
  }

  // Filtro por categoría
  if (categoriaSeleccionada !== 'todos') {
    conceptosFiltrados = conceptosFiltrados.filter(c => c.categoria === categoriaSeleccionada);
  }

  mostrarConceptos(conceptosFiltrados);
}

function activarEventosFiltros() {
  document.getElementById('filtro-nivel').addEventListener('change', aplicarFiltros);
  document.getElementById('filtro-categoria').addEventListener('change', aplicarFiltros);
}

// Iniciamos la aplicación
cargarConceptos();