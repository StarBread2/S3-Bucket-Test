let W = 0,
    L = 0,
    question = document.getElementById("Question"),
    question2 = document.getElementById("QuestionAbove"),
    Stelle = document.getElementById("Stelle"),
    Goku1 = document.getElementById("Goku1");

function onClickW() 
{
    W++
    console.log(`W=${W}`)
    switch (W) 
    {
        case 1:     animateOpacity(Stelle)
                    setTimeout(function () 
                    {
                        Vineboomsfx();
                        Stelle.style.display = "none"
                        question.textContent = "Do not answer that again."
                        Goku1.style.opacity = 1;
                    }, 1500)

                    setTimeout(function () 
                    {
                        animateOpacityOpposite(question2);
                    }, 1500);
                    console.log(`EXEC W`);
                    break;

        case 2:     Vineboomsfx();
                    setTimeout(Vineboomsfx, 200);
                    Goku1.style.display = "none";
                    question.textContent = "...";
                    Goku2.style.opacity = 1;
                    break;

        case 3:     
                    teleportDog();
                    Sirensfx();
                    setTimeout(function()
                    {
                        teleportEpilectic()
                        animateOpacity(Dog)
                        animateOpacityOpposite(Epilectic)
                    },2000)
                    break;

        default:
                    break;
    }
}

function onClickL() 
{
    L++;
    console.log(`L=${L}`)

    switch(L)
    {
        case 1: 
                animateOpacity(Stelle)
                setTimeout(function () 
                {
                    Vineboomsfx();
                    Stelle.style.display = "none"
                    question.textContent = "Why you press the black button?"
                    animateOpacityOpposite(question2);
                    teleportCat()
                    animateOpacity(ShookCat)
                }, 1500);
                break;



        case 2: 
                Vineboomsfx();
                setTimeout(Vineboomsfx, 200);
                question.textContent = "Why press the black button again?"
                teleportShookEveryone()
                animateOpacity(ShookEveryone)
                break;
        
        case 3:
                teleportFacts()
                setTimeout(function()
                {
                    teleportCastle()
                    animateOpacityOpposite(Castle)
                },2000)
                break;

        default:
                break;
    }
}

function animateOpacity(Element) 
{
    Element.classList.add("fade")
}

function animateOpacityOpposite(Element) 
{
    Element.classList.add("fadein")
}

function Vineboomsfx() 
{
    let audio = new Audio(`Vineboomsfx.mp3`)
    audio.play();
    console.log("EXEC SFX")
}

function Sirensfx() 
{
    let audio = new Audio(`SirenSoundEffect.mp3`)
    audio.play();
    console.log("EXEC Siren")
}

function teleportDog() 
{
    Dog.style.top = '0%';
    Dog.style.left = '0%';
    Dog.style.width = '100%';
    Dog.style.height = '100%';
    Dog.style.opacity = 1
}

function teleportCat()
{
    ShookCat.style.top = '0%';
    ShookCat.style.left = '0%';
    ShookCat.style.width = '100%';
    ShookCat.style.height = '100%';
    ShookCat.style.opacity = 1
}

function teleportShookEveryone()
{
    ShookEveryone.style.top = '0%';
    ShookEveryone.style.left = '0%';
    ShookEveryone.style.width = '100%';
    ShookEveryone.style.height = '100%';
    ShookEveryone.style.opacity = 1
}

function teleportFacts()
{
    Facts.style.top = '0%';
    Facts.style.left = '0%';
    Facts.style.width = '100%';
    Facts.style.height = '100%';
    Facts.style.opacity = 1
}

function teleportCastle()
{
    Castle.style.top = '0%';
    Castle.style.left = '0%';
    Castle.style.width = '100%';
    Castle.style.height = '100%';
}

function teleportEpilectic()
{
    Epilectic.style.top = '0%';
    Epilectic.style.left = '0%';
    Epilectic.style.width = '100%';
    Epilectic.style.height = '100%';
}


