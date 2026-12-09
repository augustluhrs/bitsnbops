/*
    ~ * ~ * ~ * 
    CLIENT

    forgive the duct taped tech debt
    ~ * ~ * ~ * 
*/

//
//  VARIABLES
//
let canvas, program;
let flock; //holds the stuff flying around the mouse/screen
let title; //holds all the characters in the title
let button; //reference to the triangle button
let sections = [//could use tdTable csv, but fine with doing by hand for now
  ["confessions", {Antonio: "rainbowtrailmix"}],
  ["Bloom", {Crystal: "", Alice : "", Kelly : "",}],
  ["Loboto-Me", {Karo: "", Jerry: "jerry_runjie ",}],
  ["You Are What You Eat", {Ella: ""}],
  ["Party at the End of the World", {Gale: "", Elaine: "",}],
  // ["INTERMISSION", {FiveMinutes: ""}],
  ["Raven", {Qinghua: "qinghuarc", Renee: "r.yukkk ",}],
  ["Talking Head", {Ryan: "", Ella: "", Crystal: "",}],
  ["Birds Eating Seeds", {Nolan: "", Grant: "https://grantcorkum.com",}],
  ["Ground Zero", {Dani: "dani.n.bodner",}], 
  ["Shapes and Colors", {RJ: "",}],
  ["Daydream", {Pappim: "pappimm.s", Yutong: "artby_yutong", Xin: "hhhhhu_2404",}],
  // ["INSTALLATIONS", {In404: "", BetweenTwoSeas: "", d: "", Sam: ""}],
  // ["", {: "", : ""}],
]; 
let buttons = [];
let info, playlist;
let testInfo;
let isInfoBoxUp = false;
let isShowingInstallations = false;
//
//  ASSET LOAD
//

let pointer; //the image of the mouse pointer
let poster, posterSquare, posterCenter;
let cloudColor; //stores the color we're tinting the clouds
let fonts = []; // the array of custom fonts
let fontSize;
let installDiv;
let akronim, cherrybomb, eater, griffy, kablammo, mochiy, pressstart, rock3D, rubikIso, rubikMoonrocks, rubikPuddles; //the references to the custom fonts getting loaded
let buttColors = ["#00fffa88","#00fffa88", "#00ffaf88", "#00ff5188", "#238e45c7"]
function preload() {
  // poster = loadImage('https://cdn.glitch.global/d01f7cb8-7120-4c82-9d9c-4b8ddeebdb9a/GlitchGala_VerticalPoster.jpg?v=1733970845771');
  // posterSquare = loadImage('https://cdn.glitch.global/d01f7cb8-7120-4c82-9d9c-4b8ddeebdb9a/GlitchGala_Square.jpg?v=1733970851534');
  // posterCenter = loadImage('https://cdn.glitch.global/d01f7cb8-7120-4c82-9d9c-4b8ddeebdb9a/posterCenter.jpg?v=1733971316451');
  // showOrder = loadImage('https://cdn.glitch.global/d01f7cb8-7120-4c82-9d9c-4b8ddeebdb9a/showOrder.png?v=1733970731807');
  // poster = loadImage('./assets/images/BadMagic_flyer.png');
  poster = loadImage('./assets/images/BitsNBopsShowPoster.png');
  pointer = loadImage("./assets/images/pointer.png");
  // clouds = loadImage("assets/images/clouds.jpg");
  akronim= loadFont("./assets/fonts/Akronim-Regular.ttf");
  cherrybomb= loadFont("./assets/fonts/CherryBombOne-Regular.ttf");
  eater= loadFont("./assets/fonts/Eater-Regular.ttf");
  griffy= loadFont("./assets/fonts/Griffy-Regular.ttf");
  kablammo= loadFont("./assets/fonts/Kablammo-Regular.ttf");
  mochiy= loadFont("./assets/fonts/MochiyPopOne-Regular.ttf");
  pressstart= loadFont("./assets/fonts/PressStart2P-Regular.ttf");
  rock3D= loadFont("./assets/fonts/Rock3D-Regular.ttf");
  rubikIso= loadFont("./assets/fonts/RubikIso-Regular.ttf");
  rubikMoonrocks= loadFont("./assets/fonts/RubikMoonrocks-Regular.ttf");
  rubikPuddles = loadFont("./assets/fonts/RubikPuddles-Regular.ttf");
  
  fonts.push(akronim, cherrybomb, eater, griffy, kablammo, mochiy, pressstart, rock3D, rubikIso, rubikMoonrocks, rubikPuddles);
}

//
//  MAIN
//

function setup(){
  canvas = createCanvas(windowWidth, windowHeight); //TODO better way of ensuring scrollbars don't show up
  
  //layout
  imageMode(CENTER); //draws the image from center coordinates instead of corner
  angleMode(RADIANS);
  textAlign(CENTER, CENTER); //aligns the text to the center horizontally, and to the bottom vertically
  // textFont(font);
  noStroke();//removes the outline so the text isn't as thick
  colorMode(HSB);
  
  //font scale 
  fontSize = width/8;
  textSize(fontSize); 
  
  //create flock array
  flock = new Flock();
  
  //set cloud tint
  cloudColor = color("#93a808"); //idk i love this color
  cloudColor.setAlpha(flock.flockParams.trailAmount); //adding transparency so we get some pointer trails when draw() loops
  
  //set up the title characters
  let titles = ["BITS &", "BOPS", "", "", "", "", "", "", "", "", "", "", "", ""]; //empty strings just silly way of spacing
  title = new Title(titles, fonts, fontSize);
  
  //set up the section buttons
  program = createDiv().class("program");
  program.size(width * .85, height * .65);
  program.position(width * 0.075, height * 0.185);
  // program.style("background-color", "#ff00ff")
  let index = 0;
  for (let section of sections) {
    let s = createButton(section[0]).parent(program).class("buttons");
    // let secButt = [];
    // let s = createButton(section[0]).parent(program).class("expandable-button");
    s.size(width * .8, program.height / sections.length);
    s.style("font-size", `${width * 0.06}px`);
    s.style("float", (random() < 0.5) ? "right" : "left");
    s.style("background-color", `${random(buttColors)}`);
    s.mousePressed(clickInfo.bind(`${index}`));
    
    
    // s.style("float", (index < 6) ? "right" : "left")
    // s.position(random(0, program.width - s.width), )
    buttons.push([s, makeInfo(section[0],section[1])]);
    index++; //shhhhh
  }
  // shrink any section title that's too long for one line
  // (re-run once the custom font loads, since it changes text width)
  fitSectionText();
  document.fonts.ready.then(fitSectionText);
  
  
  
  //installations 
  installDiv = createDiv('').id('installDiv');
  installDiv.size(width * 0.7, height * 0.7);
  installDiv.position(width *.15, height * 0.05);
  installDiv.style('background-color', "00fffacc");

  let t2 = createDiv('Portal \n').parent(installDiv).class("performer");
  t2.style("font-size", `${width * 0.07}px`);
  t2.style("color", "black");
  makePerformer('Sam', 'scpursuedbyabear', t2, `${width * 0.06}px`);

  let spacer = createDiv(' ~ * ~* ~* * ~ ~*   ~ ~*').parent(installDiv).class("performer");
  spacer.style('font-size', `${width * 0.03}px`);

  let t3 = createDiv('Burn Your Quads \n').parent(installDiv).class("performer");
  t3.style("font-size", `${width * 0.07}px`);
  t3.style("color", "black");
  quadsGroup = {Ryan: "", Keliese: "", Nikolai: ""};
  for (let performer of Object.keys(quadsGroup)){
    makePerformer(performer, quadsGroup[performer], installDiv, `${width * 0.06}px`);
  }
  let spacer2 = createDiv(' ~ * ~* ~* * ~ ~*   ~ ~*').parent(installDiv).class("performer");
  spacer2.style('font-size', `${width * 0.03}px`);

  let t = createDiv('Metal Gear Drawing \n').parent(installDiv).class("performer"); 
  t.style("font-size", `${width * 0.07}px`);
  t.style("color", "black");
  let pLeo = createDiv('Leo').parent(t).class('performer');
      pLeo.style("font-size", `${width * 0.06}px`);
      pLeo.style("color", "black");
      // pLeo.mousePressed(()=>{
      //   window.location.assign(`https://instagram.com/scpursuedbyabear`);
      // })
  let spacer3 = createDiv(' ~ * ~* ~* * ~ ~*   ~ ~*').parent(installDiv).class("performer");
  spacer3.style('font-size', `${width * 0.03}px`);
  
  let t4 = createDiv('RFID (Resurfacing Fractures in Dreams)').parent(installDiv).class("performer"); 
  t4.style("font-size", `${width * 0.07}px`);
  t4.style("color", "black");
  let pCar = createDiv('Carissa').parent(t4).class('performer');
      pCar.style("font-size", `${width * 0.06}px`);
      pCar.style("color", "black");
  
  
  // waterGroup = {Nicole: "n_colez", Raphael: "boyan5024", Vivian: "vivi_ann1verse", Marian: "mariehschu"};
  // for (let performer of Object.keys(waterGroup)){
  //   let p = createDiv(performer).parent(installDiv).class('performer');
  //     p.style("font-size", `${width * 0.06}px`);
  //   if (waterGroup[performer] != ""){
  //     p.style("color", "blue");
  //     p.mousePressed(()=>{
  //       window.location.assign(`https://instagram.com/${waterGroup[performer]}`);
  //     })
  //   } else {
  //     p.style("color", "black");
  //   }
  // }
  installDiv.hide();

  installations = createButton("INSTALLATIONS").class("buttons");
  installations.position(width * .25, height * .85);
  installations.size(width * .5, height * .05);
  installations.style("font-size", `${width * 0.06}px`);
  installations.mousePressed(()=>{
    //idk toggle display
    if(isShowingInstallations){
      console.log('hide');
      installDiv.hide();
      isShowingInstallations = false;
    } else {
      console.log('show');

      installDiv.show();
      isShowingInstallations = true;
    }
  })
  // buttons.push([installations, makeInfo("installations", {In404: "", WaterInTranslation: "", Nicole: "n_colez", Raphael: "boyan5024", Vivian: "vivi_ann1verse", Marian: "mariehschu", _______: "", InLobby: "", RESURFACING: ""})])
  // installations.mousePressed(clickInfo.bind(`${buttons.length - 1}`));

  for (let sectionthingidk of buttons){
    sectionthingidk[1].hide();
  }

  info = createButton("What???").class("buttons");
  info.position(width * (0.33 /2), height * .92);
  info.size(width * .2, height * .05);
  info.style("font-size", `${width * 0.03}px`);
  info.mousePressed(()=>{
    window.location.assign("https://tisch.nyu.edu/collaborative-arts");
  })
  
  
  playlist = createButton("Playlist").class("buttons");
  playlist.position(width * (.8 - (0.33/2)), height * .92);
  playlist.size(width * .2, height * .05);
  playlist.style("font-size", `${width * 0.03}px`);
  playlist.mousePressed(()=>{
    window.location.assign("https://open.spotify.com/playlist/5PQxLvALfPadZ0zeobtv1j?si=1fadf72650354dbb");
  })
  
  // testInfo = createDiv('test button').mousePressed(()=>{
  //   window.location.assign("www.google.com");
  // })
} 

//
//  FUNCTIONS
//

function draw() {
  //bad hack for discouraging portrait mode
  if (windowWidth > windowHeight){
    push();
    stroke(255);
    strokeWeight(5);
    fill(0);
    // textAlign(CENTER);
    textSize(42);
    textWrap(WORD);
    text('PLEASE USE PHONE FOR BEST EXPERIENCE', width/2, height/2);

    // for (butt of buttons){
    //   butt.hide();
    // }
    pop();
  }

  // background("#93a808"); //not using background
  push(); //isolates the changes to just whatever comes before pop()
  tint(cloudColor);
  // image(clouds, width/2, height/2, width, height); //using half the value of the dimensions because we're drawing the image from the center of the image, not the corner
  // image(posterCenter, width/2, height/2, width, height);
  //image(img, dx,        dy,    dWidth, dHeight,     sx, sy, [sWidth], [sHeight], [fit], [xAlign], [yAlign]) //.5 * width, .4 * height
  image(poster, width/2, height/2, width, height, width/4, height/4, width/2, height/2);
  pop();
  image(pointer, mouseX + 3, mouseY + 5, flock.pointerSize, flock.pointerSize); //so we get a trail of our own pointer, size a little off rn
  
  //placeholder
  // image(showOrder, width/2, height * .6, width * .85, height * .5);

  //have the pointers look at the flock and the mouse, update each pointer, and then draw each pointer
  if (mouseX < 20 && mouseY < 20) {
    mouseX = width/2;
    mouseY = height/2;
  }
  let mousePos = createVector(mouseX, mouseY);
  flock.update(mousePos);
  
  //text updates 
  stroke('#00fffa');
  fill(255); 
  title.update();
  
  //silly text info pop up
  
}

//
//  MOUSE FUNCTIONS
//
//claude helped with this
function mousePressed(event){
  const target = event && event.target;
  if (target && target.closest && target.closest('a')) return; // let links do their thing
  const inInfoBox     = target && target.closest && target.closest('.sinfo');
  const onSectionButt = target && target.closest && target.closest('.program .buttons');

  // close the info box when clicking anywhere that isn't the box itself
  // (section buttons are skipped because clickInfo() already handles them)
  if (isInfoBoxUp && !inInfoBox && !onSectionButt){
    hideInfo();
  }

  // installations: same idea
  const inInstall = target && target.closest && target.closest('#installDiv');
  const onInstallButt = target === installations.elt;
  if (isShowingInstallations && !inInstall && !onInstallButt){
    installDiv.hide();
    isShowingInstallations = false;
  }
}

function hideInfo(){
  for (let b of buttons){
    b[1].hide();
  }
  isInfoBoxUp = false;
}

// keeps section button text on one line, shrinking the font until it fits
// (measures the text in a hidden span, since <button> doesn't report overflow reliably)
function fitSectionText(){
  let baseSize = width * 0.06;
  let probe = document.createElement('span');
  probe.style.cssText = 'position:absolute; visibility:hidden; white-space:nowrap; left:-9999px;';
  document.body.appendChild(probe);
  for (let [b] of buttons){
    let el = b.elt;
    let cs = getComputedStyle(el);
    probe.style.fontFamily = cs.fontFamily;
    probe.style.fontWeight = cs.fontWeight;
    probe.style.letterSpacing = cs.letterSpacing;
    probe.style.fontSize = `${baseSize}px`;
    probe.textContent = el.textContent;
    let available = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 4; // small safety margin
    let textW = probe.offsetWidth;
    let size = textW > available ? baseSize * available / textW : baseSize;
    el.style.fontSize = `${size}px`;
  }
  probe.remove();
}

// builds a performer name; real <a> link if they have an instagram handle
function makePerformer(name, handle, parentEl, size){
  let p;
  if (handle){
    // full URLs (starting with http) are used as-is; anything else is treated as an instagram handle
    let url = handle.startsWith('http') ? handle : `https://instagram.com/${handle}`;
    p = createA(url, name, '_blank');
    p.style('color', 'blue');
  } else {
    p = createDiv(name);
    p.style('color', 'black');
  }
  p.parent(parentEl).class('performer');
  p.style('font-size', size);
  p.style('display', 'block'); // links are inline by default; keeps one name per line
  return p;
}
/*
function mousePressed(){
    // button.checkBounds(mouseX, mouseY);

  //idk some sort of installation thing
  if (isShowingInstallations){
    // if ((mouseX < width * 0.25 || mouseX > width * 0.75) || (mouseY < height * 0.3 || mouseY > height * 0.8)){
    if ((mouseX < width * 0.25 || mouseX > width * 0.75) || (mouseY < height * 0.3)){

      console.log('install close');
      installDiv.hide();
      isShowingInstallations = false;
    }
  }

  if (isInfoBoxUp){
    // if ((mouseX < width * 0.25 || mouseX > width * 0.75) || (mouseY < height * 0.3 || mouseY > height * 0.8)){
    if ((mouseX < width * 0.25 || mouseX > width * 0.75) || (mouseY < height * 0.3)){

      
      // console.log('info close');
      // installDiv.hide();
      // isShowingInstallations = false;
    }
  }
}*/

//
//  SHOW FUNCTIONS
//


//
//  MISC FUNCTIONS
//

function clickInfo(index){
  let t = index.srcElement.innerText;
  if (isInfoBoxUp){
    hideInfo();
    return;
  }
  let found = false;
  for (let [i, section] of sections.entries()){
    if (section[0] == t){
      buttons[i][1].show();
      found = true;
    }
  }
  if (!found){
    buttons[buttons.length - 1][1].show();
  }
  isInfoBoxUp = true;
}

function makeInfo(title, performers){
  let s_info;
  let s_div;
 // for (let section of sections){
 //   //shhhh
 //   if (section[0] = title){
 //     s_info = section[1]
 //   }
 // }
  s_info = performers;
  s_div = createDiv().id(`${title}`).class('sinfo');
  // s_div.size(program.width * 0.6, program.height * 0.6);
  s_div.size(width * 0.6, height * 0.1);
  s_div.position(width *.2, height * 0.4);
  s_div.style('background-color', "00fffacc");
  for (let performer of Object.keys(s_info)){
    makePerformer(performer, s_info[performer], s_div, `${width * 0.1}px`);
  }
  return s_div;
}
