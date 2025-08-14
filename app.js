
let userscore=0;
let compscore=0;
let choices=document.querySelectorAll(".i");
let msg=document.querySelector("#result");
let resultbox=document.querySelector(".result-box");
let userscorebox=document.querySelector("#user-score");
let compscorebox=document.querySelector("#comp-score");
let showwinner=(userwin)=>{
    
    if(userwin){
       
        userscore++;
        
        msg.innerText="you win!";
        resultbox.style.backgroundColor="green";
        userscorebox.innerText=userscore;
    }
    else{
        compscore++;
        msg.innerText="you lose!";
        resultbox.style.backgroundColor="red";
        compscorebox.innerText=compscore;

    }
    

};
let result=()=>{
    console.log("its a tie");
   
    msg.innerText="its a tie!";
    resultbox.style.backgroundColor="blue"
   
   
};
let gencompchoice=()=>{
    let arr=["rock","paper","scissors"];
    let randomidx=Math.floor((Math.random()*3));
    return arr[randomidx];
}
let playgame=(userchoice)=>{
    console.log(userchoice);
    let compchoice=gencompchoice();
    console.log(compchoice);
    if(userchoice===compchoice){
        result();
       
    }else{
    let userwin=true;
    if(userchoice==="rock"){
         userwin = compchoice==="paper"?false:true;
    }
    else if(userchoice==="paper"){
        userwin=compchoice==="rock"?true:false;
    }
    else {
        userwin=compchoice==="rock"?false:true;    
    }
     showwinner(userwin);
    }
    
   
   
    


}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        
       let userchoice=choice.getAttribute("id");
       playgame(userchoice);

       


    })
})