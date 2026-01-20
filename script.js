// let number = Number(prompt("Son kiriting: "));

// if (number % 3 == 0 && number % 5 == 0) {
//     alert("Bu son 5 ga va 3 ga bo'linadi");
// }

// if (number % 3 != 0 && number % 5 != 0) {
//     alert("Bu son 5 ga va 3 ga bo'limaydi");
// }

// else if (number % 3 == 0) {
//     alert("Bu son 3 ga bo'linadi");
// } 

// else if (number % 5 == 0) {
//     alert("Bu son 5 ga bo'linadi");
// }

// else {
//     alert("Son kiriting!")
// }


// let distance = Number(prompt("Masofa kiriting: "));

// let on_foot = 3.6;
// let bicycle = 20.1;
// let car = 70;
// let airplane = 800;

// let time_on_foot = distance / on_foot;
// let time_on_bicycle = distance / bicycle;
// let time_on_car = distance / car;
// let time_on_airplane = distance / airplane;

// alert("Piyoda: " + Math.floor(time_on_foot) + " soat");
// alert("Velosipedda: " + Math.floor(time_on_bicycle) + " soat");
// alert("Mashinada: " + Math.floor(time_on_car) + " soat");

// if (time_on_airplane > 0){
//     alert("Samolyotda: " + Math.floor(time_on_airplane) + " soat");
// }

// else {
//     alert("Samalyot shartmas")
// }


let input = document.querySelector('.input')
let timeFoot = document.querySelector('.vaqt')
let timeBike = document.querySelector('.vaqt1')
let timeCar = document.querySelector('.vaqt2')
let timePlane = document.querySelector('.vaqt3')

function findTime(masofa, tezlik) {
    let vaqt = masofa / tezlik

    let soat = Math.floor(vaqt)
    let minutQoldiq = (vaqt - soat) * 60
    let minut = Math.floor(minutQoldiq)
    let soniya = Math.floor((minutQoldiq - minut) * 60)

    return {
        soat, 
        minut,
        soniya 
    }
}
  
function masofaFunc() {
    let masofa = Number(input.value)

    let foot = 3.6
    let bike = 20.1
    let car = 70
    let plane = 800

    let foot_result = findTime(masofa, foot)
    let bike_result = findTime(masofa, bike)
    let car_result = findTime(masofa, car)
    let plane_result = findTime(masofa, plane)

    timeFoot.innerHTML = `${foot_result.soat} soat ${foot_result.minut} minut ${foot_result.soniya} sekund`
    timeBike.innerHTML = `${bike_result.soat} soat ${bike_result.minut} minut ${bike.soniya} sekund`
    timeCar.innerHTML = `${car_result.soat} soat ${car_result.minut} minut ${car_result.soniya} sekund`
    timePlane.innerHTML = `${plane_result.soat} soat ${plane_result.minut} minut ${plane_result.soniya} sekund`

}

  // foot
//   let totalFoot = distance / foot
//   let hour_foot = Math.floor(totalFoot)
//   let car_result.minut_foot = (totalFoot - hour_foot) * 60
//   let minute_foot = Math.floor(minuteCalc_foot)
//   let second_foot = Math.floor((minuteCalc_foot - minute_foot) * 60)

  // bike
//   let totalBike = distance / bike
//   let hour_bike = Math.floor(totalBike)
//   let minuteCalc_bike = (totalBike - hour_bike) * 60
//   let bike_result.soat = Math.floor(minuteCalc_bike)
//   let bike.soniya = Math.floor((minuteCalc_bike - bike_result.soat) * 60)

  // car
//   let totalCar = distance / car
//   let car_result = Math.floor(totalCar)
//   let minuteCalc_car = (totalCar - car_result) * 60
//   let minute_car = Math.floor(minuteCalc_car)
//   let second_car = Math.floor((minuteCalc_car - minute_car) * 60)

  // plane
//   let totalPlane = distance / plane
//   let hour_plane = Math.floor(totalPlane)
//   let minuteCalc_plane = (totalPlane - hour_plane) * 60
//   let minute_plane = Math.floor(minuteCalc_plane)
//   let second_plane = Math.floor((minuteCalc_plane - minute_plane) * 60)




