let message = "";
let HasBlackjack = false;
let IsAlive = false;
let firstCard;
let secondCard;
//let thirdCard;

let Player = {
    name : "Oscar",
    Chips : 200
}

let playerEl = document.getElementById("player-el");
playerEl.textContent = Player.name + ": $" + Player.Chips;


let cards;
let card;
  
let sum;

let messageEl = document.getElementById("message-el");

let sumEl = document.getElementById("sum-el");

let cardEl = document.getElementById("card-el");
//let sumEl = document.querySelector("#sum-el");//broader selector can be used to get classes,ids and others.
 
function getRandomCard()
{
    let result =  Math.floor(Math.random() * 13) + 1;
    //return Math.ceil(Math.random() * 9);

    if (result === 1)
    {
        return 11;
    }
    else if (result > 10)
    {
        return 10;
    }
    else
    {
        return result;
    }

}

function startgame()
{
    IsAlive = true;
    firstCard = getRandomCard();
    secondCard = getRandomCard();
    //let thirdCard = 7;
    HasBlackjack = false;
    cards = [firstCard , secondCard];
  
    sum = cards[0] + cards[1];


    rendergame();
}
function rendergame()
{
    
    cardEl.textContent = "Cards: ";

    for(let i = 0; i < cards.length; i++)
    {
        cardEl.textContent += cards[i] + "," ;
    }

    sumEl.textContent = "Sum: " + sum;

    if (sum < 21)
    {
        message = "Do you want to throw another card?";
    }
    else if(sum === 21)
    {
        message = "You've got BlackJack!";
        HasBlackjack = true;
        Player.Chips += 30;
        playerEl.textContent = Player.name + ": $" + Player.Chips;
        
    }
    else
    {
        message = "You've Lost!";
        IsAlive = false;
        Player.Chips -= 30;
        playerEl.textContent = Player.name + ": $" + Player.Chips;

    }
    messageEl.textContent = message;
}
function newgame()
{
    if (IsAlive === true && HasBlackjack === false)
    {
        card = getRandomCard();
        sum += card;
        cards.push(card);
        rendergame();
    }
    
    
}



    