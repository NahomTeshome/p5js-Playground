
class DiceBar {
    constructor(x,y,w,h,value) {

        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;

        this.value = value;
        
    }



    show(color){

        stroke(0)

        
        fill(color)
        rect(this.x,this.y,this.w,this.h);

        fill("white");
        textFont('cambria');

        textSize(16);

        text(this.value,this.x + (this.w/2) ,587)


    }
}



let bar_one;
let bar_two;
let bar_three;
let bar_four;
let bar_five;
let bar_six;

let bar_one_amount = 0;
let bar_two_amount = 0;
let bar_three_amount = 0;
let bar_four_amount = 0;
let bar_five_amount = 0;
let bar_six_amount = 0;


function setup() {
    
    let canvas = createCanvas(800,600);
    canvas.class('canvas_class');

    bar_one = new DiceBar(80,570,70,30,bar_one_amount);
    bar_two = new DiceBar(200,570,70,30,bar_two_amount);
    bar_three = new DiceBar(320,570,70,30,bar_three_amount);
    bar_four = new DiceBar(440,570,70,30,bar_four_amount);
    bar_five = new DiceBar(560,570,70,30,bar_five_amount);
    bar_six = new DiceBar(680,570,70,30,bar_six_amount);

    
}


function draw(){

    background("white");

    bar_one.show("crimson")

    bar_two.show("crimson");

    bar_three.show("royalblue");

    bar_four.show("royalblue");

    bar_five.show("black");

    bar_six.show("black");
}





const sleep = ms => new Promise(r => setTimeout(r, ms));

async function flip() {

    clearBars();

    let s = document.getElementById("chosen_amount");

    let value = s.value;


    for (let i = 0; i < value; i++) {
        
        let randomNum = Math.floor(Math.random()*6) + 1;


        if (randomNum == 1) {
            bar_one_amount += 1;

            bar_one.value = bar_one_amount;

            bar_one.h += 5;
            bar_one.y -= 5;
            
        }
        else if (randomNum == 2){
            bar_two_amount += 1;

            bar_two.value = bar_two_amount;
            
            bar_two.h += 5;
            bar_two.y -= 5;

        }

        else if(randomNum == 3){
            bar_three_amount += 1;

            bar_three.value = bar_three_amount

            bar_three.h += 5;
            bar_three.y -= 5;

        }
        else if (randomNum == 4){
            bar_four_amount += 1;

            bar_four.value = bar_four_amount;

            bar_four.h += 5;
            bar_four.y -= 5;

        }

        else if (randomNum == 5){

            bar_five_amount += 1;

            bar_five.value = bar_five_amount;

            bar_five.h += 5;
            bar_five.y -= 5;

        }
        else{

            bar_six_amount += 1
            bar_six.value = bar_six_amount;

            bar_six.h += 5;
            bar_six.y -= 5;

        }

        await sleep(1000/value);

        
        
    }
    
    
}


function clearBars() {

    bar_one_amount = 0
    bar_two_amount = 0
    bar_three_amount = 0
    bar_four_amount = 0
    bar_five_amount = 0
    bar_six_amount = 0
    
    bar_one.value = 0;
    bar_two.value = 0;
    bar_three.value = 0;
    bar_four.value = 0;
    bar_five.value = 0;
    bar_six.value = 0;

    bar_one.y = 570;
    bar_two.y = 570
    bar_three.y = 570;
    bar_four.y = 570;
    bar_five.y = 570;
    bar_six.y = 570


    bar_one.h = 30;
    bar_two.h = 30;
    bar_three.h = 30;
    bar_four.h = 30;
    bar_five.h = 30;
    bar_six.h = 30;

    console.log("cleared");
    
}
