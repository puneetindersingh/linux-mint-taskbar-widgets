// Claude buddy scene: picks the frame for the state and the time. Shared by the
// Taskbar Widgets applet (GJS) and the seo-tool header pill (browser): tools/buddy_frames.py
// pastes this file, after the frames, between the BUDDY FRAMES markers of both.
// Plain ES5, no host APIs. No weather (Puneet 2026-12-07: "remove the weather thing
// completely"), no seasonal decoration.
//
// buddyScene(state, ms) -> array of BUDDY_H strings, BUDDY_W characters each. Hosts size
//   their drawing from rows[0].length.
//   state: "busy" | "waiting" | "idle" | "sleep"
//   ms:    a clock in milliseconds (Date.now())
// Paint each character with BUDDY_PAL ("B" is the body colour, "." is empty).

var BUDDY_PAL = {
    B: "#D97757", K: "#E9987B", N: "#B65E41", E: "#261812", H: "#B07A45", M: "#D6DDE6", m: "#8D96A3", P: "#785434",
    S: "#FFE066", s: "rgba(255,224,102,0.55)", Z: "rgba(232,238,248,0.9)", "!": "#FFD54F",
    G: "#1B1F2A", g: "#9FB4E0",                                   // sunglasses, glint
    R: "rgba(110,180,255,0.9)",                                   // water drops
    X: "#2A2F3A", Y: "#12324A", Q: "#7CE08A", q: "#E9987B", k: "#B8C0CC",   // laptop
    V: "#3FAE7C", v: "#2B7D58", o: "#C0683F", l: "#6CC24A", f: "#FF8FB1",   // watering can, pot, plant, flower
};

var BUDDY_WORK = [["work0", 380], ["work1", 150], ["work2", 280], ["work3", 220]];
var BUDDY_JOB_MS = 20000;   // while working, switch job (hammer, laptop, watering) every 20 s

function buddyFrameName(state, ms) {
    if (state === "busy") {
        var job = Math.floor(ms / BUDDY_JOB_MS) % 3, jt = ms % BUDDY_JOB_MS;
        if (job === 1) return "type" + (Math.floor(ms / 170) % 4);
        if (job === 2) return "water" + Math.min(4, Math.floor(jt / 4000)) + (Math.floor(ms / 240) % 2);
        var cycle = 0, i;
        for (i = 0; i < BUDDY_WORK.length; i++) cycle += BUDDY_WORK[i][1];
        var t = ms % cycle;
        for (i = 0; i < BUDDY_WORK.length; i++) { if (t < BUDDY_WORK[i][1]) return BUDDY_WORK[i][0]; t -= BUDDY_WORK[i][1]; }
        return "work0";
    }
    if (state === "waiting") return ms % 900 < 550 ? "wait" : "wait_off";
    if (state === "sleep") return "sleep" + (Math.floor(ms / 700) % 3);
    // idle: blink, a run of foot taps, blink, a hop, every 9 s
    var c = ms % 9000;
    if (c >= 1800 && c < 1950) return "blink";
    if (c >= 4500 && c < 5700) return Math.floor((c - 4500) / 150) % 2 ? "tap_right" : "tap_left";
    if (c >= 7000 && c < 7150) return "blink";
    if (c >= 8200 && c < 8500) return "hop";
    return "idle";
}

function buddyScene(state, ms) {
    return (BUDDY[buddyFrameName(state, ms)] || BUDDY.idle).slice();
}
