
debugger
let  productos = [
        { nombre: "coca cola", precio: 1},
        { nombre: "pepsi cola", precio: 2},
        { nombre: "aceite girasol", precio: 3},
    ] 
let productoMayor = [0]
let productoMenor = [0]
let sumaPrecios = 0

for (let i = 0; i < productos.length; i++){
    const producto = productos[i]
    if (producto.precio > productoMayor.precio){
        productoMayor = producto;
    } else{
        productoMenor = producto;
    }
    sumaPrecios += producto.precio;
}
    const promedio = sumaPrecios / productos.length;
    console.log( productoMayor, productoMenor, promedio)
