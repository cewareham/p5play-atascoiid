
// handy helper functions

function *wait(secs) {
  let endTime = new Date();
  endTime.setMilliseconds(endTime.getMilliseconds() + secs * 1000);
  while (new Date() < endTime) {
    yield;
  }
}
// wait for key up, i.e. until key is no longer pressed
// usage:
/*
async function doSomething() {
  // Code to execute while key is pressed
  console.log('Waiting for key release...');
  await waitForKeyUp(32); // Wait for spacebar (keyCode 32) to be released
  console.log('Spacebar released!');
  // Code to execute after key is released
}
  
doSomething();
*/
async function waitForKeyUp(keyCode) {
  return new Promise((resolve) => {
    const keyUpHandler = (event) => {
      if (event.keyCode === keyCode) {
        document.removeEventListener('keyup', keyUpHandler);
        resolve();
      }
    };
    document.addEventListener('keyup', keyUpHandler);
  });
}

// convert scratch coords to canvas coords for any size canvas
// the other functions below DO NOT work correctly!
function scratchToCanvas(scratchX, scratchY, canvasWidth = 480, canvasHeight = 360) {
    const x = ((scratchX + 240) / 480) * canvasWidth
    const y = ((180 - scratchY) / 360) * canvasHeight
    return { x, y }
}

// convert scratch coords to canvas coords
// scratchPos should be object -> { x: scratchX, y: scratchY, w: imageWidth, h: imageHeight}
function scrToCC(scratchPos) {
  return { x: scratchPos.x + width/2 - scratchPos.w/2,
           y: scratchPos.y + height/2 - scratchPos.h/2,
           w: scratchPos.w, h: scratchPos.h };
}

// convert scratch coords to canvas coords with scale
// the scale is the canvas scale compared to scratch canvas size
// eg. if your canvas is 960x720 & scratch canvas is 480x360,
//  the scale would be 2
// scratchPos should be object -> { x: scratchX, y: scratchY, w: imageWidth, h: imageHeight}
// function scrToCCScale(scratchPos, scale) {
//   scratchPos.x *= scale;
//   scratchPos.y *= scale;
//   return { x: scratchPos.x + width/2 - scratchPos.w/2,
//            y: scratchPos.y + height/2 - scratchPos.h/2,
//            w: scratchPos.w, h: scratchPos.h };
// }

function scrToCCScale(scratchPos, scale) {
  scratchPos.x *= scale;
  scratchPos.y *= scale;
  return { x: scratchPos.x + width/2,
           y: scratchPos.y + height/2,
           w: scratchPos.w, h: scratchPos.h };
}

// VIP! collideRect() & collideColorTest() use canvas coords
// (top-left = 0,0) with obj origin @ top-left, NOT center
function collideRect(obj1, obj2) {
  return (obj1.x+obj1.w>obj2.x && obj1.x<obj2.x+obj2.w &&
          obj1.y+obj1.h>obj2.y && obj1.y<obj2.y+obj2.h);
}

function collidePixelTest(obj, clr) {
  //*** ONLY check if obj is on canvas ***
  if (obj.x >= 0 && obj.x + obj.w <= width && obj.y >= 0 && obj.y + obj.h <= height) {
    let cnData = get(obj.x, obj.y, obj.w, obj.h);   // canvas data at the OBJECT image location
    cnData.loadPixels();                            // get the pixel array for that canvas area
    let objData = obj.img.imgBuffer.pixels;         // object image data
    for (let ii=0; ii<cnData.pixels.length; ii+=4) {
      if (
        // we have collision if both object pixel & canvas pixel are non-transparent
        objData[ii+3] != 0 && cnData.pixels[ii + 3] != 0
      )
      return true;
    }
  }
  return false;
}

// based on leopard (leopardjs.com/) converted code
// test only certain bits of the r,g,b
function collideColorTest(obj, clr) {
  //*** ONLY check if obj is on canvas ***
  if (obj.x >= 0 && obj.x + obj.w <= width && obj.y >= 0 && obj.y + obj.h <= height) {
    let cnData = get(obj.x, obj.y, obj.w, obj.h);  // canvas data
    cnData.loadPixels();
    let objData = obj.img.imgBuffer.pixels;        // object data
    for (let ii=0; ii<cnData.pixels.length; ii+=4) {
      if (
        objData[ii+3] != 0 &&
        // Scratch tests the top 5 bits of the red and green channels,
        // and the top 4 bits of the blue channel.
        ((cnData.pixels[ii] ^ clr[0]) & 0b11111000) === 0 &&
        ((cnData.pixels[ii + 1] ^ clr[1]) & 0b11111000) === 0 &&
        ((cnData.pixels[ii + 2] ^ clr[2]) & 0b11110000) === 0
      )
      return true;
    }
  }
  return false;
}

// test for actual r,g,b color values
// sometimes the first one works & sometimes this one works!
function collideColorTestAlt(obj, clr) {
  //*** ONLY check if obj is on canvas ***
  if (obj.x >= 0 && obj.x + obj.w <= width && obj.y >= 0 && obj.y + obj.h <= height) {
    //console.log("collider", obj.x, obj.y, obj.w, obj.h, obj.name);
    let cnData = get(obj.x, obj.y, obj.w, obj.h);  // canvas data
    cnData.loadPixels();
    let objData = obj.img.imgBuffer.pixels;        // object data
    for (let ii=0; ii<cnData.pixels.length; ii+=4) {
      if (
        // Ensure we're not testing transparent pixels
        objData[ii+3] != 0 &&
        cnData.pixels[ii]   == clr[0] &&
        cnData.pixels[ii+1] == clr[1] &&
        cnData.pixels[ii+2] == clr[2]
      )
      return true;
    }
  }
  return false;
}
  