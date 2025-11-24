/**
 * Password Strength Analyzer
 * Analyzes password strength and estimates crack time
 */

// Character sets for entropy calculation
const CHAR_SETS = {
  lowercase: 26,
  uppercase: 26,
  numbers: 10,
  symbols: 33 // Common symbols
};

/**
 * Calculate password entropy
 */
function calculateEntropy(password) {
  let charsetSize = 0;
  let hasLower = false;
  let hasUpper = false;
  let hasNumber = false;
  let hasSymbol = false;

  for (const char of password) {
    if (/[a-z]/.test(char) && !hasLower) {
      charsetSize += CHAR_SETS.lowercase;
      hasLower = true;
    } else if (/[A-Z]/.test(char) && !hasUpper) {
      charsetSize += CHAR_SETS.uppercase;
      hasUpper = true;
    } else if (/[0-9]/.test(char) && !hasNumber) {
      charsetSize += CHAR_SETS.numbers;
      hasNumber = true;
    } else if (/[^a-zA-Z0-9]/.test(char) && !hasSymbol) {
      charsetSize += CHAR_SETS.symbols;
      hasSymbol = true;
    }
  }

  // Entropy = log2(charsetSize^length)
  const entropy = password.length * Math.log2(charsetSize || 1);
  return entropy;
}

/**
 * Check for common patterns
 */
function checkCommonPatterns(password) {
  const patterns = {
    sequential: /(abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|012|123|234|345|456|567|678|789)/i,
    repeated: /(.)\1{2,}/,
    keyboard: /(qwerty|asdf|zxcv|1234|abcd)/i,
    common: /(password|admin|welcome|letmein|monkey|dragon|master|sunshine|princess|football)/i
  };

  const found = [];
  for (const [name, pattern] of Object.entries(patterns)) {
    if (pattern.test(password)) {
      found.push(name);
    }
  }
  return found;
}

/**
 * Check password strength
 */
function checkPasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      level: 'None',
      feedback: []
    };
  }

  const length = password.length;
  const entropy = calculateEntropy(password);
  const commonPatterns = checkCommonPatterns(password);

  let score = 0;
  const feedback = [];

  // Length scoring
  if (length >= 12) {
    score += 2;
    feedback.push({ type: 'positive', message: 'Good length (12+ characters)' });
  } else if (length >= 8) {
    score += 1;
    feedback.push({ type: 'warning', message: 'Consider using 12+ characters' });
  } else {
    feedback.push({ type: 'negative', message: 'Too short (minimum 8 characters)' });
  }

  // Character variety
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);

  const varietyCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;

  if (varietyCount === 4) {
    score += 2;
    feedback.push({ type: 'positive', message: 'Uses uppercase, lowercase, numbers, and symbols' });
  } else if (varietyCount === 3) {
    score += 1;
    feedback.push({ type: 'warning', message: 'Add more character types for better security' });
  } else {
    feedback.push({ type: 'negative', message: 'Use a mix of character types' });
  }

  // Entropy scoring
  if (entropy >= 60) {
    score += 2;
    feedback.push({ type: 'positive', message: 'High entropy (very random)' });
  } else if (entropy >= 40) {
    score += 1;
    feedback.push({ type: 'warning', message: 'Moderate entropy' });
  } else {
    feedback.push({ type: 'negative', message: 'Low entropy (too predictable)' });
  }

  // Pattern penalties
  if (commonPatterns.length > 0) {
    score -= commonPatterns.length;
    feedback.push({ 
      type: 'negative', 
      message: `Contains common patterns: ${commonPatterns.join(', ')}` 
    });
  }

  // Ensure score is between 0 and 6
  score = Math.max(0, Math.min(6, score));

  // Determine strength level
  let level;
  if (score >= 5) {
    level = 'Very Strong';
  } else if (score >= 4) {
    level = 'Strong';
  } else if (score >= 3) {
    level = 'Moderate';
  } else if (score >= 2) {
    level = 'Weak';
  } else {
    level = 'Very Weak';
  }

  return {
    score,
    level,
    feedback,
    entropy: Math.round(entropy * 10) / 10,
    length,
    variety: varietyCount
  };
}

/**
 * Estimate time to crack password
 * Based on entropy and common attack methods
 */
function estimateCrackTime(password) {
  if (!password || password.length === 0) {
    return {
      time: 0,
      display: 'N/A',
      attempts: 0
    };
  }

  const entropy = calculateEntropy(password);
  
  // Common attack speeds (guesses per second)
  const ATTACK_SPEEDS = {
    offlineSlow: 1e3,        // 1,000 guesses/sec (offline, slow hash)
    offlineFast: 1e8,        // 100M guesses/sec (offline, fast hash)
    online: 1,               // 1 guess/sec (online, rate-limited)
    botnet: 1e9,             // 1B guesses/sec (distributed attack)
    supercomputer: 1e13      // 10T guesses/sec (theoretical)
  };

  // Number of possible combinations
  const combinations = Math.pow(2, entropy);

  const estimates = {
    online: combinations / ATTACK_SPEEDS.online,
    offlineSlow: combinations / ATTACK_SPEEDS.offlineSlow,
    offlineFast: combinations / ATTACK_SPEEDS.offlineFast,
    botnet: combinations / ATTACK_SPEEDS.botnet,
    supercomputer: combinations / ATTACK_SPEEDS.supercomputer
  };

  // Format time in human-readable format
  function formatTime(seconds) {
    if (seconds < 1) {
      return 'Instant';
    } else if (seconds < 60) {
      return `${Math.round(seconds)} second${Math.round(seconds) !== 1 ? 's' : ''}`;
    } else if (seconds < 3600) {
      const minutes = seconds / 60;
      return `${Math.round(minutes * 10) / 10} minute${Math.round(minutes) !== 1 ? 's' : ''}`;
    } else if (seconds < 86400) {
      const hours = seconds / 3600;
      return `${Math.round(hours * 10) / 10} hour${Math.round(hours) !== 1 ? 's' : ''}`;
    } else if (seconds < 31536000) {
      const days = seconds / 86400;
      return `${Math.round(days * 10) / 10} day${Math.round(days) !== 1 ? 's' : ''}`;
    } else if (seconds < 31536000000) {
      const years = seconds / 31536000;
      return `${Math.round(years * 10) / 10} year${Math.round(years) !== 1 ? 's' : ''}`;
    } else if (seconds < 31536000000000) {
      const millennia = seconds / 31536000000;
      return `${Math.round(millennia * 10) / 10} millennium${Math.round(millennia) !== 1 ? 'a' : ''}`;
    } else {
      return 'Centuries';
    }
  }

  // Get the most realistic estimate (offline fast hash)
  const primaryEstimate = estimates.offlineFast;

  return {
    time: primaryEstimate,
    display: formatTime(primaryEstimate),
    estimates: {
      online: formatTime(estimates.online),
      offlineSlow: formatTime(estimates.offlineSlow),
      offlineFast: formatTime(estimates.offlineFast),
      botnet: formatTime(estimates.botnet),
      supercomputer: formatTime(estimates.supercomputer)
    },
    entropy: Math.round(entropy * 10) / 10,
    combinations: combinations.toExponential(2)
  };
}

module.exports = {
  checkPasswordStrength,
  estimateCrackTime,
  calculateEntropy
};

