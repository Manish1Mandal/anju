let highestZ = 1;

class Paper {
  constructor(paper) {
    this.paper = paper;
    this.holding = false;
    this.rotating = false;

    this.startX = 0;
    this.startY = 0;
    this.prevX = 0;
    this.prevY = 0;
    this.velX = 0;
    this.velY = 0;

    this.posX = 0;
    this.posY = 0;
    this.rotation = Math.random() * 30 - 15;

    this.init();
  }

  init() {
    const paper = this.paper;

    // Mouse move
    document.addEventListener('mousemove', (e) => this.move(e.clientX, e.clientY));
    document.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1) {
        this.move(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });

    // Start drag
    paper.addEventListener('mousedown', (e) => this.start(e.clientX, e.clientY, e.button === 2));
    paper.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        const t = e.touches[0];
        this.start(t.clientX, t.clientY, false);
      }
    }, { passive: false });

    // End drag
    window.addEventListener('mouseup', () => this.end());
    window.addEventListener('touchend', () => this.end());
  }

  start(x, y, rotating = false) {
    if (this.holding) return;
    this.holding = true;
    this.rotating = rotating;
    this.startX = x;
    this.startY = y;
    this.prevX = x;
    this.prevY = y;
    this.paper.style.zIndex = highestZ++;
  }

  move(x, y) {
    if (!this.holding) return;

    this.velX = x - this.prevX;
    this.velY = y - this.prevY;

    const dirX = x - this.startX;
    const dirY = y - this.startY;
    const length = Math.sqrt(dirX * dirX + dirY * dirY) || 1;
    const angle = Math.atan2(dirY / length, dirX / length);
    const deg = (360 + Math.round(180 * angle / Math.PI)) % 360;

    if (this.rotating) {
      this.rotation = deg;
    } else {
      this.posX += this.velX;
      this.posY += this.velY;
    }

    this.paper.style.transform = `translate(${this.posX}px, ${this.posY}px) rotate(${this.rotation}deg)`;

    this.prevX = x;
    this.prevY = y;
  }

  end() {
    this.holding = false;
    this.rotating = false;
  }
}

document.querySelectorAll('.paper').forEach(p => new Paper(p));
