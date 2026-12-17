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



function preload() {
    this.load.image("bg", "../obrazky/krajina.svg");
    this.load.spritesheet("coin", "../obrazky/coin.png", { frameWidth: 16, frameHeight: 16 });
    this.load.spritesheet("player", "../spritesheets/1.png", { frameWidth: 768, frameHeight: 256 });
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

    //demo//
    demo = this.add.sprite(960, 540, "player").setScale(0.5);
    demo.play("demo");

    demo.on("animationrepeat", (animation) => {
        pocet++;
        penize.setText(`Coins: ${pocet}`);

    })


    //cocin//

    coin = this.add.sprite(1850, 50, "coin").setScale(2.5);
    coin.play("coinSpin");


    //text//
    penize = this.add.text(1675, 32, "Coins: 0", { font: "32px Arial", fill: "#fff"  });

    //player//

    player = this.add.image(100, 900, "player").setScale(0.5);
    player.setInteractive();

    
}


function update() {
    // Update logic goes here
}

new Phaser.Game(config);

