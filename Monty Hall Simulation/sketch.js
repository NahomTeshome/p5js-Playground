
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

        text(this.value,this.x + (this.w/2) - 3,585)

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

    stay_label = new Label(10,580,"Not Switching ");
    switch_label = new Label(660,580,"Switching");

}

function draw(){

    background("white")

    stay_bar.show("blue");

    switch_bar.show("red");

    stay_label.show();
    switch_label.show();
}