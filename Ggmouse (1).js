// aimlockProEngine.node.js

class AimLockEnginePro {
  constructor(config) {
    this.config = config;
    this.recoil = { x: 0, y: 0 };
  }

  smooth(value, prev, alpha) {
    return alpha * value + (1 - alpha) * prev;
  }

  compensatePrediction(headPos, velocity, pingMs) {
    const t = pingMs / 1000;
    return {
      x: headPos.x + velocity.x * t,
      y: headPos.y + velocity.y * t,
      z: headPos.z + velocity.z * t
    }

  easeOutQuad(x) {
    return 1 - (1 - x) * (1 - x);
  }

    applyRecoil(weapon) {
    const recoil = this.config.recoil[weapon] || { x: 0, y: 0 };
    this.recoil.x += recoil.x;
    this.recoil.y += recoil.y;
    this.recoil.x *= 0.85;
    this.recoil.y *= 0.85;
    return { x: this.recoil.x, y: this.recoil.y };
  }

  adjustAim(currentPos, targetHeadPos, armorZonePos, pullDistance, weapon = 'default') {
    if (!this.lastAim) this.lastAim = { x: currentPos.x, y: currentPos.y };

    const distToHead = Math.hypot(currentPos.x - targetHeadPos.x, currentPos.y - targetHeadPos.y);
    const distToArmor = Math.hypot(currentPos.x - armorZonePos.x, currentPos.y - armorZonePos.y);
    const t = Math.min(1, pullDistance / 50);
    const easeFactor = this.easeOutQuad(t);
    const weaponConfig = this.config.weaponProfiles[weapon] || { tracking_speed: 1.0 };

    const isStickyWeapon = ['mp40', 'm1887', 'm1014', 'spas12', 'thompson', 'ump'].includes(weapon);
    if (!isStickyWeapon && distToArmor < distToHead * 0.7) {
      currentPos.x += (armorZonePos.x - currentPos.x) * 0.3;
      currentPos.y += (armorZonePos.y - currentPos.y) * 0.3;
    }

    const pullStrength = isStickyWeapon ? 0.035 : 0.022;
    let deltaX = (targetHeadPos.x - currentPos.x) * easeFactor * weaponConfig.tracking_speed * pullStrength;
    let deltaY = (targetHeadPos.y - currentPos.y) * easeFactor * weaponConfig.tracking_speed * pullStrength;

    if (distToHead < 5) {
      const heavyPullFactor = (5 - distToHead) / 5;
      const boostFactor = isStickyWeapon ? 0.85 : 0.65;
      deltaX += (targetHeadPos.x - currentPos.x) * heavyPullFactor * boostFactor;
      deltaY += (targetHeadPos.y - currentPos.y) * heavyPullFactor * boostFactor;
    }

    // Apply smoothing to avoid sharp jumps
    const smoothedX = this.smooth(currentPos.x + deltaX, this.lastAim.x, 0.25);
    const smoothedY = this.smooth(currentPos.y + deltaY, this.lastAim.y, 0.25);

    this.lastAim = { x: smoothedX, y: smoothedY };
    return { x: smoothedX, y: smoothedY };
  };

    const isStickyWeapon = ['mp40', 'm1887', 'm1014', 'spas12', 'thompson', 'ump'].includes(weapon);

    if (!isStickyWeapon && distToArmor < distToHead * 0.7) {
      currentPos.x += (armorZonePos.x - currentPos.x) * 0.3;
      currentPos.y += (armorZonePos.y - currentPos.y) * 0.3;
    }

    const pullStrength = isStickyWeapon ? 0.035 : 0.022;
    currentPos.x += (targetHeadPos.x - currentPos.x) * easeFactor * weaponConfig.tracking_speed * pullStrength;
    currentPos.y += (targetHeadPos.y - currentPos.y) * easeFactor * weaponConfig.tracking_speed * pullStrength;

    if (distToHead < 5) {
      const heavyPullFactor = (5 - distToHead) / 5;
      const boostFactor = isStickyWeapon ? 0.85 : 0.65;
      currentPos.x += (targetHeadPos.x - currentPos.x) * heavyPullFactor * boostFactor;
      currentPos.y += (targetHeadPos.y - currentPos.y) * heavyPullFactor * boostFactor;
    }

    return currentPos;
  };

    const isStickyWeapon = ['mp40', 'm1887'].includes(weapon);

    if (!isStickyWeapon && distToArmor < distToHead * 0.7) {
      currentPos.x += (armorZonePos.x - currentPos.x) * 0.3;
      currentPos.y += (armorZonePos.y - currentPos.y) * 0.3;
    }

    const pullStrength = isStickyWeapon ? 0.035 : 0.028;
    currentPos.x += (targetHeadPos.x - currentPos.x) * easeFactor * weaponConfig.tracking_speed * pullStrength;
    currentPos.y += (targetHeadPos.y - currentPos.y) * easeFactor * weaponConfig.tracking_speed * pullStrength;

    if (distToHead < 5) {
      const heavyPullFactor = (5 - distToHead) / 5;
      const boostFactor = isStickyWeapon ? 0.8 : 0.65;
      currentPos.x += (targetHeadPos.x - currentPos.x) * heavyPullFactor * boostFactor;
      currentPos.y += (targetHeadPos.y - currentPos.y) * heavyPullFactor * boostFactor;
    }

    return currentPos;
  }

    const t = Math.min(1, pullDistance / 50);
    const easeFactor = this.easeOutQuad(t);
    const weaponConfig = this.config.weaponProfiles[weapon] || { tracking_speed: 1.0 };

    currentPos.x += (targetHeadPos.x - currentPos.x) * easeFactor * weaponConfig.tracking_speed * 0.028; // nhẹ tâm hơn
    currentPos.y += (targetHeadPos.y - currentPos.y) * easeFactor * weaponConfig.tracking_speed * 0.028;

    if (distToHead < 5) {
      const heavyPullFactor = (5 - distToHead) / 5;
      currentPos.x += (targetHeadPos.x - currentPos.x) * heavyPullFactor * 0.65;
      currentPos.y += (targetHeadPos.y - currentPos.y) * heavyPullFactor * 0.65;
    }

    return currentPos;
  }
}

const config = {
  antiban: {
    randomizeTiming: true,
    noiseInjection: true,
    hideSignature: true,
    humanizeInput: true,
    eventMasking: true,
    packetDelayJitter: true,
    frameDropSimulator: true,
    aimRandomBias: true,
    detectionBypass: true,
    obfuscationLayer: true,
    safeThreadExecution: true,
    systemHookBypass: true,
    memoryFootprintReducer: true,
    antiScreenSpy: true,
    codeShuffler: true,
    secureKeyRotation: true,
    inputRateLimiter: true,
    dynamicResponseTime: true,
    internalAPIEncrypt: true
  },
  weaponProfiles: {
    default: { tracking_speed: 1.1 },
    m1887: { tracking_speed: 11.2 }, // nhẹ hơn cho m1887
    mp40: { tracking_speed: 12.2 },
    m1014: { tracking_speed: 12.0 },
    spas12: { tracking_speed: 11.8 },
    thompson: { tracking_speed: 11.5 },
    ump: { tracking_speed: 11.2 },
    mp5: { tracking_speed: 11.0 },
    p90: { tracking_speed: 10.8 },
    uzi: { tracking_speed: 10.5 },
    vector: { tracking_speed: 10.2 },
    ak: { tracking_speed: 9.5 },
    scar: { tracking_speed: 9.2 },
    groza: { tracking_speed: 9.0 },
    an94: { tracking_speed: 8.8 },
    parafal: { tracking_speed: 8.5 },
    famas: { tracking_speed: 8.3 },
    aug: { tracking_speed: 8.0 },
    xm8: { tracking_speed: 7.8 },
    m60: { tracking_speed: 7.5 },
    m249: { tracking_speed: 7.2 },
    m4a1: { tracking_speed: 6.9 },
    m82b: { tracking_speed: 6.5 },
    awm: { tracking_speed: 6.3 },
    kar98k: { tracking_speed: 6.0 },
    desert_eagle: { tracking_speed: 5.8 },
    usp2: { tracking_speed: 5.5 },
    m1873: { tracking_speed: 5.2 },
    trogon: { tracking_speed: 4.8 },
    mag7: { tracking_speed: 4.5 }
  },
  recoil: {
    m1887: { x: 0.04, y: 0.32 },
    mp40: { x: 0.04, y: 0.30 },
    m1014: { x: 0.06, y: 0.38 },
    spas12: { x: 0.05, y: 0.35 },
    thompson: { x: 0.05, y: 0.33 },
    ump: { x: 0.04, y: 0.3 },
    mp5: { x: 0.12, y: 0.55 },
    p90: { x: 0.11, y: 0.53 },
    uzi: { x: 0.1, y: 0.5 },
    vector: { x: 0.09, y: 0.48 },
    ak: { x: 0.2, y: 0.85 },
    scar: { x: 0.18, y: 0.82 },
    groza: { x: 0.17, y: 0.8 },
    an94: { x: 0.16, y: 0.78 },
    parafal: { x: 0.15, y: 0.75 },
    famas: { x: 0.17, y: 0.8 },
    aug: { x: 0.16, y: 0.78 },
    xm8: { x: 0.15, y: 0.76 },
    m60: { x: 0.2, y: 0.85 },
    m249: { x: 0.22, y: 0.88 },
    m4a1: { x: 0.18, y: 0.8 },
    m82b: { x: 0.25, y: 0.95 },
    awm: { x: 0.24, y: 0.92 },
    kar98k: { x: 0.23, y: 0.9 },
    desert_eagle: { x: 0.14, y: 0.6 },
    usp2: { x: 0.12, y: 0.55 },
    m1873: { x: 0.2, y: 0.75 },
    trogon: { x: 0.26, y: 0.95 },
    mag7: { x: 0.24, y: 0.92 }
  }
};

module.exports = {
  AimLockEnginePro,
  config
};
