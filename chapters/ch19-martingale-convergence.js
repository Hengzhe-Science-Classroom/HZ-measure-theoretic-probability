window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch19',
    number: 19,
    title: 'Martingale Convergence & Optional Stopping',
    subtitle: 'When and how martingales converge, and the delicate art of stopping at random times.',
    sections: [
        // ============================================================
        // SECTION 1: Doob's Upcrossing Lemma
        // ============================================================
        {
            id: 'ch19-sec01',
            title: "Doob's Upcrossing Lemma",
            content: `
<div class="env-block intuition">
    <div class="env-title">Why Upcrossings?</div>
    <div class="env-body">
        <p>The central question of this chapter is: when does a martingale \\\\((M_n)\\\\) converge almost surely? Doob's remarkable insight was to reduce this to a counting argument. If a sequence of real numbers fails to converge, it must oscillate, crossing some interval \\\\([a, b]\\\\) infinitely often. Doob's upcrossing lemma bounds the expected number of such crossings, and finiteness of that bound forces convergence.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define upcrossings, state and prove Doob's upcrossing inequality, and understand how it serves as the engine behind the martingale convergence theorem.</p>

<h2>Upcrossings of an Interval</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Upcrossings)</div>
    <div class="env-body">
        <p>Let \\\\((x_n)_{n \\\\geq 0}\\\\) be a real-valued sequence and let \\\\(a < b\\\\). Define stopping times inductively:</p>
        <p>\\\\[\\\\sigma_1 = \\\\inf\\\\{n \\\\geq 0 : x_n \\\\leq a\\\\}, \\\\quad \\\\tau_1 = \\\\inf\\\\{n > \\\\sigma_1 : x_n \\\\geq b\\\\},\\\\]</p>
        <p>and for \\\\(k \\\\geq 2\\\\):</p>
        <p>\\\\[\\\\sigma_k = \\\\inf\\\\{n > \\\\tau_{k-1} : x_n \\\\leq a\\\\}, \\\\quad \\\\tau_k = \\\\inf\\\\{n > \\\\sigma_k : x_n \\\\geq b\\\\}.\\\\]</p>
        <p>The <strong>number of upcrossings</strong> of \\\\([a, b]\\\\) by \\\\((x_0, x_1, \\\\ldots, x_N)\\\\) is</p>
        <p>\\\\[U_N([a, b]) = \\\\max\\\\{k \\\\geq 0 : \\\\tau_k \\\\leq N\\\\}.\\\\]</p>
        <p>Each upcrossing is a complete trip from at or below \\\\(a\\\\) to at or above \\\\(b\\\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>A <strong>downcrossing</strong> is defined symmetrically: a trip from at or above \\\\(b\\\\) to at or below \\\\(a\\\\). The number of upcrossings and downcrossings differ by at most 1.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-upcrossing-count"></div>

<h2>Doob's Upcrossing Inequality</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Doob's Upcrossing Inequality)</div>
    <div class="env-body">
        <p>Let \\\\((M_n)_{n \\\\geq 0}\\\\) be a submartingale with respect to a filtration \\\\((\\\\mathcal{F}_n)\\\\). For any \\\\(a < b\\\\) and \\\\(N \\\\geq 0\\\\),</p>
        <p>\\\\[(b - a) \\\\, \\\\mathbb{E}[U_N([a,b])] \\\\leq \\\\mathbb{E}[(M_N - a)^+].\\\\]</p>
        <p>In particular, for a martingale \\\\((M_n)\\\\) with \\\\(\\\\sup_n \\\\mathbb{E}[|M_n|] < \\\\infty\\\\),</p>
        <p>\\\\[(b - a) \\\\, \\\\mathbb{E}[U_N([a,b])] \\\\leq \\\\mathbb{E}[|M_N|] + |a|.\\\\]</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Set \\\\(Y_n = (M_n - a)^+\\\\). Since \\\\(x \\\\mapsto (x - a)^+\\\\) is convex and non-decreasing, \\\\((Y_n)\\\\) is a non-negative submartingale. The upcrossings of \\\\([a,b]\\\\) by \\\\((M_n)\\\\) correspond exactly to upcrossings of \\\\([0, b-a]\\\\) by \\\\((Y_n)\\\\).</p>
        <p>Define a predictable "betting" process \\\\(H_n = \\\\mathbf{1}_{\\\\{\\\\sigma_k < n \\\\leq \\\\tau_k \\\\text{ for some } k\\\\}}\\\\), which equals 1 when we are "in" an upcrossing (having gone below \\\\(0\\\\), waiting to reach \\\\(b-a\\\\)) and 0 otherwise. The gains from this strategy are:</p>
        <p>\\\\[(H \\\\cdot Y)_N = \\\\sum_{n=1}^{N} H_n (Y_n - Y_{n-1}).\\\\]</p>
        <p>Each completed upcrossing contributes at least \\\\(b - a\\\\) to the gains, so \\\\((H \\\\cdot Y)_N \\\\geq (b-a) U_N\\\\). Since \\\\((Y_n)\\\\) is a non-negative submartingale and \\\\(H\\\\) is bounded and predictable, the martingale transform inequality gives:</p>
        <p>\\\\[(b-a)\\\\mathbb{E}[U_N] \\\\leq \\\\mathbb{E}[(H \\\\cdot Y)_N] \\\\leq \\\\mathbb{E}[Y_N] = \\\\mathbb{E}[(M_N - a)^+]. \\\\qquad \\\\square\\\\]</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Simple Random Walk)</div>
    <div class="env-body">
        <p>Let \\\\(S_n = \\\\sum_{i=1}^n X_i\\\\) where \\\\(X_i\\\\) are i.i.d. with \\\\(P(X_i = 1) = P(X_i = -1) = 1/2\\\\). Then \\\\((S_n)\\\\) is a martingale. For the interval \\\\([a, b] = [-1, 1]\\\\):</p>
        <p>\\\\[2 \\\\, \\\\mathbb{E}[U_N([-1,1])] \\\\leq \\\\mathbb{E}[|S_N|] + 1 \\\\leq \\\\sqrt{N} + 1.\\\\]</p>
        <p>So the expected number of upcrossings grows at most like \\\\(\\\\sqrt{N}/2\\\\), which is unbounded. This is consistent with the fact that simple random walk does not converge.</p>
    </div>
</div>

<h3>Connection to Convergence</h3>

<div class="env-block proposition">
    <div class="env-title">Proposition (Divergence Implies Infinite Upcrossings)</div>
    <div class="env-body">
        <p>A sequence \\\\((x_n)\\\\) of real numbers converges in \\\\([-\\\\infty, \\\\infty]\\\\) if and only if \\\\(U_\\\\infty([a,b]) < \\\\infty\\\\) for every pair of rationals \\\\(a < b\\\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>If \\\\((x_n)\\\\) does not converge in \\\\([-\\\\infty, \\\\infty]\\\\), then \\\\(\\\\liminf x_n < \\\\limsup x_n\\\\), so there exist rationals \\\\(a < b\\\\) with \\\\(\\\\liminf x_n < a < b < \\\\limsup x_n\\\\). Then \\\\(x_n \\\\leq a\\\\) and \\\\(x_n \\\\geq b\\\\) each occur infinitely often, giving \\\\(U_\\\\infty([a,b]) = \\\\infty\\\\). The converse is immediate. \\\\(\\\\square\\\\)</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-upcrossing-count',
                    title: 'Upcrossing Count Animation',
                    description: 'Watch a martingale path and count its upcrossings of the interval [a, b]. Each completed trip from below a to above b is highlighted. Press "New Path" to generate a fresh sample.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 6, originX: 50, originY: 200});
                        var ctx = viz.ctx;
                        var N = 100;
                        var a = -2, b = 2;
                        var path = [];
                        var animStep = 0;
                        var animating = false;
                        var speed = 3;

                        function generatePath() {
                            path = [0];
                            for (var i = 1; i <= N; i++) {
                                path.push(path[i - 1] + (Math.random() < 0.5 ? 1 : -1) * 0.5);
                            }
                        }
                        generatePath();

                        function computeUpcrossings(steps) {
                            var upcrossings = [];
                            var state = 'seeking_low';
                            var startIdx = -1;
                            for (var i = 0; i <= steps; i++) {
                                if (state === 'seeking_low' && path[i] <= a) {
                                    state = 'seeking_high';
                                    startIdx = i;
                                } else if (state === 'seeking_high' && path[i] >= b) {
                                    upcrossings.push({from: startIdx, to: i});
                                    state = 'seeking_low';
                                }
                            }
                            return upcrossings;
                        }

                        VizEngine.createSlider(controls, 'a', -6, 0, a, 0.5, function(v) { a = v; });
                        VizEngine.createSlider(controls, 'b', 0, 6, b, 0.5, function(v) { b = v; });
                        VizEngine.createSlider(controls, 'speed', 1, 10, speed, 1, function(v) { speed = v; });

                        VizEngine.createButton(controls, 'New Path', function() {
                            generatePath();
                            animStep = 0;
                            animating = true;
                        });
                        VizEngine.createButton(controls, 'Show All', function() {
                            animStep = N;
                            animating = false;
                        });

                        animating = true;

                        viz.animate(function() {
                            if (animating && animStep < N) {
                                animStep = Math.min(animStep + speed, N);
                                if (animStep >= N) animating = false;
                            }
                            var steps = Math.floor(animStep);
                            viz.clear();

                            // Draw a/b bands
                            var syA = viz.toScreen(0, a)[1];
                            var syB = viz.toScreen(0, b)[1];
                            ctx.fillStyle = viz.colors.blue + '15';
                            ctx.fillRect(0, Math.min(syA, syB), viz.width, Math.abs(syB - syA));
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1; ctx.setLineDash([5, 5]);
                            ctx.beginPath(); ctx.moveTo(0, syA); ctx.lineTo(viz.width, syA); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(0, syB); ctx.lineTo(viz.width, syB); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('a = ' + a.toFixed(1), viz.width - 60, syA + 12, viz.colors.blue, 12);
                            viz.screenText('b = ' + b.toFixed(1), viz.width - 60, syB - 8, viz.colors.blue, 12);

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(50, 200); ctx.lineTo(viz.width, 200); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, viz.height); ctx.stroke();

                            // Highlight upcrossings
                            var upc = computeUpcrossings(steps);
                            for (var u = 0; u < upc.length; u++) {
                                var x1 = 50 + upc[u].from * (viz.width - 60) / N;
                                var x2 = 50 + upc[u].to * (viz.width - 60) / N;
                                ctx.fillStyle = viz.colors.green + '30';
                                ctx.fillRect(x1, 0, x2 - x1, viz.height);
                            }

                            // Draw path
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var px = 50 + i * (viz.width - 60) / N;
                                var py = 200 - path[i] * viz.scale;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Info
                            viz.screenText('Step: ' + steps + '/' + N, 150, 20, viz.colors.white, 14);
                            viz.screenText('Upcrossings: ' + upc.length, 350, 20, viz.colors.green, 16, 'center', 'middle');
                            viz.screenText('Bound: E[(M_N - a)+] / (b - a)', 500, viz.height - 15, viz.colors.text, 11);
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex01',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Upcrossings and Downcrossings',
                    question: 'Let \\(D_N([a,b])\\) denote the number of downcrossings of \\([a,b]\\) by \\((x_0, \\ldots, x_N)\\). Show that \\(|U_N([a,b]) - D_N([a,b])| \\leq 1\\).',
                    hint: 'After the last completed upcrossing, there may be at most one incomplete downcrossing in progress, and vice versa.',
                    solution: 'Between any two consecutive upcrossings there is exactly one downcrossing, and between any two consecutive downcrossings there is exactly one upcrossing. So the counts differ by at most 1, depending on whether the sequence starts above b or below a, and whether the last crossing is an upcrossing or downcrossing.'
                },
                {
                    id: 'ch19-ex02',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Upcrossing Bound for a Specific Submartingale',
                    question: 'Let \\(M_n = \\sum_{i=1}^n X_i\\) where \\(X_i\\) are i.i.d. with \\(P(X_i = 2) = 1/3\\) and \\(P(X_i = -1) = 2/3\\). Is \\((M_n)\\) a submartingale? Use the upcrossing inequality to bound \\(\\mathbb{E}[U_{100}([0, 5])]\\).',
                    hint: 'Compute \\(\\mathbb{E}[X_1]\\) first. Then use \\(\\mathbb{E}[(M_N - a)^+] \\leq \\mathbb{E}[|M_N|] + |a|\\).',
                    solution: 'We have E[X_1] = 2/3 - 2/3 = 0, so (M_n) is a martingale (hence also a submartingale). With a = 0, b = 5: 5 E[U_100] <= E[M_100^+] <= E[|M_100|]. Since Var(X_i) = (4/3 + 2/3)^2... more carefully, Var(X_i) = E[X_i^2] = 4(1/3) + 1(2/3) = 2. So Var(M_100) = 200, E[|M_100|] <= sqrt(200) by Jensen. Thus E[U_100] <= sqrt(200)/5 = 2sqrt(2) approx 2.83.'
                },
                {
                    id: 'ch19-ex03',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Sharpness of the Upcrossing Inequality',
                    question: 'Construct a submartingale \\((M_n)_{0 \\leq n \\leq N}\\) for which the upcrossing inequality \\((b-a)\\mathbb{E}[U_N] \\leq \\mathbb{E}[(M_N - a)^+]\\) is tight (equality holds).',
                    hint: 'Consider a deterministic increasing sequence that crosses [a,b] exactly once.',
                    solution: 'Take M_0 = a, M_1 = b (deterministic). Then U_1([a,b]) = 1 and (M_1 - a)^+ = b - a. Both sides equal b - a. More generally, take any deterministic non-decreasing sequence from a to b; it achieves equality because the betting strategy captures exactly the full increment.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Martingale Convergence Theorem (a.s. and L1)
        // ============================================================
        {
            id: 'ch19-sec02',
            title: 'Martingale Convergence Theorem',
            content: `
<div class="env-block intuition">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>The upcrossing lemma is the key that unlocks the convergence theorem. If a submartingale is bounded in \\\\(L^1\\\\), the expected number of upcrossings of any interval \\\\([a,b]\\\\) is finite, so the actual number is finite a.s. Since this holds for all rational intervals, the submartingale converges a.s. to a finite limit. This is one of the most important results in all of probability theory.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the martingale convergence theorem for \\\\(L^1\\\\)-bounded (sub)martingales, discuss the nature of the limit, and understand when \\\\(L^1\\\\) convergence fails.</p>

<h2>The Almost Sure Convergence Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (Doob's Martingale Convergence Theorem)</div>
    <div class="env-body">
        <p>Let \\\\((M_n)_{n \\\\geq 0}\\\\) be a submartingale satisfying \\\\(\\\\sup_n \\\\mathbb{E}[M_n^+] < \\\\infty\\\\). Then there exists a random variable \\\\(M_\\\\infty\\\\) with \\\\(\\\\mathbb{E}[|M_\\\\infty|] < \\\\infty\\\\) such that</p>
        <p>\\\\[M_n \\\\to M_\\\\infty \\\\quad \\\\text{a.s.}\\\\]</p>
        <p>In particular, if \\\\((M_n)\\\\) is a martingale with \\\\(\\\\sup_n \\\\mathbb{E}[|M_n|] < \\\\infty\\\\), then \\\\(M_n \\\\to M_\\\\infty\\\\) a.s.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Step 1: Finite upcrossings.</strong> For any rationals \\\\(a < b\\\\), by the upcrossing inequality:</p>
        <p>\\\\[(b-a)\\\\mathbb{E}[U_N([a,b])] \\\\leq \\\\mathbb{E}[(M_N - a)^+] \\\\leq \\\\sup_n \\\\mathbb{E}[M_n^+] + |a| < \\\\infty.\\\\]</p>
        <p>Since \\\\(U_N([a,b]) \\\\nearrow U_\\\\infty([a,b])\\\\), monotone convergence gives \\\\(\\\\mathbb{E}[U_\\\\infty([a,b])] < \\\\infty\\\\), so \\\\(U_\\\\infty([a,b]) < \\\\infty\\\\) a.s.</p>

        <p><strong>Step 2: Convergence.</strong> Let \\\\(\\\\Omega_0 = \\\\bigcap_{a < b, \\\\, a,b \\\\in \\\\mathbb{Q}} \\\\{U_\\\\infty([a,b]) < \\\\infty\\\\}\\\\). This is a countable intersection of events of probability 1, so \\\\(P(\\\\Omega_0) = 1\\\\). For \\\\(\\\\omega \\\\in \\\\Omega_0\\\\), the sequence \\\\((M_n(\\\\omega))\\\\) has finite upcrossings of every rational interval, so it converges in \\\\([-\\\\infty, \\\\infty]\\\\).</p>

        <p><strong>Step 3: Finite limit.</strong> We must show \\\\(M_\\\\infty\\\\) is finite a.s. By Fatou's lemma and the submartingale property:</p>
        <p>\\\\[\\\\mathbb{E}[M_\\\\infty^+] \\\\leq \\\\liminf_n \\\\mathbb{E}[M_n^+] = \\\\sup_n \\\\mathbb{E}[M_n^+] < \\\\infty.\\\\]</p>
        <p>For the negative part, since \\\\(|M_n| = 2M_n^+ - M_n\\\\) and \\\\(\\\\mathbb{E}[M_n] \\\\geq \\\\mathbb{E}[M_0]\\\\) (submartingale):</p>
        <p>\\\\[\\\\mathbb{E}[M_n^-] = \\\\mathbb{E}[M_n^+] - \\\\mathbb{E}[M_n] \\\\leq \\\\sup_n \\\\mathbb{E}[M_n^+] - \\\\mathbb{E}[M_0].\\\\]</p>
        <p>So \\\\(\\\\sup_n \\\\mathbb{E}[|M_n|] < \\\\infty\\\\), and Fatou gives \\\\(\\\\mathbb{E}[|M_\\\\infty|] < \\\\infty\\\\). In particular, \\\\(|M_\\\\infty| < \\\\infty\\\\) a.s. \\\\(\\\\square\\\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bounded-convergence"></div>

<h2>When Does \\\\(L^1\\\\) Convergence Fail?</h2>

<div class="env-block example">
    <div class="env-title">Example (Convergence a.s. but Not in \\\\(L^1\\\\))</div>
    <div class="env-body">
        <p>Let \\\\(M_n = \\\\prod_{i=1}^n X_i\\\\) where \\\\(X_i\\\\) are i.i.d. with \\\\(P(X_i = 2) = P(X_i = 0) = 1/2\\\\). Then \\\\(\\\\mathbb{E}[M_n \\\\mid \\\\mathcal{F}_{n-1}] = M_{n-1} \\\\cdot \\\\mathbb{E}[X_n] = M_{n-1}\\\\), so \\\\((M_n)\\\\) is a non-negative martingale. By Doob's theorem, \\\\(M_n \\\\to M_\\\\infty\\\\) a.s. Since \\\\(M_n = 0\\\\) as soon as any \\\\(X_i = 0\\\\), we get \\\\(P(M_n = 0 \\\\text{ eventually}) = 1\\\\), so \\\\(M_\\\\infty = 0\\\\) a.s. But \\\\(\\\\mathbb{E}[M_n] = 1\\\\) for all \\\\(n\\\\), so \\\\(M_n \\\\not\\\\to M_\\\\infty\\\\) in \\\\(L^1\\\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (The Gap)</div>
    <div class="env-body">
        <p>Doob's convergence theorem guarantees \\\\(M_n \\\\to M_\\\\infty\\\\) a.s. and \\\\(\\\\mathbb{E}[|M_\\\\infty|] < \\\\infty\\\\), but it does <em>not</em> guarantee \\\\(\\\\mathbb{E}[M_n] \\\\to \\\\mathbb{E}[M_\\\\infty]\\\\). By Fatou's lemma, for a non-negative martingale we always have \\\\(\\\\mathbb{E}[M_\\\\infty] \\\\leq \\\\liminf \\\\mathbb{E}[M_n]\\\\), so "mass can leak to infinity." The additional condition needed for \\\\(L^1\\\\) convergence is <strong>uniform integrability</strong>, the topic of the next section.</p>
    </div>
</div>

<h3>Immediate Consequences</h3>

<div class="env-block corollary">
    <div class="env-title">Corollary (Non-negative Martingales Converge)</div>
    <div class="env-body">
        <p>Every non-negative martingale (or non-negative supermartingale) converges a.s. to a finite limit.</p>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary (Bounded Martingales)</div>
    <div class="env-body">
        <p>If \\\\((M_n)\\\\) is a martingale bounded in \\\\(L^p\\\\) for some \\\\(p > 1\\\\) (i.e., \\\\(\\\\sup_n \\\\mathbb{E}[|M_n|^p] < \\\\infty\\\\)), then \\\\(M_n \\\\to M_\\\\infty\\\\) a.s. and in \\\\(L^p\\\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>The \\\\(L^p\\\\) bound implies the \\\\(L^1\\\\) bound (by Jensen), giving a.s. convergence. The \\\\(L^p\\\\) convergence follows because \\\\(L^p\\\\)-boundedness for \\\\(p > 1\\\\) implies uniform integrability (since \\\\(\\\\sup_n \\\\mathbb{E}[|M_n|^p] < \\\\infty\\\\) gives the de la Vallee-Poussin criterion). \\\\(\\\\square\\\\)</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-bounded-convergence',
                    title: 'Convergence of Bounded Martingales',
                    description: 'Multiple sample paths of an L1-bounded martingale. Each path converges to its own random limit. Adjust the number of paths and steps to see the convergence behavior.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 1, originX: 50, originY: 200});
                        var ctx = viz.ctx;
                        var numPaths = 8;
                        var numSteps = 200;
                        var paths = [];
                        var pathColors = [];

                        function generatePaths() {
                            paths = [];
                            pathColors = [];
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [0];
                                for (var i = 1; i <= numSteps; i++) {
                                    var inc = (Math.random() - 0.5) * 2 / Math.sqrt(1 + i * 0.05);
                                    path.push(path[i - 1] + inc);
                                }
                                paths.push(path);
                                pathColors.push(colors[p % colors.length]);
                            }
                        }
                        generatePaths();

                        VizEngine.createSlider(controls, 'Paths', 1, 12, numPaths, 1, function(v) { numPaths = Math.round(v); generatePaths(); });
                        VizEngine.createSlider(controls, 'Steps', 50, 500, numSteps, 50, function(v) { numSteps = Math.round(v); generatePaths(); });
                        VizEngine.createButton(controls, 'Regenerate', function() { generatePaths(); });

                        function draw() {
                            viz.clear();

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(50, 200); ctx.lineTo(viz.width, 200); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, viz.height); ctx.stroke();

                            // Axis labels
                            viz.screenText('n', viz.width - 15, 215, viz.colors.text, 12);
                            viz.screenText('M_n', 30, 15, viz.colors.text, 12);

                            // Tick marks
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
                            for (var t = 0; t <= numSteps; t += Math.max(50, Math.round(numSteps / 4))) {
                                var tx = 50 + t * (viz.width - 60) / numSteps;
                                ctx.fillText(t, tx, 215);
                            }

                            var yScale = 15;
                            ctx.textAlign = 'right';
                            for (var yy = -10; yy <= 10; yy += 5) {
                                if (yy === 0) continue;
                                var sy = 200 - yy * yScale;
                                if (sy > 10 && sy < viz.height - 10) {
                                    ctx.fillText(yy, 45, sy + 3);
                                }
                            }

                            // Draw paths
                            for (var p = 0; p < paths.length; p++) {
                                ctx.strokeStyle = pathColors[p]; ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.8;
                                ctx.beginPath();
                                for (var i = 0; i <= numSteps; i++) {
                                    var px = 50 + i * (viz.width - 60) / numSteps;
                                    var py = 200 - paths[p][i] * yScale;
                                    py = Math.max(5, Math.min(viz.height - 5, py));
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;

                                // Mark the limit
                                var limVal = paths[p][numSteps];
                                var limY = 200 - limVal * yScale;
                                limY = Math.max(5, Math.min(viz.height - 5, limY));
                                ctx.fillStyle = pathColors[p];
                                ctx.beginPath(); ctx.arc(viz.width - 10, limY, 4, 0, Math.PI * 2); ctx.fill();
                            }

                            viz.screenText(paths.length + ' sample paths, each converges a.s.', viz.width / 2, viz.height - 12, viz.colors.text, 11);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex04',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Non-negative Supermartingale Convergence',
                    question: 'Let \\((Y_n)\\) be a non-negative supermartingale. Prove directly (without citing Doob\'s theorem) that \\(Y_n \\to Y_\\infty\\) a.s. with \\(\\mathbb{E}[Y_\\infty] \\leq \\mathbb{E}[Y_0]\\).',
                    hint: 'Apply the upcrossing inequality to the submartingale \\((-Y_n)\\), noting that \\(\\sup_n \\mathbb{E}[(-Y_n)^+] = \\sup_n \\mathbb{E}[Y_n^-] = 0\\) since \\(Y_n \\geq 0\\). Alternatively, note \\(Y_n^+ = Y_n\\) and use the submartingale \\((-Y_n)\\) upcrossing bound.',
                    solution: 'Since Y_n >= 0, we have sup E[Y_n^+] = sup E[Y_n] <= E[Y_0] < infinity (supermartingale property: E[Y_n] <= E[Y_0]). Apply the upcrossing lemma to the submartingale -Y_n: for a < b, (b-a)E[U_N^{-Y}([a,b])] <= E[(-Y_N - a)^+] which is bounded. Alternatively, since Y_n >= 0 and E[Y_n] is non-increasing and bounded below by 0, sup E[Y_n] = E[Y_0]. The upcrossing argument gives a.s. convergence. Fatou gives E[Y_inf] <= liminf E[Y_n] <= E[Y_0].'
                },
                {
                    id: 'ch19-ex05',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Convergence of Likelihood Ratios',
                    question: 'Let \\(P\\) and \\(Q\\) be probability measures on \\((\\Omega, \\mathcal{F})\\) with \\(Q \\ll P\\). Let \\((\\mathcal{F}_n)\\) be a filtration with \\(\\mathcal{F} = \\sigma(\\bigcup_n \\mathcal{F}_n)\\). Define \\(L_n = dQ_n/dP_n\\) where \\(Q_n = Q|_{\\mathcal{F}_n}\\) and \\(P_n = P|_{\\mathcal{F}_n}\\). Show that \\(L_n \\to L_\\infty := dQ/dP\\) both \\(P\\)-a.s. and in \\(L^1(P)\\).',
                    hint: 'First show \\((L_n)\\) is a non-negative martingale under \\(P\\). Then use Levy\'s upward theorem (conditional expectation version of the convergence theorem).',
                    solution: 'L_n = E_P[dQ/dP | F_n] by the tower property of conditional expectation (since for A in F_n, integral of L_n dP over A = Q(A) = integral of dQ/dP dP over A). So (L_n) is a non-negative martingale under P, hence converges a.s. to some L_inf. By Levy\'s 0-1 law (upward theorem), L_n = E[dQ/dP | F_n] -> E[dQ/dP | F_inf] = dQ/dP a.s. and in L^1, since dQ/dP is integrable and F generates F_inf.'
                },
                {
                    id: 'ch19-ex06',
                    type: 'computation',
                    difficulty: 2,
                    title: 'A Concrete Bounded Martingale',
                    question: 'Let \\(U\\) be uniform on \\([0,1]\\) and \\(\\mathcal{F}_n = \\sigma(\\{[(k-1)/2^n, k/2^n) : k = 1, \\ldots, 2^n\\})\\). Compute \\(M_n = \\mathbb{E}[U \\mid \\mathcal{F}_n]\\) explicitly and verify it converges a.s. to \\(U\\).',
                    hint: 'On each dyadic interval \\([(k-1)/2^n, k/2^n)\\), the conditional expectation equals the midpoint.',
                    solution: 'On the interval [(k-1)/2^n, k/2^n), M_n = E[U | F_n] = midpoint = (2k-1)/2^{n+1}. So M_n is the dyadic approximation of U from below, rounded to the midpoint of the containing dyadic interval. As n -> infinity, the dyadic intervals shrink to points, so M_n -> U a.s. (and in every L^p). This is bounded in L^inf since 0 <= M_n <= 1.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Uniform Integrability and L1 Convergence
        // ============================================================
        {
            id: 'ch19-sec03',
            title: 'Uniform Integrability and L1 Convergence',
            content: `
<div class="env-block intuition">
    <div class="env-title">Why Uniform Integrability?</div>
    <div class="env-body">
        <p>Almost sure convergence tells us <em>where</em> the martingale goes pathwise, but says nothing about whether expectations converge. The missing ingredient is <strong>uniform integrability</strong> (UI), which prevents mass from escaping to infinity. A family of random variables is UI if the tails of their distributions carry uniformly small mass. Under UI, a.s. convergence upgrades to \\\\(L^1\\\\) convergence, and the limit satisfies \\\\(\\\\mathbb{E}[M_\\\\infty \\\\mid \\\\mathcal{F}_n] = M_n\\\\).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define uniform integrability, prove the equivalence between UI and \\\\(L^1\\\\) convergence for martingales, and connect this to the closure problem.</p>

<h2>Uniform Integrability</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Uniform Integrability)</div>
    <div class="env-body">
        <p>A family \\\\(\\\\{X_i : i \\\\in I\\\\}\\\\) of random variables is <strong>uniformly integrable</strong> (UI) if</p>
        <p>\\\\[\\\\lim_{K \\\\to \\\\infty} \\\\sup_{i \\\\in I} \\\\mathbb{E}[|X_i| \\\\mathbf{1}_{\\\\{|X_i| > K\\\\}}] = 0.\\\\]</p>
        <p>Equivalently, the family is UI if and only if:</p>
        <ol>
            <li>\\\\(\\\\sup_{i \\\\in I} \\\\mathbb{E}[|X_i|] < \\\\infty\\\\), and</li>
            <li>For every \\\\(\\\\varepsilon > 0\\\\), there exists \\\\(\\\\delta > 0\\\\) such that \\\\(P(A) < \\\\delta \\\\implies \\\\sup_{i \\\\in I} \\\\mathbb{E}[|X_i| \\\\mathbf{1}_A] < \\\\varepsilon\\\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition (de la Vallee-Poussin Criterion)</div>
    <div class="env-body">
        <p>A family \\\\(\\\\{X_i\\\\}\\\\) is UI if and only if there exists a non-negative convex function \\\\(\\\\Phi: [0,\\\\infty) \\\\to [0,\\\\infty)\\\\) with \\\\(\\\\Phi(x)/x \\\\to \\\\infty\\\\) as \\\\(x \\\\to \\\\infty\\\\) such that \\\\(\\\\sup_i \\\\mathbb{E}[\\\\Phi(|X_i|)] < \\\\infty\\\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (\\\\(L^p\\\\)-bounded Families)</div>
    <div class="env-body">
        <p>If \\\\(\\\\sup_i \\\\mathbb{E}[|X_i|^p] < \\\\infty\\\\) for some \\\\(p > 1\\\\), then \\\\(\\\\{X_i\\\\}\\\\) is UI. Indeed, take \\\\(\\\\Phi(x) = x^p\\\\). Then \\\\(\\\\Phi(x)/x = x^{p-1} \\\\to \\\\infty\\\\). This is why \\\\(L^p\\\\)-bounded martingales with \\\\(p > 1\\\\) always converge in \\\\(L^1\\\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (\\\\(L^1\\\\)-bounded but Not UI)</div>
    <div class="env-body">
        <p>Let \\\\(X_n = n \\\\cdot \\\\mathbf{1}_{(0, 1/n)}\\\\) on \\\\((0,1)\\\\) with Lebesgue measure. Then \\\\(\\\\mathbb{E}[|X_n|] = 1\\\\) for all \\\\(n\\\\), but \\\\(\\\\mathbb{E}[|X_n| \\\\mathbf{1}_{\\\\{|X_n| > K\\\\}}] = 1\\\\) for all \\\\(n > K\\\\). So \\\\(\\\\{X_n\\\\}\\\\) is \\\\(L^1\\\\)-bounded but not UI.</p>
    </div>
</div>

<h2>The \\\\(L^1\\\\) Convergence Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (UI Martingale Convergence)</div>
    <div class="env-body">
        <p>Let \\\\((M_n, \\\\mathcal{F}_n)_{n \\\\geq 0}\\\\) be a martingale. The following are equivalent:</p>
        <ol>
            <li>\\\\((M_n)\\\\) is uniformly integrable.</li>
            <li>\\\\(M_n \\\\to M_\\\\infty\\\\) a.s. and in \\\\(L^1\\\\) for some \\\\(M_\\\\infty \\\\in L^1\\\\).</li>
            <li>There exists \\\\(X \\\\in L^1\\\\) such that \\\\(M_n = \\\\mathbb{E}[X \\\\mid \\\\mathcal{F}_n]\\\\) for all \\\\(n\\\\). (The martingale is <strong>closable</strong>.)</li>
        </ol>
        <p>Moreover, when these hold, \\\\(M_\\\\infty = \\\\mathbb{E}[X \\\\mid \\\\mathcal{F}_\\\\infty]\\\\) where \\\\(\\\\mathcal{F}_\\\\infty = \\\\sigma(\\\\bigcup_n \\\\mathcal{F}_n)\\\\), and one can take \\\\(X = M_\\\\infty\\\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Key Direction: (1) \\\\(\\\\Rightarrow\\\\) (2))</div>
    <div class="env-body">
        <p>UI implies \\\\(\\\\sup_n \\\\mathbb{E}[|M_n|] < \\\\infty\\\\), so by Doob's theorem, \\\\(M_n \\\\to M_\\\\infty\\\\) a.s. for some \\\\(M_\\\\infty\\\\) with \\\\(\\\\mathbb{E}[|M_\\\\infty|] < \\\\infty\\\\). It remains to show \\\\(L^1\\\\) convergence. The key fact is:</p>
        <p><em>If \\\\(X_n \\\\to X\\\\) a.s. and \\\\(\\\\{X_n\\\\}\\\\) is UI, then \\\\(X_n \\\\to X\\\\) in \\\\(L^1\\\\).</em></p>
        <p>Indeed, for any \\\\(\\\\varepsilon > 0\\\\), choose \\\\(K\\\\) so that \\\\(\\\\sup_n \\\\mathbb{E}[|M_n| \\\\mathbf{1}_{\\\\{|M_n| > K\\\\}}] < \\\\varepsilon\\\\). Write:</p>
        <p>\\\\[\\\\mathbb{E}[|M_n - M_\\\\infty|] \\\\leq \\\\mathbb{E}[|M_n - M_\\\\infty| \\\\mathbf{1}_{\\\\{|M_n| \\\\leq K, |M_\\\\infty| \\\\leq K\\\\}}] + \\\\mathbb{E}[|M_n| \\\\mathbf{1}_{\\\\{|M_n| > K\\\\}}] + \\\\mathbb{E}[|M_\\\\infty| \\\\mathbf{1}_{\\\\{|M_\\\\infty| > K\\\\}}].\\\\]</p>
        <p>The last two terms are each \\\\(< \\\\varepsilon\\\\) for large \\\\(K\\\\). The first term goes to 0 by bounded convergence (truncated at \\\\(2K\\\\)). \\\\(\\\\square\\\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-ui-demo"></div>

<h3>Levy's Upward Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Levy's Upward Theorem)</div>
    <div class="env-body">
        <p>Let \\\\(X \\\\in L^1(\\\\Omega, \\\\mathcal{F}, P)\\\\) and let \\\\((\\\\mathcal{F}_n)\\\\) be a filtration with \\\\(\\\\mathcal{F}_\\\\infty = \\\\sigma(\\\\bigcup_n \\\\mathcal{F}_n)\\\\). Then</p>
        <p>\\\\[\\\\mathbb{E}[X \\\\mid \\\\mathcal{F}_n] \\\\to \\\\mathbb{E}[X \\\\mid \\\\mathcal{F}_\\\\infty] \\\\quad \\\\text{a.s. and in } L^1.\\\\]</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>Set \\\\(M_n = \\\\mathbb{E}[X \\\\mid \\\\mathcal{F}_n]\\\\). This is a martingale, and \\\\(M_n = \\\\mathbb{E}[X \\\\mid \\\\mathcal{F}_n]\\\\) with \\\\(X \\\\in L^1\\\\), so \\\\((M_n)\\\\) is UI (conditional expectations of a fixed \\\\(L^1\\\\) function are always UI). By the theorem above, \\\\(M_n \\\\to M_\\\\infty\\\\) a.s. and in \\\\(L^1\\\\). The identification \\\\(M_\\\\infty = \\\\mathbb{E}[X \\\\mid \\\\mathcal{F}_\\\\infty]\\\\) follows from the \\\\(L^1\\\\) convergence and the fact that \\\\(\\\\mathbb{E}[M_\\\\infty \\\\mathbf{1}_A] = \\\\lim \\\\mathbb{E}[M_n \\\\mathbf{1}_A] = \\\\mathbb{E}[X \\\\mathbf{1}_A]\\\\) for all \\\\(A \\\\in \\\\bigcup_n \\\\mathcal{F}_n\\\\). \\\\(\\\\square\\\\)</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-ui-demo',
                    title: 'Uniform Integrability vs. L1-Bounded',
                    description: 'Compare a UI martingale (conditional expectations of an integrable r.v.) with a non-UI martingale (product martingale). The UI martingale has E[M_n] -> E[M_inf], while the non-UI one loses mass.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 1, originX: 50, originY: 350});
                        var ctx = viz.ctx;
                        var numTrials = 500;
                        var maxN = 60;
                        var showN = 60;

                        // Generate UI martingale: M_n = E[X | F_n] where X ~ Exp(1), F_n = sigma of dyadic intervals
                        // Approximate: use random walk with decreasing increments
                        // Non-UI: product martingale M_n = prod X_i, X_i = {2 w.p. 1/2, 0 w.p. 1/2}
                        var uiExpectations = [];
                        var nonuiExpectations = [];

                        function computeExpectations() {
                            uiExpectations = [];
                            nonuiExpectations = [];
                            for (var n = 0; n <= maxN; n++) {
                                var uiSum = 0;
                                var nonuiSum = 0;
                                for (var t = 0; t < numTrials; t++) {
                                    // UI: random walk with bounded jumps
                                    var uiVal = 1;
                                    for (var i = 0; i < n; i++) {
                                        uiVal += (Math.random() - 0.5) * 0.3 / Math.sqrt(1 + i);
                                    }
                                    uiVal = Math.max(uiVal, 0);
                                    uiSum += uiVal;

                                    // Non-UI: product martingale
                                    var nonuiVal = 1;
                                    for (var j = 0; j < n; j++) {
                                        nonuiVal *= (Math.random() < 0.5 ? 2 : 0);
                                    }
                                    nonuiSum += nonuiVal;
                                }
                                uiExpectations.push(uiSum / numTrials);
                                nonuiExpectations.push(nonuiSum / numTrials);
                            }
                        }
                        computeExpectations();

                        VizEngine.createSlider(controls, 'Steps', 5, 60, showN, 5, function(v) { showN = Math.round(v); });
                        VizEngine.createButton(controls, 'Resample', function() { computeExpectations(); });

                        function draw() {
                            viz.clear();
                            var steps = Math.min(showN, maxN);
                            var plotW = viz.width - 80;
                            var plotH = 300;
                            var baseY = 360;
                            var yScale = plotH / 2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(50, baseY); ctx.lineTo(50 + plotW, baseY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(50, baseY); ctx.lineTo(50, baseY - plotH); ctx.stroke();

                            // Y-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
                            for (var yy = 0; yy <= 2; yy += 0.5) {
                                var sy = baseY - yy * yScale;
                                ctx.fillText(yy.toFixed(1), 46, sy + 3);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(50, sy); ctx.lineTo(50 + plotW, sy); ctx.stroke();
                            }

                            // X-axis labels
                            ctx.textAlign = 'center';
                            for (var xx = 0; xx <= steps; xx += Math.max(5, Math.round(steps / 6))) {
                                var sx = 50 + xx * plotW / steps;
                                ctx.fillText(xx, sx, baseY + 14);
                            }
                            viz.screenText('n', 50 + plotW + 15, baseY, viz.colors.text, 12);
                            viz.screenText('E[M_n]', 25, baseY - plotH / 2, viz.colors.text, 12);

                            // Reference line at 1
                            ctx.strokeStyle = viz.colors.white + '44'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            var refY = baseY - 1 * yScale;
                            ctx.beginPath(); ctx.moveTo(50, refY); ctx.lineTo(50 + plotW, refY); ctx.stroke();
                            ctx.setLineDash([]);

                            // UI expectations
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var px = 50 + i * plotW / steps;
                                var py = baseY - uiExpectations[i] * yScale;
                                py = Math.max(baseY - plotH, Math.min(baseY, py));
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Non-UI expectations
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i2 = 0; i2 <= steps; i2++) {
                                var px2 = 50 + i2 * plotW / steps;
                                var py2 = baseY - nonuiExpectations[i2] * yScale;
                                py2 = Math.max(baseY - plotH, Math.min(baseY, py2));
                                if (i2 === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(viz.width - 240, 20, 14, 14);
                            viz.screenText('UI martingale: E[M_n] stable', viz.width - 145, 27, viz.colors.blue, 11, 'center', 'middle');

                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(viz.width - 240, 42, 14, 14);
                            viz.screenText('Non-UI: E[M_n] = 1 but M_n -> 0', viz.width - 130, 49, viz.colors.red, 11, 'center', 'middle');

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex07',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Conditional Expectations Are UI',
                    question: 'Let \\(X \\in L^1(P)\\) and \\((\\mathcal{F}_n)\\) be a filtration. Prove that \\(\\{\\mathbb{E}[X \\mid \\mathcal{F}_n] : n \\geq 0\\}\\) is uniformly integrable.',
                    hint: 'Use the conditional Jensen inequality and the fact that for any \\(K > 0\\), \\(|\\mathbb{E}[X \\mid \\mathcal{F}_n]| \\leq \\mathbb{E}[|X| \\mid \\mathcal{F}_n]\\). Then use the characterization via uniform absolute continuity of integrals.',
                    solution: 'Let M_n = E[X | F_n]. By conditional Jensen, |M_n| <= E[|X| | F_n]. For K > 0, E[|M_n| 1_{|M_n|>K}] <= E[E[|X| | F_n] 1_{E[|X||F_n]>K}]. Now {E[|X||F_n] > K} has probability at most E[|X|]/K by Markov. The key is: for any eps > 0, by integrability of X, there exists delta > 0 such that P(A) < delta implies E[|X| 1_A] < eps. Choose K so that E[|X|]/K < delta. Then E[|M_n| 1_{|M_n|>K}] <= E[E[|X| 1_{E[|X||F_n]>K} | F_n]] + ... This needs more care; the cleanest proof uses: E[|M_n| 1_{|M_n|>K}] <= E[|X| 1_{|M_n|>K}], and P(|M_n|>K) <= E[|X|]/K -> 0 uniformly in n, so uniform absolute continuity of |X| gives the result.'
                },
                {
                    id: 'ch19-ex08',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Scheffe Lemma via UI',
                    question: 'Let \\(f_n \\to f\\) a.e. where \\(f_n \\geq 0\\) and \\(\\int f_n \\, d\\mu \\to \\int f \\, d\\mu < \\infty\\). Show that \\(\\int |f_n - f| \\, d\\mu \\to 0\\). (Hint: show \\(\\{f_n\\}\\) is UI.)',
                    hint: 'Write \\(|f_n - f| = 2(f_n - f)^+ - (f_n - f)\\) and use the fact that \\(\\int (f_n - f) \\to 0\\). For UI, note that \\(\\int_{\\{f_n > K\\}} f_n \\leq \\int_{\\{f_n > K\\}} f + \\int |f_n - f| 1_{\\{f_n > K\\}}\\).',
                    solution: 'Since f_n >= 0 and f_n -> f a.e., by Fatou: int f <= liminf int f_n. Since int f_n -> int f, we get int f = lim int f_n. Now (f_n - f)^- <= f, so int (f_n - f)^- -> 0 by dominated convergence. Since int (f_n - f) = int (f_n-f)^+ - int (f_n-f)^- -> 0, we get int (f_n-f)^+ -> 0. Thus int |f_n - f| = int (f_n-f)^+ + int (f_n-f)^- -> 0.'
                },
                {
                    id: 'ch19-ex09',
                    type: 'computation',
                    difficulty: 3,
                    title: 'Testing Uniform Integrability',
                    question: 'Determine which of the following families are uniformly integrable: (a) \\(X_n = n^{1/2} \\mathbf{1}_{(0, 1/n)}\\) on \\((0,1)\\), (b) \\(X_n = \\mathbf{1}_{(0,1/n)} / \\sqrt{1/n}\\) on \\((0,1)\\), (c) \\(X_n = n \\sin(1/n) \\cdot Z\\) where \\(Z \\in L^2\\).',
                    hint: 'For each family, check whether \\(\\sup_n \\mathbb{E}[|X_n| \\mathbf{1}_{\\{|X_n| > K\\}}] \\to 0\\) as \\(K \\to \\infty\\).',
                    solution: '(a) E[|X_n|] = n^{1/2} * (1/n) = n^{-1/2} -> 0. Since the norms tend to 0, the family is UI (any family with E[|X_n|] -> 0 is UI, being eventually dominated). (b) X_n = sqrt(n) 1_{(0,1/n)}, E[|X_n|] = sqrt(n)/n = 1/sqrt(n) -> 0, so again UI. (c) n sin(1/n) -> 1 as n -> infinity, so X_n -> Z a.s. and |X_n| <= C|Z| for some constant C (since n sin(1/n) is bounded). By dominated convergence with Z in L^2 subset L^1, this is UI.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Optional Stopping Theorem
        // ============================================================
        {
            id: 'ch19-sec04',
            title: 'Optional Stopping Theorem',
            content: `
<div class="env-block intuition">
    <div class="env-title">Stopping at Random Times</div>
    <div class="env-body">
        <p>The martingale property says \\\\(\\\\mathbb{E}[M_n] = \\\\mathbb{E}[M_0]\\\\) for any fixed time \\\\(n\\\\). But what if we stop at a <strong>random time</strong> \\\\(\\\\tau\\\\), such as the first time a gambler's fortune hits a target? Is it still true that \\\\(\\\\mathbb{E}[M_\\\\tau] = \\\\mathbb{E}[M_0]\\\\)? The answer is "not always," and the Optional Stopping Theorem (OST) gives precise conditions under which the answer is "yes."</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State the optional stopping theorem in several forms, understand its conditions, and see why those conditions cannot be dropped.</p>

<h2>Review: Stopping Times</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Stopping Time)</div>
    <div class="env-body">
        <p>A random variable \\\\(\\\\tau: \\\\Omega \\\\to \\\\{0, 1, 2, \\\\ldots\\\\} \\\\cup \\\\{\\\\infty\\\\}\\\\) is a <strong>stopping time</strong> with respect to \\\\((\\\\mathcal{F}_n)\\\\) if \\\\(\\\\{\\\\tau \\\\leq n\\\\} \\\\in \\\\mathcal{F}_n\\\\) for all \\\\(n \\\\geq 0\\\\). Equivalently, the decision to stop at time \\\\(n\\\\) depends only on information available at time \\\\(n\\\\).</p>
    </div>
</div>

<h2>The Optional Stopping Theorem</h2>

<div class="env-block theorem">
    <div name="ost-bounded" class="env-title">Theorem (OST, Bounded Stopping Time)</div>
    <div class="env-body">
        <p>Let \\\\((M_n, \\\\mathcal{F}_n)\\\\) be a martingale and \\\\(\\\\tau\\\\) a stopping time with \\\\(\\\\tau \\\\leq N\\\\) a.s. for some constant \\\\(N\\\\). Then \\\\(\\\\mathbb{E}[M_\\\\tau] = \\\\mathbb{E}[M_0]\\\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Write \\\\(M_\\\\tau = M_0 + \\\\sum_{n=1}^{N} (M_n - M_{n-1}) \\\\mathbf{1}_{\\\\{\\\\tau \\\\geq n\\\\}}\\\\). Each \\\\(\\\\{\\\\tau \\\\geq n\\\\} = \\\\{\\\\tau \\\\leq n-1\\\\}^c \\\\in \\\\mathcal{F}_{n-1}\\\\), so \\\\(H_n := \\\\mathbf{1}_{\\\\{\\\\tau \\\\geq n\\\\}}\\\\) is predictable. Taking expectations:</p>
        <p>\\\\[\\\\mathbb{E}[M_\\\\tau] = \\\\mathbb{E}[M_0] + \\\\sum_{n=1}^{N} \\\\mathbb{E}[(M_n - M_{n-1}) \\\\mathbf{1}_{\\\\{\\\\tau \\\\geq n\\\\}}] = \\\\mathbb{E}[M_0] + \\\\sum_{n=1}^{N} \\\\mathbb{E}[\\\\mathbb{E}[M_n - M_{n-1} \\\\mid \\\\mathcal{F}_{n-1}] \\\\mathbf{1}_{\\\\{\\\\tau \\\\geq n\\\\}}] = \\\\mathbb{E}[M_0],\\\\]</p>
        <p>since \\\\(\\\\mathbb{E}[M_n - M_{n-1} \\\\mid \\\\mathcal{F}_{n-1}] = 0\\\\). \\\\(\\\\square\\\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (OST, General Version)</div>
    <div class="env-body">
        <p>Let \\\\((M_n, \\\\mathcal{F}_n)\\\\) be a martingale and \\\\(\\\\sigma \\\\leq \\\\tau\\\\) be stopping times. If any of the following conditions holds, then \\\\(\\\\mathbb{E}[M_\\\\tau \\\\mid \\\\mathcal{F}_\\\\sigma] = M_\\\\sigma\\\\) (and in particular \\\\(\\\\mathbb{E}[M_\\\\tau] = \\\\mathbb{E}[M_0]\\\\)):</p>
        <ol>
            <li>\\\\(\\\\tau\\\\) is a.s. bounded.</li>
            <li>\\\\(\\\\tau < \\\\infty\\\\) a.s. and \\\\((M_{n \\\\wedge \\\\tau})\\\\) is UI.</li>
            <li>\\\\(\\\\mathbb{E}[\\\\tau] < \\\\infty\\\\) and there exists \\\\(c > 0\\\\) with \\\\(\\\\mathbb{E}[|M_{n+1} - M_n| \\\\mid \\\\mathcal{F}_n] \\\\leq c\\\\) a.s. for all \\\\(n\\\\).</li>
        </ol>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Why Conditions Are Needed)</div>
    <div class="env-body">
        <p>Without conditions, OST fails dramatically. The classic example is the <strong>doubling strategy</strong>: bet 1, 2, 4, 8, ... on fair coin flips, stopping at the first win. The stopping time \\\\(\\\\tau\\\\) is a.s. finite, and the gain at time \\\\(\\\\tau\\\\) is always 1, so \\\\(\\\\mathbb{E}[M_\\\\tau] = 1 \\\\neq 0 = \\\\mathbb{E}[M_0]\\\\). The issue is that \\\\(\\\\mathbb{E}[\\\\tau] = \\\\infty\\\\) and the stopped process is not UI.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-ost-failure"></div>

<h2>Optional Stopping for Submartingales and Supermartingales</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem (OST for Submartingales)</div>
    <div class="env-body">
        <p>If \\\\((M_n)\\\\) is a submartingale and \\\\(\\\\sigma \\\\leq \\\\tau\\\\) are bounded stopping times (\\\\(\\\\tau \\\\leq N\\\\)), then \\\\(\\\\mathbb{E}[M_\\\\tau \\\\mid \\\\mathcal{F}_\\\\sigma] \\\\geq M_\\\\sigma\\\\). Similarly, for supermartingales the inequality reverses.</p>
    </div>
</div>

<h3>Applications of the OST</h3>

<div class="env-block example">
    <div class="env-title">Example (Gambler's Ruin Probabilities)</div>
    <div class="env-body">
        <p>A gambler starts with \\\\(k\\\\) dollars and plays a fair game, gaining or losing 1 dollar each round. Let \\\\(\\\\tau = \\\\inf\\\\{n : S_n = 0 \\\\text{ or } S_n = N\\\\}\\\\). The stopped martingale \\\\((S_{n \\\\wedge \\\\tau})\\\\) is bounded (between 0 and \\\\(N\\\\)), hence UI. By OST:</p>
        <p>\\\\[k = \\\\mathbb{E}[S_0] = \\\\mathbb{E}[S_\\\\tau] = 0 \\\\cdot P(S_\\\\tau = 0) + N \\\\cdot P(S_\\\\tau = N),\\\\]</p>
        <p>giving \\\\(P(S_\\\\tau = N) = k/N\\\\) and \\\\(P(S_\\\\tau = 0) = 1 - k/N\\\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Expected Duration of Gambler's Ruin)</div>
    <div class="env-body">
        <p>With the same setup, \\\\(S_n^2 - n\\\\) is a martingale. Applying OST (the boundedness of \\\\(S_{n \\\\wedge \\\\tau}\\\\) ensures UI for \\\\(S_{n \\\\wedge \\\\tau}^2 - (n \\\\wedge \\\\tau)\\\\), provided we verify \\\\(\\\\mathbb{E}[\\\\tau] < \\\\infty\\\\)):</p>
        <p>\\\\[k^2 = \\\\mathbb{E}[S_\\\\tau^2 - \\\\tau] + \\\\mathbb{E}[\\\\tau] \\\\implies \\\\mathbb{E}[\\\\tau] = k^2 - \\\\mathbb{E}[S_\\\\tau^2] = k^2 - N^2 \\\\cdot \\\\frac{k}{N} = k^2 - Nk = k(k - N).\\\\]</p>
        <p>Wait, this gives a negative answer. Correcting: \\\\(\\\\mathbb{E}[S_\\\\tau^2] = N^2 (k/N) + 0 = Nk\\\\), so \\\\(\\\\mathbb{E}[\\\\tau] = Nk - k^2 = k(N - k)\\\\).</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-ost-failure',
                    title: 'Optional Stopping Failure: Gambler\'s Ruin',
                    description: 'A simple random walk (fair game) started at k, with absorbing barriers at 0 and N. When barriers exist, OST applies and E[M_tau] = k. Remove the upper barrier (set N very large) and observe what happens: the walk almost surely hits 0, losing everything.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 1, originX: 50, originY: 350});
                        var ctx = viz.ctx;
                        var k = 10;
                        var upperN = 20;
                        var maxSteps = 500;
                        var paths = [];
                        var numPaths = 5;

                        function generatePaths() {
                            paths = [];
                            for (var p = 0; p < numPaths; p++) {
                                var path = [k];
                                for (var i = 1; i <= maxSteps; i++) {
                                    var prev = path[i - 1];
                                    if (prev <= 0 || prev >= upperN) {
                                        path.push(prev);
                                    } else {
                                        path.push(prev + (Math.random() < 0.5 ? 1 : -1));
                                    }
                                }
                                paths.push(path);
                            }
                        }
                        generatePaths();

                        VizEngine.createSlider(controls, 'Start k', 1, 30, k, 1, function(v) { k = Math.round(v); generatePaths(); });
                        VizEngine.createSlider(controls, 'Upper N', 5, 100, upperN, 5, function(v) { upperN = Math.round(v); generatePaths(); });
                        VizEngine.createSlider(controls, 'Paths', 1, 10, numPaths, 1, function(v) { numPaths = Math.round(v); generatePaths(); });
                        VizEngine.createButton(controls, 'New Paths', function() { generatePaths(); });

                        var pathColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink, viz.colors.white, viz.colors.pink];

                        function draw() {
                            viz.clear();
                            var plotW = viz.width - 80;
                            var plotH = 330;
                            var baseY = 370;
                            var yMax = Math.max(upperN + 2, 25);
                            var yScale = plotH / yMax;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(50, baseY); ctx.lineTo(50 + plotW, baseY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(50, baseY); ctx.lineTo(50, baseY - plotH); ctx.stroke();

                            // Barrier lines
                            var barrierLowY = baseY;
                            var barrierHighY = baseY - upperN * yScale;
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(50, barrierLowY); ctx.lineTo(50 + plotW, barrierLowY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(50, barrierHighY); ctx.lineTo(50 + plotW, barrierHighY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('Ruin (0)', 50 + plotW + 5, barrierLowY - 5, viz.colors.red, 10, 'left');
                            viz.screenText('Target (N=' + upperN + ')', 50 + plotW + 5, barrierHighY + 5, viz.colors.red, 10, 'left');

                            // Starting level
                            var startY = baseY - k * yScale;
                            ctx.strokeStyle = viz.colors.white + '44'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(50, startY); ctx.lineTo(50 + plotW, startY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('k=' + k, 35, startY, viz.colors.white, 10, 'right');

                            // Y labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
                            for (var y = 0; y <= yMax; y += Math.max(1, Math.round(yMax / 10))) {
                                var sy = baseY - y * yScale;
                                if (sy > baseY - plotH && sy < baseY) {
                                    ctx.fillText(y, 46, sy + 3);
                                }
                            }

                            // Draw paths
                            for (var p = 0; p < paths.length; p++) {
                                ctx.strokeStyle = pathColors[p % pathColors.length]; ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.7;
                                ctx.beginPath();
                                for (var i = 0; i <= maxSteps; i++) {
                                    var px = 50 + i * plotW / maxSteps;
                                    var py = baseY - paths[p][i] * yScale;
                                    py = Math.max(baseY - plotH, Math.min(baseY, py));
                                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            // Count outcomes
                            var wins = 0;
                            var losses = 0;
                            for (var q = 0; q < paths.length; q++) {
                                var finalVal = paths[q][maxSteps];
                                if (finalVal >= upperN) wins++;
                                else if (finalVal <= 0) losses++;
                            }

                            viz.screenText('Reached N: ' + wins + '/' + paths.length + '  |  Ruin: ' + losses + '/' + paths.length, viz.width / 2, 15, viz.colors.white, 12);
                            viz.screenText('OST: E[M_tau] = k = ' + k + '  (when tau is a.s. finite and stopped process is UI)', viz.width / 2, 32, viz.colors.teal, 11);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex10',
                    type: 'computation',
                    difficulty: 3,
                    title: 'Biased Random Walk Ruin',
                    question: 'A gambler with initial fortune \\(k\\) plays a biased game: \\(P(+1) = p\\), \\(P(-1) = q = 1-p\\) with \\(p \\neq 1/2\\). Let \\(\\tau = \\inf\\{n : S_n = 0 \\text{ or } S_n = N\\}\\). Using the martingale \\(M_n = (q/p)^{S_n}\\) and the OST, find \\(P(S_\\tau = N)\\).',
                    hint: 'Verify that \\((q/p)^{S_n}\\) is a martingale. The stopped process is bounded, so OST applies.',
                    solution: 'E[(q/p)^{S_1}] = p(q/p) + q(q/p)^{-1} = q + p = 1, confirming (q/p)^{S_n} is a martingale (by independence of increments). Let r = q/p. Stopped process is bounded between r^0 = 1 and r^N. OST gives: r^k = E[r^{S_tau}] = r^0 P(ruin) + r^N P(win). So r^k = (1-P(win)) + r^N P(win), giving P(win) = (r^k - 1)/(r^N - 1) = ((q/p)^k - 1)/((q/p)^N - 1).'
                },
                {
                    id: 'ch19-ex11',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Doubling Strategy Failure',
                    question: 'Consider the doubling strategy on a fair coin: bet \\(2^{n-1}\\) on round \\(n\\), stop at the first head. Let \\(\\tau\\) be the stopping time. Show that \\(\\tau < \\infty\\) a.s., the gain \\(G_\\tau = 1\\) a.s., but \\(\\mathbb{E}[G_\\tau] \\neq \\mathbb{E}[G_0] = 0\\). Which condition of the OST fails?',
                    hint: 'Compute \\(\\mathbb{E}[\\tau]\\) and check whether the increments are bounded.',
                    solution: 'P(tau > n) = (1/2)^n, so tau is geometric with parameter 1/2. E[tau] = 2 < infinity. The gain at round n (if we have not stopped) is -1 - 2 - 4 - ... - 2^{n-1} = -(2^n - 1). At the stopping time, we gain 2^{tau-1} and have lost 2^{tau-1} - 1, so net gain = 1. But G_{tau} = 1 always, while G_0 = 0, so E[G_tau] = 1 != 0 = E[G_0]. The issue: the increments |G_n - G_{n-1}| = 2^{n-1} are unbounded, violating condition (3). Also, (G_{n wedge tau}) is not UI: E[|G_{n wedge tau}|] can be computed; the stopped process takes value 1 w.p. 1-(1/2)^n and value -(2^n - 1) w.p. (1/2)^n, so E[|G_{n wedge tau}|] = 1 - (1/2)^n + (2^n - 1)(1/2)^n = 1 - (1/2)^n + 1 - (1/2)^n = 2 - 2^{1-n}, not tending to E[|G_tau|] = 1.'
                },
                {
                    id: 'ch19-ex12',
                    type: 'computation',
                    difficulty: 3,
                    title: 'Wald\'s Identity via OST',
                    question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(\\mathbb{E}[X_1] = \\mu\\) and \\(\\text{Var}(X_1) = \\sigma^2 < \\infty\\). Let \\(S_n = \\sum_{i=1}^n X_i\\) and \\(\\tau\\) a stopping time with \\(\\mathbb{E}[\\tau] < \\infty\\). Use the OST to derive Wald\'s identities: \\(\\mathbb{E}[S_\\tau] = \\mu \\mathbb{E}[\\tau]\\) and \\(\\mathbb{E}[(S_\\tau - \\mu\\tau)^2] = \\sigma^2 \\mathbb{E}[\\tau]\\).',
                    hint: 'The first identity uses the martingale \\(M_n = S_n - n\\mu\\). For the second, use \\(M_n^2 - n\\sigma^2\\).',
                    solution: 'M_n = S_n - n*mu is a martingale with bounded increments (|M_n - M_{n-1}| = |X_n - mu|, but we need E[|X_n - mu|] < inf, which follows from finite variance). By condition (3) of OST (E[tau]<inf and E[|M_{n+1}-M_n| | F_n] = E[|X_{n+1}-mu|] = c < inf), E[M_tau] = E[M_0] = 0, giving E[S_tau] = mu*E[tau]. For the second: N_n = M_n^2 - n*sigma^2 is a martingale (verify E[M_n^2 - M_{n-1}^2 | F_{n-1}] = sigma^2). OST gives E[M_tau^2 - tau*sigma^2] = 0, so E[(S_tau - mu*tau)^2] = sigma^2 E[tau].'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Applications
        // ============================================================
        {
            id: 'ch19-sec05',
            title: 'Applications: Polya Urn, Branching Processes, Backward Martingales',
            content: `
<div class="env-block intuition">
    <div class="env-title">Martingale Convergence in Action</div>
    <div class="env-body">
        <p>The convergence theorems we have developed are not mere abstractions; they solve concrete problems that would be extremely difficult by other means. In this section, we apply martingale convergence to three classical models: the Polya urn (where composition converges to a random limit), branching processes (where normalized population size converges), and backward martingales (where convergence yields strong laws of large numbers).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Apply the convergence and optional stopping theorems to three important models, demonstrating the power and versatility of the theory.</p>

<h2>Application 1: The Polya Urn</h2>

<div class="env-block definition">
    <div class="env-title">The Polya Urn Model</div>
    <div class="env-body">
        <p>An urn initially contains \\\\(r\\\\) red and \\\\(b\\\\) blue balls. At each step, draw a ball uniformly at random, then return it along with one new ball of the same color. Let \\\\(R_n\\\\) be the number of red balls after \\\\(n\\\\) draws, so \\\\(R_0 = r\\\\) and the total number of balls after \\\\(n\\\\) draws is \\\\(r + b + n\\\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (Polya Urn Convergence)</div>
    <div class="env-body">
        <p>Let \\\\(X_n = R_n / (r + b + n)\\\\) be the fraction of red balls after step \\\\(n\\\\). Then:</p>
        <ol>
            <li>\\\\((X_n)\\\\) is a martingale with respect to the natural filtration.</li>
            <li>\\\\(X_n \\\\to X_\\\\infty\\\\) a.s. for some random variable \\\\(X_\\\\infty\\\\).</li>
            <li>\\\\(X_\\\\infty \\\\sim \\\\text{Beta}(r, b)\\\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Martingale Property and Convergence)</div>
    <div class="env-body">
        <p>Given the state after \\\\(n\\\\) draws, the probability of drawing red is \\\\(R_n / (r + b + n)\\\\). So:</p>
        <p>\\\\[\\\\mathbb{E}[R_{n+1} \\\\mid \\\\mathcal{F}_n] = R_n + \\\\frac{R_n}{r+b+n} = R_n \\\\cdot \\\\frac{r+b+n+1}{r+b+n}.\\\\]</p>
        <p>Therefore:</p>
        <p>\\\\[\\\\mathbb{E}[X_{n+1} \\\\mid \\\\mathcal{F}_n] = \\\\frac{\\\\mathbb{E}[R_{n+1} \\\\mid \\\\mathcal{F}_n]}{r+b+n+1} = \\\\frac{R_n}{r+b+n} = X_n.\\\\]</p>
        <p>So \\\\((X_n)\\\\) is a martingale. Since \\\\(0 \\\\leq X_n \\\\leq 1\\\\), it is bounded, hence UI. By the convergence theorem, \\\\(X_n \\\\to X_\\\\infty\\\\) a.s. and in \\\\(L^1\\\\). The identification of the limit as Beta\\\\((r,b)\\\\) follows from computing moments using exchangeability. \\\\(\\\\square\\\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-polya-urn"></div>

<h2>Application 2: Galton-Watson Branching Processes</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Galton-Watson Process)</div>
    <div class="env-body">
        <p>Let \\\\(Z_0 = 1\\\\) and \\\\(Z_{n+1} = \\\\sum_{i=1}^{Z_n} \\\\xi_{n,i}\\\\) where \\\\(\\\\xi_{n,i}\\\\) are i.i.d. non-negative integer-valued with mean \\\\(\\\\mu = \\\\mathbb{E}[\\\\xi_{1,1}]\\\\). The process \\\\((Z_n)\\\\) counts the population size at generation \\\\(n\\\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (Normalized Branching Process)</div>
    <div class="env-body">
        <p>Let \\\\(W_n = Z_n / \\\\mu^n\\\\). Then:</p>
        <ol>
            <li>\\\\((W_n)\\\\) is a non-negative martingale, so \\\\(W_n \\\\to W\\\\) a.s.</li>
            <li>If \\\\(\\\\mu \\\\leq 1\\\\), then \\\\(W = 0\\\\) a.s.</li>
            <li>If \\\\(\\\\mu > 1\\\\) and \\\\(\\\\mathbb{E}[\\\\xi \\\\log \\\\xi] < \\\\infty\\\\) (the \\\\(x \\\\log x\\\\) condition), then \\\\(\\\\mathbb{E}[W] = 1\\\\) and \\\\(P(W > 0) = P(\\\\text{survival})\\\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Martingale Property)</div>
    <div class="env-body">
        <p>\\\\(\\\\mathbb{E}[Z_{n+1} \\\\mid \\\\mathcal{F}_n] = \\\\mathbb{E}[\\\\sum_{i=1}^{Z_n} \\\\xi_{n,i} \\\\mid Z_n] = Z_n \\\\mu\\\\). Thus \\\\(\\\\mathbb{E}[W_{n+1} \\\\mid \\\\mathcal{F}_n] = Z_n \\\\mu / \\\\mu^{n+1} = Z_n / \\\\mu^n = W_n\\\\). Since \\\\(W_n \\\\geq 0\\\\), Doob's theorem gives \\\\(W_n \\\\to W\\\\) a.s. The \\\\(x \\\\log x\\\\) condition is exactly the de la Vallee-Poussin criterion for UI of \\\\((W_n)\\\\), which ensures \\\\(\\\\mathbb{E}[W] = \\\\lim \\\\mathbb{E}[W_n] = 1\\\\). \\\\(\\\\square\\\\)</p>
    </div>
</div>

<h2>Application 3: Backward Martingales and the SLLN</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Backward Martingale)</div>
    <div class="env-body">
        <p>A sequence \\\\((M_n, \\\\mathcal{G}_n)_{n \\\\leq 0}\\\\) (indexed by \\\\(\\\\ldots, -2, -1, 0\\\\)) is a <strong>backward martingale</strong> (or reverse martingale) if \\\\(\\\\mathcal{G}_{n-1} \\\\supseteq \\\\mathcal{G}_n\\\\) (the filtration is decreasing) and \\\\(\\\\mathbb{E}[M_n \\\\mid \\\\mathcal{G}_{n-1}] = M_{n-1}\\\\), or equivalently \\\\(\\\\mathbb{E}[M_0 \\\\mid \\\\mathcal{G}_{-n}] = M_{-n}\\\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (Backward Martingale Convergence)</div>
    <div class="env-body">
        <p>Every \\\\(L^1\\\\)-bounded backward martingale converges a.s. and in \\\\(L^1\\\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>The key observation is that backward martingales are <em>automatically</em> uniformly integrable. Indeed, \\\\(M_{-n} = \\\\mathbb{E}[M_0 \\\\mid \\\\mathcal{G}_{-n}]\\\\), and conditional expectations of a fixed \\\\(L^1\\\\) random variable form a UI family (as shown in Section 3). The upcrossing argument gives a.s. convergence, and UI gives \\\\(L^1\\\\) convergence. The limit is \\\\(M_{-\\\\infty} = \\\\mathbb{E}[M_0 \\\\mid \\\\mathcal{G}_{-\\\\infty}]\\\\) where \\\\(\\\\mathcal{G}_{-\\\\infty} = \\\\bigcap_n \\\\mathcal{G}_{-n}\\\\). \\\\(\\\\square\\\\)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem (SLLN via Backward Martingales)</div>
    <div class="env-body">
        <p>Let \\\\(X_1, X_2, \\\\ldots\\\\) be i.i.d. with \\\\(\\\\mathbb{E}[|X_1|] < \\\\infty\\\\). Let \\\\(S_n = X_1 + \\\\cdots + X_n\\\\) and \\\\(\\\\bar{X}_n = S_n / n\\\\). Then \\\\(\\\\bar{X}_n \\\\to \\\\mathbb{E}[X_1]\\\\) a.s.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\\\(\\\\mathcal{G}_n = \\\\sigma(S_n, S_{n+1}, S_{n+2}, \\\\ldots)\\\\), the tail of partial sums. Then \\\\(\\\\mathcal{G}_1 \\\\supseteq \\\\mathcal{G}_2 \\\\supseteq \\\\cdots\\\\). By symmetry (exchangeability of the \\\\(X_i\\\\)), \\\\(\\\\mathbb{E}[X_1 \\\\mid \\\\mathcal{G}_n] = S_n / n = \\\\bar{X}_n\\\\). So \\\\((\\\\bar{X}_n, \\\\mathcal{G}_n)\\\\) is a backward martingale (re-index: set \\\\(M_{-n} = \\\\bar{X}_n\\\\)). By the backward martingale convergence theorem:</p>
        <p>\\\\[\\\\bar{X}_n \\\\to \\\\mathbb{E}[X_1 \\\\mid \\\\mathcal{G}_\\\\infty] \\\\quad \\\\text{a.s.}\\\\]</p>
        <p>where \\\\(\\\\mathcal{G}_\\\\infty = \\\\bigcap_n \\\\mathcal{G}_n\\\\). By Kolmogorov's 0-1 law, \\\\(\\\\mathcal{G}_\\\\infty\\\\) is trivial (it is contained in the tail \\\\(\\\\sigma\\\\)-algebra of the i.i.d. sequence), so \\\\(\\\\mathbb{E}[X_1 \\\\mid \\\\mathcal{G}_\\\\infty] = \\\\mathbb{E}[X_1]\\\\) a.s. \\\\(\\\\square\\\\)</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Elegance of the Backward Martingale Proof)</div>
    <div class="env-body">
        <p>This proof of the SLLN is arguably the most elegant one known. It requires only integrability (not finite variance), uses no truncation arguments, and the convergence is both a.s. and in \\\\(L^1\\\\). The key insight is that averaging makes things <em>more</em> predictable (the filtration shrinks), and backward martingale convergence is automatic.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-polya-urn',
                    title: 'Polya Urn: Composition Convergence',
                    description: 'Simulate multiple Polya urn experiments starting with r red and b blue balls. Each path shows the fraction of red balls over time. The fractions converge to random Beta-distributed limits.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 1, originX: 50, originY: 380});
                        var ctx = viz.ctx;
                        var r = 1, b = 1;
                        var numPaths = 10;
                        var numSteps = 200;
                        var paths = [];
                        var pathColors = [];

                        function generatePaths() {
                            paths = [];
                            pathColors = [];
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink, viz.colors.white, '#66ccff', '#ff6699', '#99ff66'];
                            for (var p = 0; p < numPaths; p++) {
                                var red = r;
                                var total = r + b;
                                var path = [red / total];
                                for (var i = 1; i <= numSteps; i++) {
                                    if (Math.random() < red / total) {
                                        red++;
                                    }
                                    total++;
                                    path.push(red / total);
                                }
                                paths.push(path);
                                pathColors.push(colors[p % colors.length]);
                            }
                        }
                        generatePaths();

                        VizEngine.createSlider(controls, 'r (red)', 1, 10, r, 1, function(v) { r = Math.round(v); generatePaths(); });
                        VizEngine.createSlider(controls, 'b (blue)', 1, 10, b, 1, function(v) { b = Math.round(v); generatePaths(); });
                        VizEngine.createSlider(controls, 'Paths', 1, 15, numPaths, 1, function(v) { numPaths = Math.round(v); generatePaths(); });
                        VizEngine.createButton(controls, 'Regenerate', function() { generatePaths(); });

                        function draw() {
                            viz.clear();
                            var plotW = viz.width - 80;
                            var plotH = 340;
                            var baseY = 380;
                            var yScale = plotH;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(50, baseY); ctx.lineTo(50 + plotW, baseY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(50, baseY); ctx.lineTo(50, baseY - plotH); ctx.stroke();

                            // Y labels (0 to 1)
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
                            for (var yy = 0; yy <= 1; yy += 0.2) {
                                var sy = baseY - yy * yScale;
                                ctx.fillText(yy.toFixed(1), 46, sy + 3);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(50, sy); ctx.lineTo(50 + plotW, sy); ctx.stroke();
                            }

                            // X labels
                            ctx.textAlign = 'center';
                            for (var xx = 0; xx <= numSteps; xx += Math.max(20, Math.round(numSteps / 5))) {
                                var sx = 50 + xx * plotW / numSteps;
                                ctx.fillText(xx, sx, baseY + 14);
                            }
                            viz.screenText('Step n', 50 + plotW / 2, baseY + 28, viz.colors.text, 11);
                            viz.screenText('Red fraction R_n/(r+b+n)', 25, baseY - plotH / 2, viz.colors.text, 10, 'center', 'middle');

                            // Expected value line
                            var expectedFrac = r / (r + b);
                            var expY = baseY - expectedFrac * yScale;
                            ctx.strokeStyle = viz.colors.white + '55'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(50, expY); ctx.lineTo(50 + plotW, expY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('E[X_0] = ' + expectedFrac.toFixed(2), 50 + plotW + 5, expY, viz.colors.white, 10, 'left');

                            // Draw paths
                            for (var p = 0; p < paths.length; p++) {
                                ctx.strokeStyle = pathColors[p]; ctx.lineWidth = 1.2;
                                ctx.globalAlpha = 0.75;
                                ctx.beginPath();
                                for (var i = 0; i <= numSteps; i++) {
                                    var px = 50 + i * plotW / numSteps;
                                    var py = baseY - paths[p][i] * yScale;
                                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;

                                // Endpoint
                                var endVal = paths[p][numSteps];
                                var endY = baseY - endVal * yScale;
                                ctx.fillStyle = pathColors[p];
                                ctx.beginPath(); ctx.arc(50 + plotW, endY, 3, 0, Math.PI * 2); ctx.fill();
                            }

                            // Histogram of final values on right margin
                            var bins = new Array(20).fill(0);
                            for (var q = 0; q < paths.length; q++) {
                                var bin = Math.min(19, Math.floor(paths[q][numSteps] * 20));
                                bins[bin]++;
                            }
                            var maxBin = Math.max.apply(null, bins);
                            if (maxBin > 0) {
                                for (var bk = 0; bk < 20; bk++) {
                                    if (bins[bk] === 0) continue;
                                    var barY = baseY - (bk + 0.5) / 20 * yScale;
                                    var barW = bins[bk] / maxBin * 25;
                                    ctx.fillStyle = viz.colors.teal + '66';
                                    ctx.fillRect(50 + plotW + 2, barY - yScale / 40, barW, yScale / 20);
                                }
                            }

                            viz.screenText('Polya(' + r + ',' + b + '): limits ~ Beta(' + r + ',' + b + ')', viz.width / 2, 15, viz.colors.white, 13);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch19-ex13',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Polya Urn Higher Moments',
                    question: 'In the Polya urn with \\(r\\) red and \\(b\\) blue balls initially, compute \\(\\mathbb{E}[X_\\infty^2]\\) where \\(X_\\infty = \\lim_{n \\to \\infty} R_n / (r+b+n)\\). Verify this matches the second moment of Beta\\((r, b)\\).',
                    hint: 'Use the martingale property: since \\(X_n \\to X_\\infty\\) in \\(L^2\\) (the bounded martingale is \\(L^p\\)-bounded for all \\(p\\)), compute \\(\\mathbb{E}[X_n^2]\\) by induction and take the limit.',
                    solution: 'E[X_{n+1}^2 | F_n] = X_n^2 * (R_n(R_n+1)/(T_n(T_n+1))) + ... More directly: E[R_{n+1}(R_{n+1}-1) | F_n] = R_n(R_n-1) + 2R_n^2/T_n (from the two cases). This gives a recursion for E[X_n^2]. Alternatively, by exchangeability, E[X_inf^2] = E[R_n(R_n+1)]/((r+b+n)(r+b+n+1)) in the limit. For Beta(r,b): E[X^2] = r(r+1)/((r+b)(r+b+1)). One can verify: E[X_1^2] = (r/(r+b)) * ((r+1)/(r+b+1)) + ... leading to r(r+1)/((r+b)(r+b+1)).'
                },
                {
                    id: 'ch19-ex14',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Branching Process Extinction',
                    question: 'Let \\((Z_n)\\) be a Galton-Watson process with offspring mean \\(\\mu > 1\\) and \\(P(\\xi = 0) > 0\\). Let \\(q = P(Z_n = 0 \\text{ eventually})\\) be the extinction probability. Using the martingale \\(W_n = Z_n / \\mu^n\\) and the convergence theorem, show that \\(q < 1\\) and \\(P(W > 0) = 1 - q\\).',
                    hint: 'On the event of extinction, \\(Z_n = 0\\) eventually, so \\(W_n \\to 0\\). On the event of survival, \\(Z_n \\to \\infty\\), and if \\((W_n)\\) is UI, then \\(\\mathbb{E}[W] = 1 > 0\\), so \\(P(W > 0) > 0\\).',
                    solution: 'W_n = Z_n/mu^n is a non-negative martingale, so W_n -> W a.s. On {extinction}, Z_n = 0 for large n, so W = 0. On {survival}, Z_n -> infinity. If the x*log(x) condition holds, (W_n) is UI, so E[W] = 1. Then P(W > 0) = P(survival) = 1 - q. Since E[W] = 1 > 0, we need P(W > 0) > 0, so q < 1. Without x*log(x), W might be 0 a.s. even on survival (but this cannot happen since P(survival)>0 requires mu>1 and the extinction probability q is the smallest root of the PGF equation s = G(s), which satisfies q < 1 when mu > 1).'
                },
                {
                    id: 'ch19-ex15',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Backward Martingale for Symmetric Statistics',
                    question: 'Let \\(X_1, \\ldots, X_n, \\ldots\\) be i.i.d. and let \\(T_n = \\frac{1}{\\binom{n}{2}} \\sum_{1 \\leq i < j \\leq n} h(X_i, X_j)\\) be a symmetric U-statistic of degree 2. Show that \\((T_n, \\mathcal{G}_n)\\) is a backward martingale (where \\(\\mathcal{G}_n\\) is an appropriate decreasing filtration) and deduce that \\(T_n \\to \\mathbb{E}[h(X_1, X_2)]\\) a.s.',
                    hint: 'Take \\(\\mathcal{G}_n = \\sigma\\{\\text{symmetric functions of } X_1, \\ldots, X_n, X_{n+1}, \\ldots\\}\\). Use the fact that conditional on \\(\\mathcal{G}_{n+1}\\), \\(T_n = \\mathbb{E}[T_{n+1} \\mid \\mathcal{G}_n]\\) by a symmetry argument.',
                    solution: 'Let G_n = sigma(all symmetric functions of X_n, X_{n+1}, ...). Then G_1 superset G_2 superset ... By exchangeability, E[h(X_i, X_j) | G_n] is the same for all i < j <= n, so E[T_n | G_{n+1}] = T_{n+1} (the average over pairs from {1,...,n} equals the average over pairs from {1,...,n+1} conditionally). Wait, the direction should be: E[T_{n+1} | G_n] = T_n. This makes (T_n, G_n) a backward martingale. By backward convergence, T_n -> E[T_1 | G_inf]. By Kolmogorov 0-1, G_inf is trivial, so T_n -> E[h(X_1,X_2)] a.s.'
                },
                {
                    id: 'ch19-ex16',
                    type: 'proof',
                    difficulty: 5,
                    title: 'Levy Downward Theorem',
                    question: 'State and prove Levy\'s downward theorem: if \\(X \\in L^1\\) and \\((\\mathcal{G}_n)_{n \\geq 1}\\) is a decreasing sequence of sub-\\(\\sigma\\)-algebras with \\(\\mathcal{G}_\\infty = \\bigcap_n \\mathcal{G}_n\\), then \\(\\mathbb{E}[X \\mid \\mathcal{G}_n] \\to \\mathbb{E}[X \\mid \\mathcal{G}_\\infty]\\) a.s. and in \\(L^1\\).',
                    hint: 'The sequence \\(M_n = \\mathbb{E}[X \\mid \\mathcal{G}_n]\\) is a backward martingale. Apply the backward martingale convergence theorem and identify the limit.',
                    solution: 'Set M_n = E[X | G_n]. Since G_{n+1} subset G_n, E[M_n | G_{n+1}] = E[E[X|G_n] | G_{n+1}] = E[X | G_{n+1}] = M_{n+1} (tower property, since G_{n+1} subset G_n). So (M_n) is a backward martingale. It is UI since {E[X|G_n]} are conditional expectations of a fixed L^1 r.v. By backward martingale convergence, M_n -> M_inf a.s. and in L^1, where M_inf is G_inf-measurable. For any A in G_inf subset G_n: E[M_inf 1_A] = lim E[M_n 1_A] = lim E[X 1_A] = E[X 1_A]. So M_inf = E[X | G_inf]. QED.'
                }
            ]
        }
    ]
});
