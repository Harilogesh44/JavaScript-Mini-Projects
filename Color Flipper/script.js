const button=document.getElementById("btn")
const colortext = document.getElementById("color")
const wrap=document.getElementById("wrap")

const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F']

button.addEventListener('click',loop)

function loop(){
    let hexcolor='#'
    for(let i=1;i<=6;i++){
        hexcolor += randomHexValue()
        }
    wrap.style.backgroundColor = hexcolor
    colortext.innerHTML=hexcolor

}

function randomHexValue(){
    let randomIndex = Math.floor(Math.random()*16)
    return hex[randomIndex]
}



// let arr=["Hari","Vicky","gowtham"]

// arr.forEach((val,index,arr)=>{
//     arr[index++]=val.toUpperCase()
// })

// console.log(arr)


// let array=["Hari","Vicky","gowtham"]

// let upper = array.map(val => val.toUpperCase())

// console.log(priceINR)


// arr = ['CSE', 'IT', 'AIDS', 'AIML', 'ECE']

// arr.forEach( val =>{

//     const opt = document.createElement('option')
//     opt.textContent = val
//     opt.value = val
//     document.getElementById('branch').appendChild(opt)
    

// });

//Filter

let cost = ['100', '344', '492', '48', '349', '23'];

lessThan100 = cost.filter(x => x>100)

console.log(lessThan100)