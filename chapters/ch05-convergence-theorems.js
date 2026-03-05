window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'Convergence Theorems',
    subtitle: 'The three pillars of passing limits through integrals',
    sections: [
        // ============================================================
        // SECTION 1: Monotone Convergence Theorem (MCT)
        // ============================================================
        {
            id: 'ch05-sec01',
            title: 'Monotone Convergence Theorem',
            content: `
<div class="bridge-block chapter-opening">
<p><strong>From Integration to Limit Interchange.</strong> Chapter 4 constructed the abstract Lebesgue integral. The central question of this chapter is: when can we pass a limit through the integral sign? That is, when does \\(\\lim \\int f_n = \\int \\lim f_n\\)? The answer is never automatic; it requires structural hypotheses on the sequence \\((f_n)\\). This chapter establishes the three fundamental convergence theorems that govern limit interchange, forming the computational backbone of modern analysis and probability.</p>
</div>

<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We begin with the simplest and most powerful case: monotone sequences of nonnegative measurable functions. The Monotone Convergence Theorem (MCT) says that for such sequences, \\(\\lim \\int f_n = \\int \\lim f_n\\) always holds, with no further conditions needed. We prove the MCT carefully, derive its corollary for series, and illustrate it with key examples.</p>
</div>

<h2>1 &mdash; The Monotone Convergence Theorem</h2>

<h3>1.1 Statement and Significance</h3>

<p>Let \\((X, \\mathcal{A}, \\mu)\\) be a measure space. Recall from Chapter 4 that for a nonnegative measurable function \\(f\\), the Lebesgue integral \\(\\int f \\, d\\mu\\) is defined as the supremum of integrals of simple functions below \\(f\\). The monotone convergence theorem tells us that monotone limits interact perfectly with this integral.</p>

<div class="theorem">
<strong>Theorem 1.1 (Monotone Convergence Theorem, Beppo Levi).</strong> Let \\((f_n)_{n \\geq 1}\\) be a sequence of measurable functions \\(f_n : X \\to [0, \\infty]\\) satisfying
$$0 \\leq f_1 \\leq f_2 \\leq \\cdots \\quad \\mu\\text{-a.e.}$$
Define \\(f(x) = \\lim_{n \\to \\infty} f_n(x)\\) (which exists in \\([0,\\infty]\\) by monotonicity). Then \\(f\\) is measurable and
$$\\int_X f \\, d\\mu = \\lim_{n \\to \\infty} \\int_X f_n \\, d\\mu.$$
</div>

<p>In short: for nonnegative increasing sequences, the integral of the limit equals the limit of the integrals. No dominating function or integrability assumption is needed.</p>

<h3>1.2 Proof of the MCT</h3>

<div class="proof">
<strong>Proof.</strong> Since each \\(f_n\\) is measurable and pointwise limits of measurable functions are measurable, \\(f\\) is measurable.

<em>Step 1 (Easy inequality).</em> Since \\(f_n \\leq f\\) for every \\(n\\), monotonicity of the integral gives \\(\\int f_n \\, d\\mu \\leq \\int f \\, d\\mu\\), and hence
$$\\lim_{n \\to \\infty} \\int f_n \\, d\\mu \\leq \\int f \\, d\\mu.$$

<em>Step 2 (Hard inequality).</em> It suffices to show \\(\\int f \\, d\\mu \\leq \\lim \\int f_n \\, d\\mu\\). Let \\(s\\) be any nonneg simple function with \\(s \\leq f\\), and fix \\(\\alpha \\in (0,1)\\). Define \\(A_n = \\{x \\in X : f_n(x) \\geq \\alpha s(x)\\}\\). Then:
<ol>
<li>Each \\(A_n\\) is measurable (since \\(f_n\\) and \\(s\\) are measurable).</li>
<li>\\(A_n \\subseteq A_{n+1}\\) (since \\(f_n \\leq f_{n+1}\\)).</li>
<li>\\(\\bigcup_n A_n = X\\) (since \\(f_n(x) \\to f(x) \\geq s(x) > \\alpha s(x)\\) whenever \\(s(x) > 0\\), and the condition holds trivially when \\(s(x) = 0\\)).</li>
</ol>

Now, for each \\(n\\),
$$\\int f_n \\, d\\mu \\geq \\int_{A_n} f_n \\, d\\mu \\geq \\alpha \\int_{A_n} s \\, d\\mu.$$

Writing \\(s = \\sum_{i=1}^k c_i \\mathbf{1}_{E_i}\\), we get \\(\\int_{A_n} s \\, d\\mu = \\sum_i c_i \\, \\mu(E_i \\cap A_n)\\). Since \\(A_n \\uparrow X\\), continuity of measure from below gives \\(\\mu(E_i \\cap A_n) \\to \\mu(E_i)\\), so
$$\\lim_n \\int f_n \\, d\\mu \\geq \\alpha \\sum_i c_i \\, \\mu(E_i) = \\alpha \\int s \\, d\\mu.$$

Since this holds for all \\(\\alpha \\in (0,1)\\), letting \\(\\alpha \\uparrow 1\\) gives \\(\\lim \\int f_n \\, d\\mu \\geq \\int s \\, d\\mu\\). Since \\(s\\) was an arbitrary simple function below \\(f\\), taking the supremum over all such \\(s\\) yields \\(\\lim \\int f_n \\, d\\mu \\geq \\int f \\, d\\mu\\). \\(\\square\\)
</div>

<h3>1.3 The Series Form</h3>

<p>An extremely useful corollary exchanges summation and integration.</p>

<div class="theorem">
<strong>Corollary 1.2 (MCT for Series).</strong> If \\((g_n)_{n \\geq 1}\\) are nonnegative measurable functions, then
$$\\int_X \\sum_{n=1}^{\\infty} g_n \\, d\\mu = \\sum_{n=1}^{\\infty} \\int_X g_n \\, d\\mu.$$
</div>

<div class="proof">
<strong>Proof.</strong> Apply the MCT to the partial sums \\(f_N = \\sum_{n=1}^N g_n\\), which increase to \\(\\sum_{n=1}^{\\infty} g_n\\). \\(\\square\\)
</div>

<div class="example">
<strong>Example 1.3.</strong> On \\((\\mathbb{N}, 2^{\\mathbb{N}}, \\#)\\) (the counting measure), every function \\(f : \\mathbb{N} \\to [0,\\infty]\\) satisfies \\(\\int f \\, d\\# = \\sum_{n=1}^\\infty f(n)\\). The MCT for series recovers the classical theorem that nonnegative double series can be summed in any order: \\(\\sum_n \\sum_m a_{nm} = \\sum_m \\sum_n a_{nm}\\) for \\(a_{nm} \\geq 0\\).
</div>

<h3>1.4 When Monotonicity Fails</h3>

<div class="remark">
<strong>Remark 1.4 (The hypothesis matters).</strong> Monotonicity is essential. Consider \\(f_n = n \\cdot \\mathbf{1}_{(0, 1/n)}\\) on \\((\\mathbb{R}, \\mathcal{B}, \\lambda)\\). Then \\(f_n(x) \\to 0\\) for all \\(x > 0\\), so \\(\\int \\lim f_n = 0\\). But \\(\\int f_n \\, d\\lambda = 1\\) for all \\(n\\), so \\(\\lim \\int f_n = 1 \\neq 0\\). The sequence is <em>not</em> monotone increasing, so MCT does not apply.
</div>

<div class="remark">
<strong>Remark 1.5 (Nonnegativity matters).</strong> Let \\(f_n = -\\mathbf{1}_{(n, n+1)}\\) on \\(\\mathbb{R}\\). Then \\(f_n \\uparrow 0\\), and \\(\\int f_n = -1\\) for all \\(n\\), while \\(\\int 0 = 0\\). However, this does not contradict MCT because the functions are not nonnegative. One can extend MCT to the case where \\(f_1\\) is integrable and \\(f_n \\uparrow f\\), by applying MCT to the nonnegative sequence \\(f_n - f_1\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-mct-increasing-sequence',
                    title: 'MCT: Increasing Sequence Converging to Limit',
                    description: 'An increasing sequence of nonneg functions f_n (blue) converges pointwise to f (green). Slide n to watch the integrals converge.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 60, originX: 60, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var nVal = { value: 1 };
                        var slider = VizEngine.createSlider(container, 'n', 1, 20, 1, 1, function(v) { nVal.value = Math.round(v); draw(); });

                        function limitFunc(x) {
                            if (x <= 0 || x > 3) return 0;
                            return Math.sin(Math.PI * x / 3) * 2;
                        }
                        function fn(x, n) {
                            if (x <= 0 || x > 3) return 0;
                            var val = limitFunc(x) * (1 - Math.exp(-n * x));
                            return val;
                        }
                        function numericalIntegral(func, a, b, steps) {
                            var h = (b - a) / steps;
                            var sum = 0;
                            for (var i = 0; i < steps; i++) {
                                sum += func(a + (i + 0.5) * h) * h;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var n = nVal.value;
                            var steps = 300;

                            // Shade area under f_n
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.beginPath();
                            var start = viz.toScreen(0, 0);
                            ctx.moveTo(start[0], start[1]);
                            for (var i = 0; i <= steps; i++) {
                                var x = i * 3.0 / steps;
                                var y = fn(x, n);
                                var pt = viz.toScreen(x, y);
                                ctx.lineTo(pt[0], pt[1]);
                            }
                            var end = viz.toScreen(3, 0);
                            ctx.lineTo(end[0], end[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Draw limit function f (green, dashed)
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * 3.0 / steps;
                                var y = limitFunc(x);
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw f_n (blue, solid)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * 3.0 / steps;
                                var y = fn(x, n);
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Compute integrals
                            var intFn = numericalIntegral(function(x) { return fn(x, n); }, 0, 3, 500);
                            var intF = numericalIntegral(limitFunc, 0, 3, 500);

                            // Labels
                            viz.screenText('f (limit)', viz.width - 80, 25, viz.colors.green, 13, 'center');
                            viz.screenText('f_' + n, viz.width - 80, 45, viz.colors.blue, 13, 'center');
                            viz.screenText('Area(f_' + n + ') = ' + intFn.toFixed(3), viz.width / 2, viz.height - 10, viz.colors.blue, 12, 'center');
                            viz.screenText('Area(f) = ' + intF.toFixed(3), viz.width / 2, viz.height - 28, viz.colors.green, 12, 'center');
                        }
                        draw();
                    }
                },
                {
                    id: 'viz-mct-counterexample',
                    title: 'Counterexample: Non-monotone Sequence',
                    description: 'The "sliding bump" f_n = n * 1_{(0,1/n)} has integral 1 for all n, but converges pointwise to 0. MCT does not apply here.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 120, originX: 80, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var nVal = { value: 2 };
                        var slider = VizEngine.createSlider(container, 'n', 1, 20, 2, 1, function(v) { nVal.value = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var n = nVal.value;

                            // Draw the bump f_n = n * 1_{(0, 1/n)}
                            var w = 1.0 / n;
                            var h = n;
                            var bl = viz.toScreen(0, 0);
                            var tl = viz.toScreen(0, h);
                            var tr = viz.toScreen(w, h);
                            var br = viz.toScreen(w, 0);

                            ctx.fillStyle = viz.colors.red + '33';
                            ctx.beginPath();
                            ctx.moveTo(bl[0], bl[1]);
                            ctx.lineTo(tl[0], tl[1]);
                            ctx.lineTo(tr[0], tr[1]);
                            ctx.lineTo(br[0], br[1]);
                            ctx.closePath();
                            ctx.fill();

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(bl[0], bl[1]);
                            ctx.lineTo(tl[0], tl[1]);
                            ctx.lineTo(tr[0], tr[1]);
                            ctx.lineTo(br[0], br[1]);
                            ctx.stroke();

                            // Draw the zero limit function
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var p0 = viz.toScreen(0, 0);
                            var p1 = viz.toScreen(3, 0);
                            ctx.moveTo(p0[0], p0[1]);
                            ctx.lineTo(p1[0], p1[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('f_' + n + ' = ' + n + ' on (0, ' + (1/n).toFixed(3) + ')', viz.width / 2, 20, viz.colors.red, 13, 'center');
                            viz.screenText('Area = width x height = ' + (1/n).toFixed(3) + ' x ' + n + ' = 1  (always!)', viz.width / 2, 40, viz.colors.orange, 12, 'center');
                            viz.screenText('Limit: f = 0,  integral of limit = 0  (not 1)', viz.width / 2, viz.height - 10, viz.colors.green, 12, 'center');
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ex-5-1-1',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let f be a nonneg measurable function on (X, A, mu). Define f_n = min(f, n). Show that f_n increases to f pointwise, and use the MCT to prove that the integral of f equals the limit of the integrals of f_n.',
                    hint: 'The sequence f_n = min(f, n) satisfies 0 <= f_1 <= f_2 <= ... and f_n(x) -> f(x) for every x.',
                    solution: 'For each x, f_n(x) = min(f(x), n). Since n <= n+1, min(f(x), n) <= min(f(x), n+1), so f_n <= f_{n+1}. If f(x) < infinity, then for n >= f(x), f_n(x) = f(x); if f(x) = infinity, f_n(x) = n -> infinity. Either way f_n(x) -> f(x). Since 0 <= f_1 <= f_2 <= ... and f_n -> f, the MCT gives integral f_n d mu -> integral f d mu.'
                },
                {
                    id: 'ex-5-1-2',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Use the MCT for series to prove: if mu is a measure and (E_n) are disjoint measurable sets with E = union of E_n, then for any nonneg measurable f, the integral of f over E equals the sum of the integrals of f over E_n.',
                    hint: 'Write f * 1_E = sum of f * 1_{E_n} and apply Corollary 1.2.',
                    solution: 'Since the E_n are disjoint and E = union E_n, we have 1_E = sum_{n=1}^infty 1_{E_n}, so f * 1_E = sum_{n=1}^infty f * 1_{E_n}. Each g_n = f * 1_{E_n} is nonneg and measurable. By the MCT for series (Corollary 1.2), integral f * 1_E d mu = sum_{n=1}^infty integral f * 1_{E_n} d mu, which is exactly integral_E f d mu = sum_n integral_{E_n} f d mu.'
                },
                {
                    id: 'ex-5-1-3',
                    type: 'short-answer',
                    difficulty: 2,
                    question: 'Give an example of a decreasing sequence f_n >= 0 with f_n -> 0 pointwise but integral f_n = infinity for all n, to show MCT does not apply to decreasing sequences directly.',
                    hint: 'Try f_n = 1_{[n, infinity)} on (R, Borel, Lebesgue).',
                    solution: 'Let f_n = 1_{[n, infinity)} on (R, B, lambda). Then f_1 >= f_2 >= ... >= 0, f_n(x) -> 0 for every x (since x < n eventually), and integral f_n d lambda = lambda([n, infinity)) = infinity for all n. Thus lim integral f_n = infinity, while integral lim f_n = integral 0 = 0. The MCT does not apply because the sequence is decreasing, not increasing.'
                },
                {
                    id: 'ex-5-1-4',
                    type: 'multiple-choice',
                    difficulty: 1,
                    question: 'Which hypothesis is NOT required for the Monotone Convergence Theorem?',
                    options: [
                        'The functions f_n are measurable',
                        'The sequence f_n is nondecreasing (a.e.)',
                        'The functions f_n are nonnegative (a.e.)',
                        'There exists an integrable function g with |f_n| <= g'
                    ],
                    correct: 3,
                    explanation: 'The MCT requires measurability, monotone increase, and nonnegativity. A dominating integrable function is the hypothesis of the Dominated Convergence Theorem, not the MCT.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Fatou's Lemma
        // ============================================================
        {
            id: 'ch05-sec02',
            title: "Fatou's Lemma",
            content: `
<div class="bridge-block section-bridge">
<p><strong>From Monotone to General Sequences.</strong> The MCT handles monotone sequences beautifully, but many sequences of interest oscillate or lack monotonicity. Fatou's lemma provides a universal inequality for nonneg sequences with no monotonicity assumption; the price is that we only get an inequality rather than equality.</p>
</div>

<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We state and prove Fatou's lemma, interpret the "Fatou gap" geometrically, present the reverse Fatou lemma, and give examples where strict inequality occurs.</p>
</div>

<h2>2 &mdash; Fatou's Lemma</h2>

<h3>2.1 Statement and Proof</h3>

<div class="theorem">
<strong>Theorem 2.1 (Fatou's Lemma).</strong> Let \\((f_n)\\) be a sequence of nonneg measurable functions on \\((X, \\mathcal{A}, \\mu)\\). Then
$$\\int_X \\liminf_{n \\to \\infty} f_n \\, d\\mu \\leq \\liminf_{n \\to \\infty} \\int_X f_n \\, d\\mu.$$
</div>

<div class="proof">
<strong>Proof.</strong> Define \\(g_n = \\inf_{k \\geq n} f_k\\). Then:
<ol>
<li>Each \\(g_n\\) is measurable (infimum of measurable functions).</li>
<li>\\(0 \\leq g_n \\leq g_{n+1}\\) (the infimum is taken over a smaller set as \\(n\\) increases).</li>
<li>\\(g_n(x) \\uparrow \\liminf_{n} f_n(x)\\) for every \\(x\\).</li>
</ol>

By the MCT applied to the increasing sequence \\((g_n)\\),
$$\\int_X \\liminf_n f_n \\, d\\mu = \\int_X \\lim_n g_n \\, d\\mu = \\lim_n \\int_X g_n \\, d\\mu.$$

But \\(g_n \\leq f_n\\) (since \\(\\inf_{k \\geq n} f_k \\leq f_n\\)), so \\(\\int g_n \\, d\\mu \\leq \\int f_n \\, d\\mu\\) for each \\(n\\), and therefore
$$\\lim_n \\int g_n \\, d\\mu \\leq \\liminf_n \\int f_n \\, d\\mu. \\quad \\square$$
</div>

<h3>2.2 The Fatou Gap</h3>

<p>Fatou's lemma says \\(\\int \\liminf f_n \\leq \\liminf \\int f_n\\). Strict inequality can occur; the difference is sometimes called the <strong>Fatou gap</strong>. It arises when "mass escapes" to infinity or concentrates at a point and then vanishes.</p>

<div class="example">
<strong>Example 2.2 (Strict inequality).</strong> Let \\(f_n = n \\cdot \\mathbf{1}_{(0,1/n)}\\) on \\((\\mathbb{R}, \\mathcal{B}, \\lambda)\\). Then \\(\\liminf f_n = 0\\) pointwise (for each \\(x > 0\\), \\(f_n(x) = 0\\) for all large \\(n\\)). So \\(\\int \\liminf f_n = 0\\). But \\(\\int f_n = 1\\) for all \\(n\\), giving \\(\\liminf \\int f_n = 1\\). The Fatou gap is \\(1 - 0 = 1\\). The mass concentrates near 0 and escapes vertically.
</div>

<div class="example">
<strong>Example 2.3 (Mass escapes to infinity).</strong> Let \\(f_n = \\mathbf{1}_{[n, n+1]}\\) on \\(\\mathbb{R}\\). Then \\(f_n(x) \\to 0\\) for every \\(x\\), so \\(\\int \\liminf f_n = 0\\). But \\(\\int f_n = 1\\) for all \\(n\\). The mass "wanders off" to \\(+\\infty\\).
</div>

<h3>2.3 Reverse Fatou Lemma</h3>

<div class="theorem">
<strong>Lemma 2.4 (Reverse Fatou).</strong> Let \\((f_n)\\) be nonneg measurable functions. If there exists an integrable function \\(g\\) with \\(f_n \\leq g\\) a.e. for all \\(n\\), then
$$\\limsup_{n \\to \\infty} \\int_X f_n \\, d\\mu \\leq \\int_X \\limsup_{n \\to \\infty} f_n \\, d\\mu.$$
</div>

<div class="proof">
<strong>Proof.</strong> Apply Fatou's lemma to the nonneg sequence \\(g - f_n\\):
$$\\int (g - \\limsup f_n) \\, d\\mu = \\int \\liminf (g - f_n) \\, d\\mu \\leq \\liminf \\int (g - f_n) \\, d\\mu.$$
Since \\(\\int g < \\infty\\), we can subtract it from both sides to get \\(-\\int \\limsup f_n \\leq -\\limsup \\int f_n\\), which gives the result. \\(\\square\\)
</div>

<div class="remark">
<strong>Remark 2.5.</strong> Combining Fatou and Reverse Fatou: if \\(0 \\leq f_n \\leq g\\) with \\(g\\) integrable, then
$$\\int \\liminf f_n \\leq \\liminf \\int f_n \\leq \\limsup \\int f_n \\leq \\int \\limsup f_n.$$
If additionally \\(f_n \\to f\\) a.e., the outer terms agree, squeezing \\(\\int f_n \\to \\int f\\). This is exactly the DCT (Section 3).
</div>
`,
            visualizations: [
                {
                    id: 'viz-fatou-liminf-gap',
                    title: "Fatou's Lemma: The Liminf Gap",
                    description: 'Two alternating bump functions illustrate how liminf f_n can be much smaller than each f_n, creating a gap in Fatou\'s inequality.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 80, originX: 60, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var nVal = { value: 1 };
                        var slider = VizEngine.createSlider(container, 'n', 1, 30, 1, 1, function(v) { nVal.value = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var n = nVal.value;
                            var steps = 400;

                            // f_n alternates: even n has bump on [0,1], odd n has bump on [1,2]
                            function fn(x) {
                                if (n % 2 === 0) {
                                    // bump on [0,1]
                                    if (x >= 0 && x <= 1) return Math.sin(Math.PI * x) * 2;
                                    return 0;
                                } else {
                                    // bump on [1,2]
                                    if (x >= 1 && x <= 2) return Math.sin(Math.PI * (x - 1)) * 2;
                                    return 0;
                                }
                            }

                            // liminf f_n = 0 everywhere (alternating)
                            // But integral f_n = 4/pi for every n

                            // Shade area under f_n
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.beginPath();
                            var s0 = viz.toScreen(0, 0);
                            ctx.moveTo(s0[0], s0[1]);
                            for (var i = 0; i <= steps; i++) {
                                var x = i * 3.0 / steps;
                                var y = fn(x);
                                var pt = viz.toScreen(x, y);
                                ctx.lineTo(pt[0], pt[1]);
                            }
                            var e0 = viz.toScreen(3, 0);
                            ctx.lineTo(e0[0], e0[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Draw f_n
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * 3.0 / steps;
                                var y = fn(x);
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Draw liminf = 0 on x-axis (green dashed)
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var p0 = viz.toScreen(0, 0);
                            var p1 = viz.toScreen(3, 0);
                            ctx.moveTo(p0[0], p0[1]);
                            ctx.lineTo(p1[0], p1[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            var intVal = (4 / Math.PI).toFixed(3);
                            viz.screenText('f_' + n + (n % 2 === 0 ? ' (bump on [0,1])' : ' (bump on [1,2])'), viz.width / 2, 20, viz.colors.blue, 13, 'center');
                            viz.screenText('integral f_' + n + ' = ' + intVal + ' for every n', viz.width / 2, 40, viz.colors.orange, 12, 'center');
                            viz.screenText('liminf f_n = 0  =>  integral(liminf f_n) = 0', viz.width / 2, viz.height - 25, viz.colors.green, 12, 'center');
                            viz.screenText('Fatou gap = ' + intVal + ' - 0 = ' + intVal, viz.width / 2, viz.height - 8, viz.colors.red, 12, 'center');
                        }
                        draw();
                    }
                },
                {
                    id: 'viz-fatou-mass-escape',
                    title: 'Mass Escaping to Infinity',
                    description: 'The indicator f_n = 1_{[n,n+1]} has constant integral 1, but the mass slides rightward and vanishes in the limit.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 30, originX: 40, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var nVal = { value: 1 };
                        var slider = VizEngine.createSlider(container, 'n', 1, 15, 1, 1, function(v) { nVal.value = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var n = nVal.value;

                            // Draw 1_{[n, n+1]}
                            var bl = viz.toScreen(n, 0);
                            var tl = viz.toScreen(n, 1);
                            var tr = viz.toScreen(n + 1, 1);
                            var br = viz.toScreen(n + 1, 0);

                            ctx.fillStyle = viz.colors.red + '33';
                            ctx.beginPath();
                            ctx.moveTo(bl[0], bl[1]);
                            ctx.lineTo(tl[0], tl[1]);
                            ctx.lineTo(tr[0], tr[1]);
                            ctx.lineTo(br[0], br[1]);
                            ctx.closePath();
                            ctx.fill();

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(bl[0], bl[1]);
                            ctx.lineTo(tl[0], tl[1]);
                            ctx.lineTo(tr[0], tr[1]);
                            ctx.lineTo(br[0], br[1]);
                            ctx.stroke();

                            // Draw ghost of previous positions (faded)
                            for (var k = 1; k < n; k++) {
                                var alpha = Math.max(0.05, 0.3 - (n - k) * 0.04);
                                ctx.strokeStyle = viz.colors.purple + Math.round(alpha * 255).toString(16).padStart(2, '0');
                                ctx.lineWidth = 1;
                                var gbl = viz.toScreen(k, 0);
                                var gtl = viz.toScreen(k, 1);
                                var gtr = viz.toScreen(k + 1, 1);
                                var gbr = viz.toScreen(k + 1, 0);
                                ctx.beginPath();
                                ctx.moveTo(gbl[0], gbl[1]);
                                ctx.lineTo(gtl[0], gtl[1]);
                                ctx.lineTo(gtr[0], gtr[1]);
                                ctx.lineTo(gbr[0], gbr[1]);
                                ctx.stroke();
                            }

                            viz.screenText('f_' + n + ' = 1_{[' + n + ',' + (n + 1) + ']}', viz.width / 2, 20, viz.colors.red, 14, 'center');
                            viz.screenText('integral f_' + n + ' = 1 always, but mass drifts to infinity', viz.width / 2, 42, viz.colors.orange, 12, 'center');
                            viz.screenText('lim f_n = 0 pointwise  =>  Fatou gap = 1', viz.width / 2, viz.height - 10, viz.colors.green, 12, 'center');
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ex-5-2-1',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let f_n = (1 + x/n)^{-n} on [0, infinity) with Lebesgue measure. Use Fatou\'s lemma to show that integral_0^infty e^{-x} dx <= liminf integral_0^infty f_n dx.',
                    hint: 'Show that f_n(x) -> e^{-x} pointwise. Fatou gives integral of liminf <= liminf of integrals.',
                    solution: 'For fixed x >= 0, (1 + x/n)^{-n} -> e^{-x} as n -> infinity, so liminf f_n = e^{-x}. Each f_n is nonneg and measurable. By Fatou, integral_0^infty e^{-x} dx = integral liminf f_n <= liminf integral f_n. (In fact equality holds here, since f_n <= e^{-x} for large n, so DCT also applies.)'
                },
                {
                    id: 'ex-5-2-2',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove Fatou\'s lemma for varying measures: if mu_n is a sequence of measures on (X, A) with mu_n(A) -> mu(A) for all A in A, and f_n are nonneg measurable, then integral liminf f_n d mu <= liminf integral f_n d mu_n.',
                    hint: 'This is false in general. Consider what additional conditions are needed, for example mu_n = mu for all n. Prove the standard version and explain where the argument breaks.',
                    solution: 'The standard proof does not extend directly because in Step 2, we need integral g_n d mu_n <= integral f_n d mu_n and also need MCT for the sequence (g_n) with a single fixed measure. If mu_n = mu for all n, the standard proof works. For varying mu_n, additional conditions like setwise convergence of measures plus uniform absolute continuity are needed. The exercise illustrates that Fatou requires the measure to be fixed.'
                },
                {
                    id: 'ex-5-2-3',
                    type: 'short-answer',
                    difficulty: 2,
                    question: 'Construct a sequence (f_n) of nonneg measurable functions on [0,1] with Lebesgue measure such that integral f_n = 2 for all n, liminf f_n = 0 a.e., and the Fatou gap equals 2.',
                    hint: 'Modify the alternating bump idea. Use bumps of height 2n on intervals of width 1/n, alternating their positions.',
                    solution: 'Let f_n = 2n * 1_{((n mod 2)/(2), (n mod 2)/2 + 1/(2n))} for suitable disjoint alternation. More simply: let f_{2k} = 2(2k) * 1_{(0, 1/(2k))} and f_{2k-1} = 2(2k-1) * 1_{(1/2, 1/2 + 1/(2(2k-1)))}. Then integral f_n = 2 for each n, and for any x in [0,1], f_n(x) = 0 for infinitely many n (the bumps alternate between two intervals), so liminf f_n(x) = 0 a.e. The Fatou gap is 2 - 0 = 2.'
                },
                {
                    id: 'ex-5-2-4',
                    type: 'multiple-choice',
                    difficulty: 1,
                    question: 'In Fatou\'s lemma, the inequality goes in which direction?',
                    options: [
                        'integral of liminf >= liminf of integrals',
                        'integral of liminf <= liminf of integrals',
                        'integral of limsup <= limsup of integrals',
                        'integral of limsup >= limsup of integrals'
                    ],
                    correct: 1,
                    explanation: 'Fatou says integral(liminf f_n) <= liminf(integral f_n). The integral of the limit is the smaller quantity. The reverse inequality (for limsup) requires an additional domination hypothesis.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Dominated Convergence Theorem (DCT)
        // ============================================================
        {
            id: 'ch05-sec03',
            title: 'Dominated Convergence Theorem',
            content: `
<div class="bridge-block section-bridge">
<p><strong>From Inequality to Equality.</strong> Fatou's lemma gives an inequality for general nonneg sequences. When can we promote this to an equality \\(\\lim \\int f_n = \\int \\lim f_n\\)? The key insight is <em>domination</em>: if the entire sequence is sandwiched beneath a single integrable function, mass cannot escape, and equality is restored. This yields the Dominated Convergence Theorem (DCT), the most widely used convergence theorem in analysis and probability.</p>
</div>

<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We state and prove the DCT, discuss the role of the dominating function, present the generalized (varying-dominator) DCT, and give examples showing that the domination hypothesis cannot be removed.</p>
</div>

<h2>3 &mdash; The Dominated Convergence Theorem</h2>

<h3>3.1 Statement</h3>

<div class="theorem">
<strong>Theorem 3.1 (Lebesgue Dominated Convergence Theorem).</strong> Let \\((f_n)\\) be a sequence of measurable functions on \\((X, \\mathcal{A}, \\mu)\\) such that:
<ol>
<li>\\(f_n \\to f\\) pointwise \\(\\mu\\)-a.e.</li>
<li>There exists an integrable function \\(g \\geq 0\\) (the <strong>dominator</strong>) with \\(|f_n| \\leq g\\) \\(\\mu\\)-a.e. for all \\(n\\).</li>
</ol>
Then \\(f\\) is integrable, and
$$\\lim_{n \\to \\infty} \\int_X f_n \\, d\\mu = \\int_X f \\, d\\mu.$$
Moreover, \\(\\int |f_n - f| \\, d\\mu \\to 0\\) (i.e., \\(f_n \\to f\\) in \\(L^1\\)).
</div>

<h3>3.2 Proof</h3>

<div class="proof">
<strong>Proof.</strong> Since \\(|f_n| \\leq g\\) a.e. and \\(f_n \\to f\\) a.e., it follows that \\(|f| \\leq g\\) a.e., so \\(f\\) is integrable.

Apply Fatou's lemma to the nonneg functions \\(h_n = 2g - |f_n - f| \\geq 0\\):

$$\\int 2g \\, d\\mu = \\int \\liminf_n h_n \\, d\\mu \\leq \\liminf_n \\int h_n \\, d\\mu = \\int 2g \\, d\\mu - \\limsup_n \\int |f_n - f| \\, d\\mu.$$

Since \\(\\int 2g \\, d\\mu < \\infty\\), we can subtract it from both sides to obtain

$$0 \\leq -\\limsup_n \\int |f_n - f| \\, d\\mu,$$

which gives \\(\\limsup_n \\int |f_n - f| \\, d\\mu \\leq 0\\). Since integrals are nonneg, \\(\\int |f_n - f| \\, d\\mu \\to 0\\).

Finally, \\(\\left| \\int f_n - \\int f \\right| \\leq \\int |f_n - f| \\to 0\\). \\(\\square\\)
</div>

<h3>3.3 The Role of the Dominator</h3>

<p>The dominating function \\(g\\) serves as a "cage" that prevents mass from escaping. Without it, the Fatou gap can be positive and limit interchange fails.</p>

<div class="example">
<strong>Example 3.2 (Domination prevents escape).</strong> Consider \\(f_n(x) = \\frac{\\sin(nx)}{1+x^2}\\) on \\(\\mathbb{R}\\). The Riemann-Lebesgue lemma tells us \\(\\int f_n \\to 0\\). But we can also see this via DCT: \\(f_n \\to 0\\) a.e. (by oscillation), and \\(|f_n| \\leq g(x) = \\frac{1}{1+x^2}\\), which is integrable (its integral is \\(\\pi\\)). The DCT gives \\(\\int f_n \\to \\int 0 = 0\\).
</div>

<div class="example">
<strong>Example 3.3 (No dominator, DCT fails).</strong> Let \\(f_n = n^2 x \\, e^{-nx}\\) on \\([0, \\infty)\\). Then \\(f_n(x) \\to 0\\) for all \\(x > 0\\). But \\(\\int_0^\\infty f_n \\, dx = n^2 \\cdot \\frac{1}{n^2} = 1\\) (by substitution \\(u = nx\\)). No single integrable \\(g\\) dominates all \\(f_n\\): the peaks grow without bound (\\(f_n\\) achieves its maximum \\(n/e\\) at \\(x = 1/n\\)). The DCT does not apply, and indeed \\(\\lim \\int f_n = 1 \\neq 0 = \\int \\lim f_n\\).
</div>

<h3>3.4 Generalized DCT</h3>

<div class="theorem">
<strong>Theorem 3.4 (Generalized DCT).</strong> Suppose \\(f_n \\to f\\) a.e. and \\(|f_n| \\leq g_n\\) a.e., where \\(g_n \\to g\\) a.e. with \\(g_n, g\\) nonneg integrable and \\(\\int g_n \\to \\int g < \\infty\\). Then \\(\\int |f_n - f| \\to 0\\).
</div>

<div class="proof">
<strong>Proof.</strong> Apply Fatou's lemma to \\(g_n + g - |f_n - f| \\geq 0\\):
$$\\int 2g \\leq \\liminf \\int (g_n + g - |f_n - f|) = \\int g + \\int g - \\limsup \\int |f_n - f| = 2\\int g - \\limsup \\int |f_n - f|.$$
Thus \\(\\limsup \\int |f_n - f| \\leq 0\\), giving convergence. \\(\\square\\)
</div>

<div class="remark">
<strong>Remark 3.5.</strong> The classical DCT is the special case \\(g_n = g\\) for all \\(n\\). The generalized version is useful in probability: if \\(X_n \\to X\\) a.s. and \\(|X_n| \\leq Y_n\\) where \\(Y_n \\to Y\\) in \\(L^1\\), we can still pass limits through expectations.
</div>
`,
            visualizations: [
                {
                    id: 'viz-dct-dominator-envelope',
                    title: 'DCT: Dominating Function Envelope',
                    description: 'The integrable dominator g (orange) acts as a ceiling. The blue sequence f_n stays trapped below g, ensuring limit interchange.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 50, originX: 60, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var nVal = { value: 1 };
                        var slider = VizEngine.createSlider(container, 'n', 1, 25, 1, 1, function(v) { nVal.value = Math.round(v); draw(); });

                        function dominator(x) {
                            if (x <= 0) return 0;
                            return 2 * Math.exp(-x * 0.5);
                        }
                        function fn(x, n) {
                            if (x <= 0) return 0;
                            return dominator(x) * Math.sin(n * x) * Math.exp(-0.1 * n * x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var n = nVal.value;
                            var steps = 400;
                            var xmax = 8;

                            // Shade dominator region
                            ctx.fillStyle = viz.colors.orange + '15';
                            ctx.beginPath();
                            var s0 = viz.toScreen(0, 0);
                            ctx.moveTo(s0[0], s0[1]);
                            for (var i = 0; i <= steps; i++) {
                                var x = i * xmax / steps;
                                var pt = viz.toScreen(x, dominator(x));
                                ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.lineTo(viz.toScreen(xmax, 0)[0], viz.toScreen(xmax, 0)[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Dominator g (orange)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * xmax / steps;
                                var pt = viz.toScreen(x, dominator(x));
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // -g (orange dashed)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * xmax / steps;
                                var pt = viz.toScreen(x, -dominator(x));
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // f_n (blue)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * xmax / steps;
                                var y = fn(x, n);
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Limit f = 0 (green dashed)
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            var p0 = viz.toScreen(0, 0);
                            var p1 = viz.toScreen(xmax, 0);
                            ctx.beginPath();
                            ctx.moveTo(p0[0], p0[1]);
                            ctx.lineTo(p1[0], p1[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('g(x) = 2e^{-x/2} (dominator)', viz.width - 120, 20, viz.colors.orange, 12, 'center');
                            viz.screenText('f_' + n + ' (blue)', viz.width - 120, 38, viz.colors.blue, 12, 'center');
                            viz.screenText('|f_n| <= g ensures no mass escape', viz.width / 2, viz.height - 10, viz.colors.white, 12, 'center');
                        }
                        draw();
                    }
                },
                {
                    id: 'viz-dct-no-dominator',
                    title: 'Failure Without Domination',
                    description: 'f_n = n^2 x e^{-nx}: pointwise limit is 0, but integral stays at 1. The peak at x = 1/n grows unboundedly, defeating any fixed dominator.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 60, originX: 60, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var nVal = { value: 2 };
                        var slider = VizEngine.createSlider(container, 'n', 1, 20, 2, 1, function(v) { nVal.value = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var n = nVal.value;
                            var steps = 400;
                            var xmax = 5;

                            // f_n(x) = n^2 x e^{-nx}
                            function fn(x) {
                                return n * n * x * Math.exp(-n * x);
                            }

                            // Peak at x = 1/n, value = n/e
                            var peakX = 1.0 / n;
                            var peakY = n / Math.E;

                            // Shade area
                            ctx.fillStyle = viz.colors.red + '22';
                            ctx.beginPath();
                            var s0 = viz.toScreen(0, 0);
                            ctx.moveTo(s0[0], s0[1]);
                            for (var i = 0; i <= steps; i++) {
                                var x = i * xmax / steps;
                                var y = fn(x);
                                var pt = viz.toScreen(x, Math.min(y, 8));
                                ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.lineTo(viz.toScreen(xmax, 0)[0], viz.toScreen(xmax, 0)[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Draw f_n
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * xmax / steps;
                                var y = fn(x);
                                var pt = viz.toScreen(x, Math.min(y, 8));
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Mark peak
                            var peakPt = viz.toScreen(peakX, Math.min(peakY, 8));
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath();
                            ctx.arc(peakPt[0], peakPt[1], 5, 0, Math.PI * 2);
                            ctx.fill();

                            viz.screenText('f_' + n + '(x) = ' + (n * n) + 'x e^{-' + n + 'x}', viz.width / 2, 20, viz.colors.red, 13, 'center');
                            viz.screenText('Peak at x=1/' + n + ' = ' + peakX.toFixed(3) + ', height = ' + n + '/e = ' + peakY.toFixed(2), viz.width / 2, 40, viz.colors.yellow, 11, 'center');
                            viz.screenText('integral f_' + n + ' = 1  (always),  limit f = 0,  integral(limit) = 0', viz.width / 2, viz.height - 10, viz.colors.orange, 11, 'center');
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ex-5-3-1',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let f_n(x) = n x (1-x^2)^n on [0,1] with Lebesgue measure. Find lim integral_0^1 f_n dx by identifying the pointwise limit and checking whether DCT applies.',
                    hint: 'For fixed x in (0,1), (1-x^2)^n -> 0 exponentially fast, so f_n(x) -> 0. Check if there is an integrable dominator.',
                    solution: 'For x in (0,1), f_n(x) = nx(1-x^2)^n -> 0 because (1-x^2)^n decays exponentially. At x=0 and x=1, f_n = 0. The pointwise limit is f = 0. For a dominator: f_n(x) = nx(1-x^2)^n. The maximum of x(1-t)^n on [0,1] (with t = x^2) can be bounded. In fact, sup_n nx(1-x^2)^n <= C/x for some C, which is not integrable. Instead, compute directly: integral_0^1 nx(1-x^2)^n dx = (n/2) integral_0^1 (1-u)^n du (substituting u = x^2) = (n/2)(1/(n+1)) = n/(2(n+1)) -> 1/2. So the limit is 1/2. Note: DCT does not apply directly (the pointwise limit is 0, but the integral converges to 1/2, so the convergence is not dominated). This shows the DCT hypothesis is not met, and direct computation is required.'
                },
                {
                    id: 'ex-5-3-2',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the Bounded Convergence Theorem as a corollary of DCT: if mu(X) < infinity, f_n -> f a.e., and |f_n| <= M for some constant M, then integral f_n -> integral f.',
                    hint: 'The constant function g = M is integrable when the total measure is finite.',
                    solution: 'Define g(x) = M for all x. Since mu(X) < infinity, integral g d mu = M mu(X) < infinity, so g is integrable. We have |f_n| <= M = g a.e. for all n, and f_n -> f a.e. By the DCT, integral f_n d mu -> integral f d mu. Note: on an infinite measure space, the constant function M is not integrable, so bounded convergence requires finite total measure.'
                },
                {
                    id: 'ex-5-3-3',
                    type: 'short-answer',
                    difficulty: 2,
                    question: 'Compute lim_{n->infty} integral_0^infty (1 + x/n)^{-n} cos(x/n) dx using the DCT.',
                    hint: 'The pointwise limit is e^{-x}. Find a single integrable dominator for all n >= 2.',
                    solution: 'For x >= 0 and n >= 2, (1+x/n)^{-n} <= (1+x/2)^{-2} (since t -> (1+x/t)^{-t} is increasing in t for fixed x > 0). Also |cos(x/n)| <= 1. So |f_n(x)| <= (1+x/2)^{-2}, which is integrable on [0,infty) (its integral is 2). The pointwise limit is e^{-x} * 1 = e^{-x}. By DCT, the limit equals integral_0^infty e^{-x} dx = 1.'
                },
                {
                    id: 'ex-5-3-4',
                    type: 'multiple-choice',
                    difficulty: 1,
                    question: 'Which of the following is the strongest conclusion of the DCT (beyond just convergence of integrals)?',
                    options: [
                        'f_n -> f uniformly',
                        'integral |f_n - f| d mu -> 0 (L^1 convergence)',
                        'f_n -> f in measure',
                        'The sequence (integral f_n) is Cauchy'
                    ],
                    correct: 1,
                    explanation: 'The DCT gives L^1 convergence: integral |f_n - f| -> 0. This is strictly stronger than just convergence of integrals (integral f_n -> integral f). L^1 convergence implies convergence in measure, so (c) also follows, but (b) is the direct and stronger statement.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Applications
        // ============================================================
        {
            id: 'ch05-sec04',
            title: 'Applications: Term-by-Term Integration and Differentiation Under the Integral',
            content: `
<div class="bridge-block section-bridge">
<p><strong>Putting the Theorems to Work.</strong> The convergence theorems are not merely theoretical achievements; they are computational workhorses. In this section we apply them to two fundamental operations: exchanging summation and integration (term-by-term integration of series), and differentiating under the integral sign (the Leibniz integral rule). Both reduce to verifying the hypotheses of the MCT or DCT.</p>
</div>

<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We establish sufficient conditions for term-by-term integration of function series, prove the Leibniz integral rule (differentiation under the integral sign) via DCT, and illustrate with classical examples from analysis and probability.</p>
</div>

<h2>4 &mdash; Applications</h2>

<h3>4.1 Term-by-Term Integration of Series</h3>

<p>Given a series \\(\\sum_{n=1}^\\infty g_n(x)\\), when can we integrate term by term?</p>

<div class="theorem">
<strong>Corollary 4.1 (Nonneg case, from MCT).</strong> If \\(g_n \\geq 0\\) are measurable, then
$$\\int \\sum_{n=1}^\\infty g_n \\, d\\mu = \\sum_{n=1}^\\infty \\int g_n \\, d\\mu.$$
No further conditions needed (both sides may be \\(+\\infty\\)).
</div>

<div class="theorem">
<strong>Corollary 4.2 (General case, from DCT).</strong> Let \\(g_n\\) be measurable and suppose \\(\\sum_{n=1}^\\infty \\int |g_n| \\, d\\mu < \\infty\\). Then \\(\\sum g_n\\) converges a.e. to an integrable function and
$$\\int \\sum_{n=1}^\\infty g_n \\, d\\mu = \\sum_{n=1}^\\infty \\int g_n \\, d\\mu.$$
</div>

<div class="proof">
<strong>Proof.</strong> By the MCT for series, \\(\\int \\sum |g_n| = \\sum \\int |g_n| < \\infty\\), so \\(\\sum |g_n| < \\infty\\) a.e. Hence \\(\\sum g_n\\) converges absolutely a.e. The partial sums \\(S_N = \\sum_{n=1}^N g_n\\) satisfy \\(|S_N| \\leq \\sum_{n=1}^\\infty |g_n|\\), which is integrable. By DCT, \\(\\int S_N \\to \\int \\sum g_n\\). But \\(\\int S_N = \\sum_{n=1}^N \\int g_n\\), so the result follows. \\(\\square\\)
</div>

<div class="example">
<strong>Example 4.3 (Power series).</strong> For \\(|t| < 1\\),
$$\\int_0^1 \\frac{1}{1 - tx} \\, dx = \\int_0^1 \\sum_{n=0}^\\infty (tx)^n \\, dx = \\sum_{n=0}^\\infty \\frac{t^n}{n+1} = -\\frac{\\ln(1-t)}{t}.$$
The interchange is justified by Corollary 4.2: \\(\\sum \\int_0^1 |t|^n x^n \\, dx = \\sum \\frac{|t|^n}{n+1} < \\infty\\) for \\(|t| < 1\\).
</div>

<h3>4.2 Differentiation Under the Integral Sign</h3>

<p>Let \\(f(x, t)\\) be defined on \\(X \\times (a,b)\\), measurable in \\(x\\) for each \\(t\\). When does \\(\\frac{d}{dt} \\int f(x,t) \\, d\\mu(x) = \\int \\frac{\\partial f}{\\partial t}(x,t) \\, d\\mu(x)\\)?</p>

<div class="theorem">
<strong>Theorem 4.4 (Leibniz Integral Rule).</strong> Let \\(f : X \\times (a,b) \\to \\mathbb{R}\\) satisfy:
<ol>
<li>For each \\(t \\in (a,b)\\), \\(x \\mapsto f(x,t)\\) is integrable.</li>
<li>The partial derivative \\(\\frac{\\partial f}{\\partial t}(x,t)\\) exists for all \\(x \\in X\\) and all \\(t \\in (a,b)\\).</li>
<li>There exists an integrable function \\(g(x)\\) such that \\(\\left|\\frac{\\partial f}{\\partial t}(x,t)\\right| \\leq g(x)\\) for all \\(x, t\\).</li>
</ol>
Then \\(F(t) = \\int_X f(x,t) \\, d\\mu(x)\\) is differentiable on \\((a,b)\\) and
$$F'(t) = \\int_X \\frac{\\partial f}{\\partial t}(x,t) \\, d\\mu(x).$$
</div>

<div class="proof">
<strong>Proof.</strong> Fix \\(t_0 \\in (a,b)\\) and let \\(t_n \\to t_0\\) with \\(t_n \\neq t_0\\). Define
$$h_n(x) = \\frac{f(x, t_n) - f(x, t_0)}{t_n - t_0}.$$
Then \\(h_n(x) \\to \\frac{\\partial f}{\\partial t}(x, t_0)\\) for each \\(x\\). By the mean value theorem, for each \\(x\\) there exists \\(s_n\\) between \\(t_0\\) and \\(t_n\\) with \\(h_n(x) = \\frac{\\partial f}{\\partial t}(x, s_n)\\), so \\(|h_n(x)| \\leq g(x)\\). By DCT,
$$F'(t_0) = \\lim_n \\frac{F(t_n) - F(t_0)}{t_n - t_0} = \\lim_n \\int h_n \\, d\\mu = \\int \\frac{\\partial f}{\\partial t}(x, t_0) \\, d\\mu. \\quad \\square$$
</div>

<div class="example">
<strong>Example 4.5 (Laplace transform derivative).</strong> Let \\(F(s) = \\int_0^\\infty e^{-sx} h(x) \\, dx\\) for \\(s > 0\\), where \\(h\\) is measurable with \\(|h(x)| \\leq Ce^{\\alpha x}\\) for some \\(\\alpha > 0\\). For \\(s > \\alpha\\), \\(\\frac{\\partial}{\\partial s} e^{-sx} h(x) = -x e^{-sx} h(x)\\) and \\(|{-x e^{-sx} h(x)}| \\leq Cx e^{-(s-\\alpha)x}\\), which is integrable on \\([0,\\infty)\\) for \\(s > \\alpha\\). By Theorem 4.4,
$$F'(s) = -\\int_0^\\infty x e^{-sx} h(x) \\, dx.$$
Iterating: \\(F^{(n)}(s) = (-1)^n \\int_0^\\infty x^n e^{-sx} h(x) \\, dx\\), so the Laplace transform is infinitely differentiable on \\((\\alpha, \\infty)\\).
</div>

<h3>4.3 Continuity of Parameter Integrals</h3>

<div class="theorem">
<strong>Corollary 4.6.</strong> If \\(f(x,t)\\) is measurable in \\(x\\) for each \\(t\\), continuous in \\(t\\) for a.e. \\(x\\), and \\(|f(x,t)| \\leq g(x)\\) for all \\(t\\) with \\(g\\) integrable, then \\(F(t) = \\int f(x,t) \\, d\\mu(x)\\) is continuous.
</div>

<div class="proof">
<strong>Proof.</strong> If \\(t_n \\to t_0\\), then \\(f(x, t_n) \\to f(x, t_0)\\) a.e. by continuity in \\(t\\), and \\(|f(x, t_n)| \\leq g(x)\\). By DCT, \\(F(t_n) \\to F(t_0)\\). \\(\\square\\)
</div>

<div class="example">
<strong>Example 4.7 (Moment generating function).</strong> If \\(X\\) is a random variable with \\(E[e^{t_0 |X|}] < \\infty\\) for some \\(t_0 > 0\\), the MGF \\(M(t) = E[e^{tX}]\\) is infinitely differentiable on \\((-t_0, t_0)\\) by repeated application of Theorem 4.4, and \\(M^{(n)}(0) = E[X^n]\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-term-by-term-integration',
                    title: 'Term-by-Term Integration of a Series',
                    description: 'Partial sums S_N(x) = sum_{n=0}^{N} t^n x^n converge to 1/(1-tx). Their integrals converge to -ln(1-t)/t.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 80, originX: 60, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var tVal = { value: 0.5 };
                        var NVal = { value: 3 };
                        VizEngine.createSlider(container, 't', 0.05, 0.95, 0.5, 0.05, function(v) { tVal.value = v; draw(); });
                        VizEngine.createSlider(container, 'N (terms)', 1, 20, 3, 1, function(v) { NVal.value = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var t = tVal.value;
                            var N = NVal.value;
                            var steps = 300;

                            // True function 1/(1-tx)
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * 1.0 / steps;
                                var y = 1.0 / (1 - t * x);
                                var pt = viz.toScreen(x, Math.min(y, 5));
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Partial sum S_N
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * 1.0 / steps;
                                var s = 0;
                                var power = 1;
                                for (var n = 0; n <= N; n++) {
                                    s += power;
                                    power *= t * x;
                                }
                                var pt = viz.toScreen(x, Math.min(s, 5));
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Compute integrals
                            var exactInt = -Math.log(1 - t) / t;
                            var partialInt = 0;
                            for (var n = 0; n <= N; n++) {
                                partialInt += Math.pow(t, n) / (n + 1);
                            }

                            viz.screenText('1/(1-tx) (exact)', viz.width - 100, 20, viz.colors.green, 12, 'center');
                            viz.screenText('S_' + N + '(x) (partial sum)', viz.width - 100, 38, viz.colors.blue, 12, 'center');
                            viz.screenText('integral S_' + N + ' = ' + partialInt.toFixed(4) + '   exact = ' + exactInt.toFixed(4), viz.width / 2, viz.height - 10, viz.colors.orange, 12, 'center');
                        }
                        draw();
                    }
                },
                {
                    id: 'viz-diff-under-integral',
                    title: 'Differentiation Under the Integral Sign',
                    description: 'F(s) = integral_0^5 e^{-sx} dx = (1-e^{-5s})/s. Dragging s shows both F(s) and its derivative F\'(s) = -integral x e^{-sx} dx.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 50, originX: 60, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var sVal = { value: 1.0 };
                        VizEngine.createSlider(container, 's', 0.1, 5.0, 1.0, 0.1, function(v) { sVal.value = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var s = sVal.value;
                            var steps = 300;
                            var smax = 5;

                            // Draw F(s) = (1 - e^{-5s})/s over s range
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 1; i <= steps; i++) {
                                var sv = i * smax / steps;
                                var y = (1 - Math.exp(-5 * sv)) / sv;
                                var pt = viz.toScreen(sv, y);
                                if (i === 1) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Draw F'(s) = -(1/s)(5e^{-5s} + (e^{-5s}-1)/s)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 1; i <= steps; i++) {
                                var sv = i * smax / steps;
                                var fp = -(5 * Math.exp(-5 * sv) / sv) + (1 - Math.exp(-5 * sv)) / (sv * sv);
                                fp = -fp;
                                var y = -((1 - Math.exp(-5 * sv)) / (sv * sv) - 5 * Math.exp(-5 * sv) / sv);
                                var pt = viz.toScreen(sv, Math.max(Math.min(y, 5), -5));
                                if (i === 1) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Mark current s
                            var Fs = (1 - Math.exp(-5 * s)) / s;
                            var Fps = -((1 - Math.exp(-5 * s)) / (s * s) - 5 * Math.exp(-5 * s) / s);
                            viz.drawPoint(s, Fs, viz.colors.blue, 'F(s)=' + Fs.toFixed(3), 5);
                            viz.drawPoint(s, Fps, viz.colors.orange, "F'(s)=" + Fps.toFixed(3), 5);

                            // Tangent line at current s
                            ctx.strokeStyle = viz.colors.teal + '66';
                            ctx.lineWidth = 1;
                            var dx = 0.8;
                            viz.drawSegment(s - dx, Fs - Fps * dx, s + dx, Fs + Fps * dx, viz.colors.teal + '66', 1, true);

                            viz.screenText('F(s) = integral e^{-sx} dx  (blue)', viz.width / 2, 15, viz.colors.blue, 12, 'center');
                            viz.screenText("F'(s) = -integral x e^{-sx} dx  (orange)", viz.width / 2, 33, viz.colors.orange, 12, 'center');
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ex-5-4-1',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Use term-by-term integration to evaluate integral_0^1 (-ln x)^n dx for positive integer n.',
                    hint: 'Substitute u = -ln x (so x = e^{-u}, dx = -e^{-u} du), or use integration by parts and induction. The answer is n!.',
                    solution: 'Substitution u = -ln x: integral_0^1 (-ln x)^n dx = integral_0^infty u^n e^{-u} du = Gamma(n+1) = n!. Alternatively, expand e^{-u} = sum_{k=0}^infty (-u)^k/k! and use MCT, but the substitution is more direct. This identity is used in the theory of the Gamma function.'
                },
                {
                    id: 'ex-5-4-2',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Use differentiation under the integral sign to show that integral_0^infty (e^{-ax} - e^{-bx})/x dx = ln(b/a) for 0 < a < b.',
                    hint: 'Write (e^{-ax} - e^{-bx})/x = integral_a^b e^{-tx} dt and interchange the order of integration using Fubini/Tonelli.',
                    solution: 'Write (e^{-ax} - e^{-bx})/x = integral_a^b e^{-tx} dt (since integral_a^b e^{-tx} dt = [-e^{-tx}/x]_a^b = (e^{-ax} - e^{-bx})/x). Then integral_0^infty (e^{-ax}-e^{-bx})/x dx = integral_0^infty integral_a^b e^{-tx} dt dx. The integrand e^{-tx} >= 0, so by Tonelli we can swap: = integral_a^b integral_0^infty e^{-tx} dx dt = integral_a^b 1/t dt = ln(b/a). Alternatively: let F(a) = integral_0^infty e^{-ax}/x dx (divergent), but G(a) = integral_0^infty (e^{-ax} - e^{-bx})/x dx has G\'(a) = -integral_0^infty e^{-ax} dx = -1/a by differentiation under the integral (the dominator is e^{-a_0 x} for a >= a_0 > 0). Integrating G\'(a) = -1/a from a to b gives G(a) = ln(b/a).'
                },
                {
                    id: 'ex-5-4-3',
                    type: 'short-answer',
                    difficulty: 2,
                    question: 'Let F(t) = integral_0^infty e^{-x^2} cos(tx) dx. Use differentiation under the integral sign to show F satisfies F\'(t) = -t F(t)/2, and hence F(t) = (sqrt(pi)/2) e^{-t^2/4}.',
                    hint: 'Differentiate under the integral: F\'(t) = -integral x sin(tx) e^{-x^2} dx. Then integrate by parts in x.',
                    solution: 'F\'(t) = integral_0^infty (-x sin(tx)) e^{-x^2} dx (justified by DCT since |x sin(tx) e^{-x^2}| <= x e^{-x^2}, integrable). Integrate by parts with u = sin(tx), dv = -x e^{-x^2} dx = d(e^{-x^2}/2): F\'(t) = [sin(tx) e^{-x^2}/2]_0^infty - integral_0^infty (t cos(tx)/2) e^{-x^2} dx = 0 - (t/2) F(t). So F\'(t) = -(t/2) F(t), giving F(t) = F(0) e^{-t^2/4}. Since F(0) = integral_0^infty e^{-x^2} dx = sqrt(pi)/2, we get F(t) = (sqrt(pi)/2) e^{-t^2/4}.'
                },
                {
                    id: 'ex-5-4-4',
                    type: 'multiple-choice',
                    difficulty: 1,
                    question: 'To justify exchanging a sum and integral for a series of functions that may change sign, which theorem is most appropriate?',
                    options: [
                        'MCT (since sums are limits of partial sums)',
                        'Fatou\'s lemma',
                        'DCT with dominator sum |g_n| < infinity',
                        'None; the exchange always holds'
                    ],
                    correct: 2,
                    explanation: 'For sign-changing series, the MCT does not apply directly (it requires nonnegativity). The correct approach is to use the DCT: if sum integral |g_n| < infinity, then sum |g_n| is integrable and serves as a dominator for the partial sums, justifying the interchange.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Scheffe's Lemma and Convergence in L1
        // ============================================================
        {
            id: 'ch05-sec05',
            title: "Scheffe's Lemma and Convergence in L^1",
            content: `
<div class="bridge-block section-bridge">
<p><strong>From Pointwise to Norm Convergence.</strong> The DCT shows that dominated pointwise convergence implies \\(L^1\\) convergence. But what if we lack domination? Scheffe's lemma provides a remarkable alternative: for <em>densities</em> (nonneg functions with fixed integral), pointwise convergence alone implies \\(L^1\\) convergence, with no domination hypothesis. This result is central to mathematical statistics and probability theory.</p>
</div>

<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We prove Scheffe's lemma, connect it to convergence in total variation for probability measures, and discuss the relationships among different modes of convergence (pointwise a.e., in measure, in \\(L^1\\), in \\(L^p\\)).</p>
</div>

<h2>5 &mdash; Scheffe's Lemma and \\(L^1\\) Convergence</h2>

<h3>5.1 Statement and Proof</h3>

<div class="theorem">
<strong>Theorem 5.1 (Scheffe's Lemma).</strong> Let \\(f_n, f \\geq 0\\) be integrable functions on \\((X, \\mathcal{A}, \\mu)\\) with \\(f_n \\to f\\) a.e. and \\(\\int f_n \\, d\\mu \\to \\int f \\, d\\mu < \\infty\\). Then
$$\\int |f_n - f| \\, d\\mu \\to 0.$$
That is, \\(f_n \\to f\\) in \\(L^1(\\mu)\\).
</div>

<div class="proof">
<strong>Proof.</strong> Write \\(|f_n - f| = (f_n - f)^+ + (f_n - f)^- = 2(f_n - f)^+ - (f_n - f)\\), where \\((\\cdot)^+\\) denotes the positive part. Thus

$$\\int |f_n - f| = 2\\int (f_n - f)^+ - \\left(\\int f_n - \\int f\\right).$$

By hypothesis, the second term converges to 0. For the first term, note that \\(0 \\leq (f_n - f)^+ \\leq f_n\\), but more usefully, \\((f_n - f)^+ \\leq |f_n - f| \\leq f_n + f\\), and \\((f_n - f)^+(x) \\to 0\\) a.e. (since \\(f_n \\to f\\)). Now apply Fatou's lemma to \\(f_n - (f_n - f)^+ \\geq 0\\) (this is \\(f_n \\wedge f \\geq 0\\)):

$$\\int f \\leq \\liminf \\int (f_n - (f_n - f)^+) = \\lim \\int f_n - \\limsup \\int (f_n - f)^+.$$

Since \\(\\lim \\int f_n = \\int f\\), we get \\(\\limsup \\int (f_n - f)^+ \\leq 0\\), hence \\(\\int (f_n - f)^+ \\to 0\\). Therefore \\(\\int |f_n - f| \\to 0\\). \\(\\square\\)
</div>

<div class="remark">
<strong>Remark 5.2.</strong> The hypotheses of Scheffe's lemma are: (i) \\(f_n \\geq 0\\), (ii) \\(f_n \\to f\\) a.e., (iii) \\(\\int f_n \\to \\int f\\). Notably, no domination is required. The condition \\(\\int f_n \\to \\int f\\) replaces domination; it says the "total mass" is preserved in the limit.
</div>

<h3>5.2 Application to Probability: Total Variation Convergence</h3>

<p>In probability, if \\(P_n\\) and \\(P\\) are probability measures on \\((X, \\mathcal{A})\\) absolutely continuous with respect to a common \\(\\sigma\\)-finite measure \\(\\mu\\), with densities \\(p_n\\) and \\(p\\), then the <strong>total variation distance</strong> is</p>

$$d_{TV}(P_n, P) = \\sup_{A \\in \\mathcal{A}} |P_n(A) - P(A)| = \\frac{1}{2} \\int |p_n - p| \\, d\\mu.$$

<div class="theorem">
<strong>Corollary 5.3.</strong> If \\(p_n \\to p\\) a.e. (pointwise convergence of densities), then \\(d_{TV}(P_n, P) \\to 0\\).
</div>

<div class="proof">
<strong>Proof.</strong> Since \\(p_n \\geq 0\\), \\(p \\geq 0\\), and \\(\\int p_n \\, d\\mu = 1 = \\int p \\, d\\mu\\), Scheffe's lemma gives \\(\\int |p_n - p| \\, d\\mu \\to 0\\). \\(\\square\\)
</div>

<div class="example">
<strong>Example 5.4 (Normal approximation).</strong> Let \\(p_n\\) be the density of \\(\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i\\) (suitably standardized) and \\(p = \\varphi\\) the standard normal density. If a local CLT holds (\\(p_n(x) \\to \\varphi(x)\\) for all \\(x\\)), Scheffe's lemma upgrades this to \\(\\int |p_n - \\varphi| \\to 0\\), giving convergence in total variation. This is strictly stronger than convergence in distribution.
</div>

<h3>5.3 Hierarchy of Convergence Modes</h3>

<p>We collect the relationships among convergence modes. Let \\(f_n, f \\in L^p(\\mu)\\).</p>

<div class="theorem">
<strong>Summary 5.5 (Convergence Implications).</strong>
<ul>
<li>\\(L^p\\) convergence \\(\\Rightarrow\\) \\(L^q\\) convergence for \\(q \\leq p\\) (on finite measure spaces).</li>
<li>\\(L^1\\) convergence \\(\\Rightarrow\\) convergence in measure.</li>
<li>Convergence a.e. \\(\\not\\Rightarrow\\) convergence in measure (in general), but on finite measure spaces, a.e. convergence \\(\\Rightarrow\\) convergence in measure (Egorov's theorem).</li>
<li>Convergence in measure \\(\\not\\Rightarrow\\) convergence a.e., but there is a subsequence that converges a.e.</li>
<li>Convergence a.e. + domination \\(\\Rightarrow\\) \\(L^1\\) convergence (DCT).</li>
<li>Convergence a.e. + integrals converge + nonnegativity \\(\\Rightarrow\\) \\(L^1\\) convergence (Scheffe).</li>
</ul>
</div>

<div class="remark">
<strong>Remark 5.6.</strong> One can also state Scheffe's lemma for convergence in measure: if \\(f_n \\geq 0\\), \\(f_n \\to f\\) in measure, and \\(\\int f_n \\to \\int f\\), then \\(\\int |f_n - f| \\to 0\\). The proof extracts an a.e.-convergent subsequence from every subsequence, applies the a.e. version, and concludes by the subsequence principle.
</div>
`,
            visualizations: [
                {
                    id: 'viz-scheffe-densities',
                    title: "Scheffe's Lemma: Density Convergence",
                    description: 'Densities p_n (blue) converge pointwise to p (green). Since both integrate to 1, the L^1 distance (shaded red) vanishes.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 50, originX: 100, originY: container.clientHeight ? container.clientHeight * 0.65 - 20 : 260 });
                        var nVal = { value: 2 };
                        VizEngine.createSlider(container, 'n', 1, 30, 2, 1, function(v) { nVal.value = Math.round(v); draw(); });

                        // Limit: standard normal density
                        function phi(x) {
                            return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
                        }
                        // Approximation: t-distribution with n df (roughly)
                        function pn(x, n) {
                            var g1 = 1; // simplified: using (1 + x^2/n)^{-(n+1)/2} shape
                            var val = Math.pow(1 + x * x / n, -(n + 1) / 2);
                            // Normalize approximately
                            var norm = Math.sqrt(n * Math.PI) * gammaRatio(n);
                            return val / norm;
                        }
                        function gammaRatio(n) {
                            // Gamma((n+1)/2) / Gamma(n/2) approx for normalization
                            // Use Stirling-like approx: just normalize numerically
                            var sum = 0;
                            var steps = 500;
                            var dx = 12.0 / steps;
                            for (var i = 0; i < steps; i++) {
                                var x = -6 + (i + 0.5) * dx;
                                sum += Math.pow(1 + x * x / n, -(n + 1) / 2) * dx;
                            }
                            return sum / Math.sqrt(n * Math.PI);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var n = nVal.value;
                            var steps = 400;
                            var xmin = -5, xmax = 5;

                            // Compute normalization for p_n
                            var normSum = 0;
                            var dx = (xmax - xmin) / 500;
                            for (var i = 0; i < 500; i++) {
                                var x = xmin + (i + 0.5) * dx;
                                normSum += Math.pow(1 + x * x / n, -(n + 1) / 2) * dx;
                            }

                            function pnNorm(x) {
                                return Math.pow(1 + x * x / n, -(n + 1) / 2) / normSum;
                            }

                            // Shade |p_n - p| region
                            for (var i = 0; i < steps; i++) {
                                var x = xmin + i * (xmax - xmin) / steps;
                                var x2 = xmin + (i + 1) * (xmax - xmin) / steps;
                                var yPn = pnNorm(x);
                                var yP = phi(x);
                                var top = Math.max(yPn, yP);
                                var bot = Math.min(yPn, yP);
                                if (top - bot > 0.001) {
                                    var p1 = viz.toScreen(x, bot);
                                    var p2 = viz.toScreen(x2, top);
                                    ctx.fillStyle = viz.colors.red + '33';
                                    ctx.fillRect(p1[0], p2[1], Math.max(1, p2[0] - p1[0]), p1[1] - p2[1]);
                                }
                            }

                            // Draw p (green, dashed)
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xmin + i * (xmax - xmin) / steps;
                                var y = phi(x);
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw p_n (blue)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xmin + i * (xmax - xmin) / steps;
                                var y = pnNorm(x);
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Compute L1 distance
                            var l1 = 0;
                            for (var i = 0; i < 500; i++) {
                                var x = xmin + (i + 0.5) * dx;
                                l1 += Math.abs(pnNorm(x) - phi(x)) * dx;
                            }

                            viz.screenText('p (standard normal)', viz.width - 100, 20, viz.colors.green, 12, 'center');
                            viz.screenText('p_' + n + ' (t-dist, ' + n + ' df)', viz.width - 100, 38, viz.colors.blue, 12, 'center');
                            viz.screenText('L^1 distance = ' + l1.toFixed(4), viz.width / 2, viz.height - 25, viz.colors.red, 13, 'center');
                            viz.screenText('Both integrate to 1, so Scheffe applies', viz.width / 2, viz.height - 8, viz.colors.white, 11, 'center');
                        }
                        draw();
                    }
                },
                {
                    id: 'viz-convergence-hierarchy',
                    title: 'Hierarchy of Convergence Modes',
                    description: 'An interactive diagram showing implications among a.e., L^1, in measure, and in distribution convergence.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = viz.width;
                        var H = viz.height;

                        function drawBox(x, y, w, h, label, color) {
                            ctx.fillStyle = color + '22';
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.roundRect(x - w / 2, y - h / 2, w, h, 8);
                            ctx.fill();
                            ctx.stroke();
                            ctx.fillStyle = color;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            var lines = label.split('\n');
                            for (var i = 0; i < lines.length; i++) {
                                ctx.fillText(lines[i], x, y + (i - (lines.length - 1) / 2) * 15);
                            }
                        }

                        function drawArrow(x1, y1, x2, y2, color, label, dashed) {
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2;
                            if (dashed) ctx.setLineDash([5, 3]);
                            var dx = x2 - x1, dy = y2 - y1;
                            var len = Math.sqrt(dx * dx + dy * dy);
                            var ux = dx / len, uy = dy / len;
                            ctx.beginPath();
                            ctx.moveTo(x1, y1);
                            ctx.lineTo(x2 - ux * 8, y2 - uy * 8);
                            ctx.stroke();
                            if (dashed) ctx.setLineDash([]);
                            // arrowhead
                            ctx.fillStyle = color;
                            ctx.beginPath();
                            var angle = Math.atan2(dy, dx);
                            ctx.moveTo(x2, y2);
                            ctx.lineTo(x2 - 10 * Math.cos(angle - 0.3), y2 - 10 * Math.sin(angle - 0.3));
                            ctx.lineTo(x2 - 10 * Math.cos(angle + 0.3), y2 - 10 * Math.sin(angle + 0.3));
                            ctx.closePath();
                            ctx.fill();
                            if (label) {
                                var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
                                ctx.fillStyle = '#aaa';
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(label, mx + uy * 12, my - ux * 12);
                            }
                        }

                        // Background
                        ctx.fillStyle = '#0c0c20';
                        ctx.fillRect(0, 0, W, H);

                        var cx = W / 2;
                        // Positions
                        var aeX = cx - 120, aeY = 50;
                        var l1X = cx + 120, l1Y = 50;
                        var measX = cx, measY = 140;
                        var distX = cx, distY = 230;
                        var lpX = cx + 120, lpY = 140;

                        drawBox(aeX, aeY, 130, 36, 'a.e. convergence', '#58a6ff');
                        drawBox(l1X, l1Y, 130, 36, 'L^1 convergence', '#3fb950');
                        drawBox(measX, measY, 140, 36, 'In measure', '#f0883e');
                        drawBox(distX, distY, 150, 36, 'In distribution', '#bc8cff');
                        drawBox(lpX, lpY, 110, 36, 'L^p (p>1)', '#f778ba');

                        // Arrows
                        drawArrow(aeX + 65, aeY + 18, measX - 50, measY - 18, '#58a6ff', 'finite meas', false);
                        drawArrow(l1X - 65, l1Y + 18, measX + 50, measY - 18, '#3fb950', '', false);
                        drawArrow(measX, measY + 18, distX, distY - 18, '#f0883e', '', false);
                        drawArrow(lpX - 55, lpY - 8, l1X - 10, l1Y + 18, '#f778ba', 'finite meas', false);
                        drawArrow(aeX + 65, aeY, l1X - 65, l1Y, '#d29922', '+DCT or Scheffe', true);

                        // "not" arrows (crossed)
                        ctx.fillStyle = '#f85149';
                        ctx.font = '10px -apple-system,sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText('subsequence', measX - 82, measY - 38);
                        drawArrow(measX - 50, measY - 18, aeX + 50, aeY + 18, '#f8514966', '', true);

                        ctx.fillStyle = '#888';
                        ctx.font = '11px -apple-system,sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText('Solid = always holds. Dashed = needs extra conditions.', cx, H - 15);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ex-5-5-1',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the following strengthening of Scheffe: if f_n, f >= 0, f_n -> f in measure, and integral f_n -> integral f < infinity, then integral |f_n - f| -> 0.',
                    hint: 'Use the subsequence principle: from every subsequence, extract a further subsequence converging a.e., apply the a.e. version of Scheffe, and conclude by the "subsequence of subsequence" characterization of convergence.',
                    solution: 'Let (f_{n_k}) be any subsequence. Since f_{n_k} -> f in measure, there exists a further subsequence f_{n_{k_j}} -> f a.e. Since integral f_{n_{k_j}} -> integral f (as a subsequence of a convergent sequence), the a.e. version of Scheffe gives integral |f_{n_{k_j}} - f| -> 0. Thus from every subsequence we can extract a sub-subsequence along which integral |f_n - f| -> 0. By the subsequence principle, the full sequence converges: integral |f_n - f| -> 0.'
                },
                {
                    id: 'ex-5-5-2',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Show that Scheffe\'s lemma fails without the hypothesis integral f_n -> integral f. Construct a counterexample with f_n >= 0, f_n -> f a.e., but integral |f_n - f| does not converge to 0.',
                    hint: 'Let f_n = f + g_n where g_n has mass escaping to infinity.',
                    solution: 'Let f = 0 and f_n = 1_{[n,n+1]} on (R, B, lambda). Then f_n >= 0, f_n -> 0 = f pointwise, but integral f_n = 1 for all n while integral f = 0, so integral f_n does not converge to integral f. Also integral |f_n - f| = 1 for all n, so L^1 convergence fails. The missing hypothesis is integral f_n -> integral f.'
                },
                {
                    id: 'ex-5-5-3',
                    type: 'short-answer',
                    difficulty: 2,
                    question: 'Let P_n be the distribution with density p_n(x) = (n/pi) / (1 + n^2 x^2) (a Cauchy density scaled by n). As n -> infinity, p_n(x) -> 0 for all x != 0. Does P_n converge in total variation to the point mass at 0?',
                    hint: 'The point mass at 0 has no density with respect to Lebesgue measure. Scheffe requires densities with respect to the same base measure.',
                    solution: 'No. The point mass delta_0 is singular with respect to Lebesgue measure and has no Lebesgue density. We cannot directly apply Scheffe. In fact, d_TV(P_n, delta_0) = 1 for all n: for the set A = {0}, P_n({0}) = 0 while delta_0({0}) = 1. However, P_n converges to delta_0 in distribution (weakly). This shows that convergence in distribution does NOT imply convergence in total variation.'
                },
                {
                    id: 'ex-5-5-4',
                    type: 'multiple-choice',
                    difficulty: 1,
                    question: 'Which of the following is NOT required for Scheffe\'s lemma?',
                    options: [
                        'f_n >= 0',
                        'f_n -> f a.e.',
                        'integral f_n -> integral f',
                        'There exists g with |f_n| <= g and integral g < infinity'
                    ],
                    correct: 3,
                    explanation: 'Scheffe\'s lemma requires nonnegativity, a.e. convergence, and convergence of integrals. A dominating function is the hypothesis of the DCT, not Scheffe. The beauty of Scheffe is that it avoids domination entirely, replacing it with convergence of integrals.'
                }
            ]
        }
    ]
});
