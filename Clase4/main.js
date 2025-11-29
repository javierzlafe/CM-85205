/* let array = [1,"dos",true]
//indice     0   1    2  


alert(array[1]) */


/* 
let frutas= ["manzana","banana","pera"]

let frutaFavorita = frutas[1]

alert(frutaFavorita) */





//let numeros=[1,2,3,4,5]




//let numeros2= [6,7,8,9,10]

/* console.log(numeros[3]+numeros2[2])


numeros[2]=17 */
//console.log(numeros[64])



/*
ejeplo objeto.
 let persona={
    nombre: "belen",
    edad: 28,
    ciudad:"sanluis"
}  */


//Propiedades y metodos de los array


//length:cuenta la cantidad de propiedades que hay
/* 
const miArray= ["marca",3, "palabra","auto"]

console.log(miArray.length)



const numeros=  [1,2,3,4,5]

for(let i=0 ; i<numeros.length;i++){

}

 */





//push  agregar un elemento al final del array


/* let frutas= ["manzana","banana","pera"]

frutas.push("kiwi")


console.log(frutas) */



//pop(): elimina el ultimo elemento del array 

/* frutas.pop()
console.log(frutas) */


//shift():Elimina el primer elemento del array


/* frutas.shift() */

//unshift(): agrega al principio del array algo
/* 
frutas.unshift("sandia")
console.log(frutas)

 */
//slice(): retorna una copia de una parte del array, parametros (desde,hasta)
//OJO: no toma en cuenta la ultima poosicion asignada

/* 
const copia = frutas.slice(0,2)

console.log(copia)

 */

//splice(): cambia el contenido del array ELIMINANDO los elemnos y reemplazandolos
//frutas.splice(0,2)
//aca si me toma el ultimo parametro


//concat(): une 2 o mas array


/* const perros = ["negrito","puqui", "el manchita"]
const gatos = ["mishi","garfield", "salem"]

const mascotas = perros.concat(gatos)
console.log(mascotas)

 */


//INCLUDES me permite saber si un elemento existe o no dentro del array. y retorna true o false

//const nombres=["kevin", "fede", "enzo", "franco"]

//console.log(nombres.includes("seba"))


/* para comentar todo el bloque seleccionado alt +shift+a */



//indexOf(): retorna la posicion del elemento en cuestion.
//si el elemento no existe, retorna -1 


/* 
let palabraClave= prompt("blabla")

const posiciones = nombres.indexOf(palabraClave)
console.log(posiciones)






if(posiciones){
    function login()
}else{
    function noReconozcoUsser
} */




let productos=[]

function agregarProducto(){
    let producto= prompt("agrega un producto")
    if(producto==""){
        alert("el campo no puede estar vacio")
    }

    productos.push(producto) 

}

