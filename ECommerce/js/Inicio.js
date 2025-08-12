/* --------------------------
       variables globales
----------------------------*/


/* --------------------------
       funciones globales
----------------------------*/
function representarCardsProductos() {
    let cards = '' 

    if(productos.length) {    //si los productos son diferentes a 0, osea que no hay productos, q aparezca el cartel q creo
    for(let i=0; i<productos.length; i++) {
        let producto = productos[i]
   cards +=  `<section>
                    <h3>${producto.nombre}</h3> 
                    <img src=" ${producto.foto}" alt="${producto.nombre}"> 
                    <p><b>Precio:</b> $${producto.precio}</p>
                    <p><b>Stock:</b> ${producto.stock}</p>
                    <p><b>Marca:</b> ${producto.marca}</p>
                    <p><b>Categoría:</b> ${producto.categoria}</p>
                    <p><b>Detalles:</b> ${producto.detalles}</p>
                    <br>
                    <p><b style="color:crimson;">Envío: </b> ${producto.envio? 'Si':'No'}</p>
            
                </section>`
                }
}
else cards+= '<h2>No se encontraron productos para mostrar</h2>'

 document.querySelector('.section-cards-body').innerHTML = cards
}

function start() {
console.warn(document.querySelector('title').textContent)   //la ejecucion está en el main
representarCardsProductos()
}