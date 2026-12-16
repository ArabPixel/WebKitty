var rawQuery = location.search || location.hash.slice(1);
var urlParams = new URLSearchParams(rawQuery);
var payload = urlParams.get("payload");
if (payload === "hen" || payload === "goldhen") window.selectedPayload = payload;

/* On 14.04, core.js reads `slots` at module-import time and chain_afunix.js
   expects h1=1, repl=1, verbose=1, slots=5000000, primattempts=3 (from
   saudid0s/1404hen). Inject them before ./js/jb.js loads, staying in the
   hash when location.search is empty so cache.appcache keeps matching.
   Also supports an opt-in ?webhook=https://discord.com/api/webhooks/...
   (and optional &webhook_ck=1) parameter for capturing the full 14.04 log. */
var fwMatch = /PlayStation\s+4[\/ ](\d+)\.(\d+)/.exec(navigator.userAgent);
if (fwMatch) {
    var fwMinor = parseInt(fwMatch[2], 16).toString(16);
    if (fwMinor.length < 2) fwMinor = "0" + fwMinor;
    if (fwMatch[1] + "." + fwMinor === "14.04") {
        var whParam = urlParams.get("webhook");
        var whCk = urlParams.get("webhook_ck") === "1";
        if (!whParam && location.search && location.hash) {
            try {
                var hp = new URLSearchParams(location.hash.slice(1));
                whParam = hp.get("webhook");
                if (!whCk) whCk = hp.get("webhook_ck") === "1";
            } catch (e) { }
        }
        var whRe = /^https:\/\/(?:(?:ptb|canary)\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[A-Za-z0-9._-]+(?:\?thread_id=\d+)?$/;
        if (whParam && whRe.test(whParam)) {
            (function (whUrl) {
                window.__gr1404WebhookCk = whCk;
                window.__grSendWebhook = function (content, fileText, fileName, sync) {
                    var text = String(content || "PS4 14.04 log").slice(0, 1950);
                    var fd = null;
                    try {
                        fd = new FormData();
                        fd.append("payload_json", JSON.stringify({ content: text }));
                        if (fileText != null && fileText !== "") {
                            fd.append(
                                "files[0]",
                                new Blob([String(fileText)], { type: "text/plain" }),
                                fileName || "ps4-1404-log.txt"
                            );
                        }
                    } catch (e) { fd = null; }
                    if (!fd) return sync ? undefined : Promise.resolve(false);
                    if (sync) {
                        try {
                            var sx = new XMLHttpRequest();
                            sx.open("POST", whUrl, false);
                            sx.send(fd);
                        } catch (e) { }
                        return;
                    }
                    return new Promise(function (resolve) {
                        var done = false;
                        var finish = function (ok) {
                            if (done) return;
                            done = true;
                            resolve(ok);
                        };
                        var timer = setTimeout(function () { finish(false); }, 5000);
                        if (typeof fetch === "function") {
                            try {
                                fetch(whUrl, { method: "POST", mode: "no-cors", body: fd })
                                    .then(function () { clearTimeout(timer); finish(true); })
                                    .catch(function () { clearTimeout(timer); finish(false); });
                                return;
                            } catch (e) { }
                        }
                        try {
                            var ax = new XMLHttpRequest();
                            ax.open("POST", whUrl, true);
                            ax.timeout = 5000;
                            ax.onloadend = function () { clearTimeout(timer); finish(true); };
                            ax.onerror = function () { clearTimeout(timer); finish(false); };
                            ax.ontimeout = function () { clearTimeout(timer); finish(false); };
                            ax.send(fd);
                        } catch (e) {
                            clearTimeout(timer);
                            finish(false);
                        }
                    });
                };
            })(whParam);
        }

        var origParams = new URLSearchParams(rawQuery);
        origParams.delete("webhook");
        origParams.delete("webhook_ck");
        var origQs = origParams.toString();
        var origUrl = location.pathname + (origQs ? ((location.search ? "?" : "#") + origQs) : "");

        var q1404 = new URLSearchParams(rawQuery);
        q1404.delete("webhook");
        q1404.delete("webhook_ck");
        if (!q1404.has("h1")) q1404.set("h1", "1");
        if (!q1404.has("repl")) q1404.set("repl", "1");
        if (!q1404.has("verbose")) q1404.set("verbose", "1");
        if (!q1404.has("slots")) q1404.set("slots", "5000000");
        if (!q1404.has("primattempts")) q1404.set("primattempts", "3");
        var qs1404 = q1404.toString();
        window.__gr1404Query = qs1404;
        try {
            history.replaceState(
                null,
                "",
                location.pathname + (location.search ? "?" : "#") + qs1404
            );
        } catch (e) {
            window.__gr1404ReplaceErr = String((e && e.message) || e);
        }
        if (location.search.indexOf("slots=") < 0 && location.hash.indexOf("slots=") < 0) {
            try { location.hash = qs1404; } catch (e) { }
        }
        window.__cleanBar = function () {
            try { history.replaceState(null, "", origUrl); } catch (e) { }
        };
    }
}

function loaderError() {
    document.body.className = "fail";
    var m = "Loader files unavailable. Reconnect Wi-Fi and reload index.html to refresh the cache.";
    document.getElementById("msg").textContent = m;
    if (typeof window.__grSendWebhook === "function") {
        try {
            window.__grSendWebhook(
                "PS4 14.04 | FAIL | loaderError (./js/jb.js failed to load)",
                "UA: " + navigator.userAgent + "\nError: " + m,
                "ps4-1404-loader-error.txt",
                false
            );
        } catch (e) { }
    }
}