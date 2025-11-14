const rotator = document.getElementById('rotator');
const container = rotator.parentElement;

let isHolding = false;
let centerX = 0;
let centerY = 0;
let currentRotation = 0;

// Get the center point of the element
function updateCenter() {
  const rect = container.getBoundingClientRect();
  centerX = rect.left + rect.width / 2;
  centerY = rect.top + rect.height / 2;
}

// Calculate angle between center and mouse
function calculateAngle(mouseX, mouseY) {
  const deltaX = mouseX - centerX;
  const deltaY = mouseY - centerY;
  
  // atan2 returns angle in radians, convert to degrees
  let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
  
  // Adjust so 0° points upward
  angle += 90;
  
  return angle;
}

function updateRotation(targetAngle) {
  // Calculate the shortest path between current and target
  let delta = targetAngle - (currentRotation % 360);
  
  // Adjust if difference is greater than 180°
  if (delta > 180) {
    delta -= 360;
  } else if (delta < -180) {
    delta += 360;
  }
  
  // Add the delta to maintain continuous rotation
  currentRotation += delta;
  
  return currentRotation;
}

// Mouse down - start tracking
rotator.addEventListener('mousedown', (e) => {
  e.preventDefault();
  isHolding = true;
  rotator.style.scale = `1.1`;
  updateCenter();
});

// Mouse up - stop tracking
document.addEventListener('mouseup', () => {
  isHolding = false;
  rotator.style.scale = `1.0`;
});

// Mouse move - rotate if holding
document.addEventListener('mousemove', (e) => {
  if (isHolding) {
    e.preventDefault();
    const angle = calculateAngle(e.clientX, e.clientY);
    const smoothAngle = updateRotation(angle);
    
    // Apply rotation
    rotator.style.transform = ` rotate(${smoothAngle}deg)`;
  }
});

  rotator.addEventListener('touchstart', (e) => {
  e.preventDefault();
  isHolding = true;
  rotator.style.scale = '1.1';
  updateCenter();
});

document.addEventListener('touchend', () => {
  isHolding = false;
  rotator.style.scale = '1.0';
});

document.addEventListener('touchmove', (e) => {
  if (!isHolding) return;
  e.preventDefault();
  const touch = e.touches[0];
  const angle = calculateAngle(touch.clientX, touch.clientY);
  const smooth = updateRotation(angle);
  rotator.style.transform = `rotate(${smooth}deg)`;
});

// Initialize center position
updateCenter();

// Update center on window resize
window.addEventListener('resize', updateCenter);


//
//
