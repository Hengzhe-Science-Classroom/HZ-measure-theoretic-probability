window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Lp Spaces: Completeness, Duality & Interpolation',
    subtitle: 'From norms and inequalities through completeness and duality to interpolation of operators.',
    sections: [
        // ============================================================
        // SECTION 1: Lp Norms and Holder/Minkowski Inequalities
        // ============================================================
        {
            id: 'ch09-sec01',
            title: 'Lp Norms and the Inequalities of Holder and Minkowski',
            content: `
<div class="env-block intuition">
    <div class="env-title">From Finite to Infinite Dimensions</div>
    <div class="env-body">
        <p>The \\(L^p\\) spaces generalize the idea of measuring the "size" of a function by integrating a power of its absolute value. For \\(p = 2\\) we recover the familiar root-mean-square; for \\(p = 1\\), the integral of absolute value; and as \\(p \\to \\infty\\), the essential supremum. The fundamental analytic tools that make \\(L^p\\) into a normed space are two classical inequalities: Holder's inequality (which controls products) and Minkowski's inequality (which establishes the triangle inequality for the \\(L^p\\) norm).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define the \\(L^p\\) norm, prove Young's inequality, derive Holder's and Minkowski's inequalities, and establish that \\(L^p\\) is a normed vector space for \\(1 \\le p \\le \\infty\\).</p>

<h2>The Lp Norm</h2>

<div class="env-block definition">
    <div class="env-title">Definition 9.1 (Lp Space)</div>
    <div class="env-body">
        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a measure space and \\(1 \\le p < \\infty\\). The space \\(L^p(\\mu)\\) consists of all (equivalence classes of) measurable functions \\(f: X \\to \\mathbb{R}\\) (or \\(\\mathbb{C}\\)) such that</p>
        \\[\\|f\\|_p := \\left(\\int_X |f|^p \\, d\\mu\\right)^{1/p} < \\infty.\\]
        <p>For \\(p = \\infty\\), we set \\(\\|f\\|_\\infty := \\inf\\{M \\ge 0 : |f(x)| \\le M \\text{ a.e.}\\}\\), the <strong>essential supremum</strong> of \\(|f|\\).</p>
        <p>Two functions are identified if they agree \\(\\mu\\)-almost everywhere.</p>
    </div>
</div>

<p>That \\(\\|\\cdot\\|_p\\) satisfies homogeneity \\(\\|\\alpha f\\|_p = |\\alpha| \\|f\\|_p\\) and positive definiteness \\(\\|f\\|_p = 0 \\Leftrightarrow f = 0\\) a.e. is straightforward. The triangle inequality is the content of Minkowski's inequality, which we derive from Holder's inequality. Both rest on a convexity lemma.</p>

<h3>Young's Inequality</h3>

<div class="env-block lemma">
    <div class="env-title">Lemma 9.2 (Young's Inequality for Products)</div>
    <div class="env-body">
        <p>Let \\(1 < p < \\infty\\) and \\(q\\) be the conjugate exponent, i.e., \\(\\frac{1}{p} + \\frac{1}{q} = 1\\). For all \\(a, b \\ge 0\\),</p>
        \\[ab \\le \\frac{a^p}{p} + \\frac{b^q}{q}.\\]
        <p>Equality holds if and only if \\(a^p = b^q\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The function \\(t \\mapsto e^t\\) is convex, so for \\(\\lambda = 1/p\\) and \\(1 - \\lambda = 1/q\\),</p>
        \\[e^{\\lambda s + (1-\\lambda) t} \\le \\lambda e^s + (1-\\lambda) e^t.\\]
        <p>Setting \\(s = p \\ln a\\), \\(t = q \\ln b\\) (for \\(a, b > 0\\)) gives \\(ab = e^{\\ln a + \\ln b} \\le \\frac{a^p}{p} + \\frac{b^q}{q}\\). The case \\(a = 0\\) or \\(b = 0\\) is immediate. \\(\\blacksquare\\)</p>
    </div>
</div>

<h3>Holder's Inequality</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.3 (Holder's Inequality)</div>
    <div class="env-body">
        <p>Let \\(1 \\le p \\le \\infty\\) with conjugate exponent \\(q\\) (\\(\\frac{1}{p} + \\frac{1}{q} = 1\\)). If \\(f \\in L^p(\\mu)\\) and \\(g \\in L^q(\\mu)\\), then \\(fg \\in L^1(\\mu)\\) and</p>
        \\[\\|fg\\|_1 = \\int_X |fg| \\, d\\mu \\le \\|f\\|_p \\|g\\|_q.\\]
        <p>Equality holds if and only if \\(|f|^p\\) and \\(|g|^q\\) are proportional a.e. (when \\(1 < p < \\infty\\)).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The cases \\(p = 1, q = \\infty\\) and \\(p = \\infty, q = 1\\) are immediate: \\(\\int |fg| \\le \\|g\\|_\\infty \\int |f|\\).</p>
        <p>For \\(1 < p < \\infty\\): if \\(\\|f\\|_p = 0\\) or \\(\\|g\\|_q = 0\\), the result is trivial. Otherwise, normalize: set \\(\\tilde{f} = f/\\|f\\|_p\\), \\(\\tilde{g} = g/\\|g\\|_q\\). Apply Young's inequality pointwise:</p>
        \\[|\\tilde{f}(x)\\tilde{g}(x)| \\le \\frac{|\\tilde{f}(x)|^p}{p} + \\frac{|\\tilde{g}(x)|^q}{q}.\\]
        <p>Integrating: \\(\\int |\\tilde{f}\\tilde{g}| \\, d\\mu \\le \\frac{1}{p} + \\frac{1}{q} = 1\\), which gives \\(\\int |fg| \\, d\\mu \\le \\|f\\|_p \\|g\\|_q\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h3>Minkowski's Inequality</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.4 (Minkowski's Inequality)</div>
    <div class="env-body">
        <p>For \\(1 \\le p \\le \\infty\\) and \\(f, g \\in L^p(\\mu)\\),</p>
        \\[\\|f + g\\|_p \\le \\|f\\|_p + \\|g\\|_p.\\]
        <p>Thus \\(\\|\\cdot\\|_p\\) is a norm on \\(L^p(\\mu)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For \\(p = 1\\) and \\(p = \\infty\\), the inequality follows from \\(|f + g| \\le |f| + |g|\\) and properties of essential suprema.</p>
        <p>For \\(1 < p < \\infty\\):</p>
        \\[\\|f+g\\|_p^p = \\int |f+g|^p \\le \\int |f+g|^{p-1}|f| + \\int |f+g|^{p-1}|g|.\\]
        <p>Since \\((p-1)q = p\\), the function \\(|f+g|^{p-1} \\in L^q\\). Applying Holder's inequality to each term:</p>
        \\[\\|f+g\\|_p^p \\le \\|f+g\\|_p^{p-1}(\\|f\\|_p + \\|g\\|_p).\\]
        <p>Dividing both sides by \\(\\|f+g\\|_p^{p-1}\\) (if nonzero) yields the result. \\(\\blacksquare\\)</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Conjugate Exponents</div>
    <div class="env-body">
        <p>Throughout this chapter, \\(p\\) and \\(q\\) always denote <strong>conjugate exponents</strong>: \\(\\frac{1}{p} + \\frac{1}{q} = 1\\). Key pairs: \\((1, \\infty)\\), \\((2, 2)\\), \\((3, 3/2)\\), \\((4, 4/3)\\). The self-dual case \\(p = q = 2\\) is where Holder reduces to Cauchy-Schwarz.</p>
    </div>
</div>

<h3>The Lp Unit Ball</h3>

<p>The shape of the unit ball \\(\\{x \\in \\mathbb{R}^2 : \\|x\\|_p \\le 1\\}\\) varies dramatically with \\(p\\). For \\(p = 1\\) it is a diamond, for \\(p = 2\\) the Euclidean disk, and as \\(p \\to \\infty\\) it approaches a square. The convexity of the unit ball for \\(p \\ge 1\\) is a geometric reflection of Minkowski's inequality.</p>

<div class="viz-placeholder" data-viz="viz-lp-unit-balls"></div>

<div class="viz-placeholder" data-viz="viz-holder-geometric"></div>`,
            visualizations: [
                {
                    id: 'viz-lp-unit-balls',
                    title: 'Lp Unit Balls in R2',
                    description: 'Use the slider to vary p from 0.5 to 20 and observe how the unit ball changes shape. For p < 1 the "ball" is non-convex (not a norm). For p = 1: diamond, p = 2: circle, p -> infinity: square.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 420, scale: 120});
                        var pVal = 2.0;
                        VizEngine.createSlider(controls, 'p = ', 0.5, 20, 2.0, 0.1, function(v) { pVal = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var N = 400;
                            ctx.beginPath();
                            for (var i = 0; i <= N; i++) {
                                var theta = 2 * Math.PI * i / N;
                                var cosT = Math.cos(theta);
                                var sinT = Math.sin(theta);
                                // For Lp ball: |x|^p + |y|^p = 1
                                // Parametrize: x = r*cos(t), y = r*sin(t)
                                // r^p (|cos(t)|^p + |sin(t)|^p) = 1
                                // r = 1 / (|cos(t)|^p + |sin(t)|^p)^(1/p)
                                var ac = Math.abs(cosT);
                                var as = Math.abs(sinT);
                                var sum = Math.pow(ac, pVal) + Math.pow(as, pVal);
                                var r = Math.pow(sum, -1.0 / pVal);
                                if (!isFinite(r)) r = 1;
                                var x = r * cosT;
                                var y = r * sinT;
                                var pt = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(pt[0], pt[1]);
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.stroke();

                            // Label
                            var convex = pVal >= 1.0;
                            viz.screenText('||x||_p = 1,  p = ' + pVal.toFixed(1), viz.width / 2, 22, viz.colors.white, 15);
                            viz.screenText(convex ? 'Convex (valid norm)' : 'Non-convex (not a norm)', viz.width / 2, 42, convex ? viz.colors.green : viz.colors.red, 13);

                            // Mark special points
                            viz.drawPoint(1, 0, viz.colors.orange, '(1,0)', 3);
                            viz.drawPoint(0, 1, viz.colors.orange, '(0,1)', 3);
                        }

                        viz.animate(function() { draw(); });
                    }
                },
                {
                    id: 'viz-holder-geometric',
                    title: 'Holder Inequality: Geometric Interpretation',
                    description: 'Holder states that the integral of |fg| is bounded by ||f||_p * ||g||_q. This visualization shows two functions f in Lp and g in Lq and compares the area of |fg| (blue) to the product of norms (dashed line).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 40, originY: 300});
                        var pVal = 2.0;
                        VizEngine.createSlider(controls, 'p = ', 1.2, 6.0, 2.0, 0.1, function(v) { pVal = v; });

                        function fFunc(x) {
                            if (x < 0 || x > 3) return 0;
                            return Math.sin(Math.PI * x / 3) * 2;
                        }
                        function gFunc(x, q) {
                            if (x < 0 || x > 3) return 0;
                            return Math.pow(Math.cos(Math.PI * (x - 1.5) / 4), 2) * 1.5;
                        }

                        function lpNorm(func, p, a, b, steps) {
                            var sum = 0;
                            var dx = (b - a) / steps;
                            for (var i = 0; i < steps; i++) {
                                var x = a + (i + 0.5) * dx;
                                sum += Math.pow(Math.abs(func(x)), p) * dx;
                            }
                            return Math.pow(sum, 1.0 / p);
                        }

                        function l1Norm(f1, f2, a, b, steps) {
                            var sum = 0;
                            var dx = (b - a) / steps;
                            for (var i = 0; i < steps; i++) {
                                var x = a + (i + 0.5) * dx;
                                sum += Math.abs(f1(x) * f2(x)) * dx;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var q = pVal / (pVal - 1);
                            var gQ = function(x) { return gFunc(x, q); };

                            // Shade |fg|
                            viz.shadeBetween(
                                function(x) { return Math.abs(fFunc(x) * gQ(x)); },
                                function() { return 0; },
                                0, 3, viz.colors.blue + '44'
                            );

                            // Draw functions
                            viz.drawFunction(fFunc, -0.5, 3.5, viz.colors.orange, 2);
                            viz.drawFunction(gQ, -0.5, 3.5, viz.colors.green, 2);
                            viz.drawFunction(function(x) { return Math.abs(fFunc(x) * gQ(x)); }, -0.5, 3.5, viz.colors.blue, 2);

                            // Compute norms
                            var normF = lpNorm(fFunc, pVal, 0, 3, 500);
                            var normG = lpNorm(gQ, q, 0, 3, 500);
                            var normFG = l1Norm(fFunc, gQ, 0, 3, 500);
                            var bound = normF * normG;

                            var ctx = viz.ctx;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('f (orange), ||f||_' + pVal.toFixed(1) + ' = ' + normF.toFixed(3), 12, 18);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('g (green), ||g||_' + q.toFixed(1) + ' = ' + normG.toFixed(3), 12, 36);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('|fg| (blue), integral = ' + normFG.toFixed(3), 12, 54);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('Holder bound: ' + bound.toFixed(3), 12, 72);
                            ctx.fillStyle = normFG <= bound + 0.001 ? viz.colors.green : viz.colors.red;
                            ctx.fillText(normFG <= bound + 0.001 ? 'Holder satisfied' : 'Violated!', 12, 90);
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex01',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Generalized Holder Inequality',
                    question: 'Let p_1, ..., p_n > 1 with 1/p_1 + ... + 1/p_n = 1. If f_k in L^{p_k}(mu) for each k, prove that the product f_1 ... f_n belongs to L^1(mu) and ||f_1 ... f_n||_1 <= product of ||f_k||_{p_k}.',
                    hint: 'Use induction on n. For the base case n = 2, apply the standard Holder inequality. For the inductive step, group the last two factors and apply Holder with appropriate exponents.',
                    solution: 'Base case n = 2 is Holder. For the inductive step, define r by 1/r = 1/p_{n-1} + 1/p_n. Then 1/p_1 + ... + 1/p_{n-2} + 1/r = 1. By standard Holder, ||f_{n-1} f_n||_r <= ||f_{n-1}||_{p_{n-1}} ||f_n||_{p_n}. Applying the (n-1)-factor result to f_1, ..., f_{n-2}, f_{n-1}f_n with exponents p_1, ..., p_{n-2}, r gives the desired bound.'
                },
                {
                    id: 'ch09-ex02',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Lp Norm of a Power Function',
                    question: 'Compute ||f||_p for f(x) = x^{-1/3} on (0, 1] with Lebesgue measure, as a function of p. For which values of p does f belong to L^p?',
                    hint: 'Compute the integral of |x^{-1/3}|^p = x^{-p/3} over (0,1]. This converges iff -p/3 > -1, i.e., p < 3.',
                    solution: 'For p > 0: integral of x^{-p/3} dx from 0 to 1 = [x^{1-p/3}/(1-p/3)] evaluated from 0 to 1 = 1/(1-p/3) when p < 3. So ||f||_p = (1/(1-p/3))^{1/p} = (3/(3-p))^{1/p}. For p >= 3 the integral diverges, so f is not in L^p. In particular, f is in L^2 but not in L^3.'
                },
                {
                    id: 'ch09-ex03',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Strict Convexity of Lp for 1 < p < infinity',
                    question: 'Prove that for 1 < p < infinity, the Lp norm is strictly convex: if ||f||_p = ||g||_p = 1 and f != g (as elements of Lp), then ||(f+g)/2||_p < 1.',
                    hint: 'Use the strict convexity of t -> |t|^p for p > 1. Equality in Minkowski requires f = lambda g a.e. for some lambda >= 0, and with equal norms this forces f = g a.e.',
                    solution: 'By Clarkson inequalities (or directly from strict convexity of t -> |t|^p): at any point x where f(x) != g(x), we have |(f(x)+g(x))/2|^p < (|f(x)|^p + |g(x)|^p)/2 strictly. Since f != g in Lp, the set where they differ has positive measure, so integrating gives ||(f+g)/2||_p^p < (||f||_p^p + ||g||_p^p)/2 = 1.'
                },
                {
                    id: 'ch09-ex04',
                    type: 'proof',
                    difficulty: 2,
                    title: 'L^p Inclusion on Finite Measure Spaces',
                    question: 'Let mu(X) < infinity. Show that if 1 <= p <= q <= infinity, then L^q(mu) subset L^p(mu) and ||f||_p <= mu(X)^{1/p - 1/q} ||f||_q.',
                    hint: 'Apply Holder with exponents q/p and q/(q-p) to the function |f|^p and the constant function 1.',
                    solution: 'For q < infinity, apply Holder with r = q/p > 1 and s = q/(q-p): integral of |f|^p = integral of |f|^p * 1 <= (integral |f|^{p * q/p})^{p/q} * (integral 1^{q/(q-p)})^{(q-p)/q} = ||f||_q^p * mu(X)^{1-p/q}. Taking p-th roots: ||f||_p <= ||f||_q * mu(X)^{1/p - 1/q}. The case q = infinity: ||f||_p^p = integral |f|^p <= ||f||_infinity^p * mu(X).'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Completeness: Riesz-Fischer Theorem
        // ============================================================
        {
            id: 'ch09-sec02',
            title: 'Completeness: The Riesz-Fischer Theorem',
            content: `
<div class="env-block intuition">
    <div class="env-title">Why Completeness Matters</div>
    <div class="env-body">
        <p>A normed space is only truly useful for analysis when it is <em>complete</em>, meaning that every Cauchy sequence converges within the space. Without completeness, limits of approximating sequences may "escape" the space. The Riesz-Fischer theorem asserts that every \\(L^p\\) space (\\(1 \\le p \\le \\infty\\)) is complete, making them <strong>Banach spaces</strong>. This is the foundation upon which all of \\(L^p\\) theory rests.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Riesz-Fischer theorem. The key technique is to pass from Cauchy sequences to rapidly convergent subsequences using absolute summability, then leverage the Monotone Convergence Theorem.</p>

<h2>Cauchy Sequences and Absolute Convergence</h2>

<p>The strategy is indirect but powerful. Rather than trying to construct a limit directly from a Cauchy sequence, we extract a subsequence that converges fast enough to be controlled by a convergent series.</p>

<div class="env-block lemma">
    <div class="env-title">Lemma 9.5 (Fast Cauchy Subsequence)</div>
    <div class="env-body">
        <p>Every Cauchy sequence \\((f_n)\\) in a normed space has a subsequence \\((f_{n_k})\\) satisfying \\(\\|f_{n_{k+1}} - f_{n_k}\\| < 2^{-k}\\) for all \\(k\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Choose \\(n_1\\) such that \\(\\|f_m - f_n\\| < 1/2\\) for \\(m, n \\ge n_1\\). Having chosen \\(n_k\\), choose \\(n_{k+1} > n_k\\) with \\(\\|f_m - f_n\\| < 2^{-(k+1)}\\) for \\(m, n \\ge n_{k+1}\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>The Riesz-Fischer Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.6 (Riesz-Fischer)</div>
    <div class="env-body">
        <p>For \\(1 \\le p \\le \\infty\\), the space \\(L^p(\\mu)\\) is complete. That is, every Cauchy sequence in \\(L^p(\\mu)\\) converges in the \\(L^p\\) norm to an element of \\(L^p(\\mu)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (for 1 <= p < infinity)</div>
    <div class="env-body">
        <p><strong>Step 1.</strong> Let \\((f_n)\\) be Cauchy in \\(L^p\\). Extract a subsequence \\((f_{n_k})\\) with \\(\\|f_{n_{k+1}} - f_{n_k}\\|_p < 2^{-k}\\).</p>

        <p><strong>Step 2.</strong> Define \\(g_K(x) = |f_{n_1}(x)| + \\sum_{k=1}^{K} |f_{n_{k+1}}(x) - f_{n_k}(x)|\\). By Minkowski:</p>
        \\[\\|g_K\\|_p \\le \\|f_{n_1}\\|_p + \\sum_{k=1}^{K} 2^{-k} \\le \\|f_{n_1}\\|_p + 1.\\]

        <p><strong>Step 3.</strong> By the Monotone Convergence Theorem, \\(g(x) = \\lim_{K\\to\\infty} g_K(x)\\) satisfies \\(\\|g\\|_p \\le \\|f_{n_1}\\|_p + 1 < \\infty\\). In particular, \\(g(x) < \\infty\\) a.e.</p>

        <p><strong>Step 4.</strong> Where \\(g(x) < \\infty\\), the telescoping series \\(f_{n_1}(x) + \\sum_{k=1}^{\\infty}(f_{n_{k+1}}(x) - f_{n_k}(x))\\) converges absolutely, so define \\(f(x) = \\lim_{k\\to\\infty} f_{n_k}(x)\\) on this set (and \\(f(x) = 0\\) elsewhere).</p>

        <p><strong>Step 5.</strong> Since \\(|f_{n_k}(x) - f(x)|^p \\le (2g(x))^p \\in L^1\\), the DCT gives \\(\\|f_{n_k} - f\\|_p \\to 0\\).</p>

        <p><strong>Step 6.</strong> Since \\((f_n)\\) is Cauchy and a subsequence converges to \\(f\\), the full sequence converges: \\(\\|f_n - f\\|_p \\to 0\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Role of Monotone Convergence</div>
    <div class="env-body">
        <p>This proof beautifully weaves together three pillars of measure theory: the Monotone Convergence Theorem (Step 3), the Dominated Convergence Theorem (Step 5), and the completeness of \\(\\mathbb{R}\\) (Step 4, absolute convergence implies convergence). The technique of passing from a Cauchy sequence to an absolutely summable telescoping series is a recurring theme.</p>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 9.7 (Convergent Subsequence)</div>
    <div class="env-body">
        <p>If \\(f_n \\to f\\) in \\(L^p\\), then there exists a subsequence \\(f_{n_k} \\to f\\) pointwise a.e., with \\(|f_{n_k}| \\le g\\) a.e. for some \\(g \\in L^p\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.8 (Lp Convergence Does Not Imply Pointwise Convergence)</div>
    <div class="env-body">
        <p>Consider the "typewriter sequence" on \\([0,1]\\): enumerate intervals \\([0,1], [0,1/2], [1/2,1], [0,1/3], [1/3,2/3], [2/3,1], \\ldots\\) and let \\(f_n = \\chi_{I_n}\\). Then \\(\\|f_n\\|_p \\to 0\\), so \\(f_n \\to 0\\) in \\(L^p\\). But for every \\(x \\in [0,1]\\), \\(f_n(x) = 1\\) for infinitely many \\(n\\), so \\(f_n(x) \\not\\to 0\\) for any \\(x\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lp-convergence"></div>

<div class="viz-placeholder" data-viz="viz-riesz-fischer-proof"></div>`,
            visualizations: [
                {
                    id: 'viz-lp-convergence',
                    title: 'Lp Convergence vs Pointwise Convergence',
                    description: 'The typewriter sequence converges in Lp norm to 0, but at every point x in [0,1] the function values oscillate between 0 and 1 forever. Watch the indicator functions cycle through shrinking and shifting intervals.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 360, scale: 200, originX: 80, originY: 280});
                        var stepN = 1;
                        var playing = false;
                        var timer = null;

                        // Build the typewriter intervals
                        var intervals = [];
                        for (var d = 1; d <= 30; d++) {
                            for (var k = 0; k < d; k++) {
                                intervals.push([k / d, (k + 1) / d]);
                            }
                        }

                        VizEngine.createButton(controls, 'Step', function() {
                            if (stepN < intervals.length) stepN++;
                        });
                        VizEngine.createButton(controls, 'Play / Pause', function() {
                            playing = !playing;
                            if (playing && !timer) {
                                timer = setInterval(function() {
                                    if (stepN < intervals.length - 1) stepN++;
                                    else { playing = false; clearInterval(timer); timer = null; }
                                }, 300);
                            } else if (!playing && timer) {
                                clearInterval(timer); timer = null;
                            }
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            stepN = 1; playing = false;
                            if (timer) { clearInterval(timer); timer = null; }
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var idx = stepN - 1;
                            if (idx < 0) idx = 0;
                            if (idx >= intervals.length) idx = intervals.length - 1;
                            var intv = intervals[idx];

                            // Draw indicator function
                            var ctx = viz.ctx;
                            var pt0 = viz.toScreen(intv[0], 0);
                            var pt1 = viz.toScreen(intv[0], 1);
                            var pt2 = viz.toScreen(intv[1], 1);
                            var pt3 = viz.toScreen(intv[1], 0);

                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(pt1[0], pt1[1], pt2[0] - pt1[0], pt0[1] - pt1[1]);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(pt0[0], pt0[1]);
                            ctx.lineTo(pt1[0], pt1[1]);
                            ctx.lineTo(pt2[0], pt2[1]);
                            ctx.lineTo(pt3[0], pt3[1]);
                            ctx.stroke();

                            // Baseline
                            viz.drawSegment(0, 0, intv[0], 0, viz.colors.blue, 2);
                            viz.drawSegment(intv[1], 0, 1, 0, viz.colors.blue, 2);

                            // Compute Lp norm
                            var width = intv[1] - intv[0];
                            var lpNorm2 = Math.pow(width, 0.5);

                            viz.screenText('n = ' + stepN + ',  interval = [' + intv[0].toFixed(3) + ', ' + intv[1].toFixed(3) + ']', viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('||f_n||_2 = ' + lpNorm2.toFixed(4) + ' -> 0', viz.width / 2, 38, viz.colors.green, 13);
                            viz.screenText('But f_n(x) does NOT converge pointwise at any x!', viz.width / 2, 56, viz.colors.orange, 12);

                            // Mark the domain [0,1]
                            viz.drawPoint(0, 0, viz.colors.white, '0', 3);
                            viz.drawPoint(1, 0, viz.colors.white, '1', 3);
                        }

                        viz.animate(function() { draw(); });
                    }
                },
                {
                    id: 'viz-riesz-fischer-proof',
                    title: 'Riesz-Fischer: Telescoping Series Strategy',
                    description: 'The proof extracts a fast Cauchy subsequence and builds a dominating function g from the telescoping partial sums. Watch how the partial sums f_{n_k} converge pointwise where g is finite.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 60, originX: 80, originY: 300});
                        var K = 1;
                        VizEngine.createSlider(controls, 'K (terms) = ', 1, 12, 1, 1, function(v) { K = Math.round(v); });

                        // Simulate a Cauchy sequence converging to sin(pi*x) on [0,2]
                        function target(x) {
                            if (x < 0 || x > 2) return 0;
                            return 2 * Math.sin(Math.PI * x / 2);
                        }

                        function approx(x, k) {
                            // Partial sum approaching target with decreasing oscillation
                            var val = target(x);
                            for (var j = 1; j <= 8 - Math.min(k, 7); j++) {
                                val += (0.5 / j) * Math.sin(2 * Math.PI * j * x) * Math.pow(0.5, k);
                            }
                            return val;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw target
                            viz.drawFunction(target, -0.3, 2.3, viz.colors.white + '44', 1);

                            // Draw current approximation f_{n_K}
                            var currentK = K;
                            viz.drawFunction(function(x) { return approx(x, currentK); }, -0.3, 2.3, viz.colors.blue, 2.5);

                            // Draw dominating function g_K = |f_{n_1}| + sum |differences|
                            viz.drawFunction(function(x) {
                                var g = Math.abs(approx(x, 1));
                                for (var j = 1; j < currentK; j++) {
                                    g += Math.abs(approx(x, j + 1) - approx(x, j));
                                }
                                return g;
                            }, -0.3, 2.3, viz.colors.orange, 1.5);

                            viz.screenText('Blue: f_{n_K},  Orange: dominating g_K,  Gray: limit f', viz.width / 2, 18, viz.colors.white, 12);
                            viz.screenText('K = ' + currentK + ':  ||f_{n_K} - f||_p decreases as K grows', viz.width / 2, 38, viz.colors.green, 12);
                            viz.screenText('g_K stays bounded (MCT) => pointwise a.e. convergence', viz.width / 2, 56, viz.colors.orange, 11);
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex05',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Completeness of L^infinity',
                    question: 'Prove the Riesz-Fischer theorem for p = infinity directly: every Cauchy sequence in L^infinity(mu) converges in L^infinity to some bounded measurable function.',
                    hint: 'For each pair (m,n), the set where |f_m(x) - f_n(x)| > ||f_m - f_n||_infinity has measure zero. Take a countable union of these null sets to find a single null set outside which the sequence is uniformly Cauchy.',
                    solution: 'For each m, n, let N_{m,n} = {x : |f_m(x) - f_n(x)| > ||f_m - f_n||_inf}. Then mu(N_{m,n}) = 0. Set N = union of all N_{m,n}, which is a countable union of null sets, so mu(N) = 0. On X \\ N, the sequence (f_n(x)) is uniformly Cauchy in R (or C), hence converges uniformly to some function f. Then f is bounded and measurable, and ||f_n - f||_inf -> 0.'
                },
                {
                    id: 'ch09-ex06',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Convergence in Measure from Lp Convergence',
                    question: 'Prove that if f_n -> f in L^p(mu) for some 1 <= p < infinity, then f_n -> f in measure: for every epsilon > 0, mu({x : |f_n(x) - f(x)| > epsilon}) -> 0.',
                    hint: 'Use Chebyshev/Markov inequality: mu({|f_n - f| > epsilon}) <= epsilon^{-p} * ||f_n - f||_p^p.',
                    solution: 'By Markov inequality: mu({|f_n - f| > epsilon}) <= (1/epsilon^p) integral |f_n - f|^p dmu = ||f_n - f||_p^p / epsilon^p -> 0 as n -> infinity. The converse fails in general (the typewriter sequence converges in measure but not pointwise).'
                },
                {
                    id: 'ch09-ex07',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Lp is Not Locally Compact',
                    question: 'Show that for 1 <= p <= infinity, the closed unit ball in L^p([0,1]) is not compact (with respect to the norm topology), provided the space is infinite-dimensional.',
                    hint: 'Exhibit a sequence in the unit ball with no convergent subsequence. Consider f_n = indicator of [n/(n+1), (n+1)/(n+2)] normalized to have unit Lp norm, or use Riesz lemma.',
                    solution: 'Consider the functions e_n = n^{1/p} * chi_{[(n-1)/n^2, n/n^2]} for large n (adjusted to have disjoint supports and ||e_n||_p = 1). For m != n, ||e_m - e_n||_p = (||e_m||_p^p + ||e_n||_p^p)^{1/p} = 2^{1/p} since supports are disjoint. So no subsequence is Cauchy. By Riesz lemma, the unit ball of any infinite-dimensional normed space is not compact.'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Dense Subsets and Separability
        // ============================================================
        {
            id: 'ch09-sec03',
            title: 'Dense Subsets and Separability',
            content: `
<div class="env-block intuition">
    <div class="env-title">Approximation Is Everything</div>
    <div class="env-body">
        <p>Much of analysis consists of approximating complicated objects by simpler ones. For \\(L^p\\) spaces, the key question is: which "nice" classes of functions are dense? Simple functions, continuous functions, and step functions all turn out to be dense in \\(L^p\\) for \\(1 \\le p < \\infty\\), giving us enormous flexibility in proofs. The closely related notion of <em>separability</em> (having a countable dense subset) is equally important, as it enables diagonalization arguments and connects \\(L^p\\) to sequence spaces.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Prove density of simple functions and continuous functions with compact support in \\(L^p\\) (for \\(1 \\le p < \\infty\\)), establish separability of \\(L^p(\\mathbb{R}^n)\\), and contrast with the non-separability of \\(L^\\infty\\).</p>

<h2>Density of Simple Functions</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.9 (Simple Functions Are Dense)</div>
    <div class="env-body">
        <p>For \\(1 \\le p < \\infty\\), the simple functions in \\(L^p(\\mu)\\) are dense: for every \\(f \\in L^p(\\mu)\\) and \\(\\varepsilon > 0\\), there exists a simple function \\(\\varphi\\) with \\(\\|f - \\varphi\\|_p < \\varepsilon\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By the simple function approximation theorem, there exist simple functions \\(\\varphi_n\\) with \\(|\\varphi_n| \\le |f|\\) and \\(\\varphi_n \\to f\\) pointwise. Then \\(|f - \\varphi_n|^p \\le (2|f|)^p = 2^p |f|^p \\in L^1\\). By the Dominated Convergence Theorem, \\(\\|f - \\varphi_n\\|_p^p = \\int |f - \\varphi_n|^p \\, d\\mu \\to 0\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>Density of Continuous Functions</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.10 (Cc Is Dense in Lp)</div>
    <div class="env-body">
        <p>For \\(1 \\le p < \\infty\\), the space \\(C_c(\\mathbb{R}^n)\\) of continuous functions with compact support is dense in \\(L^p(\\mathbb{R}^n)\\) (with Lebesgue measure).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>It suffices to approximate indicators \\(\\chi_E\\) for measurable \\(E\\) with finite measure. By regularity of Lebesgue measure, for each \\(\\varepsilon > 0\\) there is an open set \\(U \\supset E\\) and a compact set \\(K \\subset E\\) with \\(\\mu(U \\setminus K) < \\varepsilon\\). By Urysohn's lemma, there is a continuous \\(g\\) with \\(\\chi_K \\le g \\le \\chi_U\\). Then \\(\\|\\chi_E - g\\|_p^p \\le \\mu(U \\setminus K) < \\varepsilon\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>Separability</h2>

<div class="env-block definition">
    <div class="env-title">Definition 9.11 (Separable Space)</div>
    <div class="env-body">
        <p>A metric space is <strong>separable</strong> if it contains a countable dense subset.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.12 (Lp(R^n) Is Separable for 1 <= p < infinity)</div>
    <div class="env-body">
        <p>The space \\(L^p(\\mathbb{R}^n)\\) with Lebesgue measure is separable for \\(1 \\le p < \\infty\\). A countable dense subset is provided by step functions with rational endpoints and rational coefficients.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>Consider \\(\\mathcal{D} = \\{\\sum_{k=1}^N q_k \\chi_{R_k}\\}\\) where \\(q_k \\in \\mathbb{Q}\\) (or \\(\\mathbb{Q} + i\\mathbb{Q}\\)) and \\(R_k\\) are rectangles with rational endpoints. This is countable. Since \\(C_c(\\mathbb{R}^n)\\) is dense in \\(L^p\\) and step functions with rational data are dense in \\(C_c\\) (in the \\(L^p\\) norm), we conclude \\(\\mathcal{D}\\) is dense in \\(L^p\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 9.13 (L^infinity Is Not Separable)</div>
    <div class="env-body">
        <p>The space \\(L^\\infty([0,1])\\) is <strong>not separable</strong>.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>For each \\(t \\in (0,1)\\), consider \\(f_t = \\chi_{[0,t]}\\). For \\(s \\neq t\\), \\(\\|f_s - f_t\\|_\\infty = 1\\). So the open balls \\(B(f_t, 1/3)\\) are mutually disjoint. Any dense subset must contain a point in each of these uncountably many balls, so no countable set can be dense. \\(\\blacksquare\\)</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Separability and the Hierarchy of Lp</div>
    <div class="env-body">
        <p>The non-separability of \\(L^\\infty\\) has far-reaching consequences. It prevents \\(L^\\infty\\) from being reflexive and means that the weak-* topology on \\((L^\\infty)^* = (L^1)^{**}\\) behaves very differently from the weak topology. The separability of \\(L^p\\) for \\(p < \\infty\\) is essential for many constructions in probability (conditional expectation, martingale theory) and harmonic analysis.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-dense-approx"></div>`,
            visualizations: [
                {
                    id: 'viz-dense-approx',
                    title: 'Approximation by Simple and Continuous Functions',
                    description: 'Watch how an Lp function (blue) can be approximated by simple functions (orange, step) and continuous functions (green, smooth). Increase the resolution N to see both approximations converge in Lp norm.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 60, originX: 80, originY: 300});
                        var N = 4;
                        var showSimple = true;
                        var showCont = true;

                        VizEngine.createSlider(controls, 'N (resolution) = ', 2, 40, 4, 1, function(v) { N = Math.round(v); });
                        VizEngine.createButton(controls, 'Toggle Simple', function() { showSimple = !showSimple; });
                        VizEngine.createButton(controls, 'Toggle Continuous', function() { showCont = !showCont; });

                        function target(x) {
                            if (x <= 0 || x >= 4) return 0;
                            return Math.sin(Math.PI * x / 2) * (1 + 0.5 * Math.cos(3 * x));
                        }

                        function simpleApprox(x, n) {
                            // Piecewise constant
                            var dx = 4.0 / n;
                            var k = Math.floor(x / dx);
                            if (k < 0 || k >= n) return 0;
                            var mid = (k + 0.5) * dx;
                            return target(mid);
                        }

                        function contApprox(x, n) {
                            // Piecewise linear
                            var dx = 4.0 / n;
                            var k = Math.floor(x / dx);
                            if (k < 0 || k >= n) return 0;
                            var xk = k * dx;
                            var t = (x - xk) / dx;
                            var y0 = target(xk);
                            var y1 = target(xk + dx);
                            return y0 + t * (y1 - y0);
                        }

                        function lpNormDiff(f1, f2, a, b, steps) {
                            var sum = 0;
                            var dx = (b - a) / steps;
                            for (var i = 0; i < steps; i++) {
                                var x = a + (i + 0.5) * dx;
                                var d = f1(x) - f2(x);
                                sum += d * d * dx;
                            }
                            return Math.sqrt(sum);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Target function
                            viz.drawFunction(target, -0.5, 4.5, viz.colors.blue, 2.5);

                            var currentN = N;

                            if (showSimple) {
                                // Draw simple approximation as step function
                                var dx = 4.0 / currentN;
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var k = 0; k < currentN; k++) {
                                    var xk = k * dx;
                                    var val = target(xk + 0.5 * dx);
                                    var p1 = viz.toScreen(xk, val);
                                    var p2 = viz.toScreen(xk + dx, val);
                                    if (k === 0) {
                                        var p0 = viz.toScreen(xk, 0);
                                        ctx.moveTo(p0[0], p0[1]);
                                        ctx.lineTo(p1[0], p1[1]);
                                    }
                                    ctx.lineTo(p2[0], p2[1]);
                                    if (k === currentN - 1) {
                                        var pe = viz.toScreen(xk + dx, 0);
                                        ctx.lineTo(pe[0], pe[1]);
                                    }
                                }
                                ctx.stroke();
                            }

                            if (showCont) {
                                viz.drawFunction(function(x) { return contApprox(x, currentN); }, -0.5, 4.5, viz.colors.green, 2);
                            }

                            // Compute L2 errors
                            var errSimple = lpNormDiff(target, function(x) { return simpleApprox(x, currentN); }, 0, 4, 500);
                            var errCont = lpNormDiff(target, function(x) { return contApprox(x, currentN); }, 0, 4, 500);

                            viz.screenText('Blue: target f,  Orange: simple approx,  Green: continuous approx', viz.width / 2, 18, viz.colors.white, 12);
                            if (showSimple) viz.screenText('||f - simple||_2 = ' + errSimple.toFixed(4), viz.width / 2, 36, viz.colors.orange, 12);
                            if (showCont) viz.screenText('||f - continuous||_2 = ' + errCont.toFixed(4), viz.width / 2, 52, viz.colors.green, 12);
                            viz.screenText('N = ' + currentN, viz.width / 2, 68, viz.colors.white, 13);
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex08',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Smooth Functions Are Dense',
                    question: 'Show that C_c^infinity(R^n) (smooth functions with compact support) is dense in L^p(R^n) for 1 <= p < infinity. You may use the fact that convolution with a mollifier phi_epsilon converges: f * phi_epsilon -> f in Lp.',
                    hint: 'Approximate f first by a compactly supported function g in Lp (truncation), then convolve g with a mollifier to get g * phi_epsilon in C_c^infinity.',
                    solution: 'Given f in Lp and delta > 0. Step 1: Choose R so that ||f - f * chi_{B_R}||_p < delta/2 (dominated convergence). Let g = f * chi_{B_R}. Step 2: Convolve g with the standard mollifier phi_epsilon. Then g * phi_epsilon is in C_c^infinity (support in B_{R+epsilon}), and ||g - g * phi_epsilon||_p -> 0 as epsilon -> 0 (standard convolution approximation). Choose epsilon so this is < delta/2. Then ||f - g * phi_epsilon||_p < delta.'
                },
                {
                    id: 'ch09-ex09',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Polynomials Are Not Dense in Lp(R)',
                    question: 'Show that the set of polynomial functions is NOT dense in L^p(R) for any 1 <= p < infinity, even though polynomials are dense in L^p([a,b]) for finite intervals.',
                    hint: 'Any nonzero polynomial grows without bound at infinity, so its Lp norm on R is infinite. The only polynomial in Lp(R) is the zero polynomial.',
                    solution: 'If P is a nonzero polynomial of degree d, then |P(x)| >= C|x|^d for |x| large enough, so integral |P|^p >= integral_{|x|>M} C^p |x|^{dp} dx = infinity for any d >= 0. Thus the only polynomial in Lp(R) is P = 0. But {0} is not dense in Lp(R) (take any nonzero f in Lp, then ||f - 0||_p = ||f||_p > 0). On [a,b], polynomials are in Lp since they are continuous on a compact set, and density follows from Weierstrass approximation.'
                },
                {
                    id: 'ch09-ex10',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Separability Implies Countable Orthonormal Basis',
                    question: 'In a separable Hilbert space H, prove that every orthonormal system is at most countable, and that a maximal orthonormal system (orthonormal basis) exists and is countable.',
                    hint: 'If {e_alpha} is uncountable and orthonormal, the balls B(e_alpha, 1/2) are disjoint. A countable dense set cannot intersect all of them.',
                    solution: 'For any two distinct orthonormal vectors e_alpha, e_beta, ||e_alpha - e_beta||^2 = 2, so ||e_alpha - e_beta|| = sqrt(2). The balls B(e_alpha, sqrt(2)/3) are mutually disjoint. A countable dense subset must have a point in each ball, which is impossible if uncountably many balls exist. So any orthonormal system is countable. Existence of a maximal orthonormal system follows from Zorn lemma (or direct construction in the separable case by Gram-Schmidt on a countable dense subset).'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Duality: (Lp)* = Lq
        // ============================================================
        {
            id: 'ch09-sec04',
            title: 'Duality: (Lp)* = Lq',
            content: `
<div class="env-block intuition">
    <div class="env-title">What Are the Continuous Linear Functionals on Lp?</div>
    <div class="env-body">
        <p>Given a Banach space, one of the most fundamental questions is: what does its dual space look like? For \\(L^p\\) with \\(1 \\le p < \\infty\\), every continuous linear functional is given by integration against a function in \\(L^q\\) (where \\(q\\) is the conjugate exponent). This duality theorem, proved by F. Riesz, is one of the crown jewels of \\(L^p\\) theory. It fails spectacularly for \\(p = \\infty\\), whose dual is much larger than \\(L^1\\).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Prove the Riesz Representation Theorem for \\(L^p\\): \\((L^p)^* \\cong L^q\\) isometrically for \\(1 \\le p < \\infty\\). Discuss the failure for \\(p = \\infty\\) and reflexivity.</p>

<h2>The Natural Pairing</h2>

<p>Holder's inequality tells us that for each \\(g \\in L^q(\\mu)\\), the map</p>
\\[\\Lambda_g(f) = \\int_X fg \\, d\\mu\\]
<p>defines a bounded linear functional on \\(L^p(\\mu)\\) with \\(\\|\\Lambda_g\\| \\le \\|g\\|_q\\). The deep content of the duality theorem is the converse: <em>every</em> bounded linear functional arises this way, and \\(\\|\\Lambda_g\\| = \\|g\\|_q\\) exactly.</p>

<div class="env-block lemma">
    <div class="env-title">Lemma 9.14 (Norm of the Integration Functional)</div>
    <div class="env-body">
        <p>For \\(g \\in L^q(\\mu)\\) with \\(g \\neq 0\\), the operator norm \\(\\|\\Lambda_g\\|_{(L^p)^*} = \\|g\\|_q\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Holder gives \\(\\|\\Lambda_g\\| \\le \\|g\\|_q\\). For the reverse, define \\(f_0 = |g|^{q-1} \\operatorname{sgn}(g)\\) (where \\(\\operatorname{sgn}(g) = g/|g|\\) when \\(g \\neq 0\\), and \\(0\\) otherwise). Then \\(|f_0|^p = |g|^{(q-1)p} = |g|^q\\), so \\(\\|f_0\\|_p^p = \\|g\\|_q^q\\), giving \\(\\|f_0\\|_p = \\|g\\|_q^{q/p}\\). Also, \\(f_0 g = |g|^q\\), so \\(\\Lambda_g(f_0) = \\|g\\|_q^q\\). Thus \\(|\\Lambda_g(f_0)|/\\|f_0\\|_p = \\|g\\|_q^q / \\|g\\|_q^{q/p} = \\|g\\|_q^{q - q/p} = \\|g\\|_q\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>The Riesz Representation Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.15 (Riesz Representation for Lp)</div>
    <div class="env-body">
        <p>Let \\(1 \\le p < \\infty\\) and \\((X, \\mathcal{M}, \\mu)\\) be a \\(\\sigma\\)-finite measure space. For every bounded linear functional \\(\\Lambda \\in (L^p(\\mu))^*\\), there exists a unique \\(g \\in L^q(\\mu)\\) such that</p>
        \\[\\Lambda(f) = \\int_X fg \\, d\\mu \\quad \\text{for all } f \\in L^p(\\mu),\\]
        <p>and \\(\\|\\Lambda\\| = \\|g\\|_q\\). The map \\(g \\mapsto \\Lambda_g\\) is an isometric isomorphism \\(L^q(\\mu) \\to (L^p(\\mu))^*\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch (for sigma-finite measures)</div>
    <div class="env-body">
        <p><strong>Step 1 (Signed measure).</strong> Given \\(\\Lambda \\in (L^p)^*\\), define \\(\\nu(E) = \\Lambda(\\chi_E)\\) for measurable \\(E\\) with \\(\\mu(E) < \\infty\\). Since \\(|\\nu(E)| \\le \\|\\Lambda\\| \\cdot \\mu(E)^{1/p}\\), we see \\(\\nu \\ll \\mu\\).</p>
        <p><strong>Step 2 (Radon-Nikodym).</strong> By the Radon-Nikodym theorem, \\(\\nu(E) = \\int_E g \\, d\\mu\\) for a unique \\(g \\in L^1_{\\text{loc}}\\).</p>
        <p><strong>Step 3 (Verify representation).</strong> By linearity and density, \\(\\Lambda(f) = \\int fg \\, d\\mu\\) for all \\(f \\in L^p\\).</p>
        <p><strong>Step 4 (g is in Lq).</strong> The extremal function from Lemma 9.14, applied to truncations \\(g_n = g \\chi_{\\{|g| \\le n\\}}\\), shows \\(\\|g_n\\|_q \\le \\|\\Lambda\\|\\). Letting \\(n \\to \\infty\\) via monotone convergence gives \\(\\|g\\|_q \\le \\|\\Lambda\\| < \\infty\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>Reflexivity</h2>

<div class="env-block definition">
    <div class="env-title">Definition 9.16 (Reflexive Space)</div>
    <div class="env-body">
        <p>A Banach space \\(X\\) is <strong>reflexive</strong> if the canonical embedding \\(J: X \\to X^{**}\\) defined by \\(J(x)(\\Lambda) = \\Lambda(x)\\) is surjective (hence an isometric isomorphism).</p>
    </div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 9.17 (Reflexivity of Lp)</div>
    <div class="env-body">
        <p>For \\(1 < p < \\infty\\), \\(L^p(\\mu)\\) is reflexive: \\((L^p)^{**} \\cong L^p\\) canonically.</p>
        <p>The spaces \\(L^1\\) and \\(L^\\infty\\) are <strong>not reflexive</strong> in general.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\((L^p)^* = L^q\\) and \\((L^q)^* = L^p\\) (using \\(1/p + 1/q = 1\\) twice), the canonical map \\(J: L^p \\to (L^p)^{**} = (L^q)^* = L^p\\) is the identity, hence surjective.</p>
        <p>For \\(L^1\\): \\((L^1)^* = L^\\infty\\), but \\((L^\\infty)^*\\) is strictly larger than \\(L^1\\) (it contains singular functionals such as Banach limits). So \\(L^1\\) is not reflexive. \\(\\blacksquare\\)</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Dual of L^infinity</div>
    <div class="env-body">
        <p>The dual \\((L^\\infty)^*\\) is the space of finitely additive signed measures absolutely continuous with respect to \\(\\mu\\), known as \\(\\text{ba}(\\mu)\\). This space is much larger than \\(L^1\\) and contains exotic objects like Banach limits that cannot be represented as integrals against \\(L^1\\) functions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-duality-pairing"></div>`,
            visualizations: [
                {
                    id: 'viz-duality-pairing',
                    title: 'Lp-Lq Duality Pairing',
                    description: 'For conjugate exponents p and q, every functional on Lp is represented by integration against some g in Lq. Choose p with the slider and see how the extremal function f_0 = |g|^{q-1} sgn(g) achieves equality in Holder.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 60, originX: 80, originY: 300});
                        var pVal = 2.0;
                        VizEngine.createSlider(controls, 'p = ', 1.2, 8.0, 2.0, 0.1, function(v) { pVal = v; });

                        function gFunc(x) {
                            if (x < 0 || x > 3) return 0;
                            return Math.sin(Math.PI * x / 3) * 1.5;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var q = pVal / (pVal - 1);

                            // Draw g
                            viz.drawFunction(gFunc, -0.5, 3.5, viz.colors.green, 2.5);

                            // Extremal function: f_0 = |g|^{q-1} sgn(g)
                            var f0 = function(x) {
                                var gx = gFunc(x);
                                if (gx === 0) return 0;
                                var sign = gx > 0 ? 1 : -1;
                                return sign * Math.pow(Math.abs(gx), q - 1);
                            };
                            viz.drawFunction(f0, -0.5, 3.5, viz.colors.orange, 2);

                            // Product f_0 * g = |g|^q
                            viz.drawFunction(function(x) { return Math.pow(Math.abs(gFunc(x)), q); }, -0.5, 3.5, viz.colors.purple, 1.5);

                            // Shade the product area
                            viz.shadeBetween(
                                function(x) { return Math.pow(Math.abs(gFunc(x)), q); },
                                function() { return 0; },
                                0, 3, viz.colors.purple + '22'
                            );

                            // Compute norms
                            var steps = 500;
                            var dx = 3.0 / steps;
                            var normGq = 0;
                            var normF0p = 0;
                            for (var i = 0; i < steps; i++) {
                                var x = (i + 0.5) * dx;
                                var gx = gFunc(x);
                                normGq += Math.pow(Math.abs(gx), q) * dx;
                                normF0p += Math.pow(Math.abs(f0(x)), pVal) * dx;
                            }
                            var normG = Math.pow(normGq, 1.0 / q);
                            var normF0 = Math.pow(normF0p, 1.0 / pVal);
                            var integral = normGq; // integral of f_0 * g = integral of |g|^q

                            viz.screenText('p = ' + pVal.toFixed(1) + ',  q = ' + q.toFixed(2), viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('Green: g in Lq,  Orange: extremal f_0 = |g|^{q-1} sgn(g) in Lp', viz.width / 2, 36, viz.colors.white, 11);
                            viz.screenText('Purple: f_0 * g = |g|^q', viz.width / 2, 52, viz.colors.purple, 11);
                            viz.screenText('integral(f_0 * g) = ' + integral.toFixed(3) + '  =  ||f_0||_p * ||g||_q = ' + (normF0 * normG).toFixed(3), viz.width / 2, 70, viz.colors.teal, 11);
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex11',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Duality for Sequence Spaces',
                    question: 'Prove directly (without using the general Riesz representation theorem) that (l^p)* = l^q for 1 < p < infinity, where l^p is the space of p-summable sequences.',
                    hint: 'Given Lambda in (l^p)*, define g_n = Lambda(e_n) where e_n is the n-th standard basis vector. Show that (g_n) is in l^q by testing Lambda against carefully chosen finite sequences.',
                    solution: 'Define g_n = Lambda(e_n). For any finite N, define x = (x_1, ..., x_N, 0, 0, ...) with x_n = |g_n|^{q-2} * conjugate(g_n) (or 0 if g_n = 0). Then ||x||_p^p = sum |g_n|^{(q-1)p} = sum |g_n|^q (since (q-1)p = q), and Lambda(x) = sum g_n x_n = sum |g_n|^q. So sum_{n=1}^N |g_n|^q = |Lambda(x)| <= ||Lambda|| * ||x||_p = ||Lambda|| * (sum |g_n|^q)^{1/p}. Dividing: (sum |g_n|^q)^{1/q} <= ||Lambda||. Letting N -> infinity: ||g||_q <= ||Lambda||. The reverse follows from Holder.'
                },
                {
                    id: 'ch09-ex12',
                    type: 'proof',
                    difficulty: 3,
                    title: 'L1 Is Not Reflexive',
                    question: 'Give a direct proof that L^1([0,1]) is not reflexive by exhibiting a bounded linear functional on L^infinity([0,1]) that is not represented by any element of L^1([0,1]).',
                    hint: 'Consider the functional on C([0,1]) given by evaluation at a point, and extend it to L^infinity by Hahn-Banach.',
                    solution: 'Define phi: C([0,1]) -> R by phi(f) = f(1/2). This is bounded with ||phi|| = 1 (in the sup norm). By Hahn-Banach, extend phi to Phi: L^infinity([0,1]) -> R with ||Phi|| = 1. Suppose Phi(f) = integral f*g for some g in L^1. Then for any continuous f, f(1/2) = integral_0^1 f*g dx. Take f_n -> delta_{1/2} (approximate identity centered at 1/2). The left side is 1, but the right side approaches g(1/2) in some averaged sense, leading to a contradiction since g, being in L^1, cannot represent a point mass. More precisely, test against f_n = n * chi_{[1/2-1/n, 1/2+1/n]}; then integral f_n g -> 0 by absolute continuity while Phi(f_n) = n * integral_{1/2-1/n}^{1/2+1/n} g does not converge to the correct limit in general.'
                },
                {
                    id: 'ch09-ex13',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Weak Convergence in Lp',
                    question: 'Let 1 < p < infinity. Prove that a bounded sequence (f_n) in Lp(mu) has a weakly convergent subsequence. (This is the Eberlein-Smulian theorem for the reflexive case.)',
                    hint: 'Use separability of Lq and a diagonal argument. For each g_k in a countable dense subset of Lq, the sequence (integral f_n g_k) is bounded in R, so by Bolzano-Weierstrass it has a convergent subsequence. Diagonalize.',
                    solution: 'Let {g_k} be a countable dense subset of Lq. Since |integral f_n g_k| <= ||f_n||_p ||g_k||_q <= M ||g_k||_q, the sequence (integral f_n g_1) is bounded, so extract a subsequence where it converges. From that subsequence, extract a further subsequence where integral f_n g_2 converges. Diagonalize to get a subsequence (f_{n_j}) where integral f_{n_j} g_k converges for every k. By density and uniform boundedness of (f_{n_j}), the limit Lambda(g) = lim integral f_{n_j} g exists for all g in Lq and defines a bounded functional. By Riesz representation, Lambda(g) = integral f*g for some f in Lp. So f_{n_j} converges weakly to f.'
                }
            ]
        },
        // ============================================================
        // SECTION 5: Interpolation: Riesz-Thorin Theorem
        // ============================================================
        {
            id: 'ch09-sec05',
            title: 'Interpolation: The Riesz-Thorin Theorem',
            content: `
<div class="env-block intuition">
    <div class="env-title">Bridging Between Endpoints</div>
    <div class="env-body">
        <p>Suppose a linear operator is bounded on \\(L^{p_0}\\) and on \\(L^{p_1}\\). Is it automatically bounded on \\(L^p\\) for all \\(p\\) between \\(p_0\\) and \\(p_1\\)? The Riesz-Thorin interpolation theorem answers yes, and gives a precise bound: the operator norm on the intermediate space is at most a geometric interpolation of the endpoint norms. This principle, known as <em>complex interpolation</em>, is one of the most powerful tools in harmonic analysis and PDE theory.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Riesz-Thorin interpolation theorem, apply it to the Fourier transform (Hausdorff-Young inequality), and discuss the Marcinkiewicz interpolation theorem as a real-variable alternative.</p>

<h2>Three Lines Lemma</h2>

<p>The proof of Riesz-Thorin rests on a result from complex analysis: a bounded analytic function on a vertical strip attains its maximum on the boundary.</p>

<div class="env-block lemma">
    <div class="env-title">Lemma 9.18 (Hadamard Three Lines Lemma)</div>
    <div class="env-body">
        <p>Let \\(F\\) be a bounded, continuous function on the closed strip \\(S = \\{z \\in \\mathbb{C} : 0 \\le \\operatorname{Re}(z) \\le 1\\}\\), analytic on the interior. Suppose \\(|F(iy)| \\le M_0\\) and \\(|F(1 + iy)| \\le M_1\\) for all \\(y \\in \\mathbb{R}\\). Then for \\(0 \\le t \\le 1\\),</p>
        \\[|F(t + iy)| \\le M_0^{1-t} M_1^t \\quad \\text{for all } y \\in \\mathbb{R}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>Consider \\(G(z) = M_0^{z-1} M_1^{-z} F(z)\\) (assuming \\(M_0, M_1 > 0\\)). Then \\(|G| \\le 1\\) on both boundary lines. To handle the behavior as \\(|y| \\to \\infty\\), replace \\(G\\) by \\(G_\\varepsilon(z) = G(z) e^{\\varepsilon(z^2 - 1)}\\) which decays in the strip. By the maximum principle, \\(|G_\\varepsilon| \\le 1\\) on the strip. Letting \\(\\varepsilon \\to 0\\) gives \\(|G(z)| \\le 1\\), i.e., \\(|F(t+iy)| \\le M_0^{1-t} M_1^t\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>The Riesz-Thorin Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.19 (Riesz-Thorin Interpolation)</div>
    <div class="env-body">
        <p>Let \\(1 \\le p_0, p_1, q_0, q_1 \\le \\infty\\), and let \\(T\\) be a linear operator satisfying</p>
        \\[\\|Tf\\|_{q_0} \\le M_0 \\|f\\|_{p_0}, \\qquad \\|Tf\\|_{q_1} \\le M_1 \\|f\\|_{p_1}.\\]
        <p>For \\(0 < \\theta < 1\\), define the interpolated exponents by</p>
        \\[\\frac{1}{p} = \\frac{1-\\theta}{p_0} + \\frac{\\theta}{p_1}, \\qquad \\frac{1}{q} = \\frac{1-\\theta}{q_0} + \\frac{\\theta}{q_1}.\\]
        <p>Then \\(T: L^p \\to L^q\\) is bounded with</p>
        \\[\\|Tf\\|_q \\le M_0^{1-\\theta} M_1^\\theta \\|f\\|_p.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>By duality, \\(\\|Tf\\|_q = \\sup_{\\|g\\|_{q'} \\le 1} |\\int (Tf) g|\\). For simple functions \\(f = \\sum a_j \\chi_{E_j}\\) and \\(g = \\sum b_k \\chi_{F_k}\\), define analytic families</p>
        \\[f_z(x) = \\sum |a_j|^{p(1/p(z))} \\frac{a_j}{|a_j|} \\chi_{E_j}(x), \\qquad g_z(x) = \\sum |b_k|^{q'(1/q'(z))} \\frac{b_k}{|b_k|} \\chi_{F_k}(x),\\]
        <p>where \\(1/p(z) = (1-z)/p_0 + z/p_1\\). Set \\(F(z) = \\int (Tf_z) g_z \\, d\\mu\\). Then \\(F\\) is analytic on the strip \\(0 < \\operatorname{Re}(z) < 1\\), and the boundary estimates give \\(|F(iy)| \\le M_0\\), \\(|F(1+iy)| \\le M_1\\). The Three Lines Lemma yields \\(|F(\\theta)| \\le M_0^{1-\\theta} M_1^\\theta\\), and at \\(z = \\theta\\) we recover \\(f_\\theta = f\\), \\(g_\\theta = g\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>Application: Hausdorff-Young Inequality</h2>

<div class="env-block corollary">
    <div class="env-title">Corollary 9.20 (Hausdorff-Young Inequality)</div>
    <div class="env-body">
        <p>The Fourier transform \\(\\mathcal{F}\\) satisfies \\(\\|\\mathcal{F}f\\|_q \\le \\|f\\|_p\\) for \\(1 \\le p \\le 2\\) and \\(q = p/(p-1)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>The endpoint bounds are: \\(\\|\\mathcal{F}f\\|_\\infty \\le \\|f\\|_1\\) (trivial) and \\(\\|\\mathcal{F}f\\|_2 = \\|f\\|_2\\) (Plancherel/Parseval). Applying Riesz-Thorin with \\(p_0 = 1, q_0 = \\infty, p_1 = q_1 = 2, M_0 = M_1 = 1\\): for \\(\\theta \\in (0,1)\\), \\(1/p = 1 - \\theta/2\\), \\(1/q = \\theta/2\\), giving \\(1/p + 1/q = 1\\), and \\(\\|\\mathcal{F}f\\|_q \\le 1^{1-\\theta} \\cdot 1^\\theta \\cdot \\|f\\|_p = \\|f\\|_p\\). \\(\\blacksquare\\)</p>
    </div>
</div>

<h2>The Marcinkiewicz Alternative</h2>

<div class="env-block remark">
    <div class="env-title">Marcinkiewicz Interpolation (Real Method)</div>
    <div class="env-body">
        <p>The Marcinkiewicz theorem achieves similar conclusions under weaker hypotheses: it only requires <em>weak-type</em> bounds \\(\\mu(\\{|Tf| > \\lambda\\}) \\le (M_i \\|f\\|_{p_i}/\\lambda)^{q_i}\\) at the endpoints. The price is a slightly worse constant in the interpolated bound. This "real method" of interpolation avoids complex analysis entirely and is often easier to verify in applications (e.g., the Hardy-Littlewood maximal inequality).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-interpolation-diagram"></div>

<div class="viz-placeholder" data-viz="viz-three-lines"></div>`,
            visualizations: [
                {
                    id: 'viz-interpolation-diagram',
                    title: 'Interpolation Diagram: (1/p, 1/q) Plane',
                    description: 'The Riesz-Thorin theorem says that if T is bounded at two endpoint pairs (1/p_0, 1/q_0) and (1/p_1, 1/q_1), then it is bounded at all points on the line segment joining them. Drag theta to move along the segment and see how the operator norm bound M_0^{1-theta} * M_1^theta varies.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 420, scale: 350, originX: 80, originY: 380});
                        var theta = 0.5;
                        VizEngine.createSlider(controls, 'theta = ', 0.0, 1.0, 0.5, 0.01, function(v) { theta = v; });

                        // Endpoint data: (1/p_0, 1/q_0) = (1, 0) [L1 -> Linfty], (1/p_1, 1/q_1) = (0.5, 0.5) [L2 -> L2]
                        var x0 = 1.0, y0 = 0.0;
                        var x1 = 0.5, y1 = 0.5;
                        var M0 = 1.0, M1 = 1.0;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.25);
                            viz.drawAxes();

                            // Draw the admissible region
                            var ctx = viz.ctx;

                            // Line segment between endpoints
                            viz.drawSegment(x0, y0, x1, y1, viz.colors.blue, 2);

                            // Endpoints
                            viz.drawPoint(x0, y0, viz.colors.green, '(1/p0, 1/q0) = (1, 0)', 6);
                            viz.drawPoint(x1, y1, viz.colors.green, '(1/p1, 1/q1) = (1/2, 1/2)', 6);

                            // Interpolated point
                            var xTheta = (1 - theta) * x0 + theta * x1;
                            var yTheta = (1 - theta) * y0 + theta * y1;
                            viz.drawPoint(xTheta, yTheta, viz.colors.orange, '', 8);

                            // Compute interpolated exponents
                            var pInv = xTheta;
                            var qInv = yTheta;
                            var pVal = pInv > 0 ? 1 / pInv : Infinity;
                            var qVal = qInv > 0 ? 1 / qInv : Infinity;
                            var normBound = Math.pow(M0, 1 - theta) * Math.pow(M1, theta);

                            // Labels
                            viz.screenText('1/p', viz.width - 20, viz.originY + 20, viz.colors.white, 13);
                            viz.screenText('1/q', viz.originX + 20, 12, viz.colors.white, 13);

                            // Draw diagonal line 1/p + 1/q = 1 (duality line)
                            viz.drawSegment(0, 1, 1, 0, viz.colors.white + '33', 1, true);
                            viz.drawText('1/p+1/q=1', 0.15, 0.9, viz.colors.white + '55', 10);

                            // Draw line 1/q = 1/p (identity line)
                            viz.drawSegment(0, 0, 1, 1, viz.colors.white + '22', 1, true);

                            // Info box
                            viz.screenText('theta = ' + theta.toFixed(2), viz.width / 2, 18, viz.colors.white, 14);
                            var pStr = pVal > 100 ? 'inf' : pVal.toFixed(2);
                            var qStr = qVal > 100 ? 'inf' : qVal.toFixed(2);
                            viz.screenText('Interpolated: p = ' + pStr + ', q = ' + qStr, viz.width / 2, 38, viz.colors.orange, 13);
                            viz.screenText('||T||_{p->q} <= M0^{1-theta} * M1^theta = ' + normBound.toFixed(3), viz.width / 2, 56, viz.colors.teal, 12);

                            // Mark unit square boundaries
                            viz.drawSegment(0, 0, 1, 0, viz.colors.axis, 1);
                            viz.drawSegment(0, 0, 0, 1, viz.colors.axis, 1);
                            viz.drawSegment(1, 0, 1, 1, viz.colors.axis, 0.5, true);
                            viz.drawSegment(0, 1, 1, 1, viz.colors.axis, 0.5, true);
                        }

                        viz.animate(function() { draw(); });
                    }
                },
                {
                    id: 'viz-three-lines',
                    title: 'Hadamard Three Lines Lemma',
                    description: 'An analytic function F on the strip 0 <= Re(z) <= 1, bounded by M_0 on the left edge and M_1 on the right, satisfies |F(t+iy)| <= M_0^{1-t} M_1^t. Move the vertical line t inside the strip and see how the bound interpolates between M_0 and M_1.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 1, originX: 0, originY: 0});
                        var tVal = 0.5;
                        var M0 = 2.0;
                        var M1 = 5.0;
                        VizEngine.createSlider(controls, 't = ', 0.0, 1.0, 0.5, 0.01, function(v) { tVal = v; });
                        VizEngine.createSlider(controls, 'M0 = ', 0.5, 5.0, 2.0, 0.1, function(v) { M0 = v; });
                        VizEngine.createSlider(controls, 'M1 = ', 0.5, 10.0, 5.0, 0.1, function(v) { M1 = v; });

                        function draw() {
                            var ctx = viz.ctx;
                            viz.clear();

                            var W = viz.width;
                            var H = viz.height;
                            var padL = 60;
                            var padR = 40;
                            var padT = 50;
                            var padB = 50;
                            var stripW = W - padL - padR;
                            var stripH = H - padT - padB;

                            // Map (t, y) -> screen coords
                            // t in [0, 1], y in [-3, 3]
                            function toSx(t) { return padL + t * stripW; }
                            function toSy(y) { return padT + (3 - y) / 6 * stripH; }

                            // Draw strip background
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(toSx(0), padT, stripW, stripH);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(toSx(0), padT, stripW, stripH);

                            // Left boundary: Re(z) = 0
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(toSx(0), padT);
                            ctx.lineTo(toSx(0), padT + stripH);
                            ctx.stroke();

                            // Right boundary: Re(z) = 1
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(toSx(1), padT);
                            ctx.lineTo(toSx(1), padT + stripH);
                            ctx.stroke();

                            // Interpolated line: Re(z) = t
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(toSx(tVal), padT);
                            ctx.lineTo(toSx(tVal), padT + stripH);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw |F| as a heatmap-like contour
                            // Simulate: F(z) = M_0^{1-z} * M_1^z * sin(pi*z) as a toy example
                            var resolution = 4;
                            for (var ix = 0; ix < stripW; ix += resolution) {
                                for (var iy = 0; iy < stripH; iy += resolution) {
                                    var t = ix / stripW;
                                    var y = 3 - 6 * iy / stripH;
                                    // |F(t+iy)| for our toy function
                                    var bound = Math.pow(M0, 1 - t) * Math.pow(M1, t);
                                    // Simulated |F|: oscillating but bounded by the bound
                                    var modF = bound * (0.3 + 0.7 * Math.abs(Math.sin(Math.PI * t)) * Math.exp(-0.5 * y * y));
                                    var intensity = Math.min(modF / Math.max(M0, M1), 1.0);
                                    var r = Math.round(88 + 167 * intensity);
                                    var g = Math.round(166 - 80 * intensity);
                                    var b = Math.round(255 - 95 * intensity);
                                    ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.3)';
                                    ctx.fillRect(padL + ix, padT + iy, resolution, resolution);
                                }
                            }

                            // Bound curve
                            var bound = Math.pow(M0, 1 - tVal) * Math.pow(M1, tVal);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Hadamard Three Lines Lemma', W / 2, 18);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            ctx.textAlign = 'center';
                            ctx.fillText('|F| <= M0=' + M0.toFixed(1), toSx(0), padT + stripH + 18);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('|F| <= M1=' + M1.toFixed(1), toSx(1), padT + stripH + 18);

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('t=' + tVal.toFixed(2), toSx(tVal), padT + stripH + 18);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.textAlign = 'center';
                            ctx.fillText('Bound at t: M0^{1-t} * M1^t = ' + bound.toFixed(3), W / 2, padT + stripH + 38);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Re(z)', W / 2, padT + stripH + 48);
                            ctx.save();
                            ctx.translate(15, padT + stripH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Im(z)', 0, 0);
                            ctx.restore();

                            // y-axis ticks
                            ctx.textAlign = 'right';
                            for (var yy = -3; yy <= 3; yy++) {
                                var sy = toSy(yy);
                                ctx.fillText(yy.toString(), padL - 6, sy + 4);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(padL, sy);
                                ctx.lineTo(padL + stripW, sy);
                                ctx.stroke();
                            }
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch09-ex14',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Interpolation of Lp Norms (Log-Convexity)',
                    question: 'Let f be in L^{p_0} intersection L^{p_1} with 1 <= p_0 < p_1 <= infinity. For p_0 < p < p_1, define theta by 1/p = (1-theta)/p_0 + theta/p_1. Prove that ||f||_p <= ||f||_{p_0}^{1-theta} * ||f||_{p_1}^theta. (This is log-convexity of the Lp norm as a function of 1/p.)',
                    hint: 'Write |f|^p = |f|^{p(1-theta)/r_0} * |f|^{p*theta/r_1} for suitable exponents and apply Holder with conjugate pair (r_0, r_1) where r_0 = p_0/(p(1-theta)) and r_1 = p_1/(p*theta).',
                    solution: 'Write |f|^p = |f|^{a} * |f|^{b} where a = p(1-theta), b = p*theta. We need a*r = p_0 and b*s = p_1 with 1/r + 1/s = 1. Set r = p_0/a = p_0/(p(1-theta)) and s = p_1/b = p_1/(p*theta). Check: 1/r + 1/s = p(1-theta)/p_0 + p*theta/p_1 = p * (1/p) = 1 (by definition of theta). So by Holder: integral |f|^p = integral |f|^a * |f|^b <= (integral |f|^{ar})^{1/r} (integral |f|^{bs})^{1/s} = ||f||_{p_0}^{p(1-theta)} * ||f||_{p_1}^{p*theta}. Taking p-th root: ||f||_p <= ||f||_{p_0}^{1-theta} * ||f||_{p_1}^theta.'
                },
                {
                    id: 'ch09-ex15',
                    type: 'computation',
                    difficulty: 3,
                    title: 'Young Convolution Inequality via Interpolation',
                    question: 'Use the Riesz-Thorin theorem to prove Young convolution inequality: if f in L^p(R) and g in L^r(R) with 1/p + 1/r = 1 + 1/q (and 1 <= p, q, r <= infinity), then ||f * g||_q <= ||f||_p ||g||_r.',
                    hint: 'Fix g and consider T_g(f) = f * g. The endpoint estimates are: ||f * g||_infinity <= ||f||_r\' ||g||_r (where 1/r + 1/r\' = 1) by Holder, and ||f * g||_r <= ||f||_1 ||g||_r by direct estimation. Interpolate between these two endpoints.',
                    solution: 'Fix g in L^r. Define T_g(f) = f * g. Endpoint 1: By Holder, ||f * g||_infinity <= ||f||_{r\'} ||g||_r, so T_g: L^{r\'} -> L^infinity with norm <= ||g||_r (here p_0 = r\', q_0 = infinity). Endpoint 2: ||f * g||_r <= ||f||_1 ||g||_r (by Minkowski integral inequality), so T_g: L^1 -> L^r with norm <= ||g||_r (here p_1 = 1, q_1 = r). By Riesz-Thorin with parameter theta: 1/p = (1-theta)/r\' + theta/1 = (1-theta)(1-1/r) + theta and 1/q = (1-theta)/infinity + theta/r = theta/r. From the second equation theta = r/q. The bound is ||g||_r^{1-theta} ||g||_r^theta = ||g||_r. The condition 1/p + 1/r = 1 + 1/q follows from the exponent relations.'
                },
                {
                    id: 'ch09-ex16',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Failure of Riesz-Thorin at p = infinity',
                    question: 'Give an example of a sublinear operator T that is bounded on L^1(R) and on L^2(R) but is NOT bounded on L^p(R) for some 1 < p < 2. Why does this not contradict Riesz-Thorin?',
                    hint: 'Riesz-Thorin requires T to be linear (or at least sublinear with the right structure). Consider a carefully constructed sublinear operator. Alternatively, consider the fact that Riesz-Thorin applies to linear operators and explain why the hypothesis of linearity is essential.',
                    solution: 'Riesz-Thorin applies to LINEAR operators. A counterexample for sublinear operators: define T(f)(x) = sup_{r>0} (1/2r) integral_{x-r}^{x+r} |f(t)| dt (the Hardy-Littlewood maximal function). This is bounded on L^p for all 1 < p <= infinity, but only satisfies a weak-type (1,1) bound, not a strong L^1 -> L^1 bound. While this particular example is bounded for all p > 1, the point is that sublinear operators require the Marcinkiewicz theorem rather than Riesz-Thorin. For a true failure: T is sublinear, not linear, so Riesz-Thorin does not apply. The proof of Riesz-Thorin fundamentally uses the linearity of T in constructing the analytic family Tf_z.'
                }
            ]
        }
    ]
});
