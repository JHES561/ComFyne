const whatsappNumber = "3117776335"; // <-- numero personal

const products = [
    {
        name: "Mouse ergonómico vertical",
        price: 89000,
        image: "img/products/mouse-ergonomico.jpg"
    },
  {
    name: "Mouse inalámbrico recargable",
    price: 75000,
    image: "img/products/mouse-inalambrico.jpg"
  },
  {
    name: "Mouse gamer RGB",
    price: 120000,
    image: "img/products/mouse-gamer.jpg"
  },
  {
    name: "Trackball ergonómico",
    price: 135000,
    image: "img/products/trackball.jpg"
  },
{
  name: "Teclado ergonómico dividido",
  price: 210000,
  image: "img/products/teclado-ergonomico-dividido.jpg"
},
{
  name: "Teclado mecánico low-profile",
  price: 190000,
  image: "img/products/teclado-mecanico-low.jpg"
},
{
  name: "Teclado inalámbrico slim",
  price: 98000,
  image: "img/products/teclado-inalambrico-slim.jpg"
},
{
  name: "Teclado con reposamuñecas",
  price: 125000,
  image: "img/products/teclado-reposamunecas.jpg"
},
{
  name: "Teclado numérico USB",
  price: 45000,
  image: "img/products/teclado-numerico-usb.jpg"
},
{
    name: "Soporte ergonómico para laptop",
    price: 85000,
    image: "img/products/soporte-laptop.jpg"
},
{
    name: "Base elevadora ajustable",
    price: 110000,
    image: "img/products/base-elevadora.jpg"
},
{
    name: "Soporte doble para monitores",
    price: 260000,
    image: "img/products/soporte-doble-monitor.jpg"
},
{
    name: "Brazo articulado para monitor",
    price: 230000,
    image: "img/products/brazo-monitor.jpg"
},
{
    name: "Apoya pies ergonómico",
    price: 70000,
    image: "img/products/apoya-pies.jpg"
},
{
    name: "Audífonos con micrófono",
    price: 99000,
    image: "img/products/audifonos-microfono.jpg"
},
{
    name: "Headset gamer liviano",
    price: 150000,
    image: "img/products/headset-gamer.jpg"
},
{
    name: "Micrófono USB",
    price: 165000,
    image: "img/products/microfono-usb.jpg"
},
{
    name: "Cámara web Full HD",
    price: 140000,
    image: "img/products/camara-web.jpg"
},
{
    name: "Barra de sonido compacta",
    price: 180000,
    image: "img/products/barra-sonido.jpg"
}
,
{
    name: "Hub USB-C 6 en 1",
    price: 115000,
    image: "img/products/hub-usbc-6en1.jpg"
},
{
    name: "Adaptador USB-C a HDMI",
    price: 65000,
    image: "img/products/adaptador-usbc-hdmi.jpg"
},
{
    name: "Regleta con protección",
    price: 72000,
    image: "img/products/regleta-proteccion.jpg"
},
{
    name: "Cargador rápido USB-C",
    price: 98000,
    image: "img/products/cargador-usbc-rapido.jpg"
},
{
    name: "Power bank para laptop",
    price: 190000,
    image: "img/products/powerbank-laptop.jpg"
},{
    name: "Kit limpieza pantallas",
    price: 35000,
    image: "img/products/kit-limpieza-panta.jpg"
},
{
    name: "Aire comprimido teclado",
    price: 30000,
    image: "img/products/aire-comprimido-teclado.jpg"
},
{
    name: "Lámpara LED escritorio",
    price: 88000,
    image: "img/products/lampara-led-escritorio.jpg"
},
{
    name: "Organizador de cables",
    price: 28000,
    image: "img/products/organizador-cables.jpg"
},
{
    name: "Reposamuñecas de gel",
    price: 42000,
    image: "img/products/reposamunecas-gel.jpg"
},

{
    name: "Combo oficina ergonómica",
    price: 520000,
    image: "img/products/combo-oficina-ergono.jpg"
},
{
    name: "Combo home office",
    price: 880000,
    image: "img/products/combo-home-office.jpg"
}

];

const container = document.getElementById("products");

products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.onclick = () => {
        const msg = `Hola, estoy interesado en el producto: ${p.name} por $${p.price.toLocaleString("es-CO")}`;
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank");
    };

    card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <div class="price">$${p.price.toLocaleString("es-CO")}</div>
    `;

    container.appendChild(card);
});

