let centimeters = +prompt('Введіть довжину ребра куба у сантиметрах')
console.log(`Довжина реба куба ${centimeters} см`)

let extent = centimeters ** 3;
console.log(`Об'єм куба ${extent} (V)`)

let lateralSurfaceArea = 4 * extent **2;
console.log(`Площа бічної поверхні куба ${lateralSurfaceArea} (S)`)