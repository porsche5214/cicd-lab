'use strict';

const { hasClash } = require('./clash');

/**
 * Return every pair of sessions that clash, according to hasClash(a, b).
 *
 * Each unordered pair is checked once (i < j), so a clash between A and B
 * is reported as [A, B] only, never also as [B, A]. Pairs keep the order
 * the sessions appear in the input.
 *
 * @param {Array<object>} sessions
 * @returns {Array<[object, object]>}
 */
function findClashes(sessions) {
  if (!Array.isArray(sessions)) {
    throw new TypeError('findClashes expects an array of sessions');
  }

  const pairs = [];
  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      if (hasClash(sessions[i], sessions[j])) {
        pairs.push([sessions[i], sessions[j]]);
      }
    }
  }
  return pairs;
}

module.exports = { findClashes };
