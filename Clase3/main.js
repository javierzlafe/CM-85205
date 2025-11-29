/* function nombre de la function(){
    cuerpo que hace la funcion
} */



/* function saludar(){
    let nombre= prompt("pone tu nombre")
    alert("bienvenido/a "+nombre)
}


saludar()
 */



/* function identificar(){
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

}
 */





/* function Saludar(nombre){
    alert("hola "+nombre)
}


Saludar("lucas") */



/* function sumar(a,b){
   let resultado= a + b 
    alert(resultado)
}

sumar(5,62)  */





/* let carrito = function(a,b){
return a+b
}



function conEnvio(carrito){
    let envio= 15+carrito
}
 */






function normal(a,b){
    let resultado= a+b
    alert(resultado)
}


let anonima= function(a,b){
    return a+b
}



let flecha= (a,b)=> a+b



let x=(a,b)=>alert(a+b)