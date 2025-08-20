let name = prompt(`ismingiz nima`)
let surname = prompt(`familyangiz nima`)
let age = prompt(`yoshingizni kiriting`)

let choose = prompt(`ismingiz katta yoki kichik harfligini tanlang \n 1) Katta \n 2) Kichik`)

let heading = document.querySelector(`h1`)

if(choose == `1`){
    heading.innerHTML = `1.ISM : ${name.toLocaleUpperCase()} <br>
    2.FAMILIYA : ${surname.toLocaleUpperCase()} <br>
    3.YOSH : ${age}`
}else if(choose == `2`){
    heading.innerHTML = `1.ism : ${name.toLocaleLowerCase()} <br>
    2.iamiliya : ${surname.toLocaleLowerCase()} <br>
    3.yosh : ${age.toLocaleLowerCase()}`
}else{
    alert(`noto'g'ri tanlov`)
}








