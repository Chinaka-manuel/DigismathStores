let dropDown = document.querySelector('.drop_down')
let dropList = document.querySelector('.drop_list')


const showDrop = ()=>{
    if(dropDown.style.display === "block"){
        dropDown.style.display ="none"
    }else{
        dropDown.style.display = "block"
    }
}