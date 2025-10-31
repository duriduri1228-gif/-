document.addEventListener("DOMContentLoaded",()=>{

    let btnAllMetu = document.querySelector(".btn-all-menu")
    let hiddenGnb = document.querySelector(".hidden-gnb")
    let btnClose = document.querySelector(".btn-close")

    btnAllMetu.addEventListener("click",()=>{
        hiddenGnb.classList.add("on")
    
    btnClose.addEventListener("click",()=>{
        hiddenGnb.classList.remove("on")
    })        
    })

    let mobileGnbLi = document.querySelectorAll(".gnb-smart>li")
    mobileGnbLi.forEach((li,index)=>{
        li.addEventListener("click",()=>{
            li.classList.toggle("on")
        })
    })

})