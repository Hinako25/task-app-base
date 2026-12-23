document.addEventListener('DOMcontentLoaded',function(){
    const inputCalender = document.querySelector("#inputCalender")
    const dateResult = document.querySelector("#dateResult");

    inputCalender.addEventListener("change", (e) =>{
        dateResult.textContent = e.target.value;
    })

})