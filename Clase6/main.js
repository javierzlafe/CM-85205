




/* const frutas=[123,456,789,369,258,147,753,951,426,749]
 */

 //       --FOREACH--

 //FOREACH():ejecutar una funcion para cada elemento del array
 //se podria decir que es como un for. pero aplicado mas facil a un array


/*  frutas.forEach(   
    function(x){
        console.log(x *0.80)
 }
 )  */



            //--MAP--


    //map(): crea UN NUEVO ARRAY con el resultado de llamar a una funcion


/* const precios =[123,456,789,369,258,147]

const blackFriday=  precios.map(  
    function(p){
       return p*0.80
    }
   )


   console.log(precios) */





   //FIND

   //find(): busca un elemento en el array que cunmpla con cierta condicion
   //DEVUELVE EL PRIMER ELEMENTO QUE CUMPLE CON ESTO


/* const numeros=[1,2,3,4,5]

const encontrado= numeros.find(  (algo)=> algo==3)

console.log(encontrado) */ 



// FILTER


//filter(): crea un nuevo array con TODOS LOS ELEMENTOS  que pasen ese filtro



/* const numeros=[1,2,3,4,5]

const numerosPares= numeros.filter( (num)=>num % 2!==0)

console.log(numerosPares) */





/* let nombres=["juan","pepe","nora"]

nombres.some((x)=> x=="lionel")
 */


//REDUCE


/* let productosEnCarrito=[1000,2000,3000,4,5,6]

const precioFinal = productosEnCarrito.reduce( (acumulador, elemento)=>{
   return acumulador+elemento
}   )

console.log(precioFinal) */



/* let precio= [1,2,5,6,4,98,32,1,856341,68,321,684,21,68,4]



const menorMayor= precio.sort((a, b) => a - b)

const mayorMenor = menorMayor.reverse() */




const productos= function(nombre,precio,stock){
    this.nombre = nombre
    this.precio = precio
    this.stock = stock
}

let producto1 = new productos("lenovo", 3500000,20)
let producto2 = new productos("celular", 3500000,20)
let producto3 = new productos("lenovo tab", 3500000,20)
let producto4 = new productos("samsung galaxy", 3500000,20)
let producto5 = new productos("xiaomi", 3500000,20)

let lista= [producto1,producto2,producto3,producto4,producto5]




function filtrarProductos(){  //
    let palabraClave= prompt("ingrea el producto que queres buscar").trim().toUpperCase() //
    let resultado= lista.filter( (producto)=> producto.nombre.toUpperCase().includes(palabraClave))

    if(resultado.length >0){
        console.table(resultado)
    }else{
        alert("no se encontro producto buscado")
    }
}

filtrarProductos()