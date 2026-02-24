let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let ngamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-cont");
let msg=document.querySelector("#msg");

let turnO= true; //plater X, player Y
const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

cnt=0;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        cnt++;
        console.log("box was clicked");
        if(turnO)
        {
            box.innerText="O";
            turnO=false;
        }
        else
        {
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner(cnt);
    });
});
const showWinner = (winner) =>{
    if(winner=="draw")
    {
        msg.innerText=`The match is Draw`;
        msgcontainer.classList.remove("hide");
        disableBoxes();
    }
    else
    {
        msg.innerText=`Congratulations, Winner is ${winner}`;
        msgcontainer.classList.remove("hide");
        disableBoxes();
    }
};

const disableBoxes=()=>{
    for(let box of boxes)
    {
        box.disabled=true;
    }
};
const enableBoxes=()=>
{
    for(let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
}
const checkWinner=(cnt)=>{
    for(let pattern of winpatterns)
    {
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!="")
        {
            if(pos1==pos2 && pos2==pos3)
            {
                console.log("Winner",pos1);
                showWinner(pos1);
            }
        }
    }
    if(cnt==9)
    {
        pos1="draw";
        showWinner(pos1);
    }
};

const resetGame=()=>{
    turnO=true;
    enableBoxes();
    msgcontainer.classList.add("hide");
    cnt=0;
};

ngamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);
