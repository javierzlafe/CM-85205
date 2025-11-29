
  //propiedad: el contenido
    //clave:valor

/* let persona={
  nombre: "emanuel",
  apellido: "medina",
  direccion:{
    calle:"av. siempre viva",
    numero:1234
  }
}

console.log(persona.direccion.calle)
 */


//OBJETO CONSTRUCTOR || FUNCION CONSTRUCTORA

/* function Producto(nombre,precio,stock){
    this.nombre = nombre
    this.precio = precio
    this.stock = stock

    this.info= function(){
        console.log(`hola, el producto es `+this.nombre+ " y el precio es de " +this.precio)
    }

    this.precioFinal= ()=>{console.log("el precio final es "+this.precio *1.21)}
}
                     
const producto1 = new Producto("teclado", 150000,15)
const producto2 = new Producto("mouse",25000,30)


console.log(producto2.info())
console.log(producto2.precioFinal())




class Producto{

    constructor(nombre, precio,stock){
        this.nombre = nombre
        this.precio = precio
        this.stock = stock
    }

    info(){
        console.log(console.log("el precio final es "+this.precio *1.21))
    }
}
 */




//hay 4 metodos para el uso de storage

/* setItem()
getItem()
removeItem()
clear() */



localStorage.setItem('nombre',"Kevin")



