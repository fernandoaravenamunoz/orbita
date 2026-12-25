/* =========================================================
   Lógica del sitio. No necesitas editar este archivo:
   el material se agrega en datos.js
   ========================================================= */
(function () {
  "use strict";

  const TIPOS = {
    resumen:      { plural: "Resúmenes",              singular: "Resumen",      icono: "R", accion: "Abrir resumen" },
    infografia:   { plural: "Infografías y mapas",    singular: "Infografía",   icono: "I", accion: "Ver infografía" },
    guia:         { plural: "Guías de reforzamiento", singular: "Guía",         icono: "G", accion: "Abrir guía" },
    video:        { plural: "Videos",                 singular: "Video",        icono: "V", accion: "Ver video" },
    solucionario: { plural: "Solucionarios y pautas", singular: "Solucionario", icono: "S", accion: "Ver pauta" },
    simulacion:   { plural: "Simulaciones",           singular: "Simulación",   icono: "Σ", accion: "Abrir simulación" }
  };
  const ORDEN_TIPOS = ["resumen", "infografia", "guia", "video", "solucionario", "simulacion"];
  const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

  const $ = (sel) => document.querySelector(sel);
  const main = $("#contenido");

  /* ---------- utilidades ---------- */
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function fechaLarga(f) {
    if (!f) return "";
    const [a, m, d] = f.split("-").map(Number);
    if (!a || !m || !d) return esc(f);
    return `${d} ${MESES[m - 1].toLowerCase()} ${a}`;
  }

  function idYoutube(url) {
    if (!url) return null;
    const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (m) return m[1];
    return /^[\w-]{11}$/.test(url) ? url : null;
  }

  function embedGeoGebra(url) {
    // geogebra.org/m/XXXX → versión para insertar
    const m = String(url).match(/geogebra\.org\/(?:m|material\/show\/id)\/(\w+)/);
    return m ? `https://www.geogebra.org/material/iframe/id/${m[1]}/width/1000/height/700/border/888888/rc/false/ai/false/sdz/true/smb/false/stb/false/stbh/false/ld/false/sri/false` : url;
  }

  function embedSimulacion(url) {
    // PhET: la página de la simulación → la simulación en español para insertar
    const p = String(url).match(/phet\.colorado\.edu\/(?:[a-z_-]+\/)?simulations?\/([\w-]+)/i);
    if (p && !/\/sims\/html\//.test(url)) return `https://phet.colorado.edu/sims/html/${p[1]}/latest/${p[1]}_es.html`;
    return embedGeoGebra(url);
  }

  /* Guías y solucionarios van por unidad; simulaciones y videos tienen su propia sección. */
  const esMultimedia = (m) => m.tipo === "video" || m.tipo === "simulacion";

  function recursosDe(curso) {
    const lista = (curso.recursos || []).map((m) => ({ ...m }));
    (curso.unidades || []).forEach((u) => (u.materiales || []).filter(esMultimedia).forEach((m) => lista.push({ ...m, unidad: m.unidad || u.nombre })));
    return lista;
  }

  function contarMateriales(curso) {
    return (curso.unidades || []).reduce((n, u) => n + (u.materiales || []).length, 0) + (curso.recursos || []).length;
  }

  function cursoPorId(id) { return SITIO.cursos.find((c) => c.id === id); }


  /* ---------- Lámina del héroe ----------
     Semitono radial (afiche Atari), haces de órbitas paralelas (afiche Apollo 11)
     y tramado geométrico en el planeta (alfabeto modular). */
  function laminaHeroe() {
    const C = 200;
    // semitono: puntos que crecen hacia el planeta
    let puntos = "";
    for (let y = 10; y < 400; y += 11) for (let x = 10; x < 400; x += 11) {
      const d = Math.hypot(x - C, y - C);
      if (d < 70 || d > 196) continue;
      const r = 2.3 * (1 - (d - 70) / 126);
      if (r > 0.35) puntos += `<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}"/>`;
    }
    // haz de anillos elípticos (mitad trasera completa, mitad delantera sobre el planeta)
    const anillos = [168, 176, 184, 192].map((rx, i) => ({ rx, ry: 38 + i * 4 }));
    const trasero = anillos.map((a) => `<ellipse cx="${C}" cy="${C}" rx="${a.rx}" ry="${a.ry}"/>`).join("");
    const delantero = anillos.map((a) => `<path d="M${C - a.rx} ${C} A${a.rx} ${a.ry} 0 0 0 ${C + a.rx} ${C}"/>`).join("");
    const orbitas = [140, 146, 152, 158].map((r) => `<circle cx="${C}" cy="${C}" r="${r}"/>`).join("");
    return `
      <svg viewBox="0 0 400 400">
        <defs>
          <pattern id="trama" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0 V5" stroke="#A92717" stroke-width="1.6"/></pattern>
          <clipPath id="planeta-mitad"><path d="M136 200 A64 64 0 0 0 264 200 Z"/></clipPath>
        </defs>
        <g fill="#DEDED2" fill-opacity=".28">${puntos}</g>
        <g fill="none" stroke="#DEDED2">
          <path d="M200 8 V392 M8 200 H392" stroke-opacity=".22"/>
          <path d="M200 44 v8 M200 348 v8 M44 200 h8 M348 200 h8 M200 74 v6 M200 320 v6 M74 200 h6 M320 200 h6" stroke-opacity=".55"/>
          <path d="M200 200 L307 93" stroke="#B9A727" stroke-dasharray="3 4"/>
          <path d="M262 200 A62 62 0 0 0 244 156" stroke="#B9A727"/>
        </g>
        <g fill="none" stroke="#B9A727" stroke-width="1.1">${orbitas}</g>
        <g class="orbita-giro"><circle cx="93" cy="307" r="4" fill="#DEDED2"/></g>
        <g fill="none" stroke="#E2571E" stroke-width="1"><circle cx="307" cy="93" r="13"/><circle cx="307" cy="93" r="18"/><circle cx="307" cy="93" r="23"/></g>
        <circle cx="307" cy="93" r="8" fill="#B9A727"/>
        <g fill="none" stroke="#DEDED2" stroke-width="1.1" stroke-opacity=".85" transform="rotate(-18 ${C} ${C})">${trasero}</g>
        <circle cx="${C}" cy="${C}" r="64" fill="#E2571E"/>
        <rect x="136" y="200" width="128" height="64" fill="url(#trama)" clip-path="url(#planeta-mitad)" opacity=".55"/>
        <path d="M136 200 A64 64 0 0 1 264 200" fill="none" stroke="#A92717" stroke-width="1"/>
        <g fill="none" stroke="#DEDED2" stroke-width="1.1" stroke-opacity=".85" transform="rotate(-18 ${C} ${C})">${delantero}</g>
        <g fill="#DEDED2" font-family="Space Mono, monospace" font-size="11">
          <text x="212" y="22">y</text>
          <text x="378" y="192">x</text>
          <rect x="265" y="171" width="54" height="15" fill="#2C395C"/>
          <text x="269" y="182" fill="#B9A727">θ = 45°</text>
          <text x="318" y="64" fill="#B9A727">P(1, 1)</text>
          <text x="210" y="390" fill-opacity=".7">r = 1,0 UA</text>
          <text x="14" y="390" fill-opacity=".7">38°44′ S</text>
          <text x="14" y="24" fill-opacity=".7">72°36′ O</text>
          <text x="300" y="390" fill-opacity=".45" font-size="9">ORB-01 / 2026</text>
        </g>
      </svg>`;
  }

  /* haz de órbitas para las cabeceras de página */
  function orbitaCabecera() {
    const haz = [128, 136, 144, 152].map((rx, i) => `<ellipse cx="150" cy="150" rx="${rx}" ry="${46 + i * 4}" transform="rotate(-24 150 150)"/>`).join("");
    return `
        ${orbitaCabecera()}`;
  }

  /* cabecera editorial de cada página */
  function cabecera(num, etiqueta, titulo, bajada, migas) {
    return `
      <section class="titulo-pagina">
        <div class="contenedor titulo-pagina__interior">
          ${migas ? `<div class="migas">${migas}</div>` : ""}
          <p class="rotulo"><span class="rotulo__num">${num}</span>${etiqueta}</p>
          <h1>${titulo}</h1>
          ${bajada ? `<p class="titulo-pagina__bajada">${bajada}</p>` : ""}
        </div>
        <svg class="titulo-pagina__orbita" viewBox="0 0 300 300" aria-hidden="true">
          <circle cx="150" cy="150" r="120" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 6"/>
          <ellipse cx="150" cy="150" rx="140" ry="52" fill="none" stroke="currentColor" stroke-width="1" transform="rotate(-24 150 150)"/>
          <circle cx="150" cy="150" r="34" fill="none" stroke="currentColor" stroke-width="1"/>
          <circle cx="277" cy="94" r="5" fill="#B9A727" stroke="none"/>
          <path d="M150 10 v20 M150 270 v20 M10 150 h20 M270 150 h20" stroke="currentColor" stroke-width="1"/>
        </svg>
      </section>`;
  }

  function cabeceraSeccion(num, titulo, nota) {
    return `<div class="seccion__cabecera">
      <h2><span class="seccion__num">${num}</span>${titulo}</h2>
      ${nota ? `<p class="seccion__nota">${nota}</p>` : ""}
    </div>`;
  }

  function partesUnidad(nombre) {
    const m = String(nombre).match(/^\s*Unidad\s+(\d+)\s*[·:\-–—]?\s*(.*)$/i);
    return m ? { num: "U" + m[1].padStart(2, "0"), texto: m[2] || nombre } : { num: "", texto: nombre };
  }

  const planetaVacio = `<svg class="vacio__planeta" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="30" fill="none" stroke="#2C395C" stroke-width="1" stroke-dasharray="2 4"/><circle cx="40" cy="40" r="12" fill="#2C395C"/><ellipse cx="40" cy="40" rx="34" ry="10" fill="none" stroke="#B9A727" stroke-width="1.5" transform="rotate(-18 40 40)"/><circle cx="68" cy="30" r="3.5" fill="#E2571E"/></svg>`;

  /* ---------- tarjetas de material ---------- */
  function botonMaterial(m, etiqueta) {
    const url = esc(m.url);
    if (m.tipo === "video") {
      const id = idYoutube(m.url);
      const lista = (String(m.url).match(/[?&]list=([\w-]+)/) || [])[1];
      if (lista) {
        // lista de reproducción. Con "index=N" (posición del video en la lista, desde 1) se abre en ese video.
        const pos = parseInt((String(m.url).match(/[?&]index=(\d+)/) || [])[1], 10);
        const visor = id
          ? `https://www.youtube-nocookie.com/embed/${id}?list=${lista}&rel=0`
          : `https://www.youtube-nocookie.com/embed/videoseries?list=${lista}${pos ? `&index=${pos - 1}` : ""}&rel=0`;
        const externo = id ? `https://www.youtube.com/watch?v=${id}&list=${lista}` : `https://www.youtube.com/playlist?list=${lista}`;
        const texto = etiqueta === "Ver video" && !pos && !id ? "Ver lista de videos" : etiqueta;
        return `<button class="boton boton--chico" data-visor="${visor}" data-externo="${externo}" data-titulo="${esc(m.titulo)}">${texto}</button>`;
      }
      if (id) return `<button class="boton boton--chico" data-visor="https://www.youtube-nocookie.com/embed/${id}?rel=0" data-externo="https://www.youtube.com/watch?v=${id}" data-titulo="${esc(m.titulo)}">${etiqueta}</button>`;
    }
    if (m.tipo === "simulacion") {
      return `<button class="boton boton--chico" data-visor="${esc(embedSimulacion(m.url))}" data-externo="${url}" data-titulo="${esc(m.titulo)}">${etiqueta}</button>`;
    }
    return `<a class="boton boton--chico" href="${url}" target="_blank" rel="noopener">${etiqueta}</a>`;
  }

  function tarjetaMaterial(m) {
    const t = TIPOS[m.tipo] || TIPOS.guia;
    return `
      <article class="item item--${esc(m.tipo)}">
        <span class="item__titulo">${esc(m.titulo)}</span>
        ${m.fecha ? `<span class="item__meta">Publicado el ${fechaLarga(m.fecha)}</span>` : ""}
        ${m.descripcion ? `<p class="item__desc">${esc(m.descripcion)}</p>` : ""}
        <div class="item__acciones">${botonMaterial(m, t.accion)}</div>
      </article>`;
  }

  /* ---------- vistas ---------- */
  function vistaInicio() {
    const todos = [];
    SITIO.cursos.forEach((c) => {
      (c.unidades || []).forEach((u) => (u.materiales || []).forEach((m) => todos.push({ m, c, u })));
      (c.recursos || []).forEach((m) => todos.push({ m, c, u: { nombre: m.unidad || "Simulaciones y videos" } }));
    });
    todos.sort((a, b) => String(b.m.fecha || "").localeCompare(String(a.m.fecha || "")));
    const recientes = todos.slice(0, 5);

    const novedades = recientes.length ? recientes.map(({ m, c, u }) => {
      const [, mes, dia] = String(m.fecha || "").split("-").map(Number);
      const t = TIPOS[m.tipo] || TIPOS.guia;
      return `
        <div class="novedad">
          <div class="novedad__fecha"><span>${dia ? String(dia).padStart(2, "0") : "–"}</span><small>${mes ? MESES[mes - 1] : ""}</small></div>
          <div>
            <div class="novedad__titulo">${esc(m.titulo)}</div>
            <div class="novedad__curso">${t.singular} · ${esc(c.asignatura)} ${esc(c.nombre)} · ${esc(u.nombre)}</div>
          </div>
          ${botonMaterial(m, t.accion)}
        </div>`;
    }).join("") : `<div class="vacio">${planetaVacio}<p>Pronto habrá material nuevo.</p></div>`;

    return `
      <section class="heroe">
        <div class="heroe__interior">
          <div class="heroe__texto">
            <h1>${esc(SITIO.titulo).replace(/(\S+)$/, "<em>$1</em>")}</h1>
            <p class="heroe__bajada">${esc(SITIO.subtitulo)}</p>
            <div class="heroe__botones">
              <a class="boton" href="#cursos">Buscar mi curso <span aria-hidden="true">→</span></a>
              <a class="boton boton--claro" href="#tareas">Entregar una tarea</a>
            </div>
          </div>
          <figure class="heroe__arte" aria-hidden="true">
            ${laminaHeroe()}
            <figcaption>Fig. 1 — Órbita circular de radio unitario</figcaption>
          </figure>
        </div>
      </section>
      <div class="franja-modular" aria-hidden="true"></div>

      <section class="seccion">
        <div class="contenedor">
          ${cabeceraSeccion("§ 01", "Explorar", "Seis rutas por el sitio")}
          <div class="accesos">
            <a class="acceso" href="#cursos"><span class="acceso__icono">01</span><h3>Material por curso</h3><p>Resúmenes, guías, pautas, videos y simulaciones ordenados por unidad.</p></a>
            <a class="acceso" href="#simulaciones"><span class="acceso__icono">02</span><h3>Simulaciones</h3><p>Herramientas interactivas para girar, desarmar y medir.</p></a>
            <a class="acceso" href="#juegos"><span class="acceso__icono">03</span><h3>Juegos</h3><p>Desafíos de cálculo mental, como los Kakoomas matemáticos.</p></a>
            <a class="acceso" href="#difusion"><span class="acceso__icono">04</span><h3>Observatorio</h3><p>Artículos y videos sobre matemáticas y ciencias.</p></a>
            <a class="acceso" href="#curiosa"><span class="acceso__icono">05</span><h3>Órbita Curiosa</h3><p>Investigaciones reales y excéntricas, varias con Premio Ig Nobel.</p></a>
            <a class="acceso" href="#tareas"><span class="acceso__icono">06</span><h3>Entregar tarea</h3><p>Sube tu trabajo y llega directo al profesor.</p></a>
          </div>
        </div>
      </section>

      <section class="seccion" style="padding-top:0">
        <div class="contenedor">
          ${cabeceraSeccion("§ 02", "Lo más reciente", "Últimos materiales publicados")}
          <div class="novedades">${novedades}</div>
        </div>
      </section>`;
  }

  function vistaCursos() {
    const secciones = [];
    SITIO.cursos.forEach((c) => { if (!secciones.includes(c.seccion)) secciones.push(c.seccion); });
    const grupos = secciones.map((s, gi) => `
      <div class="grupo">
        <h2 class="grupo__titulo"><span class="grupo__punto" aria-hidden="true"></span>${esc(s)}</h2>
        <div class="rejilla">
          ${SITIO.cursos.filter((c) => c.seccion === s).map((c) => {
            const n = contarMateriales(c);
            return `
              <a class="curso" href="#curso-${encodeURIComponent(c.id)}">
                <span class="curso__asignatura">${esc(c.asignatura)}</span>
                <span class="curso__nombre">${esc(c.nombre)}</span>
                <span class="curso__conteo">
                  <span class="insignia ${n ? "" : "insignia--vacia"}">${n ? `${n} material${n === 1 ? "" : "es"}` : "Próximamente"}</span>
                  <span class="curso__flecha" aria-hidden="true">→</span>
                </span>
              </a>`;
          }).join("")}
        </div>
      </div>`).join("");

    return `
      ${cabecera("§ 01", "Índice de cursos", "Cursos", "Elige tu curso para ver el material de cada unidad.")}
      <div class="franja-modular" aria-hidden="true"></div>
      <section class="seccion"><div class="contenedor">${grupos}</div></section>`;
  }

  function vistaCurso(id) {
    const c = cursoPorId(id);
    if (!c) return vistaNoEncontrada();
    const unidades = c.unidades || [];

    const recursos = recursosDe(c);
    const totalDocs = unidades.reduce((n, u) => n + (u.materiales || []).filter((m) => !esMultimedia(m)).length, 0);

    const cuerpo = unidades.length ? unidades.map((u, i) => {
      const mats = (u.materiales || []).filter((m) => !esMultimedia(m));
      const porTipo = ORDEN_TIPOS.map((tipo) => {
        const lista = mats.filter((m) => (m.tipo || "guia") === tipo);
        if (!lista.length) return "";
        const t = TIPOS[tipo];
        return `
          <div class="tipo">
            <h3 class="tipo__titulo"><span class="tipo__icono" aria-hidden="true">${t.icono}</span>${t.plural}</h3>
            <div class="lista">${lista.map(tarjetaMaterial).join("")}</div>
          </div>`;
      }).join("");
      return `
        <details class="unidad" ${i === 0 || mats.length ? "open" : ""}>
          <summary>${(() => { const pu = partesUnidad(u.nombre); return `${pu.num ? `<span class="unidad__num">${pu.num}</span>` : ""}<span class="unidad__nombre">${esc(pu.texto)}</span>`; })()} <span class="insignia ${mats.length ? "" : "insignia--vacia"}">${mats.length ? `${mats.length} ${mats.length === 1 ? "recurso" : "recursos"}` : "Pronto"}</span></summary>
          <div class="unidad__cuerpo">${porTipo || `<div class="vacio">${planetaVacio}<p>Aún no hay material en esta unidad.</p></div>`}</div>
        </details>`;
    }).join("") : `<div class="vacio">${planetaVacio}<p>Pronto habrá material para este curso.</p></div>`;

    const tarjetaRecurso = (m) => {
      const t = TIPOS[m.tipo] || TIPOS.simulacion;
      return `
        <article class="item item--${esc(m.tipo)}">
          <span class="insignia" style="align-self:flex-start">${t.singular}</span>
          <span class="item__titulo">${esc(m.titulo)}</span>
          ${m.unidad ? `<span class="item__meta">${esc(m.unidad)}</span>` : ""}
          ${m.descripcion ? `<p class="item__desc">${esc(m.descripcion)}</p>` : ""}
          <div class="item__acciones">${botonMaterial(m, t.accion)}</div>
        </article>`;
    };
    const hayRecursos = recursos.length > 0;
    const multimedia = hayRecursos
      ? `<div class="lista">${recursos.map(tarjetaRecurso).join("")}</div>`
      : "";

    return `
      ${cabecera("§ 01", esc(c.seccion), `${esc(c.asignatura)} · ${esc(c.nombre)}`, [unidades.length ? `${unidades.length} unidad${unidades.length === 1 ? "" : "es"}` : "", `${totalDocs} ${totalDocs === 1 ? "documento" : "documentos"}`, hayRecursos ? `${recursos.length} ${recursos.length === 1 ? "simulación o video" : "simulaciones y videos"}` : ""].filter(Boolean).join(" · "), `<a href="#cursos">← Todos los cursos</a>`)}
      <div class="franja-modular" aria-hidden="true"></div>
      ${hayRecursos ? `
      <nav class="saltos contenedor" aria-label="Secciones del curso">
        <a href="#curso-${encodeURIComponent(c.id)}" data-salto="sec-unidades">Material por unidad</a>
        <a href="#curso-${encodeURIComponent(c.id)}" data-salto="sec-multimedia">Simulaciones y videos <span class="insignia">${recursos.length}</span></a>
      </nav>` : ""}
      <section class="seccion seccion--curso" id="sec-unidades"><div class="contenedor">
        ${cabeceraSeccion("§ A", "Material por unidad", "Resúmenes, infografías, guías y solucionarios")}
        ${cuerpo}
      </div></section>
      ${hayRecursos ? `
      <section class="seccion seccion--curso" id="sec-multimedia"><div class="contenedor">
        ${cabeceraSeccion("§ B", "Simulaciones y videos", "Para explorar y repasar a tu ritmo")}
        ${multimedia}
      </div></section>` : ""}`;
  }

  function vistaDifusion() {
    const items = SITIO.difusion || [];
    const tarjeta = (d) => {
      const esVideo = d.tipo === "video";
      const esLista = esVideo && /[?&]list=/.test(d.url) && !/[?&]index=/.test(d.url) && !idYoutube(d.url);
      const boton = esVideo
        ? botonMaterial({ ...d, tipo: "video" }, "Ver video")
        : `<a class="boton boton--chico" href="${esc(d.url)}" target="_blank" rel="noopener">Leer artículo</a>`;
      // miniatura: la indicada en datos.js o, si es un video con enlace propio, la de YouTube
      const idv = esVideo ? idYoutube(d.url) : null;
      const mini = d.miniatura || (idv ? `https://i.ytimg.com/vi/${idv}/hqdefault.jpg` : "");
      const atributos = (boton.match(/data-visor="[^"]*" data-externo="[^"]*" data-titulo="[^"]*"/) || [""])[0];
      const figura = mini ? (atributos
        ? `<button class="item__mini" ${atributos} aria-label="Ver video: ${esc(d.titulo)}"><img src="${esc(mini)}" alt="" loading="lazy"><span class="item__play" aria-hidden="true">▶</span></button>`
        : `<a class="item__mini" href="${esc(d.url)}" target="_blank" rel="noopener"><img src="${esc(mini)}" alt="" loading="lazy"></a>`) : "";
      const credito = d.fuente ? `<span class="item__credito">${esVideo ? "Video" : "Fuente"}: <b>${esc(d.fuente)}</b>${esVideo ? " · YouTube" : ""}${d.duracion ? ` · ${esc(d.duracion)}` : ""}</span>` : "";
      return `
        <article class="item item--${esVideo ? "video" : "articulo"}${mini ? " item--con-mini" : ""}">
          ${figura}
          <span class="insignia" style="align-self:flex-start">${esVideo ? (esLista ? "Lista de videos" : "Video") : "Artículo"}</span>
          <span class="item__titulo">${esc(d.titulo)}</span>
          ${credito}
          ${d.descripcion ? `<p class="item__desc">${esc(d.descripcion)}</p>` : ""}
          <div class="item__acciones">${boton}</div>
        </article>`;
    };
    // agrupar por categoría, en el orden en que aparecen en datos.js
    const grupos = [];
    items.forEach((d) => {
      const cat = d.categoria || "Otros";
      let g = grupos.find((x) => x.cat === cat);
      if (!g) grupos.push(g = { cat, items: [] });
      g.items.push(d);
    });
    const indice = grupos.length > 1 ? `<nav class="saltos" aria-label="Temas del Observatorio" style="padding-top:0;margin-bottom:2rem">${grupos.map((g, i) =>
      `<a href="#difusion" data-salto="obs-${i}">${esc(g.cat)} <span class="insignia insignia--vacia">${g.items.length}</span></a>`).join("")}</nav>` : "";
    const cuerpo = items.length ? indice + grupos.map((g, i) => `
      <div class="obs-grupo" id="obs-${i}">
        ${grupos.length > 1 ? cabeceraSeccion(`§ ${String.fromCharCode(65 + i)}`, esc(g.cat), `${g.items.length} ${g.items.length === 1 ? "recurso" : "recursos"}`) : ""}
        <div class="lista">${g.items.map(tarjeta).join("")}</div>
      </div>`).join("")
      : `<div class="vacio">${planetaVacio}<p>Pronto compartiremos artículos y videos.</p></div>`;

    return `
      ${cabecera("§ 03", "Lecturas y videos", "Observatorio", "Matemáticas y ciencias más allá de la sala de clases.")}
      <div class="franja-modular" aria-hidden="true"></div>
      <section class="seccion"><div class="contenedor">${cuerpo}</div></section>`;
  }

  /* ---------- Simulaciones ---------- */
  const DIBUJOS_SIM = {
    cuerpos: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <g fill="none" stroke="#2C395C" stroke-width="1.6" stroke-linejoin="round">
        <path d="M34 62 L74 46 L114 62 L114 132 L74 148 L34 132 Z M34 62 L74 78 L114 62 M74 78 V148"/>
        <path d="M160 34 L132 136 L168 150 L196 128 Z M160 34 L168 150" />
        <path d="M160 34 L196 128" stroke-dasharray="4 4" opacity=".55"/>
        <ellipse cx="262" cy="134" rx="36" ry="11"/>
        <path d="M226 134 L262 40 L298 134"/>
      </g>
      <path d="M262 40 V134" stroke="#B9A727" stroke-width="1.6" stroke-dasharray="4 4"/>
      <path d="M262 134 H298" stroke="#E2571E" stroke-width="2"/>
      <path d="M160 34 L150 143" stroke="#E2571E" stroke-width="2"/>
      <circle cx="262" cy="134" r="2.6" fill="#2C395C"/><circle cx="160" cy="34" r="2.6" fill="#2C395C"/>
    </svg>`,
    raices: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M160 86L181.0 86.0L181.0 65.0Z" stroke="#2C395C" stroke-width="1.5" fill="#B9A727" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L181.0 65.0L166.2 50.2Z" stroke="#2C395C" stroke-width="1.5" fill="#E2571E" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L166.2 50.2L145.5 46.6Z" stroke="#2C395C" stroke-width="1.5" fill="#B9A727" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L145.5 46.6L125.8 53.9Z" stroke="#2C395C" stroke-width="1.5" fill="#E2571E" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L125.8 53.9L111.4 69.2Z" stroke="#2C395C" stroke-width="1.5" fill="#B9A727" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L111.4 69.2L104.5 89.0Z" stroke="#2C395C" stroke-width="1.5" fill="#E2571E" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L104.5 89.0L105.7 110.0Z" stroke="#2C395C" stroke-width="1.5" fill="#B9A727" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L105.7 110.0L114.2 129.2Z" stroke="#2C395C" stroke-width="1.5" fill="#E2571E" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L114.2 129.2L128.6 144.5Z" stroke="#2C395C" stroke-width="1.5" fill="#B9A727" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M160 86L128.6 144.5L147.1 154.4Z" stroke="#2C395C" stroke-width="1.5" fill="#E2571E" fill-opacity="0.35" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 160H284" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="160" r="5" fill="#E2571E" fill-opacity="1"/></svg>`,
    potencias: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M160 28V60M160 60L90 96M160 60L230 96M90 96L56 134M90 96L124 134M230 96L196 134M230 96L264 134" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="160" cy="60" r="7" fill="#2C395C" fill-opacity="1"/><circle cx="90" cy="96" r="7" fill="#2C395C" fill-opacity="1"/><circle cx="230" cy="96" r="7" fill="#2C395C" fill-opacity="1"/><circle cx="56" cy="138" r="9" fill="#E2571E" fill-opacity="1"/><circle cx="124" cy="138" r="9" fill="#E2571E" fill-opacity="1"/><circle cx="196" cy="138" r="9" fill="#E2571E" fill-opacity="1"/><circle cx="264" cy="138" r="9" fill="#E2571E" fill-opacity="1"/><text x="280" y="48" font-size="30" fill="#E2571E" font-family="Lexend, sans-serif" font-weight="600" text-anchor="middle">2ⁿ</text></svg>`,
    esfera: `<svg viewBox="0 0 320 180" aria-hidden="true"><ellipse cx="160" cy="42" rx="39.616206115455434" ry="9.507889467709303" fill="#E2571E" fill-opacity=".35" stroke="#2C395C" stroke-width="1.8"/><ellipse cx="160" cy="67" rx="57.23076923076923" ry="13.735384615384616" fill="#B9A727" fill-opacity=".35" stroke="#2C395C" stroke-width="1.8"/><ellipse cx="160" cy="92" rx="62" ry="14.879999999999999" fill="#E2571E" fill-opacity=".35" stroke="#2C395C" stroke-width="1.8"/><ellipse cx="160" cy="117" rx="57.23076923076923" ry="13.735384615384616" fill="#B9A727" fill-opacity=".35" stroke="#2C395C" stroke-width="1.8"/><ellipse cx="160" cy="142" rx="39.616206115455434" ry="9.507889467709303" fill="#E2571E" fill-opacity=".35" stroke="#2C395C" stroke-width="1.8"/><circle cx="160" cy="92" r="66" fill="none" stroke="#2C395C" stroke-width="1.5" stroke-dasharray="4 5"/></svg>`,
    chorro: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M30 150H290" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M44.0 150.0L49.1 138.8L54.3 128.1L59.5 118.0L64.6 108.5L69.8 99.5L74.9 91.2L80.0 83.4L85.2 76.2L90.3 69.6L95.5 63.5L100.7 58.0L105.8 53.1L111.0 48.8L116.1 45.1L121.3 41.9L126.4 39.3L131.6 37.3L136.7 35.8L141.8 35.0L147.0 34.7L152.2 35.0L157.3 35.8L162.4 37.3L167.6 39.3L172.8 41.9L177.9 45.1L183.1 48.8L188.2 53.1L193.3 58.0L198.5 63.5L203.7 69.6L208.8 76.2L213.9 83.4L219.1 91.2L224.3 99.5L229.4 108.5L234.6 118.0L239.7 128.1L244.8 138.8L250.0 150.0" stroke="#E2571E" stroke-width="4" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M238 134L242 150H258L262 134" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M44 150L64 122" stroke="#2C395C" stroke-width="6" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="147" cy="35" r="4" fill="#2C395C" fill-opacity="1"/></svg>`,
    baldosas: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M94 26H178V110H94Z" stroke="#2C395C" stroke-width="2.2" fill="#2C395C" fill-opacity="0.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M186 26H222V110H186Z" stroke="#E2571E" stroke-width="2.2" fill="#E2571E" fill-opacity="0.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M94 118H178V154H94Z" stroke="#E2571E" stroke-width="2.2" fill="#E2571E" fill-opacity="0.3" stroke-linejoin="round" stroke-linecap="round"/><rect x="186" y="118" width="36" height="36" fill="none" stroke="#B9A727" stroke-width="2.4" stroke-dasharray="5 4"/><text x="136" y="76" font-size="26" fill="#2C395C" font-family="Lexend, sans-serif" font-weight="600" text-anchor="middle">x²</text><text x="204" y="143" font-size="20" fill="#2C395C" font-family="Lexend, sans-serif" font-weight="600" text-anchor="middle">?</text></svg>`,
    inversa: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M70 160H250M80 170V20" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M80 160L220 20" stroke="#B9A727" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M80.0 160.0L82.8 159.9L85.5 159.7L88.3 159.3L91.0 158.7L93.8 157.9L96.5 157.0L99.3 156.0L102.0 154.7L104.8 153.3L107.5 151.8L110.3 150.1L113.0 148.2L115.8 146.1L118.5 143.9L121.3 141.5L124.0 139.0L126.8 136.2L129.5 133.4L132.3 130.3L135.0 127.1L137.8 123.7L140.5 120.2L143.3 116.5L146.0 112.7L148.8 108.6L151.5 104.4L154.3 100.1L157.0 95.6L159.8 90.9L162.5 86.0L165.3 81.0L168.0 75.8L170.8 70.5L173.5 65.0L176.3 59.3L179.0 53.5L181.8 47.5L184.5 41.3L187.3 35.0L190.0 28.5" stroke="#2C395C" stroke-width="3" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M80 160Q86 86 211 50" stroke="#E2571E" stroke-width="3" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
    porcentaje: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M40 154H284" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><rect x="52" y="130" width="24" height="24" fill="#E2571E" fill-opacity=".4" stroke="#E2571E" stroke-width="2"/><rect x="90" y="121.36" width="24" height="32.64" fill="#E2571E" fill-opacity=".4" stroke="#E2571E" stroke-width="2"/><rect x="128" y="109.6096" width="24" height="44.39040000000001" fill="#E2571E" fill-opacity=".4" stroke="#E2571E" stroke-width="2"/><rect x="166" y="93.62905599999999" width="24" height="60.37094400000001" fill="#E2571E" fill-opacity=".4" stroke="#E2571E" stroke-width="2"/><rect x="204" y="71.89551615999997" width="24" height="82.10448384000003" fill="#E2571E" fill-opacity=".4" stroke="#E2571E" stroke-width="2"/><rect x="242" y="42.33790197759997" width="24" height="111.66209802240003" fill="#E2571E" fill-opacity=".4" stroke="#E2571E" stroke-width="2"/><path d="M64 130L254 84" stroke="#2C395C" stroke-width="2.4" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><text x="84" y="54" font-size="34" fill="#2C395C" font-family="Lexend, sans-serif" font-weight="600" text-anchor="middle">%</text></svg>`,
    clinometro: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M40 152H290" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M214 152V36H262V152" stroke="#2C395C" stroke-width="2.2" fill="#2C395C" fill-opacity="0.15" stroke-linejoin="round" stroke-linecap="round"/><path d="M62 140L214 36" stroke="#E2571E" stroke-width="2.6" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M62 140H214" stroke="#B9A727" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M104 140A42 42 0 0 0 97 116" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="62" cy="140" r="5" fill="#2C395C" fill-opacity="1"/></svg>`,
    vectores: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M70 150H262M80 160V26" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M80 150L214 52" stroke="#2C395C" stroke-width="3.5" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M224 45L205 50L213 62Z" stroke="#2C395C" stroke-width="1" fill="#2C395C" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M214 52V150M214 52H80" stroke="#2C395C" stroke-width="1.3" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-dasharray="4 5"/><path d="M80 150H206" stroke="#E2571E" stroke-width="5" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M80 150V60" stroke="#B9A727" stroke-width="5" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
    urna: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M50 60H150L138 156H62Z" stroke="#2C395C" stroke-width="2.2" fill="#2C395C" fill-opacity="0.12" stroke-linejoin="round" stroke-linecap="round"/><circle cx="82" cy="136" r="10" fill="#2C395C" fill-opacity="0.55"/><circle cx="104" cy="138" r="10" fill="#2C395C" fill-opacity="0.55"/><circle cx="122" cy="130" r="10" fill="#2C395C" fill-opacity="0.55"/><circle cx="94" cy="116" r="10" fill="#2C395C" fill-opacity="0.55"/><circle cx="114" cy="110" r="10" fill="#E2571E" fill-opacity="1"/><path d="M180 156H290" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><rect x="188" y="126" width="18" height="30" fill="#B9A727" fill-opacity=".5" stroke="#2C395C" stroke-width="1.5"/><rect x="213" y="98" width="18" height="58" fill="#B9A727" fill-opacity=".5" stroke="#2C395C" stroke-width="1.5"/><rect x="238" y="72" width="18" height="84" fill="#E2571E" fill-opacity=".5" stroke="#2C395C" stroke-width="1.5"/><rect x="263" y="110" width="18" height="46" fill="#B9A727" fill-opacity=".5" stroke="#2C395C" stroke-width="1.5"/></svg>`,
    fila: `<svg viewBox="0 0 320 180" aria-hidden="true"><circle cx="94" cy="46" r="15" fill="#2C395C" fill-opacity="0.85"/><circle cx="138" cy="46" r="15" fill="#B9A727" fill-opacity="0.85"/><circle cx="182" cy="46" r="15" fill="#E2571E" fill-opacity="0.85"/><circle cx="226" cy="46" r="15" fill="#B4583A" fill-opacity="0.85"/><circle cx="94" cy="90" r="15" fill="#B9A727" fill-opacity="0.85"/><circle cx="138" cy="90" r="15" fill="#B4583A" fill-opacity="0.85"/><circle cx="182" cy="90" r="15" fill="#B9A727" fill-opacity="0.85"/><circle cx="226" cy="90" r="15" fill="#B4583A" fill-opacity="0.85"/><circle cx="94" cy="134" r="15" fill="#E2571E" fill-opacity="0.85"/><circle cx="138" cy="134" r="15" fill="#B9A727" fill-opacity="0.85"/><circle cx="182" cy="134" r="15" fill="#2C395C" fill-opacity="0.85"/><circle cx="226" cy="134" r="15" fill="#B4583A" fill-opacity="0.85"/></svg>`,
    circuito: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M34 90H96M96 48V132M96 48H224M96 132H224M224 48V132M224 90H286" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="160" cy="48" r="17" fill="#B9A727" fill-opacity="1"/><circle cx="160" cy="132" r="17" fill="#E2571E" fill-opacity="0.45"/><path d="M152 124L168 140M168 124L152 140" stroke="#2C395C" stroke-width="2" fill="none" fill-opacity="1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34" cy="90" r="6" fill="#2C395C" fill-opacity="1"/><circle cx="286" cy="90" r="6" fill="#2C395C" fill-opacity="1"/></svg>`,
    productos: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <g stroke-width="2.5"><rect x="98" y="26" width="80" height="80" fill="#2C395C" fill-opacity=".22" stroke="#2C395C"/><rect x="186" y="26" width="44" height="80" fill="#E2571E" fill-opacity=".32" stroke="#E2571E"/><rect x="98" y="114" width="80" height="44" fill="#E2571E" fill-opacity=".32" stroke="#E2571E"/><rect x="186" y="114" width="44" height="44" fill="#B9A727" fill-opacity=".35" stroke="#B9A727"/></g>
      <g fill="#2C395C" font-family="Lexend, sans-serif" font-weight="600" text-anchor="middle"><text x="138" y="74" font-size="24">a²</text><text x="208" y="73" font-size="18">ab</text><text x="138" y="142" font-size="18">ab</text><text x="208" y="142" font-size="18">b²</text></g></svg>`,
    fracciones: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <rect x="40" y="26" width="128" height="128" fill="#ECE8DC"/>
      <rect x="40" y="26" width="85.3" height="128" fill="#B9A727" fill-opacity=".35"/>
      <rect x="40" y="26" width="128" height="96" fill="#E2571E" fill-opacity=".28"/>
      <rect x="40" y="26" width="85.3" height="96" fill="#2C395C" fill-opacity=".22" stroke="#2C395C" stroke-width="2.2"/>
      <g stroke="#2C395C" stroke-width="1" opacity=".55"><path d="M82.7 26 V154 M125.3 26 V154 M40 58 H168 M40 90 H168 M40 122 H168"/></g>
      <rect x="40" y="26" width="128" height="128" fill="none" stroke="#2C395C" stroke-width="1.8"/>
      <path d="M200 120 H296" stroke="#2C395C" stroke-width="1.6"/><path d="M200 114 V126 M248 114 V126 M296 114 V126" stroke="#2C395C" stroke-width="1.6"/>
      <rect x="200" y="86" width="96" height="16" fill="#B9A727" fill-opacity=".45" stroke="#2C395C" stroke-width="1.2"/>
      <rect x="200" y="132" width="36" height="14" fill="#E2571E" fill-opacity=".55" stroke="#2C395C" stroke-width="1.2"/><rect x="236" y="132" width="36" height="14" fill="#E2571E" fill-opacity=".55" stroke="#2C395C" stroke-width="1.2"/><rect x="272" y="132" width="36" height="14" fill="none" stroke="#2C395C" stroke-width="1.2" stroke-dasharray="3 3"/>
    </svg>`,
    enteros: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <path d="M20 132 H300" stroke="#2C395C" stroke-width="1.8"/>
      <g stroke="#2C395C" stroke-width="1.4"><path d="M40 126 V138 M70 126 V138 M100 126 V138 M130 126 V138 M190 126 V138 M220 126 V138 M250 126 V138 M280 126 V138"/></g>
      <path d="M160 122 V142" stroke="#2C395C" stroke-width="3"/>
      <path d="M160 106 H72" stroke="#E2571E" stroke-width="3.5"/><path d="M70 106 l10 -6 v12 z" fill="#E2571E"/>
      <path d="M72 106 A 88 74 0 0 1 160 32 A 88 74 0 0 1 248 106" fill="none" stroke="#2C395C" stroke-width="1.4" stroke-dasharray="4 5"/>
      <path d="M160 106 H246" stroke="#B9A727" stroke-width="3.5"/><path d="M250 106 l-10 -6 v12 z" fill="#B9A727"/>
      <circle cx="160" cy="132" r="4" fill="#2C395C"/>
    </svg>`,
    homotecia: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <path d="M36 150 L189.9 75.9 M36 150 L229.8 18.9 M36 150 L258.3 121.5" stroke="#2C395C" stroke-width="1.1" stroke-dasharray="3 5" opacity=".7" fill="none"/>
      <polygon points="90.0,124.0 104.0,104.0 114.0,140.0" fill="#B9A727" fill-opacity=".4" stroke="#2C395C" stroke-width="1.6" stroke-linejoin="round"/>
      <polygon points="165.6,87.6 199.2,39.6 223.2,126.0" fill="#E2571E" fill-opacity=".4" stroke="#2C395C" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="36" cy="150" r="5" fill="#2C395C"/>
    </svg>`,

    tales: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <g stroke="#2C395C" stroke-width="1.8"><path d="M20 40 H300 M20 82 H300 M20 150 H300"/></g>
      <path d="M86 20 L132 170" stroke="#E2571E" stroke-width="2.4"/><path d="M150 20 L264 170" stroke="#B9A727" stroke-width="2.4"/>
      <path d="M92.2 40 L105 82" stroke="#E2571E" stroke-width="6" opacity=".45"/><path d="M165.2 40 L197 82" stroke="#B9A727" stroke-width="6" opacity=".55"/>
      <g fill="#2C395C"><circle cx="92.2" cy="40" r="4"/><circle cx="105" cy="82" r="4"/><circle cx="126" cy="150" r="4"/><circle cx="165.2" cy="40" r="4"/><circle cx="197" cy="82" r="4"/><circle cx="248.8" cy="150" r="4"/></g>
    </svg>`,
    euclides: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <polygon points="40,150 280,150 126.4,34.8" fill="#ECE8DC" stroke="none"/>
      <polygon points="40,150 126.4,150 126.4,34.8" fill="#B9A727" fill-opacity=".3"/><polygon points="126.4,150 280,150 126.4,34.8" fill="#E2571E" fill-opacity=".25"/>
      <path d="M40 150 H280" stroke="#2C395C" stroke-width="2"/><path d="M40 150 L126.4 34.8" stroke="#B9A727" stroke-width="3"/><path d="M280 150 L126.4 34.8" stroke="#E2571E" stroke-width="3"/>
      <path d="M126.4 34.8 V150" stroke="#2C395C" stroke-width="1.8" stroke-dasharray="5 5"/>
      <path d="M126.4 140 H136.4 V150" fill="none" stroke="#2C395C" stroke-width="1.3"/>
      <path d="M40 162 H124 M129 162 H280" stroke-width="3" stroke="#2C395C" opacity=".35"/>
    </svg>`,
    pi: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <circle cx="173.4" cy="62.0" r="26" fill="none" stroke="#2C395C" stroke-width="2"/>
      <path d="M147.4 62.0 H199.4" stroke="#E2571E" stroke-width="3"/>
      <path d="M24 136 H187.4" stroke="#2C395C" stroke-width="3"/>
      <rect x="24" y="144" width="50" height="12" fill="#E2571E" fill-opacity=".85"/><rect x="76" y="144" width="50" height="12" fill="#B9A727" fill-opacity=".9"/><rect x="128" y="144" width="50" height="12" fill="#E2571E" fill-opacity=".85"/>
      <rect x="180" y="144" width="7.4" height="12" fill="#2C395C" fill-opacity=".35"/>
      <text x="105.7" y="122" text-anchor="middle" font-family="Space Mono, monospace" font-size="13" fill="#2C395C">C = 3,14… · d</text>
    </svg>`,
    angulos: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <polygon points="40,146 150,146 104,40" fill="#ECE8DC" stroke="#2C395C" stroke-width="2" stroke-linejoin="round"/>
      <path d="M40 146 L68 146 A28 28 0 0 0 51.1 120.3 Z" fill="#E2571E" fill-opacity=".75"/>
      <path d="M150 146 L139.6 122 A26 26 0 0 0 124 146 Z" fill="#B9A727" fill-opacity=".85"/>
      <path d="M104 40 L93 65.2 A27.5 27.5 0 0 0 118.6 63.3 Z" fill="#2C395C" fill-opacity=".55"/>
      <path d="M190 128 H300" stroke="#2C395C" stroke-width="2"/>
      <path d="M245 128 L273 128 A28 28 0 0 0 262.5 106.2 Z" fill="#E2571E" fill-opacity=".75"/>
      <path d="M245 128 L262.5 106.2 A28 28 0 0 0 236.6 101.3 Z" fill="#2C395C" fill-opacity=".55"/>
      <path d="M245 128 L236.6 101.3 A28 28 0 0 0 217 128 Z" fill="#B9A727" fill-opacity=".85"/>
      <text x="245" y="152" text-anchor="middle" font-family="Space Mono, monospace" font-size="13" fill="#2C395C">180°</text>
    </svg>`,
    monedas: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <circle cx="70" cy="62" r="34" fill="#E4F0FC" stroke="#378ADD" stroke-width="4"/><text x="70" y="67" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="13" fill="#174A80">CARA</text>
      <circle cx="150" cy="62" r="34" fill="#FCE9E1" stroke="#E2571E" stroke-width="4"/><text x="150" y="67" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="13" fill="#8E3414">SELLO</text>
      <g fill="#2C395C" fill-opacity=".85"><rect x="208" y="120" width="18" height="30"/><rect x="232" y="80" width="18" height="70"/><rect x="256" y="78" width="18" height="72"/><rect x="280" y="118" width="18" height="32"/></g>
      <path d="M200 150 H306" stroke="#2C395C" stroke-width="2"/>
      <g font-family="Space Mono, monospace" font-size="12" font-weight="700"><text x="40" y="130" fill="#378ADD">C</text><text x="52" y="130" fill="#E2571E">S</text><text x="64" y="130" fill="#378ADD">C</text><text x="90" y="130" fill="#E2571E">S</text><text x="102" y="130" fill="#E2571E">S</text><text x="114" y="130" fill="#378ADD">C</text><text x="140" y="130" fill="#378ADD">C</text><text x="152" y="130" fill="#378ADD">C</text><text x="164" y="130" fill="#E2571E">S</text><text x="40" y="150" fill="#E2571E">S</text><text x="52" y="150" fill="#378ADD">C</text><text x="64" y="150" fill="#E2571E">S</text><text x="90" y="150" fill="#378ADD">C</text><text x="102" y="150" fill="#E2571E">S</text><text x="114" y="150" fill="#378ADD">C</text></g>
    </svg>`,
    galton: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <g fill="#2C395C"><circle cx="160.0" cy="18" r="2.2"/><circle cx="151.0" cy="29" r="2.2"/><circle cx="169.0" cy="29" r="2.2"/><circle cx="142.0" cy="40" r="2.2"/><circle cx="160.0" cy="40" r="2.2"/><circle cx="178.0" cy="40" r="2.2"/><circle cx="133.0" cy="51" r="2.2"/><circle cx="151.0" cy="51" r="2.2"/><circle cx="169.0" cy="51" r="2.2"/><circle cx="187.0" cy="51" r="2.2"/><circle cx="124.0" cy="62" r="2.2"/><circle cx="142.0" cy="62" r="2.2"/><circle cx="160.0" cy="62" r="2.2"/><circle cx="178.0" cy="62" r="2.2"/><circle cx="196.0" cy="62" r="2.2"/><circle cx="115.0" cy="73" r="2.2"/><circle cx="133.0" cy="73" r="2.2"/><circle cx="151.0" cy="73" r="2.2"/><circle cx="169.0" cy="73" r="2.2"/><circle cx="187.0" cy="73" r="2.2"/><circle cx="205.0" cy="73" r="2.2"/><circle cx="106.0" cy="84" r="2.2"/><circle cx="124.0" cy="84" r="2.2"/><circle cx="142.0" cy="84" r="2.2"/><circle cx="160.0" cy="84" r="2.2"/><circle cx="178.0" cy="84" r="2.2"/><circle cx="196.0" cy="84" r="2.2"/><circle cx="214.0" cy="84" r="2.2"/><circle cx="97.0" cy="95" r="2.2"/><circle cx="115.0" cy="95" r="2.2"/><circle cx="133.0" cy="95" r="2.2"/><circle cx="151.0" cy="95" r="2.2"/><circle cx="169.0" cy="95" r="2.2"/><circle cx="187.0" cy="95" r="2.2"/><circle cx="205.0" cy="95" r="2.2"/><circle cx="223.0" cy="95" r="2.2"/></g><path d="M79.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M97.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M115.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M133.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M151.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M169.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M187.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M205.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M223.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M241.0 106 V172" stroke="#2C395C" stroke-width="1.2"/><path d="M79 172 H241" stroke="#2C395C" stroke-width="1.6"/><rect x="81.0" y="169.8" width="14" height="2.2" fill="#378ADD" fill-opacity=".8"/><rect x="99.0" y="161.0" width="14" height="11.0" fill="#378ADD" fill-opacity=".8"/><rect x="117.0" y="141.2" width="14" height="30.8" fill="#378ADD" fill-opacity=".8"/><rect x="135.0" y="114.8" width="14" height="57.2" fill="#378ADD" fill-opacity=".8"/><rect x="153.0" y="106.0" width="14" height="66.0" fill="#378ADD" fill-opacity=".8"/><rect x="171.0" y="119.2" width="14" height="52.8" fill="#378ADD" fill-opacity=".8"/><rect x="189.0" y="143.4" width="14" height="28.6" fill="#378ADD" fill-opacity=".8"/><rect x="207.0" y="161.0" width="14" height="11.0" fill="#378ADD" fill-opacity=".8"/><rect x="225.0" y="169.8" width="14" height="2.2" fill="#378ADD" fill-opacity=".8"/>
    </svg>`,
    arbol: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <g fill="none" stroke-width="3" stroke-linecap="round"><path d="M40 90 L110 50 M110 50 L180 30 M180 30 L250 20 M180 30 L250 42" stroke="#1D9E75"/><path d="M40 90 L110 130 M110 130 L180 150 M180 150 L250 160 M180 150 L250 138" stroke="#E2571E"/><path d="M110 50 L180 70 M110 130 L180 110" stroke="#7F77DD" stroke-width="4"/><path d="M180 70 L250 64 M180 70 L250 84 M180 110 L250 98 M180 110 L250 118" stroke="#7F77DD" stroke-width="2.4"/></g>
      <g fill="#fff" stroke="#2C395C" stroke-width="2"><circle cx="110" cy="50" r="6"/><circle cx="110" cy="130" r="6"/><circle cx="180" cy="30" r="5"/><circle cx="180" cy="70" r="5"/><circle cx="180" cy="110" r="5"/><circle cx="180" cy="150" r="5"/></g><circle cx="40" cy="90" r="7" fill="#2C395C"/>
      <g font-family="Space Mono, monospace" font-size="12" font-weight="700"><text x="62" y="62" fill="#1D9E75">p</text><text x="58" y="128" fill="#E2571E">1−p</text><text x="262" y="95" fill="#7F77DD">P(0)</text></g>
    </svg>`,
    conteo: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <g fill="none" stroke-width="2.6" stroke-linecap="round"><path d="M36 90 L104 46 M36 90 L104 134" stroke="#1D9E75"/><path d="M104 46 L172 22 M104 46 L172 46 M104 46 L172 70 M104 134 L172 110 M104 134 L172 134 M104 134 L172 158" stroke="#E2571E"/></g>
      <g fill="#fff" stroke="#2C395C" stroke-width="2"><circle cx="104" cy="46" r="11"/><circle cx="104" cy="134" r="11"/><circle cx="172" cy="22" r="9"/><circle cx="172" cy="46" r="9"/><circle cx="172" cy="70" r="9"/><circle cx="172" cy="110" r="9"/><circle cx="172" cy="134" r="9"/><circle cx="172" cy="158" r="9"/></g><circle cx="36" cy="90" r="6" fill="#2C395C"/>
      <text x="252" y="100" text-anchor="middle" font-family="Space Mono, monospace" font-weight="700" font-size="26" fill="#2C395C"><tspan fill="#1D9E75">2</tspan>·<tspan fill="#E2571E">3</tspan>=6</text>
    </svg>`,
    combinatoria: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <g font-family="Space Mono, monospace" font-weight="700"><g font-size="20"><rect x="30" y="26" width="34" height="34" rx="6" fill="#E4F0FC" stroke="#378ADD" stroke-width="2.5"/><text x="47" y="50" text-anchor="middle" fill="#174A80">A</text><rect x="72" y="26" width="34" height="34" rx="6" fill="#E4F0FC" stroke="#378ADD" stroke-width="2.5"/><text x="89" y="50" text-anchor="middle" fill="#174A80">M</text><rect x="114" y="26" width="34" height="34" rx="6" fill="#E4F0FC" stroke="#378ADD" stroke-width="2.5"/><text x="131" y="50" text-anchor="middle" fill="#174A80">O</text><rect x="156" y="26" width="34" height="34" rx="6" fill="#E4F0FC" stroke="#378ADD" stroke-width="2.5"/><text x="173" y="50" text-anchor="middle" fill="#174A80">R</text></g>
      <g font-size="15" fill="#2C395C"><text x="30" y="96">ROMA · MORA</text><text x="30" y="120">OMAR · RAMO…</text></g>
      <text x="246" y="66" text-anchor="middle" font-size="30" fill="#E2571E">4!</text><text x="246" y="104" text-anchor="middle" font-size="18" fill="#2C395C">C(n,k)</text><text x="246" y="138" text-anchor="middle" font-size="18" fill="#2C395C">nᵏ</text></g>
    </svg>`,
    isometrias: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <path d="M160 14 V170" stroke="#7F77DD" stroke-width="3" stroke-dasharray="9 6"/>
      <path d="M70 140 L130 140 L84 60 Z" fill="#1D9E75" fill-opacity=".25" stroke="#1D9E75" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M250 140 L190 140 L236 60 Z" fill="#E2571E" fill-opacity=".25" stroke="#E2571E" stroke-width="3.5" stroke-linejoin="round"/>
      <g stroke="#7F77DD" stroke-width="1.6" stroke-dasharray="4 4"><path d="M84 60 H236"/><path d="M130 140 H190"/></g>
      <g font-family="Space Mono, monospace" font-weight="700" font-size="14"><text x="74" y="54" fill="#1D9E75">A</text><text x="228" y="54" fill="#E2571E">A′</text></g>
    </svg>`,
    teselaciones: `<svg viewBox="0 0 320 180" aria-hidden="true"><g stroke="#2C395C" stroke-width="1.6" stroke-linejoin="round">${(function(){let o="";const R=18,w=Math.sqrt(3)*R;for(let j=-1;j<9;j++)for(let i=-1;i<13;i++){const cx=10+i*w+(j%2?w/2:0),cy=10+j*1.5*R;let p="";for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3;p+=(cx+R*Math.cos(a)).toFixed(1)+","+(cy+R*Math.sin(a)).toFixed(1)+" ";}o+=`<polygon points="${p}" fill="${(i+j)%3===0?"#8FD1B4":(i+j)%3===1?"#7FB3E6":"#F4C46A"}"/>`;}return o;})()}</g></svg>`,
    semejanza: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <path d="M40 140 L110 140 L56 92 Z" fill="#1D9E75" fill-opacity=".22" stroke="#1D9E75" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M150 160 L290 160 L182 64 Z" fill="#E2571E" fill-opacity=".22" stroke="#E2571E" stroke-width="3.5" stroke-linejoin="round"/>
      <g font-family="Space Mono, monospace" font-weight="700"><text x="66" y="160" font-size="13" fill="#1D9E75">3</text><text x="214" y="176" font-size="13" fill="#E2571E">6</text><text x="232" y="62" font-size="22" fill="#2C395C">k = 2</text></g>
    </svg>`,
    trigonometria: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <path d="M50 150 H230" stroke="#1D9E75" stroke-width="6" stroke-linecap="round"/><path d="M230 150 V30" stroke="#E2571E" stroke-width="6" stroke-linecap="round"/><path d="M50 150 L230 30" stroke="#378ADD" stroke-width="6" stroke-linecap="round"/>
      <path d="M216 150 V136 H230" fill="none" stroke="#2C395C" stroke-width="2"/><path d="M50 150 L94 150 A44 44 0 0 0 87 126 Z" fill="#7F77DD" fill-opacity=".3" stroke="#7F77DD" stroke-width="2"/>
      <g font-family="Space Mono, monospace" font-weight="700"><text x="100" y="140" font-size="16" fill="#7F77DD">α</text><text x="240" y="96" font-size="14" fill="#E2571E">CO</text><text x="130" y="172" font-size="14" fill="#1D9E75">CA</text><text x="112" y="80" font-size="14" fill="#378ADD">H</text><text x="252" y="46" font-size="15" fill="#2C395C">sen α</text></g>
    </svg>`,
    circunferencia: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <circle cx="160" cy="92" r="72" fill="#378ADD" fill-opacity=".06" stroke="#2C395C" stroke-width="3"/>
      <path d="M108 142 A72 72 0 0 0 212 142" fill="none" stroke="#B9A727" stroke-width="7" stroke-linecap="round"/>
      <path d="M108 142 L160 20 L212 142" fill="none" stroke="#378ADD" stroke-width="4" stroke-linejoin="round"/>
      <path d="M108 142 L160 92 L212 142" fill="none" stroke="#7F77DD" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="160" cy="92" r="4" fill="#2C395C"/><circle cx="160" cy="20" r="5" fill="#fff" stroke="#378ADD" stroke-width="3"/>
      <g font-family="Space Mono, monospace" font-weight="700"><text x="160" y="68" font-size="15" fill="#378ADD" text-anchor="middle">x</text><text x="244" y="40" font-size="15" fill="#2C395C">x = α : 2</text></g>
    </svg>`,
    cuadratica: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <path d="M30 150 H290 M110 12 V172" stroke="#2C395C" stroke-width="2" opacity=".55"/>
      <path d="M176 12 V172" stroke="#B9A727" stroke-width="2.5" stroke-dasharray="6 6"/>
      <path d="M100 14 Q176 290 252 14" fill="none" stroke="#378ADD" stroke-width="5" stroke-linecap="round"/>
      <circle cx="126" cy="122" r="0" fill="none"/>
      <circle cx="176" cy="152" r="6" fill="#7F77DD"/><circle cx="110" cy="44" r="6" fill="#1D9E75"/>
      <g font-family="Space Mono, monospace" font-weight="700"><text x="200" y="168" font-size="14" fill="#7F77DD">V</text><text x="222" y="40" font-size="15" fill="#2C395C">ax² + bx + c</text></g>
    </svg>`,
    phetOnda: `<svg viewBox="0 0 320 180" aria-hidden="true"><rect x="22" y="40" width="14" height="100" rx="3" fill="#2C395C"/><path d="M36 90 C56 40 76 40 96 90 S136 140 156 90 S196 40 216 90 S256 140 276 90" fill="none" stroke="#378ADD" stroke-width="5" stroke-linecap="round"/><circle cx="76" cy="52" r="6" fill="#E2571E"/><rect x="276" y="70" width="10" height="40" fill="#B9A727"/><text x="292" y="168" font-size="13" fill="#5b6675" text-anchor="end" font-family="Space Mono, monospace" font-weight="700">PhET</text></svg>`,
    phetSonido: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M40 72 H62 L92 48 V132 L62 108 H40 Z" fill="#2C395C"/><g fill="none" stroke="#378ADD" stroke-width="4" stroke-linecap="round"><path d="M112 70 Q124 90 112 110"/><path d="M140 56 Q160 90 140 124"/><path d="M170 44 Q196 90 170 136"/><path d="M200 34 Q232 90 200 146"/></g><text x="292" y="168" font-size="13" fill="#5b6675" text-anchor="end" font-family="Space Mono, monospace" font-weight="700">PhET</text></svg>`,
    phetOptica: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M20 100 H300" stroke="#2C395C" stroke-width="1.6" opacity=".5"/><ellipse cx="160" cy="100" rx="10" ry="62" fill="#DCEBFA" stroke="#378ADD" stroke-width="2.5"/><path d="M70 100 V60" stroke="#1D9E75" stroke-width="5" stroke-linecap="round"/><path d="M240 100 V128" stroke="#E2571E" stroke-width="5" stroke-linecap="round"/><path d="M70 60 H160 L240 128 M70 60 L240 128" fill="none" stroke="#B9A727" stroke-width="2"/><text x="292" y="168" font-size="13" fill="#5b6675" text-anchor="end" font-family="Space Mono, monospace" font-weight="700">PhET</text></svg>`,
    phetMovil: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M40 150 H280 M40 150 V28" stroke="#2C395C" stroke-width="2" opacity=".6"/><path d="M40 150 Q150 150 260 40" fill="none" stroke="#378ADD" stroke-width="5" stroke-linecap="round"/><path d="M40 130 L260 80" stroke="#1D9E75" stroke-width="4" stroke-linecap="round"/><circle cx="208" cy="80" r="9" fill="#E2571E"/><path d="M208 89 V112 M208 112 L198 130 M208 112 L218 130 M196 98 H220" stroke="#E2571E" stroke-width="4" stroke-linecap="round"/><text x="292" y="168" font-size="13" fill="#5b6675" text-anchor="end" font-family="Space Mono, monospace" font-weight="700">PhET</text></svg>`,
    phetFuerza: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M20 130 H300" stroke="#2C395C" stroke-width="3"/><rect x="128" y="80" width="64" height="50" rx="4" fill="#B9A727"/><path d="M192 105 H270" stroke="#378ADD" stroke-width="6"/><path d="M270 95 L290 105 L270 115 Z" fill="#378ADD"/><path d="M128 105 H74" stroke="#E2571E" stroke-width="6"/><path d="M74 95 L54 105 L74 115 Z" fill="#E2571E"/><text x="292" y="168" font-size="13" fill="#5b6675" text-anchor="end" font-family="Space Mono, monospace" font-weight="700">PhET</text></svg>`,
    phetEnergia: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M24 40 Q90 160 160 150 T296 40" fill="none" stroke="#2C395C" stroke-width="5" stroke-linecap="round"/><circle cx="74" cy="104" r="11" fill="#E2571E"/><rect x="212" y="54" width="18" height="46" fill="#378ADD"/><rect x="236" y="76" width="18" height="24" fill="#1D9E75"/><path d="M206 100 H262" stroke="#2C395C" stroke-width="1.5"/><text x="292" y="168" font-size="13" fill="#5b6675" text-anchor="end" font-family="Space Mono, monospace" font-weight="700">PhET</text></svg>`,
    generico: `<svg viewBox="0 0 320 180" aria-hidden="true"><g fill="none" stroke="#2C395C" stroke-width="1.6"><circle cx="160" cy="90" r="46" stroke-dasharray="2 5"/><ellipse cx="160" cy="90" rx="96" ry="26" transform="rotate(-18 160 90)"/></g><circle cx="160" cy="90" r="16" fill="#E2571E"/><circle cx="248" cy="62" r="5" fill="#B9A727"/></svg>`
  };

  /* Láminas de la portada de Simulaciones, una por área (clave = id del área en datos.js) */
  const DIBUJOS_AREA = {
    numeros: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M30 118 H290 M280 111 L290 118 L280 125 M40 111 L30 118 L40 125" fill="none" stroke="#2C395C" stroke-width="2.4" stroke-linecap="round"/><path d="M70 110 V126 M115 110 V126 M160 107 V129 M205 110 V126 M250 110 V126" stroke="#2C395C" stroke-width="2"/><path d="M160 118 L205 118 L205 73 Z" fill="#B9A727" fill-opacity=".4" stroke="#2C395C" stroke-width="2"/><path d="M205 73 A63.6 63.6 0 0 1 223.6 118" fill="none" stroke="#E2571E" stroke-width="2" stroke-dasharray="4 4"/><circle cx="223.6" cy="118" r="6" fill="#E2571E"/><g font-family="Lexend, sans-serif" font-weight="600" fill="#2C395C" text-anchor="middle" font-size="15"><text x="70" y="148">−2</text><text x="115" y="148">−1</text><text x="160" y="148">0</text><text x="205" y="148">1</text><text x="228" y="148" fill="#E2571E">√2</text></g></svg>`,
    geometria: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M60 146 L104 36 L148 146 Z" fill="#E2571E" fill-opacity=".3" stroke="#2C395C" stroke-width="2.2" stroke-linejoin="round"/><path d="M82 91 H126" stroke="#2C395C" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="222" cy="92" r="54" fill="#B9A727" fill-opacity=".3" stroke="#2C395C" stroke-width="2.2"/><ellipse cx="222" cy="92" rx="54" ry="15" fill="none" stroke="#2C395C" stroke-width="1.6"/><path d="M222 92 H276" stroke="#E2571E" stroke-width="3"/><circle cx="222" cy="92" r="4" fill="#2C395C"/></svg>`,
    algebra: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M50 138 H276 M96 160 V22" stroke="#2C395C" stroke-width="2" stroke-linecap="round"/><path d="M112 26 Q172 262 232 26" fill="none" stroke="#E2571E" stroke-width="3.6"/><path d="M66 152 L258 40" stroke="#B9A727" stroke-width="3"/><circle cx="172" cy="144" r="5.5" fill="#2C395C"/><text x="268" y="34" font-size="20" font-family="Lexend, sans-serif" font-weight="600" fill="#2C395C" text-anchor="middle">f(x)</text></svg>`,
    probabilidad: `<svg viewBox="0 0 320 180" aria-hidden="true"><rect x="48" y="58" width="76" height="76" rx="12" fill="#ECE8DC" stroke="#2C395C" stroke-width="2.4"/><g fill="#E2571E"><circle cx="67" cy="77" r="6.5"/><circle cx="105" cy="77" r="6.5"/><circle cx="86" cy="96" r="6.5"/><circle cx="67" cy="115" r="6.5"/><circle cx="105" cy="115" r="6.5"/></g><path d="M156 146 H288" stroke="#2C395C" stroke-width="2.2" stroke-linecap="round"/><g fill="#B9A727" fill-opacity=".55" stroke="#2C395C" stroke-width="1.6"><rect x="164" y="122" width="20" height="24"/><rect x="188" y="86" width="20" height="60"/><rect x="212" y="52" width="20" height="94"/><rect x="236" y="86" width="20" height="60"/><rect x="260" y="122" width="20" height="24"/></g></svg>`,
    fisica: `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M30 60 Q56 10 82 60 T134 60 T186 60 T238 60 T290 60" fill="none" stroke="#E2571E" stroke-width="3.4"/><path d="M30 60 H290" stroke="#2C395C" stroke-width="1.2" stroke-dasharray="3 5"/><path d="M40 152 H280" stroke="#2C395C" stroke-width="2.4" stroke-linecap="round"/><rect x="120" y="112" width="54" height="40" rx="3" fill="#B9A727" fill-opacity=".6" stroke="#2C395C" stroke-width="2"/><path d="M174 132 H236" stroke="#2C395C" stroke-width="4"/><path d="M234 122 L252 132 L234 142 Z" fill="#2C395C"/></svg>`
  };

  /* Áreas con sus simulaciones. Las que no tengan un área válida van a «Otras», para que ninguna se pierda. */
  function areasSim() {
    const sims = SITIO.simulaciones || [];
    const areas = (SITIO.areasSimulaciones || []).map((a) => ({ ...a, sims: sims.filter((x) => [].concat(x.area || []).includes(a.id)) }));
    const otras = sims.filter((x) => !areas.some((a) => a.sims.includes(x)));
    if (otras.length) areas.push({ id: "otras", nombre: "Otras simulaciones", descripcion: "Más herramientas para explorar.", sims: otras });
    return areas.filter((a) => a.sims.length);
  }
  const cuentaSim = (n) => `${n} ${n === 1 ? "simulación" : "simulaciones"}`;

  function tarjetaSim(x, i) {
    const externo = /^https?:/.test(x.url || "") ? ` target="_blank" rel="noopener"` : "";
    const n = String(i + 1).padStart(2, "0");
    return `
      <article class="sim">
        <a class="sim__lamina" href="${esc(x.url)}"${externo} aria-hidden="true" tabindex="-1">
          ${DIBUJOS_SIM[x.dibujo] || DIBUJOS_SIM.generico}
          <span class="sim__codigo">Fig. S${n}</span>
        </a>
        <div class="sim__cuerpo">
          ${x.cursos ? `<span class="item__meta">${esc(x.cursos)}</span>` : ""}
          <h2 class="sim__titulo">${esc(x.nombre)}</h2>
          ${x.descripcion ? `<p class="item__desc">${esc(x.descripcion)}</p>` : ""}
          ${(x.temas || []).length ? `<ul class="sim__temas">${x.temas.map((t) => `<li class="insignia insignia--vacia">${esc(t)}</li>`).join("")}</ul>` : ""}
          <div class="item__acciones"><a class="boton" href="${esc(x.url)}"${externo}>Abrir simulación <span aria-hidden="true">→</span></a></div>
        </div>
      </article>`;
  }

  /* Portada: una tarjeta por área */
  function vistaSimulaciones() {
    const areas = areasSim();
    const lista = areas.length ? `<div class="sims sims--areas">${areas.map((a) => `
      <a class="sim sim--area" href="#simulaciones-${esc(a.id)}">
        <span class="sim__lamina">${DIBUJOS_AREA[a.id] || DIBUJOS_SIM.generico}</span>
        <span class="sim__cuerpo">
          <span class="item__meta">${cuentaSim(a.sims.length)}</span>
          <h2 class="sim__titulo">${esc(a.nombre)}</h2>
          <span class="item__desc">${esc(a.descripcion || "")}</span>
          <span class="acceso__ir">Ver simulaciones <span aria-hidden="true">→</span></span>
        </span>
      </a>`).join("")}</div>` : `<div class="vacio">${planetaVacio}<p>Pronto habrá simulaciones.</p></div>`;
    return `
      ${cabecera("§ 02", "Laboratorio", "Simulaciones", "Herramientas interactivas para manipular, desarmar y medir. Elige un área para comenzar.")}
      <div class="franja-modular" aria-hidden="true"></div>
      <section class="seccion"><div class="contenedor">${lista}</div></section>`;
  }

  /* Página de un área: #simulaciones-<id> */
  function vistaAreaSim(id) {
    const areas = areasSim();
    const a = areas.find((x) => x.id === id);
    if (!a) return vistaNoEncontrada();
    const phet = a.sims.some((x) => /phet\.colorado/.test(x.url || ""));
    return `
      ${cabecera("§ 02", "Laboratorio", esc(a.nombre), esc(a.descripcion || "") + (phet ? " Las de PhET (Universidad de Colorado) se abren en su sitio." : ""), `<a href="#simulaciones">← Todas las áreas</a>`)}
      <div class="franja-modular" aria-hidden="true"></div>
      <section class="seccion"><div class="contenedor">
        <nav class="oc-filtros" aria-label="Áreas de simulaciones">${areas.map((x) => `<a class="oc-filtro" href="#simulaciones-${esc(x.id)}"${x === a ? ` aria-current="page"` : ""}>${esc(x.nombre)} <span class="insignia insignia--vacia">${x.sims.length}</span></a>`).join("")}</nav>
        <div class="sims">${a.sims.map(tarjetaSim).join("")}</div>
      </div></section>`;
  }

  /* Al volver desde una simulación con «← Órbita Matemática», se muestra su área y no la portada. */
  let vueltaRevisada = false;
  function areaDeVuelta() {
    if (vueltaRevisada) return "";
    vueltaRevisada = true;
    const m = document.referrer.match(/\/(simulaciones\/[^/?#]+\.html)/);
    const a = m && document.referrer.startsWith(location.origin) && areasSim().find((x) => x.sims.some((s) => s.url === m[1]));
    return a ? a.id : "";
  }

  /* ---------- Órbita Curiosa ---------- */
  const marcoFoto = `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="1" y="1" width="118" height="78" fill="none" stroke="currentColor" stroke-dasharray="3 4"/><circle cx="60" cy="40" r="16" fill="none" stroke="currentColor"/><ellipse cx="60" cy="40" rx="30" ry="9" fill="none" stroke="currentColor" transform="rotate(-18 60 40)"/><circle cx="86" cy="31" r="2.6" fill="currentColor"/></svg>`;
  const claveArea = (a) => String(a || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function vistaCuriosa() {
    const items = SITIO.curiosa || [];
    const areas = [];
    items.forEach((d) => { if (!areas.includes(d.area)) areas.push(d.area); });
    const premiados = items.filter((d) => d.premio).length;

    const ficha = (d, i) => {
      const num = String(i + 1).padStart(2, "0");
      const sello = d.premio
        ? `<span class="oc-sello"><span class="oc-sello__ig" aria-hidden="true">Ig</span>${esc(d.premio)}</span>`
        : `<span class="oc-sello oc-sello--otro">Curiosidad · sin premio</span>`;
      const foto = d.imagen
        ? `<img src="${esc(d.imagen)}" alt="${esc(d.imagenAlt || d.titulo)}" loading="lazy" onerror="this.closest('.oc-ficha__figura').classList.add('oc-ficha__figura--vacia');this.remove()">`
        : "";
      return `
        <article class="oc-ficha" data-area="${esc(claveArea(d.area))}" id="oc-${num}">
          <header class="oc-ficha__cabeza">
            <span class="oc-ficha__codigo">OC·${num}</span>
            <span class="oc-ficha__area">${esc(d.area)}</span>
            <span class="oc-ficha__anio">${esc(d.anio)}</span>
          </header>
          <figure class="oc-ficha__figura${foto ? "" : " oc-ficha__figura--vacia"}">
            ${sello}
            ${foto}
            <div class="oc-ficha__hueco" aria-hidden="true">${marcoFoto}<span>Espacio para imagen</span><small>${esc(d.imagen || "materiales/curiosa/…")}</small></div>
          </figure>
          <div class="oc-ficha__cuerpo">
            <h3 class="oc-ficha__titulo" lang="en">${esc(d.titulo)}</h3>
            ${d.traduccion ? `<p class="oc-ficha__traduccion">${esc(d.traduccion)}</p>` : ""}
            <dl class="oc-ficha__datos">
              <div><dt>Autores</dt><dd>${esc(d.autores)}</dd></div>
              <div><dt>Publicado en</dt><dd>${esc(d.revista)} · <b>${esc(d.anio)}</b></dd></div>
            </dl>
            <p class="oc-ficha__resumen">${esc(d.resumen)}</p>
            ${d.contexto ? `<div class="oc-ficha__contexto"><span class="oc-ficha__rotulo">Quiénes lo hicieron</span><p>${esc(d.contexto)}</p></div>` : ""}
            ${d.conexion ? `<p class="oc-ficha__clase"><span class="oc-ficha__rotulo">En la sala de clases</span>${esc(d.conexion)}</p>` : ""}
            <div class="oc-ficha__pie">
              <a class="boton boton--chico" href="${esc(d.enlace)}" target="_blank" rel="noopener">Leer el artículo original <span aria-hidden="true">↗</span></a>
              ${d.doi ? `<span class="oc-ficha__doi">DOI ${esc(d.doi)}</span>` : ""}
            </div>
          </div>
        </article>`;
    };

    const filtros = areas.length > 1 ? `
      <div class="oc-filtros" role="group" aria-label="Filtrar por área">
        <button type="button" class="oc-filtro" data-filtro="todas" aria-pressed="true">Todas <span class="insignia insignia--vacia">${items.length}</span></button>
        ${areas.map((a) => `<button type="button" class="oc-filtro" data-filtro="${esc(claveArea(a))}" aria-pressed="false">${esc(a)} <span class="insignia insignia--vacia">${items.filter((d) => d.area === a).length}</span></button>`).join("")}
      </div>` : "";

    const cuerpo = items.length ? `
      <aside class="oc-intro">
        <div class="oc-intro__sello" aria-hidden="true"><span>Ig</span><small>Nobel</small></div>
        <div>
          <h2>¿Qué es el Premio Ig Nobel?</h2>
          <p>Desde 1991, la revista <i>Annals of Improbable Research</i> premia investigaciones que <b>primero hacen reír y después hacen pensar</b>. Todas las de esta sección son reales y salieron en revistas científicas. ${premiados} de ellas ganaron un Ig Nobel; las demás son rarezas que merecían estar aquí.</p>
        </div>
      </aside>
      ${filtros}
      <div class="oc-rejilla">${items.map(ficha).join("")}</div>
      <p class="oc-vacio" hidden>No hay fichas en esta área.</p>`
      : `<div class="vacio">${planetaVacio}<p>Pronto habrá investigaciones curiosas.</p></div>`;

    return `
      ${cabecera("§ 04", "Ciencia improbable", "Órbita Curiosa", "Investigaciones reales, publicadas en revistas serias, sobre las preguntas más inesperadas de la física y la matemática.")}
      <div class="franja-modular" aria-hidden="true"></div>
      <section class="seccion"><div class="contenedor">${cuerpo}</div></section>`;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filtro]");
    if (!b) return;
    const f = b.dataset.filtro;
    document.querySelectorAll("[data-filtro]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    let visibles = 0;
    document.querySelectorAll(".oc-ficha").forEach((c) => { const ver = f === "todas" || c.dataset.area === f; c.hidden = !ver; if (ver) visibles++; });
    const v = document.querySelector(".oc-vacio"); if (v) v.hidden = visibles > 0;
  });

  function vistaTareas() {
    let url = (SITIO.formularioTareas || "").trim();
    let cuerpo;
    if (url) {
      if (/docs\.google\.com\/forms/.test(url) && !/embedded=true/.test(url)) {
        url += (url.includes("?") ? "&" : "?") + "embedded=true";
      }
      cuerpo = `
        <div class="aviso" style="margin-bottom:1.4rem">
          <h3>Antes de enviar</h3>
          <ul class="pasos">
            <li>Ingresa con tu cuenta de Google (la del colegio, si tienes una).</li>
            <li>Indica tu nombre, curso y la tarea que entregas.</li>
            <li>Sube tu archivo (PDF o foto clara) y presiona <strong>Enviar</strong>.</li>
          </ul>
          <a class="boton boton--chico boton--borde" href="${esc(url.replace("embedded=true", ""))}" target="_blank" rel="noopener">Abrir el formulario en pestaña nueva</a>
        </div>
        <div class="tareas-marco"><iframe src="${esc(url)}" title="Formulario de entrega de tareas" loading="lazy">Cargando…</iframe></div>`;
    } else {
      cuerpo = `
        <div class="aviso">
          <h3>El formulario de entrega aún no está activo</h3>
          <p>Mientras tanto, sigue las indicaciones de tu profesor en clases.</p>
        </div>`;
    }
    return `
      ${cabecera("§ 04", "Entregas", "Entregar tarea", "Tu trabajo llega directamente al profesor.")}
      <section class="seccion"><div class="contenedor">${cuerpo}</div></section>`;
  }


  /* ---------- Sección Juegos: estética arcade ---------- */
  function rayosArcade() {
    let l = "";
    for (let i = 0; i < 96; i++) {
      const ang = (i / 96) * Math.PI * 2 + (i % 3) * 0.012;
      const r0 = 150 + (i % 5) * 18, r1 = 1300;
      const x0 = 500 + Math.cos(ang) * r0, y0 = 300 + Math.sin(ang) * r0 * 0.62;
      const x1 = 500 + Math.cos(ang) * r1, y1 = 300 + Math.sin(ang) * r1 * 0.62;
      l += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke-width="${i % 4 === 0 ? 1.6 : 0.7}"/>`;
    }
    let d = "";
    for (let y = 6; y < 600; y += 12) for (let x = 6; x < 1000; x += 12) {
      const dist = Math.hypot((x - 500) / 1.6, y - 300);
      if (dist > 250) continue;
      const r = 2.6 * (1 - dist / 250);
      if (r > 0.3) d += `<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}"/>`;
    }
    return `<svg class="arcade__rayos" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g stroke="#2C395C" stroke-opacity=".22">${l}</g>
      <g fill="#2C395C" fill-opacity=".5">${d}</g>
      <g fill="none" stroke="#2C395C" stroke-opacity=".5"><circle cx="500" cy="300" r="118"/><circle cx="500" cy="300" r="126" stroke-dasharray="2 5"/></g>
      <circle cx="500" cy="300" r="70" fill="#E2571E"/>
      <path d="M430 318 h140 M436 336 h128" stroke="#A92717" stroke-width="7"/>
    </svg>`;
  }

  function barras(ancho = 140) {
    const anchos = [2, 1, 3, 1, 1, 4, 1, 2, 1, 3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3];
    let x = 0, r = "";
    anchos.forEach((w, i) => { if (i % 2 === 0) r += `<rect x="${x}" width="${w}" height="20"/>`; x += w + 1; });
    return `<svg class="arcade__barras" viewBox="0 0 ${x} 20" style="width:${ancho}px" aria-hidden="true"><g fill="#2C395C">${r}</g></svg>`;
  }

  function vistaJuegos() {
    const cats = SITIO.juegos || [];
    const lista = cats.length ? `<div class="cartuchos">${cats.map((j, ji) => {
      const href = j.url ? esc(j.url) : `#juego-${encodeURIComponent(j.id)}`;
      const externo = /^https?:/.test(j.url || "") ? ` target="_blank" rel="noopener"` : "";
      const n = String(ji + 1).padStart(2, "0");
      return `
      <a class="cartucho" href="${href}"${externo}>
        <span class="cartucho__etiqueta"><span>J${n}</span><span>1 jugador</span></span>
        <span class="cartucho__cuerpo">
          <h3 class="cartucho__titulo">${esc(j.nombre)}</h3>
          <p class="cartucho__desc">${esc(j.descripcion || "")}</p>
          <span class="cartucho__pie">
            <span class="cartucho__start">▶ Jugar</span>
            <span class="cartucho__codigo">ORB-J${n} · 2026</span>
          </span>
        </span>
      </a>`;
    }).join("")}</div>` : `<div class="vacio">${planetaVacio}<p>Pronto habrá juegos.</p></div>`;
    return `
      <section class="arcade">
        ${rayosArcade()}
        <div class="contenedor arcade__interior">
          <div class="arcade__datos arcade__datos--izq">SYS.ORBITA // 01<br>θ = 45° · r = 1,0<br>Δt = 60 s</div>
          <div class="arcade__datos arcade__datos--der">Créditos 00<br>Récord ———<br>Nivel ∞</div>
          <p class="arcade__sup">Órbita Matemática presenta</p>
          <h1 class="arcade__titulo" data-texto="Juegos">Juegos</h1>
          <p class="arcade__bajada">Entrena tu cálculo mental jugando</p>
          <p class="arcade__ficha">Inserta una ficha<span class="arcade__cursor">_</span></p>
          <div class="arcade__pie">
            <span>Cálculo · velocidad · precisión</span>
            ${barras(120)}
          </div>
        </div>
      </section>
      <section class="seccion seccion--arcade"><div class="contenedor">${lista}</div></section>`;
  }

  function vistaJuego(id) {
    const j = (SITIO.juegos || []).find((x) => x.id === id);
    if (!j) return vistaNoEncontrada();
    const enlaces = (j.enlaces || []).length ? `
      <div class="seccion__cabecera" style="margin-top:3rem"><h2>Más para jugar</h2></div>
      <div class="lista">${j.enlaces.map((e) => `
        <article class="item item--simulacion">
          <span class="item__titulo">${esc(e.titulo)}</span>
          ${e.descripcion ? `<p class="item__desc">${esc(e.descripcion)}</p>` : ""}
          <div class="item__acciones"><a class="boton boton--chico" href="${esc(e.url)}" target="_blank" rel="noopener">Jugar</a></div>
        </article>`).join("")}</div>` : "";
    return `
      ${cabecera("§ 02", "Juegos", esc(j.nombre), esc(j.descripcion || ""), `<a href="#juegos">← Todos los juegos</a>`)}
      <section class="seccion"><div class="contenedor">
        ${j.integrado === "kakooma" ? `<div id="kakooma"></div>` : ""}
        ${enlaces}
      </div></section>`;
  }

  /* ---------- Kakooma ---------- */
  const KAK_MODOS = {
    suma:   { nombre: "Suma",            op: (a, b) => a + b, signo: "+" },
    mult:   { nombre: "Multiplicación",  op: (a, b) => a * b, signo: "·" },
    entero: { nombre: "Números enteros", op: (a, b) => a + b, signo: "+" }
  };
  const KAK_NIVELES = {
    basico:     { nombre: "Básico",     cantidad: 4, max: { suma: 10, mult: 6,  entero: 8 } },
    intermedio: { nombre: "Intermedio", cantidad: 5, max: { suma: 25, mult: 10, entero: 15 } },
    avanzado:   { nombre: "Avanzado",   cantidad: 6, max: { suma: 60, mult: 15, entero: 30 } }
  };
  const RONDAS = 10;
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const fmt = (n) => (n < 0 ? `(−${-n})` : String(n));
  const fmtNum = (n) => (n < 0 ? `−${-n}` : String(n));

  function soluciones(nums, op) {
    const sol = [];
    nums.forEach((x, i) => {
      for (let j = 0; j < nums.length; j++) for (let k = j + 1; k < nums.length; k++) {
        if (j !== i && k !== i && op(nums[j], nums[k]) === x) sol.push({ i, a: nums[j], b: nums[k] });
      }
    });
    return sol;
  }

  function generarRonda(modo, nivel) {
    const M = KAK_MODOS[modo], N = KAK_NIVELES[nivel], max = N.max[modo];
    const min = modo === "entero" ? -max : (modo === "mult" ? 2 : 1);
    for (let intento = 0; intento < 500; intento++) {
      let a = azar(min, max), b = azar(min, max);
      if (modo === "entero" && a >= 0 && b >= 0) a = -azar(1, max);
      const t = M.op(a, b);
      const set = new Set([a, b, t]);
      if (set.size < 3) continue;
      const lo = modo === "mult" ? 2 : min, hi = modo === "mult" ? max * max : (modo === "entero" ? max : max * 2);
      let guard = 0;
      while (set.size < N.cantidad && guard++ < 200) {
        // distractores cercanos al objetivo para que no sea obvio
        const d = Math.random() < 0.5 ? t + azar(-6, 6) : azar(lo, hi);
        if (d !== 0) set.add(d);
      }
      const nums = [...set].sort(() => Math.random() - 0.5);
      const sol = soluciones(nums, M.op);
      const unicos = new Set(sol.map((x) => x.i));
      if (unicos.size === 1 && nums.length === N.cantidad) return { nums, sol: sol[0] };
    }
    return generarRonda("suma", "basico");
  }

  function montarKakooma(raiz) {
    let modo = "suma", nivel = "basico", ronda = 0, aciertos = 0, inicio = 0, actual = null, bloqueado = false, reloj = null;

    function selector(nombre, opciones, valor) {
      return `<div class="kak__grupo" role="radiogroup" aria-label="${nombre}">${Object.entries(opciones).map(([k, v]) =>
        `<button class="kak__opcion ${k === valor ? "activa" : ""}" data-${nombre}="${k}" role="radio" aria-checked="${k === valor}">${v.nombre}</button>`).join("")}</div>`;
    }

    function pantallaInicio() {
      clearInterval(reloj);
      raiz.innerHTML = `
        <div class="kak">
          <div class="kak__panel">
            <h2>¿Cómo se juega?</h2>
            <p>En cada ronda aparecen varios números. <strong>Solo uno</strong> de ellos es el resultado de operar otros dos. ¡Encuéntralo lo más rápido que puedas!</p>
            <p class="kak__ejemplo">Ejemplo: <span>3</span><span>9</span><span>5</span><span>4</span> → la respuesta es <strong>9</strong>, porque 5 + 4 = 9.</p>
            <h3>Operación</h3>${selector("modo", KAK_MODOS, modo)}
            <h3>Nivel</h3>${selector("nivel", KAK_NIVELES, nivel)}
            <button class="boton kak__empezar" id="kak-empezar">¡Despegar! · ${RONDAS} rondas</button>
          </div>
        </div>`;
      raiz.querySelectorAll("[data-modo]").forEach((b) => b.onclick = () => { modo = b.dataset.modo; pantallaInicio(); });
      raiz.querySelectorAll("[data-nivel]").forEach((b) => b.onclick = () => { nivel = b.dataset.nivel; pantallaInicio(); });
      raiz.querySelector("#kak-empezar").onclick = empezar;
    }

    function empezar() {
      ronda = 0; aciertos = 0; inicio = Date.now();
      clearInterval(reloj);
      reloj = setInterval(() => { const t = raiz.querySelector("#kak-tiempo"); if (t) t.textContent = segundos(); }, 200);
      siguiente();
    }
    const segundos = () => ((Date.now() - inicio) / 1000).toFixed(1).replace(".", ",") + " s";

    function siguiente() {
      if (ronda >= RONDAS) return fin();
      ronda++; bloqueado = false;
      actual = generarRonda(modo, nivel);
      raiz.innerHTML = `
        <div class="kak">
          <div class="kak__marcador">
            <span>Ronda <strong>${ronda}</strong> de ${RONDAS}</span>
            <span>Aciertos <strong>${aciertos}</strong></span>
            <span>Tiempo <strong id="kak-tiempo">${segundos()}</strong></span>
          </div>
          <div class="kak__barra"><span style="width:${((ronda - 1) / RONDAS) * 100}%"></span></div>
          <p class="kak__consigna">¿Qué número es ${modo === "mult" ? "el producto" : "la suma"} de otros dos?</p>
          <div class="kak__tablero kak__tablero--${actual.nums.length}">
            ${actual.nums.map((n, i) => `<button class="kak__num" data-i="${i}">${fmtNum(n)}</button>`).join("")}
          </div>
          <p class="kak__retro" id="kak-retro" aria-live="polite">&nbsp;</p>
          <div class="kak__pie"><button class="boton boton--chico boton--borde" id="kak-salir">Salir</button></div>
        </div>`;
      raiz.querySelectorAll(".kak__num").forEach((b) => b.onclick = () => responder(+b.dataset.i, b));
      raiz.querySelector("#kak-salir").onclick = pantallaInicio;
    }

    function responder(i, boton) {
      if (bloqueado) return;
      const M = KAK_MODOS[modo], s = actual.sol;
      const retro = raiz.querySelector("#kak-retro");
      const explic = `${fmtNum(actual.nums[s.i])} = ${fmt(s.a)} ${M.signo} ${fmt(s.b)}`;
      const botones = raiz.querySelectorAll(".kak__num");
      if (i === s.i) {
        bloqueado = true; aciertos++;
        boton.classList.add("correcto");
        botones.forEach((b) => { const v = actual.nums[+b.dataset.i]; if (v === s.a || v === s.b) b.classList.add("parte"); });
        retro.innerHTML = `<strong>¡Correcto!</strong> ${explic}`;
        setTimeout(siguiente, 900);
      } else {
        bloqueado = true;
        boton.classList.add("error");
        raiz.querySelectorAll(".kak__num")[s.i].classList.add("correcto");
        retro.innerHTML = `<strong>Casi.</strong> La respuesta era ${explic}`;
        setTimeout(siguiente, 1900);
      }
    }

    function fin() {
      clearInterval(reloj);
      const t = segundos();
      const msj = aciertos === RONDAS ? "¡Misión perfecta!" : aciertos >= 7 ? "¡Gran vuelo!" : aciertos >= 4 ? "Buen intento, sigue practicando." : "Vuelve a intentarlo, ¡tú puedes!";
      raiz.innerHTML = `
        <div class="kak">
          <div class="kak__panel kak__panel--fin">
            <h2>${msj}</h2>
            <div class="kak__resultado">
              <div><span>${aciertos}/${RONDAS}</span>aciertos</div>
              <div><span>${t}</span>tiempo total</div>
            </div>
            <p>${KAK_MODOS[modo].nombre} · nivel ${KAK_NIVELES[nivel].nombre.toLowerCase()}</p>
            <div class="heroe__botones" style="justify-content:center">
              <button class="boton" id="kak-otra">Jugar otra vez</button>
              <button class="boton boton--borde" id="kak-config">Cambiar nivel</button>
            </div>
          </div>
        </div>`;
      raiz.querySelector("#kak-otra").onclick = empezar;
      raiz.querySelector("#kak-config").onclick = pantallaInicio;
    }

    pantallaInicio();
    return () => clearInterval(reloj);
  }
  let desmontarJuego = null;

  function vistaNoEncontrada() {
    return `
      <section class="seccion"><div class="contenedor">
        <div class="vacio">${planetaVacio}<h2>Perdidos en el espacio</h2><p>No encontramos esta página.</p><p style="margin-top:1rem"><a class="boton" href="#inicio">Volver al inicio</a></p></div>
      </div></section>`;
  }

  /* ---------- enrutador ---------- */
  function navegar() {
    const ruta = decodeURIComponent((location.hash || "").replace(/^#\/?/, ""));
    if (ruta === "contenido") { main.focus(); return; }
    const vuelta = areaDeVuelta();
    if (ruta === "simulaciones" && vuelta) { location.replace("#simulaciones-" + vuelta); return; }
    const vista = ruta.startsWith("curso-") ? "curso" : ruta.startsWith("juego-") ? "juego" : (ruta || "inicio");
    if (desmontarJuego) { desmontarJuego(); desmontarJuego = null; }
    let html, activa = "inicio", titulo = SITIO.titulo;

    if (vista === "inicio") html = vistaInicio();
    else if (vista === "cursos") { html = vistaCursos(); activa = "cursos"; titulo = "Cursos · " + SITIO.titulo; }
    else if (vista === "curso") {
      const id = ruta.slice(6);
      const c = cursoPorId(id);
      html = vistaCurso(id); activa = "cursos";
      if (c) titulo = `${c.asignatura} ${c.nombre} · ${SITIO.titulo}`;
    }
    else if (vista.startsWith("simulaciones-")) {
      const s = areasSim().find((x) => x.id === vista.slice(13));
      html = vistaAreaSim(vista.slice(13)); activa = "simulaciones";
      if (s) titulo = `${s.nombre} · Simulaciones · ${SITIO.titulo}`;
    }
    else if (vista === "simulaciones") { html = vistaSimulaciones(); activa = "simulaciones"; titulo = "Simulaciones · " + SITIO.titulo; }
    else if (vista === "juegos") { html = vistaJuegos(); activa = "juegos"; titulo = "Juegos · " + SITIO.titulo; }
    else if (vista === "juego") {
      const j = (SITIO.juegos || []).find((x) => x.id === ruta.slice(6));
      html = vistaJuego(ruta.slice(6)); activa = "juegos";
      if (j) titulo = `${j.nombre} · ${SITIO.titulo}`;
    }
    else if (vista === "difusion") { html = vistaDifusion(); activa = "difusion"; titulo = "Observatorio · " + SITIO.titulo; }
    else if (vista === "curiosa") { html = vistaCuriosa(); activa = "curiosa"; titulo = "Órbita Curiosa · " + SITIO.titulo; }
    else if (vista === "tareas") { html = vistaTareas(); activa = "tareas"; titulo = "Entregar tarea · " + SITIO.titulo; }
    else html = vistaNoEncontrada();

    main.innerHTML = html;
    main.dataset.vista = vista;
    const k = document.getElementById("kakooma");
    if (k) desmontarJuego = montarKakooma(k);
    document.title = titulo;
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("activo", a.dataset.ruta === activa));
    $("#nav").classList.remove("abierto");
    $("#menu-boton").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  /* ---------- saltos dentro de la página de un curso ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-salto]");
    if (!a) return;
    e.preventDefault();
    const destino = document.getElementById(a.dataset.salto);
    if (destino) destino.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- visor de videos y simulaciones ---------- */
  const visor = $("#visor");
  const iframe = $("#visor-iframe");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-visor]");
    if (!b) return;
    $("#visor-titulo").textContent = b.dataset.titulo || "Material";
    $("#visor-externo").href = b.dataset.externo || b.dataset.visor;
    iframe.src = b.dataset.visor;
    visor.showModal();
  });
  function cerrarVisor() { visor.close(); }
  $("#visor-cerrar").addEventListener("click", cerrarVisor);
  visor.addEventListener("close", () => { iframe.src = "about:blank"; });
  visor.addEventListener("click", (e) => { if (e.target === visor) cerrarVisor(); });

  /* ---------- menú móvil ---------- */
  $("#menu-boton").addEventListener("click", () => {
    const nav = $("#nav");
    const abierto = nav.classList.toggle("abierto");
    $("#menu-boton").setAttribute("aria-expanded", String(abierto));
  });

  /* ---------- inicio ---------- */
  $("#marca-titulo").textContent = SITIO.titulo;
  $("#pie-docente").textContent = SITIO.docente;
  $("#pie-formacion").innerHTML = (SITIO.formacion || []).map(esc).join("<br>");
  $("#pie-colegio").textContent = SITIO.colegio;
  window.addEventListener("hashchange", navegar);
  navegar();
})();
