{
    // ====== À REMPLIR ======
    const EMAIL = "kennyfair02@gmail.com";
    const PHONE = "07 68 17 29 64";
    const LINKEDIN = "https://www.linkedin.com/in/kenny-fairfort";

    // ====== PROJETS (du plus récent au plus ancien, lane 0 = main) ======
    const commits = [
        { lane: 2, c: "#a855f7", br: "arbor", st: "En conception", t: "Arbor, appli de révision", d: "Appli locale en Python pour réviser réseau, programmation et anglais, avec minuteur pomodoro." },
        { lane: 1, c: "#3b82f6", br: "lab-sisr", st: "En cours", t: "Lab SISR : AD, DNS, DHCP", d: "Windows Server en VirtualBox, GPO et droits NTFS, puis Debian, SSH et Wireshark." },
        { lane: 0, c: "#e4e4e7", br: "main", t: "Merge branch lab-vlan", d: "Lab réseau terminé et documenté." },
        { lane: 1, c: "#22c55e", br: "lab-vlan", t: "Routage inter-VLAN", d: "Les deux VLAN communiquent via un routeur, en router on a stick." },
        { lane: 1, c: "#22c55e", br: "lab-vlan", t: "VLAN 10 et VLAN 20 sur Packet Tracer", d: "Quatre postes sur un switch, test d'isolation entre VLAN validé." },
        { lane: 0, c: "#e4e4e7", br: "main", t: "BTS SIO SISR en alternance", d: "UTEC Melun et Software Attitude, 2026 à 2028." },
        { lane: 0, c: "#e4e4e7", br: "main", t: "CS50x, Harvard", d: "Introduction à l'informatique : C, Python, SQL, web. Certificat obtenu." },
        { lane: 0, c: "#e4e4e7", br: "main", t: "Piscine de l'École 42", d: "Quatre semaines intensives de C et d'algorithmique." },
        { lane: 0, c: "#e4e4e7", br: "main", t: "Bac général", d: "Spécialités Maths et SES, option Maths expertes." }
    ];
    // [enfant, parent, type] : f = branche qui part de main, m = fusion dans main, s = ligne droite
    const edges = [[0, 2, "f"], [1, 2, "f"], [2, 3, "m"], [2, 5, "s"], [3, 4, "s"], [4, 5, "f"], [5, 6, "s"], [6, 7, "s"], [7, 8, "s"]];

    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const graph = document.getElementById("graph");
    const svg = document.getElementById("gsvg");

    graph.insertAdjacentHTML("beforeend", commits.map(k => `
        <div class="commit">
            <div class="top"><span class="br" style="--c:${k.c}">${esc(k.br)}</span>${k.st ? `<span class="state">${esc(k.st)}</span>` : ""}</div>
            <h4>${esc(k.t)}</h4>
            <p>${esc(k.d)}</p>
        </div>`).join(""));
    const rows = [...graph.querySelectorAll(".commit")];

    const draw = () => {
        const step = window.innerWidth <= 600 ? 20 : 24;
        const X = l => 12 + l * step;
        const Y = rows.map(r => r.offsetTop + 12);
        let out = "";
        for (const [a, b, t] of edges) {
            const la = commits[a].lane, lb = commits[b].lane, ya = Y[a], yb = Y[b];
            const col = commits[la === 0 ? b : a].c;
            let d;
            if (la === lb) d = `M${X(la)} ${ya}V${yb}`;
            else if (t === "f") { const yc = yb - 22; d = `M${X(la)} ${ya}V${yc}C${X(la)} ${yb - 6} ${X(lb)} ${yc + 4} ${X(lb)} ${yb}`; }
            else { const yc = ya + 22; d = `M${X(la)} ${ya}C${X(la)} ${yc - 4} ${X(lb)} ${ya + 6} ${X(lb)} ${yc}V${yb}`; }
            out += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`;
        }
        commits.forEach((k, i) => {
            out += `<circle cx="${X(k.lane)}" cy="${Y[i]}" r="6" fill="${k.st ? "#27272a" : k.c}" stroke="${k.c}" stroke-width="2.5"/>`;
        });
        svg.innerHTML = out;
    };
    const graphObserver = new ResizeObserver(draw);
    graphObserver.observe(graph);

    // ====== NAVIGATION ENTRE LES PAGES ======
    const pages = ["accueil", "entreprise", "ecole", "veille", "contact"];
    const nav = document.getElementById("nav");
    const burger = document.getElementById("burger");
    const fab = document.getElementById("fab");
    let first = true;

    const route = () => {
        const h = location.hash.slice(1);
        const n = pages.includes(h) ? h : "accueil";
        pages.forEach(p => document.getElementById("p-" + p).classList.toggle("on", p === n));
        nav.querySelectorAll("a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + n));
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        fab.classList.toggle("hide", n === "contact");
        if (!first) window.scrollTo(0, 0);
        first = false;
        if (n === "accueil") requestAnimationFrame(draw);
    };
    window.addEventListener("hashchange", route);
    burger.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        burger.setAttribute("aria-expanded", open);
    });
    route();

    // ====== CONTACT ======
    const setLink = (id, text, href) => {
        const el = document.getElementById(id);
        el.querySelector("p").textContent = text;
        el.href = href;
    };
    setLink("telLink", PHONE, "tel:" + PHONE.replace(/[^+\d]/g, ""));
    setLink("mailLink", EMAIL, "mailto:" + EMAIL);
    setLink("liLink", LINKEDIN.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), LINKEDIN);
    document.getElementById("liFoot").href = LINKEDIN;

    const form = document.getElementById("form");
    const err = document.getElementById("err");
    const out = document.getElementById("out");
    let text = "";
    form.addEventListener("submit", e => {
        e.preventDefault();
        const nom = document.getElementById("f-nom").value.trim();
        const mail = document.getElementById("f-mail").value.trim();
        const msg = document.getElementById("f-msg").value.trim();
        if (!nom || !msg) { err.textContent = "Merci d'indiquer votre nom et votre message."; return; }
        if (mail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { err.textContent = "Cette adresse e-mail ne semble pas valide."; return; }
        err.textContent = "";
        text = `Bonjour Kenny,\n\n${msg}\n\n${nom}${mail ? "\n" + mail : ""}`;
        document.getElementById("outText").textContent = text;
        document.getElementById("mailto").href = `mailto:${EMAIL}?subject=${encodeURIComponent("Contact portfolio, " + nom)}&body=${encodeURIComponent(text)}`;
        out.classList.add("on");
    });
    document.getElementById("copy").addEventListener("click", async e => {
        try { await navigator.clipboard.writeText(text); e.target.textContent = "Copié"; }
        catch { e.target.textContent = "Copie impossible"; }
    });
}
