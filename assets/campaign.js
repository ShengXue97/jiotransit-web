/* Campaign tags on the store badges, so the stores count each install under
   the campaign that brought the visitor (JioTransit repo,
   marketing/campaigns/README.md).

   A campaign link (https://jiotransit-api.xuecoding.workers.dev/go/<token>)
   sends a computer here as ?c=<token>; the token is kept for the visit, as
   nav.js drops the query when it switches pages. A visitor who came any
   other way (search, a shared link) gets this website's own campaign. */
(function () {
  var WEBSITE = "c0005_ot_website";
  var CHANNELS = { rd: "reddit", tt: "tiktok", xhs: "rednote", ig: "instagram", fb: "facebook",
    yt: "youtube", x: "x", tg: "telegram", th: "threads", ot: "other" };
  var IOS = "https://apps.apple.com/sg/app/jiotransit-sg-bus-mrt/id6819054000";
  var PLAY = "https://play.google.com/store/apps/details?id=com.nimshade.jiotransit";

  function channelOf(token) {
    if (!token || token.length > 30) return null;
    var m = /^c\d{4,}_([a-z]+)_[a-z0-9_]+$/.exec(token);
    return m && CHANNELS[m[1]] ? CHANNELS[m[1]] : null;
  }

  function remembered() {
    try { return sessionStorage.getItem("campaign"); } catch (e) { return null; }
  }

  var fromLink = new URLSearchParams(location.search).get("c");
  fromLink = fromLink && fromLink.toLowerCase();
  var token = channelOf(fromLink) ? fromLink : (channelOf(remembered()) ? remembered() : WEBSITE);
  try { sessionStorage.setItem("campaign", token); } catch (e) { /* private mode: this page only */ }
  var channel = channelOf(token);

  var ios = IOS + "?pt=129559414&ct=" + token + "&mt=8";
  var play = PLAY + "&referrer=" + encodeURIComponent(
    "utm_source=" + channel + "&utm_medium=social&utm_campaign=" + token);

  function tag() {
    [].forEach.call(document.querySelectorAll('a[href^="' + IOS + '"]'), function (a) { a.href = ios; });
    [].forEach.call(document.querySelectorAll('a[href^="' + PLAY + '"]'), function (a) { a.href = play; });
  }

  tag();
  // nav.js swaps <main> in place on a page switch: tag the new badges too.
  new MutationObserver(tag).observe(document.body, { childList: true });
})();
