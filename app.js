  let inp=document.querySelector("input")
  let buttons=document.querySelectorAll("button")

  for(let btn of buttons){
    btn.addEventListener('click',function(event){
        let btnText=event.target.innerText

        if(btnText==='C'){
            inp.value=""
        }else if(btnText==="="){
            try{
                inp.value=eval(inp.value)
            }
            catch{
                inp.value="invalid"
            }
        }
        else{
            inp.value=inp.value+btnText
        }
    })
  }