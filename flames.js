let formup=document.getElementById("formup")
let lovers_list=[]
let lovers=JSON.parse(localStorage.getItem("lovers"))

function event(){
    let boy=document.getElementById("boy")
    let girl=document.getElementById("girl")

    let filtered_list=[]
    let flames=["F","L","A","M","E","S"]
    let content=document.querySelector(".content")
    let output=document.getElementById("output")
    let boyfriend=boy.value
    let girlfriend=girl.value
    
    if (lovers==null){
        lovers_list.push({"boyfriend":boyfriend,"girlfriend":girlfriend})
        localStorage.setItem("lovers",JSON.stringify(lovers_list))
    }
    else{
        for (let i=0;i<lovers.length;i++){
            lovers_list.push(lovers[i])
        }
        lovers_list.push({"boyfriend":boyfriend,"girlfriend":girlfriend})
        localStorage.setItem("lovers",JSON.stringify(lovers_list))

    }



    let both_list=[]
    for (let b=0;b<boyfriend.length;b++){
        for (let g=0;g<girlfriend.length;g++){
            if (boyfriend[b]==girlfriend[g]){
                if (both_list.includes(boyfriend[b])){}
                else{
                    both_list.push(boyfriend[b])
                }

            }
        }
    }
    let combined_list=[]
    
    for (let i=0;i<boyfriend.length;i++){
        combined_list.push(boyfriend[i])
    }
    for (let j=0;j<girlfriend.length;j++){
        combined_list.push(girlfriend[j])
    }

    for (let h=0;h<combined_list.length;h++){
        if (both_list.includes(combined_list[h])){}
        else{
            filtered_list.push(combined_list[h])
        }

    }
    let count = filtered_list.length
    let index = 0;
    while (flames.length>1){
        index = (index+count - 1) % flames.length;
        flames.splice(index, 1);
    }

    let result=flames[0]

    if (boyfriend=="" ||  girlfriend==""){
            content.style.visibility="hidden"
            output.innerHTML=""
    }
    else{
        if (result=="F"){
            content.style.visibility="visible"
            output.innerHTML=`${girlfriend} consider ${boyfriend} as her friend`
        }
        else if(result=="L"){
            content.style.visibility="visible"
            output.innerHTML=`${girlfriend} have love towards ${boyfriend}`
        } 
        else if(result=="A"){
            content.style.visibility="visible"
            output.innerHTML=`${girlfriend} have affection towards ${boyfriend}`
        }
        else if(result=="M"){
            content.style.visibility="visible"
            output.innerHTML=`${girlfriend} wants to marry ${boyfriend}`
        }
        else if(result=="E"){
            content.style.visibility="visible"
            output.innerHTML=`${girlfriend} consider you as enemy and doesn't like you ${boyfriend}`
        }
        else if(result=="S"){
            content.style.visibility="visible"
            output.innerHTML=`${girlfriend} want to smash ${boyfriend} `
        }
        else{
            content.style.visibility="hidden"
            output.innerHTML=""
        }
    }
    
}


formup.addEventListener("click",()=>{
    event()
})

document.addEventListener("keydown",(click)=>{
    if (click.key=="Enter"){
        event()
    }
})