const productosPorPagina = 6;
let paginaActual = 1;
const productos = [

{
    img: "img/cama.jpg",
    titulo: "Cama Ortopédica para Perros Grandes",
    categoria: "Descanso",
    descripcion: "Cama con espuma viscoelástica de alta densidad, ideal para proteger las articulaciones de tu mascota. Funda lavable y base impermeable.",
    precio: "₡23500"
  },
  {
    img: "img/rascador.jpg",
    titulo: "Rascador de Árbol para Gatos",
    categoria: "Juguetes",
    descripcion: "Torre de 3 niveles con postes de cuerda de sisal natural, hamaca cómoda y juguetes colgantes para el entretenimiento felino.",
    precio: "₡30900"
  },
  {
    img: "img/alimento.jpg",
    titulo: "Alimento Premium para Cachorros (15kg)",
    categoria: "Alimentación",
    descripcion: "Croquetas ricas en proteínas y DHA para un desarrollo cerebral y óseo saludable en cachorros de todas las razas.",
    precio: "₡33000"
  },
  {
    img: "img/dispensador.jpg",
    titulo: "Dispensador Automático de Agua",
    categoria: "Accesorios",
    descripcion: "Fuente de agua circulante con filtro de carbón activado de triple acción. Capacidad de 2.5 litros, ultra silenciosa.",
    precio: "₡14900"
  },
  {
    img: "img/juguete.jpg",
    titulo: "Juguete Mordedor de Caucho Natural",
    categoria: "Juguetes",
    descripcion: "Juguete ultra resistente diseñado para masticadores fuertes. Se puede rellenar con premios o crema de cacahuete.",
    precio: "₡6500"
  },
  {
    img: "img/arnes.jpg",
    titulo: "Arnés Antijaloneos Ergonómico",
    categoria: "Paseo",
    descripcion: "Arnés ajustable con reflectantes nocturnos y doble anillo de sujeción para un control seguro y cómodo durante el paseo.",
    precio: "₡10500"
  },
  {
    img: "img/snack.jpg",
    titulo: "Snacks Dentales para Perros Pequeños",
    categoria: "Alimentación",
    descripcion: "Bolsa de 30 barritas masticables que ayudan a reducir la acumulación de sarro y refrescan el aliento de tu mejor amigo.",
    precio: "₡4500"
  },
  {
    img: "img/shampoo.jpg",
    titulo: "Champú Hipoalergénico de Avena",
    categoria: "Higiene",
    descripcion: "Fórmula natural e hidratante para mascotas con piel sensible o alergias. Libre de parabenos y con aroma suave.",
    precio: "₡7200"
  },
  {
    img: "img/cortauñas.jpg",
    titulo: "Cortauñas Profesional con Luz LED",
    categoria: "Higiene",
    descripcion: "Herramienta de corte seguro que ilumina la línea de sangre de la uña para evitar cortes excesivos. Incluye lima integrada.",
    precio: "₡8500"
  },
  {
    img: "img/transportadora.jpg",
    titulo: "Transportadora de Viaje Homologada",
    categoria: "Accesorios",
    descripcion: "Maleta de transporte con ventilación de malla en los cuatro lados, ideal para viajes en avión o visitas al veterinario.",
    precio: "₡18000"
  }


];


function mostrarProductos(){

    const contenedor =
    document.getElementById(
        "contenedorProductos"
    );

    contenedor.innerHTML = "";

    const inicio =
    (paginaActual - 1) *
    productosPorPagina;

    const fin =
    inicio + productosPorPagina;

    const productosPagina =
    productos.slice(inicio, fin);

    productosPagina.forEach(producto => {

        const columna =
        document.createElement("div");

        columna.className =
        "col-md-4 mb-4";

        columna.innerHTML = `

        <div class="card producto-card h-100">

            <img src="${producto.img}"
                 class="card-img-top">

            <div class="card-body">

                <h5 class="card-title">
                    ${producto.titulo}
                </h5>

                <span class="badge bg-primary mb-2">
                    ${producto.categoria}
                </span>

                <p>
                    ${producto.descripcion}
                </p>

                <h4 class="text-primary">
                    ${producto.precio}
                </h4>

                <button
                    class="btn btn-primary w-100 comprar-btn">
                    Comprar
                </button>

            </div>

        </div>

        `;

        contenedor.appendChild(columna);

    });

mostrarPaginacion();

iniciarBotonesComprar();
iniciarAnimaciones();
}


function mostrarPaginacion(){

    const paginacion =
    document.getElementById(
        "paginacion"
    );

    paginacion.innerHTML = "";

    const totalPaginas =
    Math.ceil(
        productos.length /
        productosPorPagina
    );

    for(let i=1; i<=totalPaginas; i++){

        const li =
        document.createElement("li");

        li.className =
        `page-item ${
            i===paginaActual
            ? "active"
            : ""
        }`;

        const enlace = document.createElement("button");

enlace.className =
"page-link";

enlace.textContent = i;

enlace.addEventListener(
    "click",
    () => {
        paginaActual = i;
        mostrarProductos();
    }
);

li.appendChild(enlace);
        li.addEventListener(
            "click",
            (e)=>{

                e.preventDefault();

                paginaActual = i;

                mostrarProductos();

                window.scrollTo({
                    top:
                    document.getElementById(
                        "productos"
                    ).offsetTop - 100,
                    behavior:"smooth"
                });

            }
        );

        paginacion.appendChild(li);
    }
}

// ESPERAR A QUE CARGUE LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    iniciarContadores();
    iniciarBotonTop();
        mostrarProductos();
    iniciarBotonesComprar();
    iniciarAnimaciones();

});
// CONTADORES ANIMADOS
function iniciarContadores(){
    const contadores =
    document.querySelectorAll(".contador");
    contadores.forEach(contador => {
        const objetivo =
        parseInt(
            contador.getAttribute("data-numero")
        );
        let valorActual = 0;
        const incremento =
        objetivo / 100;
        const actualizar = () => {
            valorActual += incremento;
            if(valorActual < objetivo){
                contador.innerText =
                Math.floor(valorActual);
                requestAnimationFrame(actualizar);
            }else{
                contador.innerText =
                objetivo.toLocaleString();
            }
        };
        actualizar();
    });
}
// BOTÓN VOLVER ARRIBA
function iniciarBotonTop(){
    const boton =
    document.getElementById("btnTop");
    window.addEventListener("scroll", () => {
        if(window.scrollY > 300){//si el usuario ha bajado 300 pixeles se muestra
            boton.classList.add("mostrar");
        }else{
            boton.classList.remove("mostrar");
        }
    });
    boton.addEventListener("click", () => {
        window.scrollTo({
            top:0,
            behavior:"smooth"//desplazamiento suave, sino se coloca se hace de una vez
        });
    });
}
// MENSAJE AL COMPRAR
function iniciarBotonesComprar(){
    const botones =
    document.querySelectorAll(".comprar-btn");
    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            alert(
                "Producto agregado al carrito."
            );
        });
    });
}
// ANIMACIONES DE SCROLL
function iniciarAnimaciones(){
    const elementos =
    document.querySelectorAll(
        ".producto-card, .testimonial"
    );
    const observer =
    new IntersectionObserver(
        entradas => {
            entradas.forEach(entrada => {
                if(entrada.isIntersecting){
                    entrada.target.classList.add(
                        "visible"
                    );
                }
            });
        },
        {
            threshold:0.2
        }
    );
    elementos.forEach(elemento => {
        observer.observe(elemento);
    });
}
// CAMBIO DE COLOR DEL MENÚ
window.addEventListener("scroll", () => {
    const navbar =
    document.querySelector(".navbar");
    if(window.scrollY > 100){
        navbar.classList.add("navbar-scroll");
    }else{
        navbar.classList.remove(
            "navbar-scroll"
        );
    }
});
// SCROLL SUAVE MENÚ
document
.querySelectorAll('a[href^="#"]')
.forEach(enlace => {
    enlace.addEventListener( "click",
        function(e){
            e.preventDefault();
            const destino =
            document.querySelector(
                this.getAttribute("href")
            );
            if(destino){
                destino.scrollIntoView({
                    behavior:"smooth"
                });
            }
        }
    );

});

// INICIALIZAR EMAILJS
  emailjs.init("-TnYXHmlLs1TEvYxF");

  const formulario = document.getElementById("formulario");

  formulario.addEventListener("submit", function(e){

      e.preventDefault();

      emailjs.sendForm(
          "service_gp05qlf",
          "template_2nws4ii",
          this
      )
      .then(() => {
          document.getElementById("success").style.display = "block";
          formulario.reset();
      })
      .catch((error) => {
          alert("Error al enviar");
          console.log(error);
      });

  });
