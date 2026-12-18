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
let pocet = 0;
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

    //demo//


    demo = this.add.sprite(960, 540, "player").setScale(0.5);
    demo.play("demo");

    demo.on("animationrepeat", (animation) => {
        if (animation.key === "demo2") {
            pocet += 5;
            penize.setText(`Coins: ${pocet}`);
        } else if (animation.key === "demo") {
            pocet += 1;
            penize.setText(`Coins: ${pocet}`);
        }
    });


    //cocin//

    coin = this.add.sprite(1850, 50, "coin").setScale(2.5);
    coin.play("coinSpin");


    //text//
    penize = this.add.text(1675, 32, "Coins: 0", { font: "32px Arial", fill: "#fff"  });

    //player//





    //button//

    this.add.image(500, 550, "button").setScale(0.5).setInteractive().on("pointerdown", () => {
        if (pocet >= 1) {
            pocet -= 1;
            penize.setText(`Coins: ${pocet}`);
            demo.play("demo2");

        }
        else {
            this.add.text(500, 600, "Not enough coins!", { font: "32px Arial", fill: "#ff0000" });

        }
    });


    //navbar//
    navbar1 = this.add.image(750, 50, "navbar1").setScale(0.9);
    navbar2 = this.add.image(750, 50, "navbar2").setScale(0.80);

    player = this.add.group();

    navbar2.setInteractive({ useHandCursor: true });
navbar2.on("pointerdown", () => {
    if (pocet >= 1) {
        pocet -= 1;
        penize.setText(`Coins: ${pocet}`);

        const d = player.create(500, 540, "player").setScale(0.5);
        d.play("demo");
        d.on("animationrepeat", () => {
            pocet += 1;
            penize.setText(`Coins: ${pocet}`);
        });
    }
});
        
            
            

    
}


function update() {
    // Update logic goes here
}

new Phaser.Game(config);

