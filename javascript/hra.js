const config = {
    type: Phaser.AUTO,
    width: 1920,
    height: 1080,
    scene: {
        preload: preload,
        create: create,
        update: update
        
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    }
};


let player;
let buttons;
let bg;
let coin;
let demo;
let penize;
let pocet = 10;
let navbar1;
let navbar2;



function preload() {
    this.load.image("bg", "../obrazky/krajina.svg");
    this.load.spritesheet("coin", "../obrazky/coin.png", { frameWidth: 16, frameHeight: 16 });
    this.load.spritesheet("player", "../spritesheets/1.png", { frameWidth: 768, frameHeight: 256 });
    this.load.image("button", "../obrazky/upgrade.png");
    this.load.spritesheet("player2", "../spritesheets/2.png", { frameWidth: 768, frameHeight: 256 });
    this.load.image("navbar1", "../obrazky/navbar1.png");
    this.load.image("navbar2", "../obrazky/navbar2.png");
    this.load.image("button2", "../obrazky/upgrade2.png");
    this.load.spritesheet("player3", "../spritesheets/3.png", { frameWidth: 768, frameHeight: 256 });
    this.load.image("button3", "../obrazky/upgrade3.png");
    
}


function create() {
    bg = this.add.image(960, 540, "bg").setScale(1);



    this.anims.create({
        key: "coinSpin",
        frames: this.anims.generateFrameNumbers("coin", { start: 0, end: 5 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: "demo",
        frames: this.anims.generateFrameNumbers("player", {
            start: 0,
            end: 80
        }),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: "demo2",
        frames: this.anims.generateFrameNumbers("player2", {
            start: 0,
            end: 80
        }),
        frameRate: 10,
        repeat: -1
    })
    this.anims.create({
        key: "demo3",
        frames: this.anims.generateFrameNumbers("player3", {
            start: 0,
            end: 80
        }),
        frameRate: 10,
        repeat: -1
    })

    //demo//


    


    //cocin//

    coin = this.add.sprite(1850, 50, "coin").setScale(2.5);
    coin.play("coinSpin");


    //text//
    penize = this.add.text(1675, 32, "Coins: 0", { font: "32px Arial", fill: "#fff"  });

    //player//





    //button//

   

    buttons = this.add.group();


    
    //navbar//
    navbar1 = this.add.image(750, 50, "navbar1").setScale(0.9);
    navbar2 = this.add.image(750, 50, "navbar2").setScale(0.80);

    player = this.add.group();

navbar2.setInteractive({ useHandCursor: true });
navbar2.on("pointerdown", () => {
    if (pocet >= 1) {
        pocet -= 1;
        penize.setText(`Coins: ${pocet}`);

        const y = 250 + player.getLength() * 125;

        const d = player.create(960, y, "player").setScale(0.5);
        d.play("demo");
        d.on("animationrepeat", (animation) => {
            if (animation.key === "demo") {
                pocet += 1;
            } else if (animation.key === "demo2") {
                pocet += 2;
            } else if (animation.key === "demo3") {
                pocet += 3;
            }


            penize.setText(`Coins: ${pocet}`);
        });

        const b = buttons.create(550, y , "button").setScale(0.5);
        
        b.setInteractive({ useHandCursor: true });
        b.on("pointerdown", () => {
            if (pocet >= 1) {
                pocet -= 1;
                penize.setText(`Coins: ${pocet}`);
                d.play("demo2");
                b.setTexture("button2");
                
            }
            if (b.texture.key === "button2" && pocet >= 2) {
                b.on("pointerdown", () => {
                    pocet -= 2;
                    penize.setText(`Coins: ${pocet}`);
                    d.play("demo3");
                    b.setTexture("button3").setScale(1);
                });
            }
            
        });
    }
});



        
            
            

    
}


function update() {
    // Update logic goes here
}

new Phaser.Game(config);

