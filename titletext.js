// The one title filter of every web client (2026-11-11, the user: no symbol or emoji in any title). Same rule as core/titles.plain on the server:
// emoji, arrows, check marks, warning signs, stars (Unicode Symbol categories So / Sm / Sk outside ASCII) and the joiners of an emoji (variation selector, ZWJ, keycap)
// are removed; letters, digits, CJK, ASCII and normal punctuation (「」 （） ， 。 : - + ...) stay, so 2m, v4, worktree are untouched. Every place that shows a title
// (cards, panel rows, notification cards, the control center, the side panel) calls TitleText.plain(title); nothing else decides what a title looks like.
(function (root, factory) { if (typeof module === "object" && module.exports) module.exports = factory(); else { root.TitleText = factory(); } })(typeof self !== "undefined" ? self : this, function () {
  function plain(t) {
    if (t == null || typeof t === "object" || typeof t === "function") return "";
    const s = String(t).replace(/[^\x00-\x7F]/gu, (ch) => (/[\p{So}\p{Sm}\p{Sk}]/u.test(ch) || /[‍⃣︀-️\u{1F3FB}-\u{1F3FF}]/u.test(ch)) ? "" : ch);
    return s.replace(/\s{2,}/g, " ").trim().replace(/^[\s:：\-—·,，、.。]+/, "");
  }
  return { plain };
});
