let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscore=document.querySelector("#userScore");
const compscore=document.querySelector("#compScore");
const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const random= Math.floor(Math.random()* 3);
    return options[random];
}



const drawGame=()=>{
    console.log("Game was draw")
    msg.innerText="Draw";
    msg.style.backgroundColor="blue";
}

const showWinner =(userWin,userChoice,CompChoice)=>{
    if(userWin){
        console.log("You win");
        userScore++;
        userscore.innerText=userScore;
        msg.innerText=`You win! ${userChoice} beats ${CompChoice}`
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        compscore.innerText=compScore;
        console.log("You lose");
        msg.innerText=`You lose! ${CompChoice} beats ${userChoice}`;
        msg.style.backgroundColor="Red";
    }
}
const playGame=(userChoice)=>{
    console.log("User choice=",userChoice)
    const CompChoice=genCompChoice();
    console.log("comp choice= ",CompChoice);

    if(userChoice===CompChoice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=CompChoice==="paper"? false:true;
        }else if(userChoice==="paper"){
            userWin=CompChoice==="scissors"?false:true;
        }else{
            userWin=CompChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,CompChoice);
    }
    
};


choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        // console.log("choice was clicked",userChoice);
        playGame(userChoice);
    });
});
