let boxes=document.querySelectorAll(".box");
let reset_btn=document.querySelector(".reset-btn");
let new_btn=document.querySelector("#new-btn");
let msg=document.querySelector("#msg");
let winning=document.querySelector(".winner");
let turnO=true;
let count=0;

const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const reset_game=()=>{
   turnO=true;
   enable_button();
   winning.classList.add("hide")
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO===true){
            box.innerText="O";
            if(box.innerText==="O"){
               box.style.color="blue";
            }
            turnO=false;
        }
        else{
             box.innerText="X";
            turnO=true;
        }
        box.disabled=true
        count++;
       let isWinner= winner();

       if(count===9 && !isWinner){
    msg.innerText="Draw";
    winning.classList.remove("hide");
}

       
    })
    
});


const disable_button=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enable_button=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const showWinner=(win)=>{
  msg.innerText=`Congratulation Winner is ${win}`;
  winning.classList.remove("hide");
  disable_button();
}

const winner=()=>{
    for (let pattern of winpattern){
        let p1=boxes[pattern[0]].innerText;
        let p2=boxes[pattern[1]].innerText;
        let p3=boxes[pattern[2]].innerText;

        if(p1 !="" && p2 !="" &&  p3 !=""){
            if(p1===p2 && p2===p3){
                console.log("Winner",p1);
                showWinner(p1);
            }
        }
    }
}

reset_btn.addEventListener("click",reset_game);
new_btn.addEventListener("click",reset_game);