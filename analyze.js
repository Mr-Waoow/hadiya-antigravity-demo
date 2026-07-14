const sharp = require('sharp');
const path = require('path');

const imgPath = path.join(__dirname, 'public', 'hadiya-assets.png');

sharp(imgPath)
  .raw()
  .toBuffer({ resolveWithObject: true })
  .then(({ data, info }) => {
    const { width, height, channels } = info;
    
    // We want to sample a grid of 24x24 cells and see if they have non-white pixels
    // White pixel is roughly R=255, G=255, B=255 or alpha=0.
    const gridWidth = 24;
    const gridHeight = 24;
    
    const cellW = width / gridWidth;
    const cellH = height / gridHeight;
    
    let result = '';
    
    for (let gy = 0; gy < gridHeight; gy++) {
      let row = '';
      for (let gx = 0; gx < gridWidth; gx++) {
        // Sample pixels in this cell
        let hasContent = false;
        
        const startX = Math.floor(gx * cellW);
        const endX = Math.floor((gx + 1) * cellW);
        const startY = Math.floor(gy * cellH);
        const endY = Math.floor((gy + 1) * cellH);
        
        for (let y = startY; y < endY; y++) {
          for (let x = startX; x < endX; x++) {
            const idx = (y * width + x) * channels;
            
            let isWhiteOrTrans = true;
            if (channels === 4) {
              const a = data[idx + 3];
              if (a > 10) { // Not transparent
                const r = data[idx];
                const g = data[idx + 1];
                const b = data[idx + 2];
                // Check if not white (since white is background)
                if (r < 240 || g < 240 || b < 240) {
                  isWhiteOrTrans = false;
                }
              }
            } else if (channels === 3) {
              const r = data[idx];
              const g = data[idx + 1];
              const b = data[idx + 2];
              if (r < 240 || g < 240 || b < 240) {
                isWhiteOrTrans = false;
              }
            }
            
            if (!isWhiteOrTrans) {
              hasContent = true;
              break;
            }
          }
          if (hasContent) break;
        }
        
        row += hasContent ? '#' : '.';
      }
      result += row + '\n';
    }
    
    console.log('Visual map of the composite image (24x24):');
    console.log(result);
  })
  .catch(err => {
    console.error('Error analyzing image:', err);
  });
