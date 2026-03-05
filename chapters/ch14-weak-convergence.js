// === Chapter 14: Weak Convergence & Prokhorov's Theorem ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Weak Convergence & Prokhorov\'s Theorem',
    subtitle: 'Convergence in distribution, tightness, relative compactness, and the powerful interplay between them.',
    sections: [
        // ========== SECTION 1: Weak Convergence of Probability Measures ==========
        {
            id: 'ch14-sec01',
            title: 'Weak Convergence of Probability Measures',
            content: `

<div class="env-block intuition">
    <div class="env-title">From Pointwise to Distributional Convergence</div>
    <div class="env-body">
        <p>In probability, we often care not about the values of random variables on individual outcomes but about their distributions. Two random variables defined on completely different probability spaces can have the same distribution. Weak convergence captures the idea that the <em>distributions</em> of a sequence of random variables approach a limiting distribution. This is the natural topology on probability measures for the central limit theorem and many other asymptotic results. Unlike almost sure or \\(L^p\\) convergence, weak convergence does not require the random variables to live on a common probability space.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define weak convergence (convergence in distribution) of probability measures on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\), relate it to convergence of CDFs, and establish basic properties including the continuous mapping theorem.</p>

<h2>14.1 Weak Convergence of Probability Measures</h2>

<p>Let \\((S, d)\\) be a metric space equipped with its Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(S)\\). We denote by \\(\\mathcal{P}(S)\\) the collection of all Borel probability measures on \\(S\\). The central definition of this chapter is:</p>

<div class="env-block definition">
<strong>Definition 14.1.1 (Weak Convergence).</strong> A sequence \\(\\{\\mu_n\\}\\) in \\(\\mathcal{P}(S)\\) <em>converges weakly</em> to \\(\\mu \\in \\mathcal{P}(S)\\), written \\(\\mu_n \\Rightarrow \\mu\\), if for every bounded continuous function \\(f: S \\to \\mathbb{R}\\),
\\[
\\int_S f \\, d\\mu_n \\to \\int_S f \\, d\\mu \\quad \\text{as } n \\to \\infty.
\\]
Equivalently, if \\(X_n \\sim \\mu_n\\) and \\(X \\sim \\mu\\), we say \\(X_n\\) <em>converges in distribution</em> to \\(X\\), written \\(X_n \\xrightarrow{d} X\\).
</div>

<div class="env-block remark">
<strong>Remark 14.1.2.</strong> The notation \\(\\Rightarrow\\) for weak convergence is standard in probability (following Billingsley). In functional analysis, this would be called weak-* convergence in the dual of \\(C_b(S)\\). The "weak" refers to the fact that we test against continuous functions rather than all measurable functions; convergence against all bounded measurable functions would imply convergence in total variation, a much stronger condition.
</div>

<h3>Convergence of Distribution Functions</h3>

<p>On \\(\\mathbb{R}\\), weak convergence has a concrete characterization in terms of cumulative distribution functions (CDFs).</p>

<div class="env-block theorem">
<strong>Theorem 14.1.3 (CDF Characterization).</strong> Let \\(\\mu_n, \\mu\\) be probability measures on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) with CDFs \\(F_n, F\\). Then \\(\\mu_n \\Rightarrow \\mu\\) if and only if \\(F_n(x) \\to F(x)\\) at every continuity point \\(x\\) of \\(F\\).
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong>
<p>(\\(\\Rightarrow\\)) Suppose \\(\\mu_n \\Rightarrow \\mu\\) and \\(x\\) is a continuity point of \\(F\\). For \\(\\varepsilon > 0\\), construct a bounded continuous function \\(f_\\varepsilon\\) with \\(\\mathbf{1}_{(-\\infty, x]} \\le f_\\varepsilon \\le \\mathbf{1}_{(-\\infty, x+\\varepsilon]}\\). Then</p>
\\[
F_n(x) = \\mu_n((-\\infty, x]) \\le \\int f_\\varepsilon \\, d\\mu_n \\to \\int f_\\varepsilon \\, d\\mu \\le F(x + \\varepsilon).
\\]
<p>Similarly, a lower bound gives \\(F(x - \\varepsilon) \\le \\liminf F_n(x)\\). Sending \\(\\varepsilon \\to 0\\) and using right-continuity and left-continuity at \\(x\\) (which holds since \\(x\\) is a continuity point), we get \\(F_n(x) \\to F(x)\\).</p>
<p>(\\(\\Leftarrow\\)) Approximate bounded continuous functions by step functions. \\(\\square\\)</p>
</div>

<div class="viz-placeholder" data-viz="viz-weak-convergence-cdfs"></div>

<div class="env-block example">
<strong>Example 14.1.4.</strong> Let \\(X_n \\sim N(0, 1/n)\\). Then \\(X_n \\xrightarrow{d} \\delta_0\\) (the Dirac mass at zero). Indeed, the CDF \\(F_n(x) = \\Phi(x\\sqrt{n})\\) converges to \\(\\mathbf{1}_{[0,\\infty)}(x)\\) at every \\(x \\neq 0\\). At \\(x = 0\\), \\(F_n(0) = 1/2\\) for all \\(n\\), while \\(F(0) = 1\\), but \\(x = 0\\) is a discontinuity point of \\(F\\), so this does not violate convergence.
</div>

<div class="env-block theorem">
<strong>Theorem 14.1.5 (Continuous Mapping Theorem).</strong> If \\(X_n \\xrightarrow{d} X\\) and \\(g: \\mathbb{R} \\to \\mathbb{R}\\) is continuous (or more generally, continuous \\(\\mu_X\\)-a.e.), then \\(g(X_n) \\xrightarrow{d} g(X)\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> If \\(g\\) is continuous and \\(h\\) is bounded and continuous, then \\(h \\circ g\\) is bounded and continuous. Therefore \\(E[h(g(X_n))] = \\int h \\circ g \\, d\\mu_n \\to \\int h \\circ g \\, d\\mu = E[h(g(X))]\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 14.1.6.</strong> Weak convergence has an important non-property: \\(X_n \\xrightarrow{d} X\\) does <em>not</em> imply \\(E[X_n] \\to E[X]\\), since the identity function \\(f(x) = x\\) is continuous but unbounded. A counterexample: let \\(X_n\\) equal \\(n\\) with probability \\(1/n\\) and \\(0\\) otherwise; then \\(X_n \\xrightarrow{d} 0\\) but \\(E[X_n] = 1\\) for all \\(n\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-weak-convergence-cdfs',
                    title: 'CDFs Converging Weakly',
                    setup(body, controls) {
                        var engine = new VizEngine(body, {
                            scale: 50,
                            originX: 200,
                            originY: 280
                        });

                        var nVal = 1;
                        var animating = true;
                        var t = 0;

                        // Normal CDF approximation via error function
                        function erf(x) {
                            var sign = x < 0 ? -1 : 1;
                            x = Math.abs(x);
                            var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
                            var a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
                            var tv = 1.0 / (1.0 + p * x);
                            var y = 1.0 - (((((a5 * tv + a4) * tv) + a3) * tv + a2) * tv + a1) * tv * Math.exp(-x * x);
                            return sign * y;
                        }
                        function normalCDF(x, mu, sigma) {
                            return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
                        }

                        // CDF of N(0, 1/n) at value x
                        function Fn(x, n) {
                            if (n > 500) return x >= 0 ? 1 : 0;
                            var sigma = 1 / Math.sqrt(n);
                            return normalCDF(x, 0, sigma);
                        }

                        VizEngine.createSlider(controls, 'n', 1, 100, 1, 1, function(val) {
                            nVal = val;
                            animating = false;
                        });

                        var animBtn = VizEngine.createButton(controls, 'Animate n: 1 to 100', function() {
                            animating = true;
                            t = 0;
                        });

                        function draw(time) {
                            if (animating) {
                                t += 0.008;
                                nVal = Math.min(100, Math.max(1, Math.floor(1 + 99 * t)));
                                if (nVal >= 100) animating = false;
                            }

                            engine.clear();

                            // Custom axes for CDF plot
                            var ctx = engine.ctx;
                            var xMin = -4, xMax = 4;

                            // Grid
                            engine.drawGrid();
                            engine.drawAxes();

                            // Draw limiting CDF: Heaviside at 0
                            ctx.strokeStyle = engine.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var sLeft = engine.toScreen(xMin, 0);
                            var sZeroL = engine.toScreen(-0.01, 0);
                            ctx.moveTo(sLeft[0], sLeft[1]);
                            ctx.lineTo(sZeroL[0], sZeroL[1]);
                            ctx.stroke();
                            ctx.beginPath();
                            var sZeroR = engine.toScreen(0.01, 1);
                            var sRight = engine.toScreen(xMax, 1);
                            ctx.moveTo(sZeroR[0], sZeroR[1]);
                            ctx.lineTo(sRight[0], sRight[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw open/closed points at jump
                            var sJumpBot = engine.toScreen(0, 0);
                            var sJumpTop = engine.toScreen(0, 1);
                            ctx.beginPath();
                            ctx.arc(sJumpBot[0], sJumpBot[1], 4, 0, Math.PI * 2);
                            ctx.strokeStyle = engine.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.arc(sJumpTop[0], sJumpTop[1], 4, 0, Math.PI * 2);
                            ctx.fillStyle = engine.colors.orange;
                            ctx.fill();

                            // Draw F_n (CDF of N(0, 1/n))
                            engine.drawFunction(
                                function(x) { return Fn(x, nVal); },
                                xMin, xMax, engine.colors.blue, 2.5
                            );

                            // Labels
                            engine.screenText('Weak convergence: N(0, 1/n) => delta_0', engine.width / 2, 18, engine.colors.white, 14, 'center', 'top');
                            engine.screenText('n = ' + nVal, 14, 20, engine.colors.blue, 14, 'left', 'top');
                            engine.screenText('F_n (blue) = CDF of N(0, 1/n)', 14, 40, engine.colors.blue, 12, 'left', 'top');
                            engine.screenText('F (orange, dashed) = Heaviside at 0', 14, 58, engine.colors.orange, 12, 'left', 'top');
                            engine.screenText('F_n(x) -> F(x) at all x != 0', 14, 76, engine.colors.text, 11, 'left', 'top');
                        }

                        engine.animate(draw);
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(\\mu_n = \\text{Uniform}([0, 1/n])\\) converges weakly to \\(\\delta_0\\). Verify this both by the CDF criterion and by the definition using bounded continuous functions.',
                    hint: 'The CDF of \\(\\mu_n\\) is \\(F_n(x) = 0\\) for \\(x < 0\\), \\(F_n(x) = nx\\) for \\(0 \\le x \\le 1/n\\), and \\(F_n(x) = 1\\) for \\(x > 1/n\\). Check convergence at continuity points of the Heaviside function.',
                    solution: 'CDF approach: \\(F_n(x) = \\min(\\max(nx, 0), 1)\\). For \\(x < 0\\), \\(F_n(x) = 0 \\to 0 = F(x)\\). For \\(x > 0\\), eventually \\(1/n < x\\), so \\(F_n(x) = 1 \\to 1 = F(x)\\). The only discontinuity of \\(F\\) is at \\(x = 0\\), which we skip. Direct approach: for bounded continuous \\(f\\), \\(\\int f\\,d\\mu_n = n\\int_0^{1/n} f(x)\\,dx \\to f(0)\\) by continuity and the mean value property.'
                },
                {
                    question: 'Give an example showing that \\(X_n \\xrightarrow{d} X\\) does not imply \\(E[|X_n|^p] \\to E[|X|^p]\\) for \\(p \\ge 1\\). How can you modify the hypothesis to guarantee moment convergence?',
                    hint: 'Try \\(X_n\\) placing mass \\(1 - 1/n\\) at \\(0\\) and mass \\(1/n\\) at \\(n\\). For the second part, think about uniform integrability.',
                    solution: 'Let \\(P(X_n = n) = 1/n\\), \\(P(X_n = 0) = 1 - 1/n\\). Then \\(X_n \\xrightarrow{d} 0\\) since \\(P(X_n \\le x) \\to 1\\) for all \\(x > 0\\). But \\(E[X_n] = 1 \\not\\to 0\\), and \\(E[X_n^2] = n \\to \\infty\\). To guarantee \\(E[|X_n|^p] \\to E[|X|^p]\\), we need \\(X_n \\xrightarrow{d} X\\) together with uniform integrability of \\(\\{|X_n|^p\\}\\), i.e., \\(\\sup_n E[|X_n|^p \\mathbf{1}_{|X_n|>M}] \\to 0\\) as \\(M \\to \\infty\\).'
                },
                {
                    question: 'Prove that if \\(X_n \\xrightarrow{d} c\\) for a constant \\(c \\in \\mathbb{R}\\), then \\(X_n \\xrightarrow{P} c\\).',
                    hint: 'Use the CDF criterion. If the limit is \\(\\delta_c\\), then \\(F_n(c - \\varepsilon) \\to 0\\) and \\(F_n(c + \\varepsilon) \\to 1\\).',
                    solution: 'Let \\(\\varepsilon > 0\\). Since \\(c - \\varepsilon\\) and \\(c + \\varepsilon\\) are continuity points of \\(F = \\mathbf{1}_{[c,\\infty)}\\), we have \\(F_n(c + \\varepsilon) \\to F(c + \\varepsilon) = 1\\) and \\(F_n(c - \\varepsilon) \\to F(c - \\varepsilon) = 0\\). Therefore \\(P(|X_n - c| > \\varepsilon) = 1 - P(c - \\varepsilon < X_n \\le c + \\varepsilon) = 1 - [F_n(c+\\varepsilon) - F_n(c-\\varepsilon)] \\to 1 - [1 - 0] = 0\\).'
                },
                {
                    question: 'Let \\(X_n \\sim \\text{Bernoulli}(1/2 + 1/n)\\). Determine the weak limit of \\(X_n\\). Does \\(E[X_n] \\to E[X]\\) in this case? Explain why.',
                    hint: 'Compute the CDFs and check convergence at continuity points of the limit.',
                    solution: 'The CDF of \\(X_n\\) is \\(F_n(x) = 0\\) for \\(x < 0\\), \\(F_n(x) = 1/2 - 1/n\\) for \\(0 \\le x < 1\\), and \\(F_n(x) = 1\\) for \\(x \\ge 1\\). As \\(n \\to \\infty\\), \\(F_n(x) \\to F(x)\\) where \\(F\\) is the CDF of \\(\\text{Bernoulli}(1/2)\\), at every \\(x \\neq 0\\) and \\(x \\neq 1\\). So \\(X_n \\xrightarrow{d} \\text{Bernoulli}(1/2)\\). Here \\(E[X_n] = 1/2 + 1/n \\to 1/2 = E[X]\\). Moment convergence holds because the random variables are uniformly bounded (they take values in \\([0,1]\\)), which guarantees uniform integrability.'
                }
            ]
        },

        // ========== SECTION 2: Portmanteau Theorem ==========
        {
            id: 'ch14-sec02',
            title: 'Portmanteau Theorem: Equivalent Characterizations',
            content: `

<p class="section-bridge"><em>The definition of weak convergence via bounded continuous test functions is elegant but can be unwieldy. The Portmanteau theorem provides a suite of equivalent conditions, each useful in different contexts: closed sets, open sets, continuity sets, Lipschitz functions, and more.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Portmanteau theorem, giving several equivalent characterizations of weak convergence. Illustrate the necessity of each condition and how they are used in practice.</p>

<h2>14.2 The Portmanteau Theorem</h2>

<p>The following theorem is one of the most frequently used results in probability theory. The name "portmanteau" reflects that it packages many equivalent conditions into a single statement.</p>

<div class="env-block theorem">
<strong>Theorem 14.2.1 (Portmanteau Theorem).</strong> Let \\(\\mu_n, \\mu \\in \\mathcal{P}(S)\\) where \\((S,d)\\) is a metric space. The following are equivalent:
<ol>
<li>\\(\\mu_n \\Rightarrow \\mu\\) (i.e., \\(\\int f\\,d\\mu_n \\to \\int f\\,d\\mu\\) for all bounded continuous \\(f\\)).</li>
<li>\\(\\int f\\,d\\mu_n \\to \\int f\\,d\\mu\\) for all bounded <em>uniformly continuous</em> \\(f\\).</li>
<li>\\(\\int f\\,d\\mu_n \\to \\int f\\,d\\mu\\) for all bounded <em>Lipschitz</em> \\(f\\).</li>
<li>\\(\\limsup_n \\mu_n(F) \\le \\mu(F)\\) for every closed set \\(F \\subseteq S\\).</li>
<li>\\(\\liminf_n \\mu_n(G) \\ge \\mu(G)\\) for every open set \\(G \\subseteq S\\).</li>
<li>\\(\\mu_n(A) \\to \\mu(A)\\) for every \\(\\mu\\)-continuity set \\(A\\) (i.e., \\(\\mu(\\partial A) = 0\\)).</li>
</ol>
</div>

<div class="env-block proof">
<strong>Proof sketch (key implications).</strong>
<p><strong>(1) \\(\\Rightarrow\\) (4):</strong> Let \\(F\\) be closed. For each \\(k \\ge 1\\), define \\(f_k(x) = \\max(1 - k \\cdot d(x, F), 0)\\). Then \\(f_k\\) is bounded, continuous, \\(0 \\le f_k \\le 1\\), \\(f_k = 1\\) on \\(F\\), and \\(f_k \\downarrow \\mathbf{1}_F\\) pointwise. By (1), \\(\\int f_k\\,d\\mu_n \\to \\int f_k\\,d\\mu\\) for each \\(k\\). Since \\(\\mu_n(F) \\le \\int f_k\\,d\\mu_n\\), we get</p>
\\[
\\limsup_n \\mu_n(F) \\le \\limsup_n \\int f_k\\,d\\mu_n = \\int f_k\\,d\\mu.
\\]
<p>Sending \\(k \\to \\infty\\) and applying monotone convergence yields \\(\\limsup_n \\mu_n(F) \\le \\mu(F)\\).</p>
<p><strong>(4) \\(\\Leftrightarrow\\) (5):</strong> Take complements: \\(G = S \\setminus F\\).</p>
<p><strong>(4) + (5) \\(\\Rightarrow\\) (6):</strong> For a \\(\\mu\\)-continuity set \\(A\\), \\(\\mu(\\overline{A}) = \\mu(A^\\circ) + \\mu(\\partial A) = \\mu(A^\\circ)\\). Then
\\[\\mu(A^\\circ) \\le \\liminf_n \\mu_n(A) \\le \\limsup_n \\mu_n(A) \\le \\mu(\\overline{A}) = \\mu(A^\\circ),\\]
so \\(\\mu_n(A) \\to \\mu(A^\\circ) = \\mu(A)\\).</p>
<p><strong>(3) \\(\\Rightarrow\\) (2) \\(\\Rightarrow\\) (1):</strong> Immediate since Lipschitz \\(\\subset\\) uniformly continuous \\(\\subset\\) continuous.</p>
<p><strong>(6) \\(\\Rightarrow\\) (1) on \\(\\mathbb{R}\\):</strong> Intervals \\((-\\infty, x]\\) are \\(\\mu\\)-continuity sets for all but countably many \\(x\\). So \\(F_n(x) \\to F(x)\\) at all such points, which by the CDF characterization gives \\(\\mu_n \\Rightarrow \\mu\\). \\(\\square\\)</p>
</div>

<div class="viz-placeholder" data-viz="viz-portmanteau-sets"></div>

<div class="env-block example">
<strong>Example 14.2.2 (Closed Set Condition Fails for Open Sets).</strong> Let \\(\\mu_n = \\delta_{1/n}\\) and \\(\\mu = \\delta_0\\). Then \\(\\mu_n \\Rightarrow \\mu\\). The closed set \\(F = \\{0\\}\\) satisfies \\(\\limsup_n \\mu_n(\\{0\\}) = 0 \\le 1 = \\mu(\\{0\\})\\) (the inequality can be strict). However, for the open set \\(G = (-1, 0) \\cup (0, 1)\\), we have \\(\\mu_n(G) = 1\\) for all \\(n\\), yet \\(\\mu(G) = 0\\). This shows that the direction of the inequality in condition (4) matters and cannot be reversed for closed sets.
</div>

<div class="env-block example">
<strong>Example 14.2.3 (Continuity Sets).</strong> For \\(\\mu = N(0,1)\\), the boundary of \\(A = [a, b]\\) is \\(\\partial A = \\{a, b\\}\\), which has \\(\\mu\\)-measure zero (since the normal distribution has no atoms). Hence every interval \\([a,b]\\) is a \\(\\mu\\)-continuity set, and condition (6) gives \\(\\mu_n([a,b]) \\to \\mu([a,b])\\) for any sequence \\(\\mu_n \\Rightarrow \\mu\\). In contrast, if \\(\\mu = \\delta_0\\), then \\(A = [0, 1]\\) has \\(\\partial A = \\{0, 1\\}\\) with \\(\\mu(\\{0\\}) = 1 \\neq 0\\), so \\(A\\) is not a \\(\\mu\\)-continuity set.
</div>

<div class="env-block definition">
<strong>Definition 14.2.4 (Levy Metric).</strong> For probability measures \\(\\mu, \\nu\\) on \\(\\mathbb{R}\\) with CDFs \\(F, G\\), the <em>Levy metric</em> is
\\[
d_L(\\mu, \\nu) = \\inf\\{\\varepsilon > 0 : F(x - \\varepsilon) - \\varepsilon \\le G(x) \\le F(x + \\varepsilon) + \\varepsilon \\text{ for all } x\\}.
\\]
This metrizes weak convergence on \\(\\mathcal{P}(\\mathbb{R})\\): \\(\\mu_n \\Rightarrow \\mu\\) if and only if \\(d_L(\\mu_n, \\mu) \\to 0\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-portmanteau-sets',
                    title: 'Portmanteau: Closed vs Open Set Conditions',
                    setup(body, controls) {
                        var engine = new VizEngine(body, {
                            scale: 80,
                            originX: 250,
                            originY: 200
                        });

                        var nVal = 3;

                        VizEngine.createSlider(controls, 'n', 1, 30, 3, 1, function(val) {
                            nVal = val;
                        });

                        function draw() {
                            engine.clear();

                            var ctx = engine.ctx;
                            var W = engine.width, H = engine.height;

                            // Title
                            engine.screenText('Portmanteau: delta_{1/n} => delta_0', W / 2, 16, engine.colors.white, 14, 'center', 'top');

                            // Draw the real line
                            engine.drawAxes();

                            // Mark point 1/n
                            var xn = 1 / nVal;
                            var s0 = engine.toScreen(0, 0);
                            var sn = engine.toScreen(xn, 0);

                            // Closed set F = {0}: shade a small region around 0
                            ctx.fillStyle = engine.colors.red + '33';
                            var fLeft = engine.toScreen(-0.1, 0);
                            var fRight = engine.toScreen(0.1, 0);
                            ctx.fillRect(fLeft[0], s0[1] - 50, fRight[0] - fLeft[0], 100);
                            engine.screenText('F = {0}', s0[0], s0[1] - 60, engine.colors.red, 12, 'center', 'bottom');

                            // Open set G = (-1,0) union (0,1): shade in green
                            var gLeft = engine.toScreen(-1, 0);
                            var gRight = engine.toScreen(1, 0);
                            ctx.fillStyle = engine.colors.green + '22';
                            ctx.fillRect(gLeft[0], s0[1] + 20, s0[0] - gLeft[0] - 2, 40);
                            ctx.fillRect(s0[0] + 2, s0[1] + 20, gRight[0] - s0[0] - 2, 40);
                            engine.screenText('G = (-1,0) U (0,1)', (gLeft[0] + gRight[0]) / 2, s0[1] + 72, engine.colors.green, 12, 'center', 'top');

                            // Draw delta_{1/n} as an arrow at 1/n
                            engine.drawSegment(xn, 0, xn, 2.0, engine.colors.blue, 3);
                            engine.drawPoint(xn, 2.0, engine.colors.blue, null, 6);
                            engine.screenText('mu_n = delta_{1/n}', sn[0] + 10, sn[1] - 170, engine.colors.blue, 12, 'left', 'bottom');
                            engine.screenText('1/n = ' + xn.toFixed(3), sn[0], sn[1] + 14, engine.colors.blue, 11, 'center', 'top');

                            // Draw delta_0 as a dashed arrow at 0
                            ctx.setLineDash([4, 3]);
                            engine.drawSegment(0, 0, 0, 2.0, engine.colors.orange, 2);
                            ctx.setLineDash([]);
                            engine.drawPoint(0, 2.0, engine.colors.orange, null, 5);
                            engine.screenText('mu = delta_0', s0[0] - 12, s0[1] - 170, engine.colors.orange, 12, 'right', 'bottom');

                            // Info panel
                            var muNofF = (nVal === Infinity) ? 1 : 0;
                            var muNofG = 1;
                            if (nVal >= 1) { muNofF = 0; muNofG = 1; }

                            engine.screenText('mu_n(F) = ' + muNofF + '  <=  mu(F) = 1   [closed set inequality holds]', W / 2, H - 50, engine.colors.red, 12, 'center', 'bottom');
                            engine.screenText('mu_n(G) = ' + muNofG + '  >=  mu(G) = 0   [open set inequality holds]', W / 2, H - 32, engine.colors.green, 12, 'center', 'bottom');
                            engine.screenText('Note: mu_n({0}) = 0 < 1 = mu({0}): strict inequality for closed sets is allowed', W / 2, H - 12, engine.colors.text, 10, 'center', 'bottom');
                        }

                        engine.animate(draw);
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\mu_n = (1 - 1/n)\\delta_0 + (1/n)\\delta_n\\). Show that \\(\\mu_n \\Rightarrow \\delta_0\\) but \\(\\int x\\,d\\mu_n = 1\\) for all \\(n\\). Which Portmanteau condition is easiest to verify?',
                    hint: 'Use condition (4) or (5). For any closed set \\(F\\) not containing \\(0\\), \\(\\mu_n(F) \\to 0\\). For \\(F\\) containing \\(0\\), \\(\\limsup \\mu_n(F) \\le 1 = \\mu(F)\\).',
                    solution: 'Use the closed set condition (4). If \\(0 \\notin F\\), then \\(\\mu_n(F) \\le 1/n \\to 0 = \\delta_0(F)\\). If \\(0 \\in F\\), then \\(\\mu_n(F) \\le 1\\) and \\(\\delta_0(F) = 1\\), so \\(\\limsup \\mu_n(F) \\le 1 = \\delta_0(F)\\). Hence \\(\\mu_n \\Rightarrow \\delta_0\\). Yet \\(\\int x\\,d\\mu_n = 0 \\cdot (1-1/n) + n \\cdot (1/n) = 1\\), while \\(\\int x\\,d\\delta_0 = 0\\). The identity function \\(f(x) = x\\) is unbounded, so the conclusion \\(\\int f\\,d\\mu_n \\to \\int f\\,d\\mu\\) is not guaranteed.'
                },
                {
                    question: 'Prove that conditions (4) and (5) of the Portmanteau theorem are equivalent by a complementation argument.',
                    hint: 'If \\(F\\) is closed, then \\(G = S \\setminus F\\) is open, and \\(\\mu_n(G) = 1 - \\mu_n(F)\\).',
                    solution: 'Assume (4). Let \\(G\\) be open and set \\(F = S \\setminus G\\), which is closed. Then \\(\\limsup_n \\mu_n(F) \\le \\mu(F)\\), so \\(\\limsup_n (1 - \\mu_n(G)) \\le 1 - \\mu(G)\\), giving \\(1 - \\liminf_n \\mu_n(G) \\le 1 - \\mu(G)\\), hence \\(\\liminf_n \\mu_n(G) \\ge \\mu(G)\\), which is (5). The reverse implication is identical with roles swapped.'
                },
                {
                    question: 'Show that the set of \\(\\mu\\)-continuity sets forms an algebra (closed under finite unions, intersections, and complements).',
                    hint: 'Use the fact that \\(\\partial(A \\cup B) \\subseteq \\partial A \\cup \\partial B\\), \\(\\partial(A \\cap B) \\subseteq \\partial A \\cup \\partial B\\), and \\(\\partial(A^c) = \\partial A\\).',
                    solution: 'Clearly \\(\\partial(A^c) = \\partial A\\), so if \\(\\mu(\\partial A) = 0\\), then \\(\\mu(\\partial(A^c)) = 0\\). For unions: \\(\\partial(A \\cup B) \\subseteq \\partial A \\cup \\partial B\\) (any boundary point of \\(A \\cup B\\) must be a boundary point of \\(A\\) or \\(B\\)). Since \\(\\mu(\\partial A \\cup \\partial B) \\le \\mu(\\partial A) + \\mu(\\partial B) = 0\\), we have \\(\\mu(\\partial(A \\cup B)) = 0\\). Similarly for intersections: \\(A \\cap B = (A^c \\cup B^c)^c\\), and the result follows from the previous two properties. Closure under finite unions/intersections follows by induction.'
                }
            ]
        },

        // ========== SECTION 3: Tightness and Relative Compactness ==========
        {
            id: 'ch14-sec03',
            title: 'Tightness and Relative Compactness',
            content: `

<p class="section-bridge"><em>Weak convergence asks whether a specific limit exists. In applications (especially proving the CLT or convergence of stochastic processes), we often need a compactness argument: extract a convergent subsequence first, then identify the limit. Tightness is the condition that makes this possible.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define tightness of families of probability measures, prove that tightness implies sequential compactness (relative compactness in the weak topology), and develop criteria for tightness on \\(\\mathbb{R}\\) and \\(\\mathbb{R}^d\\).</p>

<h2>14.3 Tightness and Relative Compactness</h2>

<h3>Tightness: Keeping Mass from Escaping</h3>

<p>The essential obstacle to weak convergence is the possibility that probability mass "escapes to infinity." Tightness is precisely the condition that prevents this.</p>

<div class="env-block definition">
<strong>Definition 14.3.1 (Tightness).</strong> A family \\(\\Pi \\subseteq \\mathcal{P}(S)\\) is <em>tight</em> if for every \\(\\varepsilon > 0\\), there exists a compact set \\(K \\subseteq S\\) such that
\\[
\\inf_{\\mu \\in \\Pi} \\mu(K) \\ge 1 - \\varepsilon.
\\]
Equivalently, \\(\\sup_{\\mu \\in \\Pi} \\mu(K^c) \\le \\varepsilon\\).
</div>

<div class="env-block remark">
<strong>Remark 14.3.2.</strong> A single probability measure on a metric space is always tight (this is a consequence of regularity; see Chapter 2). The content of tightness is the <em>uniformity</em> over the family \\(\\Pi\\): the same compact set \\(K\\) works for all measures simultaneously.
</div>

<div class="env-block example">
<strong>Example 14.3.3.</strong>
<ol>
<li><strong>Tight:</strong> \\(\\{N(0, \\sigma^2) : \\sigma \\in [1, 2]\\}\\) is tight. For any \\(\\varepsilon > 0\\), the compact set \\(K = [-M, M]\\) with \\(M\\) large enough satisfies \\(\\Phi(M/2) - \\Phi(-M/2) \\ge 1 - \\varepsilon\\), and the narrowest distribution (\\(\\sigma = 2\\)) places the least mass on \\(K\\).</li>
<li><strong>Not tight:</strong> \\(\\{\\delta_n : n \\ge 1\\}\\) is not tight. Any compact \\(K \\subseteq \\mathbb{R}\\) is bounded, so for large enough \\(n\\), \\(\\delta_n(K) = 0\\).</li>
<li><strong>Not tight:</strong> \\(\\{N(n, 1) : n \\ge 1\\}\\) is not tight; the means drift to infinity.</li>
</ol>
</div>

<div class="viz-placeholder" data-viz="viz-tightness-mass"></div>

<h3>Tightness on \\(\\mathbb{R}\\)</h3>

<div class="env-block theorem">
<strong>Proposition 14.3.4 (Tightness Criterion on \\(\\mathbb{R}\\)).</strong> A family \\(\\Pi \\subseteq \\mathcal{P}(\\mathbb{R})\\) is tight if and only if
\\[
\\lim_{M \\to \\infty} \\sup_{\\mu \\in \\Pi} \\mu(\\{|x| > M\\}) = 0.
\\]
Equivalently, in terms of CDFs: for every \\(\\varepsilon > 0\\), there exists \\(M\\) such that \\(\\sup_{\\mu \\in \\Pi} [F_\\mu(-M) + 1 - F_\\mu(M)] \\le \\varepsilon\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> The compact subsets of \\(\\mathbb{R}\\) are exactly the closed bounded sets. So \\(\\Pi\\) is tight iff for every \\(\\varepsilon > 0\\), there exists \\(M > 0\\) with \\(\\mu([-M, M]) \\ge 1 - \\varepsilon\\) for all \\(\\mu \\in \\Pi\\), which is equivalent to \\(\\mu(\\{|x| > M\\}) \\le \\varepsilon\\) uniformly. \\(\\square\\)
</div>

<h3>Relative Compactness</h3>

<div class="env-block definition">
<strong>Definition 14.3.5 (Relative Compactness).</strong> A family \\(\\Pi \\subseteq \\mathcal{P}(S)\\) is <em>relatively compact</em> (or <em>relatively sequentially compact</em>) if every sequence in \\(\\Pi\\) has a weakly convergent subsequence (with limit in \\(\\mathcal{P}(S)\\)).
</div>

<div class="env-block theorem">
<strong>Theorem 14.3.6 (Helly's Selection Theorem).</strong> Every tight sequence \\(\\{\\mu_n\\}\\) in \\(\\mathcal{P}(\\mathbb{R})\\) has a subsequence that converges weakly.
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong>
<p>Let \\(F_n\\) be the CDF of \\(\\mu_n\\). By a diagonal argument on a countable dense set \\(\\{q_k\\} \\subseteq \\mathbb{R}\\):</p>
<ol>
<li>Since \\(F_n(q_1) \\in [0,1]\\) for all \\(n\\), by Bolzano-Weierstrass there is a subsequence \\(\\{n_{1,j}\\}\\) with \\(F_{n_{1,j}}(q_1) \\to a_1\\).</li>
<li>From \\(\\{n_{1,j}\\}\\), extract \\(\\{n_{2,j}\\}\\) with \\(F_{n_{2,j}}(q_2) \\to a_2\\).</li>
<li>Continue and take the diagonal subsequence \\(n_k = n_{k,k}\\). Then \\(F_{n_k}(q) \\to G(q)\\) for all \\(q \\in \\{q_k\\}\\).</li>
<li>Define \\(F(x) = \\inf\\{G(q) : q > x, q \\in \\{q_k\\}\\}\\). This is right-continuous and nondecreasing.</li>
<li>Tightness ensures \\(F(-\\infty) = 0\\) and \\(F(+\\infty) = 1\\), so \\(F\\) is a valid CDF.</li>
<li>Then \\(F_{n_k}(x) \\to F(x)\\) at continuity points of \\(F\\). \\(\\square\\)</li>
</ol>
</div>

<div class="env-block remark">
<strong>Remark 14.3.7.</strong> Without tightness, step 5 can fail: the diagonal limit \\(G\\) may satisfy \\(G(-\\infty) > 0\\) or \\(G(+\\infty) < 1\\), meaning mass has "leaked to infinity." For example, \\(F_n\\) for \\(\\delta_n\\) has \\(F_n(q) \\to 0\\) for every fixed \\(q\\), so \\(G \\equiv 0\\), which is not a CDF.
</div>
`,
            visualizations: [
                {
                    id: 'viz-tightness-mass',
                    title: 'Tightness: Mass Concentration in Compact Sets',
                    setup(body, controls) {
                        var engine = new VizEngine(body, {
                            scale: 40,
                            originX: 250,
                            originY: 260
                        });

                        var familyType = 0; // 0 = tight, 1 = not tight (shifting means)
                        var epsilon = 0.05;
                        var Mval = 4;

                        VizEngine.createSlider(controls, 'M (compact set [-M,M])', 1, 10, 4, 0.5, function(val) { Mval = val; });
                        VizEngine.createSlider(controls, 'epsilon', 0.01, 0.3, 0.05, 0.01, function(val) { epsilon = val; });
                        VizEngine.createButton(controls, 'Tight family', function() { familyType = 0; });
                        VizEngine.createButton(controls, 'Non-tight family', function() { familyType = 1; });

                        function normalPDF(x, mu, sigma) {
                            return Math.exp(-0.5 * ((x - mu) / sigma) * ((x - mu) / sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                        }

                        function draw() {
                            engine.clear();
                            engine.drawGrid();
                            engine.drawAxes();

                            var ctx = engine.ctx;

                            // Shade the compact set [-M, M]
                            var sLeft = engine.toScreen(-Mval, 0);
                            var sRight = engine.toScreen(Mval, 0);
                            var sTop = engine.toScreen(0, 6);
                            ctx.fillStyle = engine.colors.teal + '18';
                            ctx.fillRect(sLeft[0], sTop[1], sRight[0] - sLeft[0], sLeft[1] - sTop[1]);
                            ctx.strokeStyle = engine.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sLeft[0], sTop[1]);
                            ctx.lineTo(sLeft[0], sLeft[1]);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sRight[0], sTop[1]);
                            ctx.lineTo(sRight[0], sRight[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            engine.screenText('K = [-' + Mval.toFixed(1) + ', ' + Mval.toFixed(1) + ']', (sLeft[0] + sRight[0]) / 2, sTop[1] - 5, engine.colors.teal, 12, 'center', 'bottom');

                            if (familyType === 0) {
                                // Tight family: N(0, sigma^2) with sigma in [0.5, 3]
                                var sigmas = [0.5, 1.0, 1.5, 2.0, 3.0];
                                var colors = [engine.colors.blue, engine.colors.purple, engine.colors.orange, engine.colors.green, engine.colors.pink];
                                var allInside = true;
                                for (var i = 0; i < sigmas.length; i++) {
                                    var sig = sigmas[i];
                                    var col = colors[i];
                                    engine.drawFunction(
                                        function(x) { return normalPDF(x, 0, sig); },
                                        -10, 10, col, 2
                                    );
                                    // Compute mass outside [-M, M] via approximation
                                    var massOut = 0;
                                    var steps = 400;
                                    for (var j = 0; j <= steps; j++) {
                                        var x = -15 + 30 * j / steps;
                                        if (Math.abs(x) > Mval) {
                                            massOut += normalPDF(x, 0, sig) * (30 / steps);
                                        }
                                    }
                                    if (massOut > epsilon) allInside = false;
                                }

                                engine.screenText('TIGHT: {N(0, s^2) : s in [0.5, 3]}', engine.width / 2, 16, engine.colors.white, 13, 'center', 'top');
                                var statusColor = allInside ? engine.colors.green : engine.colors.yellow;
                                var statusText = allInside ? 'All densities have mass >= 1 - eps in K' : 'Increase M to capture 1 - eps mass for all';
                                engine.screenText(statusText, engine.width / 2, engine.height - 14, statusColor, 11, 'center', 'bottom');
                            } else {
                                // Not tight: N(n, 1) for n = 0, 2, 4, 6, 8
                                var means = [0, 2, 4, 6, 8];
                                var colors2 = [engine.colors.blue, engine.colors.purple, engine.colors.orange, engine.colors.green, engine.colors.pink];
                                for (var i = 0; i < means.length; i++) {
                                    var mu = means[i];
                                    (function(m, c) {
                                        engine.drawFunction(
                                            function(x) { return normalPDF(x, m, 1); },
                                            -5, 12, c, 2
                                        );
                                    })(mu, colors2[i]);
                                }

                                engine.screenText('NOT TIGHT: {N(n, 1) : n = 0, 2, 4, ...}', engine.width / 2, 16, engine.colors.white, 13, 'center', 'top');
                                engine.screenText('Mass escapes to infinity: no single K works for all measures', engine.width / 2, engine.height - 14, engine.colors.red, 11, 'center', 'bottom');
                            }
                        }

                        engine.animate(draw);
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that if \\(\\{X_n\\}\\) is a sequence of random variables with \\(\\sup_n E[|X_n|^p] < \\infty\\) for some \\(p > 0\\), then the laws \\(\\{\\mathcal{L}(X_n)\\}\\) form a tight family.',
                    hint: 'Use Markov\'s inequality: \\(P(|X_n| > M) \\le E[|X_n|^p] / M^p\\).',
                    solution: 'Let \\(C = \\sup_n E[|X_n|^p] < \\infty\\). By Markov\'s inequality, \\(P(|X_n| > M) \\le E[|X_n|^p] / M^p \\le C / M^p\\). Given \\(\\varepsilon > 0\\), choose \\(M = (C/\\varepsilon)^{1/p}\\). Then \\(\\sup_n P(|X_n| > M) \\le \\varepsilon\\), so \\(\\sup_n \\mu_n([-M, M]^c) \\le \\varepsilon\\). This is exactly the tightness criterion on \\(\\mathbb{R}\\).'
                },
                {
                    question: 'Show that the family \\(\\{\\text{Exp}(\\lambda) : \\lambda \\ge 1\\}\\) is tight but \\(\\{\\text{Exp}(\\lambda) : \\lambda > 0\\}\\) is not tight.',
                    hint: 'For \\(\\text{Exp}(\\lambda)\\), \\(P(X > M) = e^{-\\lambda M}\\). Consider what happens as \\(\\lambda \\to 0\\).',
                    solution: 'For \\(\\lambda \\ge 1\\): \\(P(X > M) = e^{-\\lambda M} \\le e^{-M}\\). Given \\(\\varepsilon > 0\\), choose \\(M = -\\ln \\varepsilon\\). Then \\(\\sup_{\\lambda \\ge 1} P(X > M) \\le e^{-M} = \\varepsilon\\), so the family is tight. For \\(\\lambda > 0\\): given any \\(M > 0\\), \\(P(X > M) = e^{-\\lambda M} \\to 1\\) as \\(\\lambda \\to 0^+\\). So \\(\\sup_{\\lambda > 0} P(X > M) = 1\\) for every \\(M\\), and the family fails to be tight.'
                },
                {
                    question: 'Explain precisely where the proof of Helly\'s selection theorem fails without the tightness hypothesis. Construct a concrete counterexample.',
                    hint: 'Consider \\(\\mu_n = \\delta_n\\). Apply the diagonal argument and see what happens to the limiting function \\(G\\).',
                    solution: 'Take \\(\\mu_n = \\delta_n\\) with CDF \\(F_n(x) = \\mathbf{1}_{[n,\\infty)}(x)\\). For any fixed rational \\(q\\), eventually \\(n > q\\), so \\(F_n(q) = 0\\) for large \\(n\\). The diagonal limit gives \\(G(q) = 0\\) for all \\(q \\in \\mathbb{Q}\\). The right-continuous envelope \\(F(x) = 0\\) for all \\(x\\), which fails \\(F(+\\infty) = 1\\). The mass escapes: \\(\\mu_n([-M, M]) = 0\\) for \\(n > M\\). Tightness is needed precisely to guarantee \\(F(-\\infty) = 0\\) and \\(F(+\\infty) = 1\\), ensuring the subsequential limit is a genuine probability measure.'
                },
                {
                    question: 'Prove that a tight family \\(\\Pi \\subseteq \\mathcal{P}(\\mathbb{R})\\) has uniformly bounded first absolute moments if and only if \\(\\sup_{\\mu \\in \\Pi} \\int |x|\\,d\\mu < \\infty\\). Show that tightness alone does not imply uniform moment bounds.',
                    hint: 'For the counterexample, consider mixing a point mass at \\(0\\) with a heavy tail.',
                    solution: 'Tightness alone does not imply \\(\\sup \\int |x|\\,d\\mu < \\infty\\). Example: \\(\\mu_n = (1 - 1/n)\\delta_0 + (1/n)\\delta_{n^2}\\). This is tight: for any \\(\\varepsilon > 0\\), choose \\(M\\) large; then \\(\\mu_n([-M,M]^c) \\le 1/n \\to 0\\), and since finitely many \\(n\\) may need a larger \\(M\\), we can handle those individually. But \\(\\int |x|\\,d\\mu_n = n^2/n = n \\to \\infty\\). Conversely, if \\(\\sup \\int |x|\\,d\\mu < C\\), then by Markov\'s inequality, \\(\\mu([-M,M]^c) \\le C/M\\), giving tightness with uniformly bounded first moments.'
                }
            ]
        },

        // ========== SECTION 4: Prokhorov's Theorem ==========
        {
            id: 'ch14-sec04',
            title: 'Prokhorov\'s Theorem',
            content: `

<p class="section-bridge"><em>Helly's selection theorem showed that tight sequences on \\(\\mathbb{R}\\) have convergent subsequences. Prokhorov's theorem is the grand generalization: on complete separable metric spaces (Polish spaces), tightness and relative compactness are equivalent. This is the fundamental compactness theorem for probability measures.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Prokhorov's theorem, establishing the equivalence of tightness and relative compactness for families of probability measures on Polish spaces.</p>

<h2>14.4 Prokhorov's Theorem</h2>

<h3>The Main Result</h3>

<div class="env-block theorem">
<strong>Theorem 14.4.1 (Prokhorov's Theorem).</strong> Let \\((S, d)\\) be a Polish space (complete, separable metric space). A family \\(\\Pi \\subseteq \\mathcal{P}(S)\\) is relatively compact in the topology of weak convergence if and only if it is tight.
</div>

<div class="env-block remark">
<strong>Remark 14.4.2.</strong> The theorem has two directions:
<ul>
<li><strong>Direct direction (Tightness \\(\\Rightarrow\\) Relative compactness):</strong> This is the hard and useful direction. It generalizes Helly's selection theorem from \\(\\mathbb{R}\\) to arbitrary Polish spaces.</li>
<li><strong>Converse (Relative compactness \\(\\Rightarrow\\) Tightness):</strong> This direction holds on any metric space (no completeness or separability needed) and is relatively straightforward.</li>
</ul>
</div>

<div class="env-block proof">
<strong>Proof of the converse (Relative compactness \\(\\Rightarrow\\) Tightness).</strong>
<p>Suppose \\(\\Pi\\) is not tight. Then there exists \\(\\varepsilon > 0\\) such that for every compact \\(K\\), \\(\\sup_{\\mu \\in \\Pi} \\mu(K^c) > \\varepsilon\\). In particular, for each \\(n\\), taking \\(K_n = \\overline{B(x_0, n)}\\), there exists \\(\\mu_n \\in \\Pi\\) with \\(\\mu_n(K_n^c) > \\varepsilon\\). Any subsequence of \\(\\{\\mu_n\\}\\) that converges weakly to some \\(\\mu\\) would satisfy</p>
\\[
\\mu(K_n^c) \\ge \\limsup_{k} \\mu_{n_k}(K_n^c) \\ge \\varepsilon
\\]
<p>for all \\(n\\) (by the Portmanteau theorem applied to the closed set \\(K_n^c = S \\setminus B(x_0, n)\\), wait: this is an open set). We need to be more careful. Since \\(\\{x : d(x, x_0) \\ge n\\}\\) is closed, the Portmanteau limsup bound gives \\(\\mu(\\{d(x,x_0) \\ge n\\}) \\ge \\limsup \\mu_{n_k}(\\{d(x,x_0) \\ge n\\})\\). But actually for large \\(k\\), \\(\\mu_{n_k}\\) may not have mass outside \\(K_n\\). The proper argument: If \\(\\mu_{n_k} \\Rightarrow \\mu\\), then \\(\\mu\\) is a finite measure on \\(S\\). Since \\(\\mu(S) = 1\\), we have \\(\\mu(K_n) \\to 1\\). But along a fixed subsequence, the measures \\(\\mu_{n_k}\\) eventually have indices \\(n_k \\ge n\\), and \\(\\mu_{n_k}(K_{n_k}^c) > \\varepsilon\\). By the closed set criterion applied to \\(K_{n_k}^c\\) (which depends on \\(k\\); this requires a different approach).</p>

<p>Here is the clean argument. Suppose \\(\\Pi\\) is relatively compact and fix \\(\\varepsilon > 0\\). We want a compact \\(K\\) with \\(\\mu(K) \\ge 1 - \\varepsilon\\) for all \\(\\mu \\in \\Pi\\). Since \\(S\\) is separable, for each \\(m \\ge 1\\), \\(S = \\bigcup_{i=1}^\\infty B(x_i^{(m)}, 1/m)\\). For each \\(m\\), choose \\(N_m\\) such that \\(\\mu\\bigl(\\bigcup_{i=1}^{N_m} B(x_i^{(m)}, 1/m)\\bigr) \\ge 1 - \\varepsilon/2^m\\) for all \\(\\mu \\in \\Pi\\). If we cannot do this for some \\(m\\), then there exist \\(\\mu_n \\in \\Pi\\) with \\(\\mu_n\\bigl(\\bigcup_{i=1}^n B(x_i^{(m)}, 1/m)\\bigr) < 1 - \\varepsilon/2^m\\). By relative compactness, \\(\\mu_{n_k} \\Rightarrow \\mu\\). By the Portmanteau open set condition, \\(\\mu\\bigl(\\bigcup_{i=1}^n B(x_i^{(m)}, 1/m)\\bigr) \\le \\liminf \\mu_{n_k}\\bigl(\\bigcup_{i=1}^n\\cdots\\bigr) \\le 1 - \\varepsilon/2^m\\) for all \\(n\\). Sending \\(n \\to \\infty\\) gives \\(\\mu(S) \\le 1 - \\varepsilon/2^m\\), contradicting \\(\\mu(S) = 1\\). So \\(N_m\\) exists for each \\(m\\).</p>

<p>Set \\(K = \\bigcap_{m=1}^\\infty \\overline{\\bigcup_{i=1}^{N_m} B(x_i^{(m)}, 1/m)}\\). Then \\(K\\) is closed and totally bounded (for each \\(1/m\\), it is covered by \\(N_m\\) balls of radius \\(2/m\\)), hence compact (since \\(S\\) is complete). And \\(\\mu(K^c) \\le \\sum_m \\varepsilon/2^m = \\varepsilon\\) for all \\(\\mu \\in \\Pi\\). \\(\\square\\)</p>
</div>

<div class="viz-placeholder" data-viz="viz-prokhorov-diagram"></div>

<div class="env-block proof">
<strong>Proof of the direct direction (Tightness \\(\\Rightarrow\\) Relative compactness; sketch).</strong>
<p>This uses a generalization of the diagonal argument. Since \\(S\\) is separable, there is a countable convergence-determining class of bounded continuous functions \\(\\{f_k\\}\\) (e.g., Lipschitz functions with rational parameters). Given a tight sequence \\(\\{\\mu_n\\}\\):</p>
<ol>
<li>By Bolzano-Weierstrass, extract a subsequence along which \\(\\int f_1\\,d\\mu_n\\) converges.</li>
<li>From that, extract a further subsequence along which \\(\\int f_2\\,d\\mu_n\\) converges.</li>
<li>Diagonalize to get \\(\\{\\mu_{n_k}\\}\\) with \\(\\int f_j\\,d\\mu_{n_k} \\to L_j\\) for all \\(j\\).</li>
<li>The map \\(f_j \\mapsto L_j\\) extends to a positive linear functional on \\(C_b(S)\\) with \\(L(1) = 1\\).</li>
<li>By the Riesz representation theorem, there exists \\(\\mu \\in \\mathcal{P}(S)\\) with \\(L_j = \\int f_j\\,d\\mu\\).</li>
<li>Tightness ensures the limit is a probability measure (no mass escapes). \\(\\square\\)</li>
</ol>
</div>

<div class="env-block example">
<strong>Example 14.4.3 (Application to the CLT).</strong> Let \\(X_1, X_2, \\ldots\\) be i.i.d. with mean \\(0\\) and variance \\(1\\). Set \\(S_n = (X_1 + \\cdots + X_n)/\\sqrt{n}\\). To prove \\(S_n \\xrightarrow{d} N(0,1)\\) via Prokhorov:
<ol>
<li><strong>Tightness:</strong> \\(E[S_n^2] = 1\\) for all \\(n\\), so by Markov's inequality, \\(P(|S_n| > M) \\le 1/M^2\\). The family \\(\\{\\mathcal{L}(S_n)\\}\\) is tight.</li>
<li><strong>Prokhorov:</strong> Every subsequence has a further subsequence converging weakly to some \\(\\mu\\).</li>
<li><strong>Identify the limit:</strong> Using characteristic functions (Chapter 15), the only possible limit is \\(N(0,1)\\).</li>
<li><strong>Conclusion:</strong> Since every subsequence has the same limit, the full sequence converges. This is the "subsequence + uniqueness" strategy.</li>
</ol>
</div>

<div class="env-block theorem">
<strong>Corollary 14.4.4 (Subsequence Principle).</strong> A tight sequence \\(\\{\\mu_n\\}\\) converges weakly to \\(\\mu\\) if and only if every weakly convergent subsequence has limit \\(\\mu\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> (\\(\\Rightarrow\\)) Obvious. (\\(\\Leftarrow\\)) Suppose \\(\\mu_n \\not\\Rightarrow \\mu\\). Then there exists a bounded continuous \\(f\\) and \\(\\varepsilon > 0\\) such that \\(|\\int f\\,d\\mu_{n_k} - \\int f\\,d\\mu| > \\varepsilon\\) along a subsequence. By tightness and Prokhorov, \\(\\{\\mu_{n_k}\\}\\) has a further subsequence converging weakly to some \\(\\nu \\neq \\mu\\), contradicting the hypothesis. \\(\\square\\)
</div>
`,
            visualizations: [
                {
                    id: 'viz-prokhorov-diagram',
                    title: 'Prokhorov\'s Theorem: Tightness vs Relative Compactness',
                    setup(body, controls) {
                        var engine = new VizEngine(body, {
                            scale: 40,
                            originX: 280,
                            originY: 180
                        });

                        var phase = 0;

                        VizEngine.createButton(controls, 'Toggle: Tight/Non-tight', function() {
                            phase = 1 - phase;
                        });

                        function draw(time) {
                            engine.clear();
                            var ctx = engine.ctx;
                            var W = engine.width, H = engine.height;

                            // Draw conceptual diagram
                            engine.screenText('Prokhorov\'s Theorem (Polish Spaces)', W / 2, 18, engine.colors.white, 15, 'center', 'top');

                            // Draw two boxes
                            var boxW = 220, boxH = 70;
                            var leftX = W / 2 - 150, rightX = W / 2 + 150;
                            var boxY = 80;

                            // Tightness box
                            ctx.strokeStyle = engine.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(leftX - boxW / 2, boxY, boxW, boxH);
                            ctx.fillStyle = engine.colors.blue + '22';
                            ctx.fillRect(leftX - boxW / 2, boxY, boxW, boxH);
                            engine.screenText('TIGHTNESS', leftX, boxY + 22, engine.colors.blue, 14, 'center', 'top');
                            engine.screenText('For all eps > 0, exists compact K', leftX, boxY + 42, engine.colors.text, 10, 'center', 'top');
                            engine.screenText('with inf mu(K) >= 1 - eps', leftX, boxY + 55, engine.colors.text, 10, 'center', 'top');

                            // Relative compactness box
                            ctx.strokeStyle = engine.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(rightX - boxW / 2, boxY, boxW, boxH);
                            ctx.fillStyle = engine.colors.orange + '22';
                            ctx.fillRect(rightX - boxW / 2, boxY, boxW, boxH);
                            engine.screenText('RELATIVE COMPACTNESS', rightX, boxY + 22, engine.colors.orange, 14, 'center', 'top');
                            engine.screenText('Every sequence has a weakly', rightX, boxY + 42, engine.colors.text, 10, 'center', 'top');
                            engine.screenText('convergent subsequence', rightX, boxY + 55, engine.colors.text, 10, 'center', 'top');

                            // Double arrow between them
                            var arrowY = boxY + boxH / 2;
                            ctx.strokeStyle = engine.colors.green;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX + boxW / 2 + 5, arrowY);
                            ctx.lineTo(rightX - boxW / 2 - 5, arrowY);
                            ctx.stroke();
                            // Right arrowhead
                            ctx.fillStyle = engine.colors.green;
                            ctx.beginPath();
                            ctx.moveTo(rightX - boxW / 2 - 5, arrowY);
                            ctx.lineTo(rightX - boxW / 2 - 15, arrowY - 6);
                            ctx.lineTo(rightX - boxW / 2 - 15, arrowY + 6);
                            ctx.closePath();
                            ctx.fill();
                            // Left arrowhead
                            ctx.beginPath();
                            ctx.moveTo(leftX + boxW / 2 + 5, arrowY);
                            ctx.lineTo(leftX + boxW / 2 + 15, arrowY - 6);
                            ctx.lineTo(leftX + boxW / 2 + 15, arrowY + 6);
                            ctx.closePath();
                            ctx.fill();

                            engine.screenText('if and only if (Polish space)', W / 2, arrowY - 14, engine.colors.green, 11, 'center', 'bottom');

                            // Lower half: concrete example
                            var exY = 185;
                            engine.screenText(phase === 0 ? 'Example: TIGHT family' : 'Example: NON-TIGHT family', W / 2, exY, engine.colors.white, 13, 'center', 'top');

                            // Draw mini density plots
                            var plotLeft = 60, plotRight = W - 60;
                            var plotTop = exY + 25, plotBot = H - 30;
                            var plotH = plotBot - plotTop;
                            var plotW2 = plotRight - plotLeft;

                            // Axes
                            ctx.strokeStyle = engine.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBot);
                            ctx.lineTo(plotRight, plotBot);
                            ctx.stroke();

                            function normalPDF(x, mu, sigma) {
                                return Math.exp(-0.5 * ((x - mu) / sigma) * ((x - mu) / sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                            }

                            function toPlot(x, y, xRange) {
                                var px = plotLeft + (x - xRange[0]) / (xRange[1] - xRange[0]) * plotW2;
                                var py = plotBot - y / 0.5 * plotH * 0.8;
                                return [px, py];
                            }

                            if (phase === 0) {
                                // Tight: N(0, sigma^2) for sigma = 0.5, 1, 2
                                var xRange = [-6, 6];
                                var configs = [
                                    {mu: 0, sig: 0.5, col: engine.colors.blue},
                                    {mu: 0, sig: 1, col: engine.colors.purple},
                                    {mu: 0, sig: 2, col: engine.colors.orange}
                                ];
                                for (var c = 0; c < configs.length; c++) {
                                    var cfg = configs[c];
                                    ctx.strokeStyle = cfg.col;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    var started = false;
                                    for (var i = 0; i <= 200; i++) {
                                        var x = xRange[0] + (xRange[1] - xRange[0]) * i / 200;
                                        var y = normalPDF(x, cfg.mu, cfg.sig);
                                        var pt = toPlot(x, y, xRange);
                                        if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                        else ctx.lineTo(pt[0], pt[1]);
                                    }
                                    ctx.stroke();
                                }
                                engine.screenText('All centered at 0: mass stays bounded', W / 2, plotBot + 14, engine.colors.green, 11, 'center', 'top');
                                engine.screenText('=> Convergent subsequences exist (Prokhorov)', W / 2, plotBot + 28, engine.colors.green, 10, 'center', 'top');
                            } else {
                                // Non-tight: N(n, 1) for n = 0, 3, 6, 9
                                var xRange2 = [-4, 14];
                                var means2 = [0, 3, 6, 9];
                                var cols2 = [engine.colors.blue, engine.colors.purple, engine.colors.orange, engine.colors.pink];
                                for (var c = 0; c < means2.length; c++) {
                                    ctx.strokeStyle = cols2[c];
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    var started2 = false;
                                    for (var i = 0; i <= 200; i++) {
                                        var x = xRange2[0] + (xRange2[1] - xRange2[0]) * i / 200;
                                        var y = normalPDF(x, means2[c], 1);
                                        var pt = toPlot(x, y, xRange2);
                                        if (!started2) { ctx.moveTo(pt[0], pt[1]); started2 = true; }
                                        else ctx.lineTo(pt[0], pt[1]);
                                    }
                                    ctx.stroke();
                                    engine.screenText('n=' + means2[c], toPlot(means2[c], normalPDF(means2[c], means2[c], 1), xRange2)[0], toPlot(means2[c], normalPDF(means2[c], means2[c], 1), xRange2)[1] - 8, cols2[c], 10, 'center', 'bottom');
                                }
                                engine.screenText('Means drift to infinity: no compact K captures all mass', W / 2, plotBot + 14, engine.colors.red, 11, 'center', 'top');
                                engine.screenText('=> No convergent subsequence (mass escapes)', W / 2, plotBot + 28, engine.colors.red, 10, 'center', 'top');
                            }
                        }

                        engine.animate(draw);
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\((S, d)\\) be a Polish space and \\(\\mu_n \\Rightarrow \\mu\\). Prove that \\(\\{\\mu_n\\}\\) is tight.',
                    hint: 'A convergent sequence is relatively compact (its closure is compact). Apply the converse direction of Prokhorov\'s theorem.',
                    solution: 'The set \\(\\Pi = \\{\\mu_n : n \\ge 1\\} \\cup \\{\\mu\\}\\) is relatively compact: any sequence from \\(\\Pi\\) either has infinitely many terms equal to \\(\\mu\\) (hence a convergent subsequence) or has infinitely many terms from \\(\\{\\mu_n\\}\\), from which we can extract a subsequence converging to \\(\\mu\\). By the converse direction of Prokhorov\'s theorem (relative compactness implies tightness, which holds on any metric space), \\(\\Pi\\) is tight. Since \\(\\{\\mu_n\\} \\subseteq \\Pi\\), it is also tight.'
                },
                {
                    question: 'Show that Prokhorov\'s theorem can fail without the completeness assumption. Specifically, find a separable metric space \\(S\\) and a tight family in \\(\\mathcal{P}(S)\\) that is not relatively compact.',
                    hint: 'Consider \\(S = \\mathbb{Q}\\) with the usual metric.',
                    solution: 'Let \\(S = \\mathbb{Q}\\) with the Euclidean metric. Consider \\(\\mu_n = \\delta_{q_n}\\) where \\(q_n\\) is a sequence of rationals converging to \\(\\sqrt{2}\\). The family is tight: for any \\(\\varepsilon > 0\\), the set \\(\\{q_n : n \\ge 1\\}\\) is contained in a compact subset of \\(\\mathbb{Q}\\) (being a bounded sequence whose limit points are in its closure). Actually more precisely, any convergent subsequence would need to converge to \\(\\delta_{\\sqrt{2}}\\), but \\(\\sqrt{2} \\notin \\mathbb{Q}\\), so the limit is not in \\(\\mathcal{P}(\\mathbb{Q})\\). The family is tight (all mass is in \\([0, 2] \\cap \\mathbb{Q}\\), and rational compact sets work) but not relatively compact in \\(\\mathcal{P}(\\mathbb{Q})\\) because the only possible weak limit is \\(\\delta_{\\sqrt{2}}\\), which lives on \\(\\mathbb{R} \\setminus \\mathbb{Q}\\).'
                },
                {
                    question: 'Use Prokhorov\'s theorem to prove that the empirical measures \\(\\hat{\\mu}_n = \\frac{1}{n}\\sum_{i=1}^n \\delta_{X_i}\\) for i.i.d. \\(X_i \\sim \\mu\\) form a tight sequence (with probability 1).',
                    hint: 'Since \\(\\mu\\) is a probability measure on a Polish space, it is tight. Use this to show the empirical measures are also tight.',
                    solution: 'Fix \\(\\varepsilon > 0\\). Since \\(\\mu\\) is tight, there exists compact \\(K\\) with \\(\\mu(K) \\ge 1 - \\varepsilon/2\\). By the strong law of large numbers, \\(\\hat{\\mu}_n(K) = \\frac{1}{n}\\sum_{i=1}^n \\mathbf{1}_K(X_i) \\to \\mu(K) \\ge 1 - \\varepsilon/2\\) a.s. So with probability 1, for all large enough \\(n\\), \\(\\hat{\\mu}_n(K) \\ge 1 - \\varepsilon\\). For the finitely many remaining \\(n\\), each \\(\\hat{\\mu}_n\\) is tight individually (finite measure on a Polish space), so we can enlarge \\(K\\) to handle those as well. Thus \\(\\{\\hat{\\mu}_n\\}\\) is a.s. tight.'
                }
            ]
        },

        // ========== SECTION 5: Skorokhod's Representation Theorem ==========
        {
            id: 'ch14-sec05',
            title: 'Skorokhod\'s Representation Theorem and Applications',
            content: `

<p class="section-bridge"><em>Weak convergence is defined through integrals of test functions, making it difficult to apply pointwise arguments. Skorokhod's representation theorem bridges this gap: it shows that weakly convergent measures can always be "realized" on a common probability space where the convergence becomes almost sure. This remarkable result transforms distributional limits into pathwise limits.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Skorokhod's representation theorem, develop its key applications including convergence of moments under uniform integrability, and discuss the coupling interpretation.</p>

<h2>14.5 Skorokhod's Representation Theorem</h2>

<div class="env-block theorem">
<strong>Theorem 14.5.1 (Skorokhod's Representation Theorem).</strong> Let \\(\\mu_n \\Rightarrow \\mu\\) in \\(\\mathcal{P}(S)\\) where \\((S, d)\\) is a separable metric space. Then there exist random variables \\(Y_n, Y\\) defined on a common probability space \\((\\Omega, \\mathcal{F}, P)\\) such that:
<ol>
<li>\\(Y_n \\sim \\mu_n\\) for each \\(n\\), and \\(Y \\sim \\mu\\).</li>
<li>\\(Y_n \\to Y\\) almost surely.</li>
</ol>
</div>

<div class="env-block remark">
<strong>Remark 14.5.2.</strong> The power of this result is that it upgrades convergence in distribution (a statement about integrals) to almost sure convergence (a pathwise statement), at the cost of replacing the original random variables with new ones having the same marginal distributions. This is a form of <em>coupling</em>: we find a joint distribution for \\((Y_n, Y)\\) that is "optimal" in forcing the variables close together.
</div>

<div class="env-block proof">
<strong>Proof for \\(S = \\mathbb{R}\\).</strong>
<p>Let \\(F_n, F\\) be the CDFs of \\(\\mu_n, \\mu\\). Take \\((\\Omega, \\mathcal{F}, P) = ((0,1), \\mathcal{B}(0,1), \\text{Lebesgue})\\). Define the <em>quantile function</em> (generalized inverse):</p>
\\[
F^{-1}(u) = \\inf\\{x \\in \\mathbb{R} : F(x) \\ge u\\}, \\quad u \\in (0, 1).
\\]
<p>Set \\(Y_n(\\omega) = F_n^{-1}(\\omega)\\) and \\(Y(\\omega) = F^{-1}(\\omega)\\). Then:</p>
<ol>
<li><strong>Correct marginals:</strong> \\(P(Y_n \\le x) = P(\\omega : F_n^{-1}(\\omega) \\le x) = P(\\omega : \\omega \\le F_n(x)) = F_n(x)\\), so \\(Y_n \\sim \\mu_n\\). Similarly \\(Y \\sim \\mu\\).</li>
<li><strong>Almost sure convergence:</strong> \\(F_n(x) \\to F(x)\\) at continuity points of \\(F\\). Since \\(F\\) has at most countably many discontinuities, a careful argument shows \\(F_n^{-1}(u) \\to F^{-1}(u)\\) for Lebesgue-a.e. \\(u \\in (0,1)\\).</li>
</ol>
<p>For the second claim: if \\(u\\) is a continuity point of \\(F^{-1}\\) (i.e., \\(F^{-1}\\) does not have a jump at \\(u\\)), then \\(F_n^{-1}(u) \\to F^{-1}(u)\\). The discontinuity points of \\(F^{-1}\\) correspond to flat segments of \\(F\\), which form a set of Lebesgue measure zero (since \\(F\\) is nondecreasing and the set of \\(u\\) values at which \\(F^{-1}\\) jumps is at most countable). \\(\\square\\)</p>
</div>

<div class="viz-placeholder" data-viz="viz-skorokhod-coupling"></div>

<h3>Applications</h3>

<div class="env-block theorem">
<strong>Corollary 14.5.3 (Convergence of Moments).</strong> If \\(X_n \\xrightarrow{d} X\\) and \\(\\{|X_n|^p\\}\\) is uniformly integrable for some \\(p \\ge 1\\), then \\(E[|X_n|^p] \\to E[|X|^p]\\) and \\(E[X_n^p] \\to E[X^p]\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> By Skorokhod, construct \\(Y_n \\xrightarrow{\\text{a.s.}} Y\\) with \\(Y_n \\sim X_n\\), \\(Y \\sim X\\). Then \\(|Y_n|^p \\to |Y|^p\\) a.s., and \\(\\{|Y_n|^p\\}\\) is uniformly integrable (since uniform integrability depends only on the distribution). By the Vitali convergence theorem, \\(E[|Y_n|^p] \\to E[|Y|^p]\\), which gives \\(E[|X_n|^p] \\to E[|X|^p]\\). \\(\\square\\)
</div>

<div class="env-block theorem">
<strong>Corollary 14.5.4 (Continuous Mapping via Skorokhod).</strong> If \\(X_n \\xrightarrow{d} X\\) and \\(g\\) is continuous \\(\\mu_X\\)-a.e., then \\(g(X_n) \\xrightarrow{d} g(X)\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> Construct \\(Y_n \\to Y\\) a.s. with \\(Y_n \\sim X_n\\), \\(Y \\sim X\\). Then \\(g(Y_n) \\to g(Y)\\) a.s. (since \\(g\\) is continuous at \\(Y(\\omega)\\) for a.e. \\(\\omega\\)). Hence \\(g(Y_n) \\xrightarrow{d} g(Y)\\), giving \\(g(X_n) \\xrightarrow{d} g(X)\\). \\(\\square\\)
</div>

<div class="env-block example">
<strong>Example 14.5.5 (Slutsky's Theorem via Skorokhod).</strong> Slutsky's theorem states: if \\(X_n \\xrightarrow{d} X\\) and \\(Y_n \\xrightarrow{P} c\\) (a constant), then \\(X_n + Y_n \\xrightarrow{d} X + c\\) and \\(X_n Y_n \\xrightarrow{d} cX\\). Proof using Skorokhod: Construct \\(\\tilde{X}_n \\to \\tilde{X}\\) a.s. with the same marginals. Since \\(Y_n \\xrightarrow{P} c\\), we also have \\(Y_n \\xrightarrow{d} c\\). Construct \\(\\tilde{Y}_n \\to c\\) a.s. on the same space (this requires care; one approach is to use \\(Y_n \\xrightarrow{P} c\\) directly). Then \\(\\tilde{X}_n + \\tilde{Y}_n \\to \\tilde{X} + c\\) a.s., hence in distribution.
</div>

<div class="env-block definition">
<strong>Definition 14.5.6 (Coupling).</strong> A <em>coupling</em> of probability measures \\(\\mu\\) and \\(\\nu\\) on \\(S\\) is a probability measure \\(\\pi\\) on \\(S \\times S\\) whose marginals are \\(\\mu\\) and \\(\\nu\\): \\(\\pi(A \\times S) = \\mu(A)\\) and \\(\\pi(S \\times B) = \\nu(B)\\). Skorokhod's theorem produces a sequence of couplings \\(\\pi_n\\) of \\(\\mu_n\\) and \\(\\mu\\) that concentrate near the diagonal \\(\\{(x, x) : x \\in S\\}\\).
</div>

<div class="env-block remark">
<strong>Remark 14.5.7.</strong> The quantile coupling used in the proof for \\(\\mathbb{R}\\) is closely related to <em>optimal transport</em>. In fact, the coupling \\((F_n^{-1}(U), F^{-1}(U))\\) for uniform \\(U\\) is the optimal coupling for the \\(L^p\\) Wasserstein distance on \\(\\mathbb{R}\\). This connects weak convergence theory to the rich field of optimal transport.
</div>

<div class="viz-placeholder" data-viz="viz-quantile-coupling"></div>
`,
            visualizations: [
                {
                    id: 'viz-skorokhod-coupling',
                    title: 'Skorokhod Coupling via Quantile Functions',
                    setup(body, controls) {
                        var engine = new VizEngine(body, {
                            scale: 50,
                            originX: 80,
                            originY: 260
                        });

                        var nVal = 2;
                        var uVal = 0.5;

                        function erf(x) {
                            var sign = x < 0 ? -1 : 1;
                            x = Math.abs(x);
                            var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
                            var a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
                            var tv = 1.0 / (1.0 + p * x);
                            var y = 1.0 - (((((a5 * tv + a4) * tv) + a3) * tv + a2) * tv + a1) * tv * Math.exp(-x * x);
                            return sign * y;
                        }
                        function normalCDF(x, mu, sigma) {
                            return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
                        }
                        // Approximate quantile via Newton iteration
                        function normalQuantile(u, mu, sigma) {
                            if (u <= 0.001) return mu - 3.5 * sigma;
                            if (u >= 0.999) return mu + 3.5 * sigma;
                            var x = mu;
                            for (var i = 0; i < 30; i++) {
                                var fx = normalCDF(x, mu, sigma) - u;
                                var pdf = Math.exp(-0.5 * ((x - mu) / sigma) * ((x - mu) / sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                                if (Math.abs(pdf) < 1e-15) break;
                                x = x - fx / pdf;
                            }
                            return x;
                        }

                        VizEngine.createSlider(controls, 'n (sigma = 1 + 2/n)', 1, 30, 2, 1, function(val) { nVal = val; });
                        VizEngine.createSlider(controls, 'u (uniform sample)', 0.02, 0.98, 0.5, 0.01, function(val) { uVal = val; });

                        function draw() {
                            engine.clear();

                            var ctx = engine.ctx;
                            var sigma_n = 1 + 2 / nVal;
                            var sigma_lim = 1;

                            // Draw CDF of N(0, sigma_n^2) and N(0,1)
                            var xMin = -5, xMax = 5;

                            engine.drawGrid();
                            engine.drawAxes();

                            // Limit CDF
                            engine.drawFunction(
                                function(x) { return normalCDF(x, 0, sigma_lim); },
                                xMin, xMax, engine.colors.orange, 2
                            );

                            // F_n CDF
                            engine.drawFunction(
                                function(x) { return normalCDF(x, 0, sigma_n); },
                                xMin, xMax, engine.colors.blue, 2
                            );

                            // Horizontal line at u
                            var sUleft = engine.toScreen(xMin, uVal);
                            var sUright = engine.toScreen(xMax, uVal);
                            ctx.strokeStyle = engine.colors.green;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sUleft[0], sUleft[1]);
                            ctx.lineTo(sUright[0], sUright[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Compute quantiles
                            var yn = normalQuantile(uVal, 0, sigma_n);
                            var ylim = normalQuantile(uVal, 0, sigma_lim);

                            // Mark intersections
                            engine.drawPoint(yn, uVal, engine.colors.blue, 'Y_n=' + yn.toFixed(2), 5);
                            engine.drawPoint(ylim, uVal, engine.colors.orange, 'Y=' + ylim.toFixed(2), 5);

                            // Drop lines to x-axis
                            ctx.setLineDash([3, 3]);
                            ctx.strokeStyle = engine.colors.blue;
                            ctx.beginPath();
                            var pn = engine.toScreen(yn, uVal);
                            var pn0 = engine.toScreen(yn, 0);
                            ctx.moveTo(pn[0], pn[1]);
                            ctx.lineTo(pn0[0], pn0[1]);
                            ctx.stroke();

                            ctx.strokeStyle = engine.colors.orange;
                            ctx.beginPath();
                            var pl = engine.toScreen(ylim, uVal);
                            var pl0 = engine.toScreen(ylim, 0);
                            ctx.moveTo(pl[0], pl[1]);
                            ctx.lineTo(pl0[0], pl0[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            engine.screenText('Skorokhod coupling: Y_n = F_n^{-1}(U), Y = F^{-1}(U)', engine.width / 2, 16, engine.colors.white, 13, 'center', 'top');
                            engine.screenText('F_n: N(0, ' + sigma_n.toFixed(2) + '^2)', 14, 38, engine.colors.blue, 12, 'left', 'top');
                            engine.screenText('F: N(0, 1)', 14, 54, engine.colors.orange, 12, 'left', 'top');
                            engine.screenText('U = ' + uVal.toFixed(2), 14, 70, engine.colors.green, 12, 'left', 'top');
                            engine.screenText('|Y_n - Y| = ' + Math.abs(yn - ylim).toFixed(4), 14, 86, engine.colors.text, 12, 'left', 'top');
                            engine.screenText('As n grows, sigma_n -> 1, and Y_n -> Y for each U', engine.width / 2, engine.height - 12, engine.colors.text, 11, 'center', 'bottom');
                        }

                        engine.animate(draw);
                        return engine;
                    }
                },
                {
                    id: 'viz-quantile-coupling',
                    title: 'Quantile Function Convergence',
                    setup(body, controls) {
                        var engine = new VizEngine(body, {
                            scale: 200,
                            originX: 80,
                            originY: 280
                        });

                        var nVal = 2;
                        var animating = false;
                        var animT = 0;

                        function erf(x) {
                            var sign = x < 0 ? -1 : 1;
                            x = Math.abs(x);
                            var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
                            var a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
                            var tv = 1.0 / (1.0 + p * x);
                            var y = 1.0 - (((((a5 * tv + a4) * tv) + a3) * tv + a2) * tv + a1) * tv * Math.exp(-x * x);
                            return sign * y;
                        }
                        function normalCDF(x, mu, sigma) {
                            return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
                        }
                        function normalQuantile(u, mu, sigma) {
                            if (u <= 0.001) return mu - 3.5 * sigma;
                            if (u >= 0.999) return mu + 3.5 * sigma;
                            var x = mu;
                            for (var i = 0; i < 30; i++) {
                                var fx = normalCDF(x, mu, sigma) - u;
                                var pdf = Math.exp(-0.5 * ((x - mu) / sigma) * ((x - mu) / sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                                if (Math.abs(pdf) < 1e-15) break;
                                x = x - fx / pdf;
                            }
                            return x;
                        }

                        VizEngine.createSlider(controls, 'n', 1, 50, 2, 1, function(val) {
                            nVal = val;
                            animating = false;
                        });
                        VizEngine.createButton(controls, 'Animate n: 1 to 50', function() {
                            animating = true;
                            animT = 0;
                        });

                        function draw() {
                            if (animating) {
                                animT += 0.005;
                                nVal = Math.min(50, Math.max(1, Math.floor(1 + 49 * animT)));
                                if (nVal >= 50) animating = false;
                            }

                            engine.clear();
                            var ctx = engine.ctx;

                            // Plot quantile functions on [0,1] -> R
                            // Use custom coordinates: u in [0,1] on x-axis, Q(u) on y-axis
                            var sigma_n = 1 + 2 / nVal;
                            var sigma_lim = 1;

                            // Custom mapping
                            var plotL = 80, plotR = engine.width - 30;
                            var plotT = 50, plotB = engine.height - 40;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            var yMin = -4, yMax = 4;

                            function toPlot(u, q) {
                                var px = plotL + u * plotW;
                                var py = plotB - (q - yMin) / (yMax - yMin) * plotH;
                                return [px, py];
                            }

                            // Background
                            ctx.fillStyle = engine.colors.bg;
                            ctx.fillRect(0, 0, engine.width, engine.height);

                            // Grid
                            ctx.strokeStyle = engine.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var i = 0; i <= 10; i++) {
                                var u = i / 10;
                                var pt = toPlot(u, yMin);
                                ctx.beginPath();
                                ctx.moveTo(pt[0], plotT);
                                ctx.lineTo(pt[0], plotB);
                                ctx.stroke();
                            }
                            for (var q = Math.ceil(yMin); q <= yMax; q++) {
                                var pt2 = toPlot(0, q);
                                ctx.beginPath();
                                ctx.moveTo(plotL, pt2[1]);
                                ctx.lineTo(plotR, pt2[1]);
                                ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = engine.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotR, plotB);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotT);
                            ctx.lineTo(plotL, plotB);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = engine.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 10; i += 2) {
                                var u = i / 10;
                                var pt3 = toPlot(u, yMin);
                                ctx.fillText(u.toFixed(1), pt3[0], plotB + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var q = Math.ceil(yMin); q <= yMax; q++) {
                                var pt4 = toPlot(0, q);
                                ctx.fillText(q, plotL - 5, pt4[1]);
                            }

                            // Draw quantile functions
                            // Limit: N(0,1) quantile
                            ctx.strokeStyle = engine.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 1; i < 200; i++) {
                                var u = i / 200;
                                var q = normalQuantile(u, 0, sigma_lim);
                                if (q < yMin || q > yMax) { started = false; continue; }
                                var pt5 = toPlot(u, q);
                                if (!started) { ctx.moveTo(pt5[0], pt5[1]); started = true; }
                                else ctx.lineTo(pt5[0], pt5[1]);
                            }
                            ctx.stroke();

                            // F_n^{-1}: N(0, sigma_n^2) quantile
                            ctx.strokeStyle = engine.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var i = 1; i < 200; i++) {
                                var u = i / 200;
                                var q = normalQuantile(u, 0, sigma_n);
                                if (q < yMin || q > yMax) { started = false; continue; }
                                var pt6 = toPlot(u, q);
                                if (!started) { ctx.moveTo(pt6[0], pt6[1]); started = true; }
                                else ctx.lineTo(pt6[0], pt6[1]);
                            }
                            ctx.stroke();

                            // Shade the difference
                            ctx.fillStyle = engine.colors.teal + '22';
                            ctx.beginPath();
                            for (var i = 5; i < 195; i++) {
                                var u = i / 200;
                                var q = normalQuantile(u, 0, sigma_n);
                                q = Math.max(yMin, Math.min(yMax, q));
                                var pt7 = toPlot(u, q);
                                if (i === 5) ctx.moveTo(pt7[0], pt7[1]);
                                else ctx.lineTo(pt7[0], pt7[1]);
                            }
                            for (var i = 194; i >= 5; i--) {
                                var u = i / 200;
                                var q = normalQuantile(u, 0, sigma_lim);
                                q = Math.max(yMin, Math.min(yMax, q));
                                var pt8 = toPlot(u, q);
                                ctx.lineTo(pt8[0], pt8[1]);
                            }
                            ctx.closePath();
                            ctx.fill();

                            // Compute sup difference
                            var maxDiff = 0;
                            for (var i = 5; i < 195; i++) {
                                var u = i / 200;
                                var diff = Math.abs(normalQuantile(u, 0, sigma_n) - normalQuantile(u, 0, sigma_lim));
                                if (diff > maxDiff) maxDiff = diff;
                            }

                            // Labels
                            engine.screenText('Quantile functions: F_n^{-1} vs F^{-1}', engine.width / 2, 16, engine.colors.white, 14, 'center', 'top');
                            engine.screenText('u (uniform on (0,1))', engine.width / 2, engine.height - 6, engine.colors.text, 11, 'center', 'bottom');
                            engine.screenText('F_n^{-1}: N(0, ' + sigma_n.toFixed(2) + '^2)', engine.width - 20, 50, engine.colors.blue, 12, 'right', 'top');
                            engine.screenText('F^{-1}: N(0, 1)', engine.width - 20, 66, engine.colors.orange, 12, 'right', 'top');
                            engine.screenText('n = ' + nVal + ', sup |Y_n - Y| ~ ' + maxDiff.toFixed(3), engine.width - 20, 82, engine.colors.teal, 12, 'right', 'top');
                        }

                        engine.animate(draw);
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use Skorokhod\'s representation theorem to prove: if \\(X_n \\xrightarrow{d} X\\) and \\(\\sup_n E[X_n^2] < \\infty\\), then \\(E[X_n] \\to E[X]\\).',
                    hint: 'Construct \\(Y_n \\to Y\\) a.s. with the same distributions. Bounded second moments imply uniform integrability of \\(\\{Y_n\\}\\).',
                    solution: 'By Skorokhod, construct \\(Y_n \\to Y\\) a.s. with \\(Y_n \\sim X_n\\), \\(Y \\sim X\\). We have \\(\\sup_n E[Y_n^2] = \\sup_n E[X_n^2] < \\infty\\). By the criterion for uniform integrability, \\(\\{Y_n\\}\\) is uniformly integrable (since \\(E[|Y_n| \\mathbf{1}_{|Y_n|>M}] \\le E[Y_n^2]^{1/2} P(|Y_n| > M)^{1/2} \\le C/\\sqrt{M} \\to 0\\) uniformly). Since \\(Y_n \\to Y\\) a.s. and \\(\\{Y_n\\}\\) is UI, by the Vitali convergence theorem, \\(E[Y_n] \\to E[Y]\\), i.e., \\(E[X_n] \\to E[X]\\).'
                },
                {
                    question: 'Show that the quantile function \\(F^{-1}(u) = \\inf\\{x : F(x) \\ge u\\}\\) is left-continuous and nondecreasing. Prove that if \\(U \\sim \\text{Uniform}(0,1)\\), then \\(F^{-1}(U) \\sim F\\).',
                    hint: 'For left-continuity, show that \\(F^{-1}(u_n) \\uparrow F^{-1}(u)\\) when \\(u_n \\uparrow u\\). For the distribution, use the fact that \\(F^{-1}(u) \\le x \\Leftrightarrow u \\le F(x)\\).',
                    solution: 'Nondecreasing: if \\(u_1 < u_2\\), then \\(\\{x : F(x) \\ge u_2\\} \\subseteq \\{x : F(x) \\ge u_1\\}\\), so \\(\\inf\\) of the smaller set is \\(\\ge\\) that of the larger. Left-continuous: if \\(u_n \\uparrow u\\), then \\(F^{-1}(u_n)\\) is nondecreasing and bounded above by \\(F^{-1}(u)\\). Let \\(L = \\lim F^{-1}(u_n)\\). Then \\(F(L) \\ge u_n\\) for all \\(n\\) (by right-continuity of \\(F\\)), so \\(F(L) \\ge u\\), giving \\(L \\ge F^{-1}(u)\\). Hence \\(L = F^{-1}(u)\\). Distribution: \\(P(F^{-1}(U) \\le x) = P(U \\le F(x)) = F(x)\\), using the key identity \\(F^{-1}(u) \\le x \\Leftrightarrow u \\le F(x)\\) (which holds because \\(F\\) is right-continuous and nondecreasing).'
                },
                {
                    question: 'Prove Slutsky\'s theorem using Skorokhod\'s representation: if \\(X_n \\xrightarrow{d} X\\) and \\(Y_n \\xrightarrow{P} c\\) (constant), then \\((X_n, Y_n) \\xrightarrow{d} (X, c)\\).',
                    hint: 'Apply Skorokhod to construct \\(\\tilde{X}_n \\to \\tilde{X}\\) a.s. Then show you can also get \\(\\tilde{Y}_n \\to c\\) a.s. on the same space. You may need to use the fact that convergence in probability to a constant implies convergence in distribution.',
                    solution: 'By Skorokhod, on some \\((\\Omega, \\mathcal{F}, P)\\), construct \\(\\tilde{X}_n \\to \\tilde{X}\\) a.s. with \\(\\tilde{X}_n \\sim X_n\\), \\(\\tilde{X} \\sim X\\). Since \\(Y_n \\xrightarrow{P} c\\), we have \\(Y_n \\xrightarrow{d} c\\), so by Skorokhod again (on possibly a different space), \\(\\tilde{Y}_n \\to c\\) a.s. To get both on the same space, note that \\(Y_n \\xrightarrow{P} c\\) means the joint distribution \\(\\mathcal{L}(X_n, Y_n)\\) is tight (since each marginal is tight). Extract a subsequence with \\(\\mathcal{L}(X_{n_k}, Y_{n_k}) \\Rightarrow \\nu\\). Apply Skorokhod to the joint sequence to get \\((\\tilde{X}_{n_k}, \\tilde{Y}_{n_k}) \\to (\\tilde{X}, \\tilde{Y})\\) a.s. The marginal \\(\\tilde{Y} = c\\) a.s. (since \\(Y_n \\xrightarrow{P} c\\)). So \\((X_{n_k}, Y_{n_k}) \\xrightarrow{d} (X, c)\\). Since the limit is unique across all subsequences, the full sequence converges.'
                },
                {
                    question: 'Let \\(X_n \\xrightarrow{d} X\\) where \\(X \\sim N(0,1)\\). Using Skorokhod\'s theorem, prove that \\(E[\\sin(X_n)] \\to E[\\sin(X)]\\) without assuming any moment conditions.',
                    hint: 'The function \\(\\sin\\) is bounded and continuous.',
                    solution: 'Since \\(f(x) = \\sin(x)\\) is bounded (\\(|\\sin(x)| \\le 1\\)) and continuous, the result follows directly from the definition of weak convergence: \\(X_n \\xrightarrow{d} X\\) means \\(E[f(X_n)] \\to E[f(X)]\\) for all bounded continuous \\(f\\). No Skorokhod needed! However, to illustrate Skorokhod: construct \\(Y_n \\to Y\\) a.s. with \\(Y_n \\sim X_n\\), \\(Y \\sim X\\). Then \\(\\sin(Y_n) \\to \\sin(Y)\\) a.s. (by continuity of \\(\\sin\\)). Since \\(|\\sin(Y_n)| \\le 1\\), dominated convergence gives \\(E[\\sin(Y_n)] \\to E[\\sin(Y)]\\), hence \\(E[\\sin(X_n)] \\to E[\\sin(X)]\\). Skorokhod becomes essential when the function is unbounded, e.g., proving \\(E[X_n^2] \\to E[X^2]\\) under additional integrability hypotheses.'
                }
            ]
        }
    ]
});
