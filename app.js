let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const getUserScore=document.querySelector("#user-score");
const getCompScore=document.querySelector("#comp-score");

const genCompChoice=()=>{
    const options=["rock","paper","scissor"];
    const randomIdx=Math.floor(Math.random()*3);
    return options[randomIdx];
};

const drawGame=()=>{
    console.log("The game was Draw.");
    msg.innerText = "Game was Draw! Play Again!";
    msg.style.backgroundColor="#081b31";
};

const showWinner=(userWin)=>{
    if(userWin){
        msg.innerText = "You Win!";
        msg.style.backgroundColor="green";
        userScore++;
        getUserScore.innerText=userScore;
        //console.log("You Win!");
    }
    else{
        msg.innerText = "You Lose!";
        msg.style.backgroundColor="red";
        compScore++;
        getCompScore.innerText=compScore;
        //console.log("You Lose!");
    }
};

const playGame=(userChoice)=>{
    console.log("user choice= ",userChoice);
    //Generate Computer Choice
    const compChoice=genCompChoice();
    console.log("computer choice= ",compChoice);

    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="scissor"?false:true;
        }
        else{
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin);
     }
};

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});

