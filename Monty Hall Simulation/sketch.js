
class StatBar {
    constructor(x,y,w,h,value) {

        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;

        this.value = value;
        
    }


    show(color){

        stroke(0);

        fill(color);

        rect(this.x,this.y,this.w,this.h);


        fill("white");
        textFont("monaco");

        textSize(16);

        textAlign(CENTER,CENTER);

        text(this.value,this.x + (this.w/2) ,585)

    }
}

class Label {
    constructor(x,y,content) {

        this.x = x;
        this.y = y;

        this.content = content;
        
    }

    show(){

        noStroke();
        fill("black");

        textFont("monaco");

        textSize(19);

        text(this.content,this.x,this.y)

    }
}

let switch_bar;
let stay_bar;

let switch_label;
let stay_label;

function setup(){
    let canvas = createCanvas(800,600);
    canvas.class('canvas_class');

    stay_bar = new StatBar(170,560,100,40,0);
    switch_bar = new StatBar(500,560,100,40,0);

    stay_label = new Label(84,580,"Not Switching ");
    switch_label = new Label(700,580,"Switching");

}

function draw(){

    background("white")

    stay_bar.show("royalblue");

    switch_bar.show("crimson");

    stay_label.show();
    switch_label.show();
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function switch_trial(num_of_trials) {

    let successes = 0;
    const doors = [0,1,2];

    for (let i = 0; i < num_of_trials; i++) {

        let prize = Math.floor(Math.random()*3);
        let player_choice = Math.floor(Math.random()*3);

        let host_opens = doors.find(d => d!= prize && d!= player_choice);

        let switch_option = doors.find(d => d!= host_opens && d!= player_choice);


        if (switch_option == prize){
            successes += 1;

            update_switch_bar(num_of_trials,successes);
            
        }

        await sleep(1000/num_of_trials);

        
        
    }

    console.log("By switching you got "+ successes +" out of " + num_of_trials)
    
}

async function regular_trial(num_of_trials) {

    let successes = 0;

    const doors = [0,1,2];

    for (let i = 0; i < num_of_trials; i++) {

        let prize = Math.floor(Math.random()*3);
        let player_choice = Math.floor(Math.random()*3);

        if(player_choice == prize){
            successes += 1;

            update_stay_bar(num_of_trials,successes)
        }

        await sleep(1000/num_of_trials );
        
        
    }
    console.log("By not switching you got "+ successes +" out of " + num_of_trials)
    
}

function update_stay_bar(num_of_trials,successes){

    stay_bar.h += 1.5;

    stay_bar.y -= 1.5;


    stay_bar.value = successes + " / " + num_of_trials;

}

function update_switch_bar(num_of_trials,successes){
    switch_bar.h += 1.5;

    switch_bar.y -= 1.5;

    switch_bar.value = successes + " / " +  num_of_trials;


}

function start_trial(){
    clearBars();

    let amount = document.getElementById("chosen_amount").value;

    switch_trial(amount);

    regular_trial(amount);

}



function clearBars(params) {

    stay_bar.h = 40;
    switch_bar.h = 40;

    stay_bar.y = 560;
    switch_bar.y = 560;

    stay_bar.value = 0
    switch_bar.value =0;
    
}