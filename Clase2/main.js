


// si pasa esto = hace esto, y sino  hace lo otro


/* let nombre = prompt("ingresa tu nombre")


if(nombre=="kevin"){
    alert("hola kevin, bienvenido")
}else if (nombre=="luciano")   {
    alert("hola luciano")
}else if(nombre== "enol"){
    alert("hola enol")
}else{
    alert("bienvenido/a "+nombre)
} */





/* let agua= "caliente"


if(agua == "caliente"){
    alert("tomamos mate")
}else if(agua=="tibia"){
    alert("esperemos a que se caliente")
}else{
    alert("nada")
}

 */





/* 
let edad= 18

if(edad >18){
    alert("sos mayor de edad, pasa")
}else{
    alert("sos menor, no podes ingresar")
} */


/* 

= asingacion
== comparacion
=== comparacion extricta
*/



/* let numero = 5
let numero2 = "5"

if(numero == numero2){ //false

}

alert(numero+numero2) */

/* && || != */


/* 

alert("venda algo, escucho ofertas")

let ofertaBase = 2500

let ofertaDelUsuario =  parseInt(prompt("ingresa tu oferta"))    


if(ofertaDelUsuario>= ofertaBase){
    alert("gracias por tu compra")
}else if(ofertaDelUsuario <=1200){
alert("toca de aca, sos un rata")
}else if(ofertaDelUsuario>1200 && ofertaDelUsuario<2000){
    alert("estirate un poco mas")
}else{
    alert("tu oferta no se entiende, por favor ingresa solo numeros")
} */




//estrucutra del for

//desde hasta actualizacion





/* for(let i=0; i<5; i++){
console.log("estoy iterando "+ i)
}
 */

//while




/* let pochoclo = true


while(pochoclo === true){
    console.log("ya estan listos los pochoclos")
    pochoclo = confirm("desea continuar?")

} */


/* let contador = 1


while(contador<5){
    console.log("el valor es menor a 5")
    contador++
}

 */




//do-while



/* let contador = 6

do{
    console.log("el valor del contador es ... blablabla")
    contador++

}while(contador <5) */



/* 
pedir usser y pass, sacar si se equivoca 3 veces (===)

variables *
contador para los errores (bucle)
pedir datos con prompt (usser y pass)
condicional
validacion de datos
*/


let intentos= 1
let identificar = true

do{

let usuario = prompt("ingresa tu usuario, te quedan "+intentos)
if(usuario=== null){
    break
}

if(usuario=== "seba romiti" && intentos<=3){
    alert("bienvenido seba")
    identificar= false
}else{
    alert("no se reconoce el usuario")
    intentos++
    if(intentos>3){
        alert("usted supero los 3 intentos")
        break
    }
}
}while(identificar)


