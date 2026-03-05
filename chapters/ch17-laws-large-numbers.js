window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'Laws of Large Numbers & Maximal Inequalities',
    subtitle: 'From convergence in probability to almost sure convergence: the measure-theoretic machinery behind averaging, with Kolmogorov maximal inequalities and the three-series theorem.',
    sections: [
        // ===== SECTION 1: Weak Law of Large Numbers =====
        {
            id: 'ch17-sec01',
            title: 'Weak Law of Large Numbers',
            content: `

<div class="env-block intuition">
    <div class="env-title">Why Averages Stabilize</div>
    <div class="env-body">
        <p>The law of large numbers is the mathematical formalization of a universal empirical observation: the average of many independent measurements tends to stabilize near a deterministic value. In this section we establish the <em>weak</em> law, which asserts convergence in probability. We present two classical approaches: the \\(L^2\\) method (using Chebyshev's inequality under finite variance) and the truncation method (requiring only finite first moments).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Prove the weak law of large numbers via the \\(L^2\\) method and the truncation technique, clarifying the minimal moment assumptions required for each approach.</p>

<h2>17.1 The \\(L^2\\) Method</h2>

<p>We begin with the simplest and most transparent proof, which assumes finite variance.</p>

<div class="definition">
<strong>Definition 17.1 (Sample Mean).</strong>
Let \\(X_1, X_2, \\ldots\\) be random variables on a probability space \\((\\Omega, \\mathcal{F}, P)\\). The <em>sample mean</em> (or partial average) is
\\[
\\bar{X}_n = \\frac{1}{n} \\sum_{k=1}^n X_k.
\\]
</div>

<div class="theorem">
<strong>Theorem 17.2 (WLLN, \\(L^2\\) version).</strong>
Let \\(X_1, X_2, \\ldots\\) be pairwise uncorrelated random variables with \\(E[X_k] = \\mu\\) for all \\(k\\) and \\(\\sup_k \\operatorname{Var}(X_k) < \\infty\\). Then
\\[
\\bar{X}_n \\xrightarrow{P} \\mu \\quad \\text{as } n \\to \\infty.
\\]
</div>

<div class="proof">
<strong>Proof.</strong>
Since the \\(X_k\\) are pairwise uncorrelated with common mean \\(\\mu\\), we have \\(E[\\bar{X}_n] = \\mu\\) and
\\[
\\operatorname{Var}(\\bar{X}_n) = \\frac{1}{n^2} \\sum_{k=1}^n \\operatorname{Var}(X_k) \\le \\frac{C}{n}
\\]
where \\(C = \\sup_k \\operatorname{Var}(X_k)\\). By Chebyshev's inequality, for every \\(\\varepsilon > 0\\),
\\[
P\\big(|\\bar{X}_n - \\mu| \\ge \\varepsilon\\big) \\le \\frac{\\operatorname{Var}(\\bar{X}_n)}{\\varepsilon^2} \\le \\frac{C}{n\\varepsilon^2} \\to 0.
\\]
This is convergence in probability. \\(\\square\\)
</div>

<p>The \\(L^2\\) proof is elegant but requires finite variance. Many natural distributions (e.g., Cauchy-like distributions with heavy tails) have finite mean but infinite variance. We need a more refined approach.</p>

<h3>The Truncation Method</h3>

<p>The key idea is to replace each \\(X_k\\) by a <em>truncated</em> version that has finite variance, then show the truncation error is negligible.</p>

<div class="theorem">
<strong>Theorem 17.3 (WLLN, Khintchine).</strong>
Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(E[|X_1|] < \\infty\\) and \\(E[X_1] = \\mu\\). Then \\(\\bar{X}_n \\xrightarrow{P} \\mu\\).
</div>

<div class="proof">
<strong>Proof (Truncation).</strong>
Define \\(Y_k = X_k \\mathbf{1}_{\\{|X_k| \\le n\\}}\\) and \\(\\bar{Y}_n = n^{-1} \\sum_{k=1}^n Y_k\\). The proof proceeds in three steps.

<p><em>Step 1: Truncation error is negligible.</em> By identical distribution,</p>
\\[
P(\\bar{X}_n \\ne \\bar{Y}_n) \\le \\sum_{k=1}^n P(|X_k| > n) = n \\cdot P(|X_1| > n).
\\]
Since \\(E[|X_1|] < \\infty\\), we have \\(n \\cdot P(|X_1| > n) \\le E[|X_1| \\mathbf{1}_{\\{|X_1| > n\\}}] \\to 0\\) by dominated convergence.

<p><em>Step 2: Centering.</em> Note that \\(E[Y_k] = E[X_1 \\mathbf{1}_{\\{|X_1| \\le n\\}}] \\to \\mu\\) as \\(n \\to \\infty\\), again by dominated convergence.</p>

<p><em>Step 3: Variance of truncated variables.</em> We have</p>
\\[
\\operatorname{Var}(\\bar{Y}_n) \\le \\frac{1}{n^2} \\sum_{k=1}^n E[Y_k^2] = \\frac{E[X_1^2 \\mathbf{1}_{\\{|X_1| \\le n\\}}]}{n}.
\\]
We claim \\(E[X_1^2 \\mathbf{1}_{\\{|X_1| \\le n\\}}] / n \\to 0\\). Indeed, writing \\(E[X_1^2 \\mathbf{1}_{\\{|X_1| \\le n\\}}] = \\int_0^{n^2} P(X_1^2 \\mathbf{1}_{\\{|X_1| \\le n\\}} > t) \\, dt\\) and using the layer cake formula, one shows this quantity is \\(o(n)\\) under \\(E[|X_1|] < \\infty\\). The conclusion follows by Chebyshev. \\(\\square\\)
</div>

<div class="env-block remark">
    <div class="env-title">Remark 17.4 (Converse)</div>
    <div class="env-body">
        <p>The condition \\(E[|X_1|] < \\infty\\) is essentially necessary. If \\(X_1, X_2, \\ldots\\) are i.i.d. and \\(\\bar{X}_n\\) converges in probability to a constant, then \\(E[|X_1|] < \\infty\\). This is a theorem of Feller.</p>
    </div>
</div>

<h3>Convergence in Probability vs. Almost Sure Convergence</h3>

<div class="env-block remark">
    <div class="env-title">Remark 17.5</div>
    <div class="env-body">
        <p>Convergence in probability means: for every \\(\\varepsilon > 0\\), \\(P(|\\bar{X}_n - \\mu| > \\varepsilon) \\to 0\\). This says nothing about the behavior of individual sample paths \\(\\omega \\mapsto \\bar{X}_n(\\omega)\\). It is entirely possible that, for a fixed \\(\\omega\\), the sequence \\(\\bar{X}_n(\\omega)\\) oscillates away from \\(\\mu\\) infinitely often, as long as such "bad" \\(\\omega\\) become increasingly rare. The strong law (Section 2) addresses convergence path-by-path.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch17-viz-wlln"></div>
`,
            visualizations: [
                {
                    id: 'ch17-viz-wlln',
                    title: 'Weak Law: Convergence of Sample Means in Probability',
                    description: 'Watch how sample means \\(\\bar{X}_n\\) concentrate around \\(\\mu\\) as \\(n\\) grows. Multiple independent runs are shown; the shaded band is the \\(\\varepsilon\\)-tube. Adjust \\(n\\) and \\(\\varepsilon\\) with the sliders.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 380,
                            originX: 60, originY: 340, scale: 1
                        });
                        const numPaths = 30;
                        const maxN = 500;
                        const mu = 0;
                        // Pre-generate all random data (standard normal approximation via Box-Muller)
                        const paths = [];
                        function randNormal() {
                            const u1 = Math.random(), u2 = Math.random();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }
                        for (let p = 0; p < numPaths; p++) {
                            const cumSum = [0];
                            for (let k = 1; k <= maxN; k++) {
                                cumSum.push(cumSum[k - 1] + randNormal());
                            }
                            paths.push(cumSum);
                        }

                        let currentN = 200;
                        let epsilon = 0.3;

                        const plotW = 480, plotH = 280;
                        const plotL = 65, plotT = 30;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT + plotH); ctx.lineTo(plotL + plotW, plotT + plotH); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotT + plotH); ctx.stroke();

                            // Y-axis: sample mean range [-2, 2]
                            const yMin = -2, yMax = 2;
                            const toX = (n) => plotL + (n / currentN) * plotW;
                            const toY = (val) => plotT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('n', plotL + plotW / 2, plotT + plotH + 14);
                            for (let tick = 0; tick <= currentN; tick += Math.max(1, Math.round(currentN / 5))) {
                                if (tick === 0) continue;
                                const tx = toX(tick);
                                ctx.beginPath(); ctx.moveTo(tx, plotT + plotH); ctx.lineTo(tx, plotT + plotH + 4); ctx.stroke();
                                ctx.fillText(tick.toString(), tx, plotT + plotH + 5);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (let v = yMin; v <= yMax; v += 0.5) {
                                const ty = toY(v);
                                ctx.fillText(v.toFixed(1), plotL - 5, ty);
                                if (v !== yMin) {
                                    ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                    ctx.beginPath(); ctx.moveTo(plotL, ty); ctx.lineTo(plotL + plotW, ty); ctx.stroke();
                                }
                            }

                            // Epsilon band around mu
                            const bandTop = toY(mu + epsilon);
                            const bandBot = toY(mu - epsilon);
                            ctx.fillStyle = viz.colors.green + '22';
                            ctx.fillRect(plotL, bandTop, plotW, bandBot - bandTop);
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1; ctx.setLineDash([5, 3]);
                            ctx.beginPath(); ctx.moveTo(plotL, bandTop); ctx.lineTo(plotL + plotW, bandTop); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, bandBot); ctx.lineTo(plotL + plotW, bandBot); ctx.stroke();
                            ctx.setLineDash([]);

                            // Mean line
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            const muY = toY(mu);
                            ctx.beginPath(); ctx.moveTo(plotL, muY); ctx.lineTo(plotL + plotW, muY); ctx.stroke();
                            ctx.setLineDash([]);

                            // Paths
                            const pathColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink, viz.colors.yellow];
                            for (let p = 0; p < numPaths; p++) {
                                ctx.strokeStyle = pathColors[p % pathColors.length] + '88';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (let k = 1; k <= currentN; k++) {
                                    const mean = paths[p][k] / k;
                                    const px = toX(k);
                                    const py = toY(Math.max(yMin, Math.min(yMax, mean)));
                                    k === 1 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // Count how many are outside epsilon at final n
                            let outsideCount = 0;
                            for (let p = 0; p < numPaths; p++) {
                                const finalMean = paths[p][currentN] / currentN;
                                if (Math.abs(finalMean - mu) > epsilon) outsideCount++;
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('WLLN: ' + numPaths + ' paths, X ~ N(0,1)', plotL + 5, plotT + 5);
                            ctx.fillStyle = viz.colors.green; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Outside band at n=' + currentN + ': ' + outsideCount + '/' + numPaths, plotL + 5, plotT + 22);
                        };

                        draw();

                        VizEngine.createSlider(controls, 'n', 10, maxN, currentN, 10, v => {
                            currentN = Math.round(v);
                            draw();
                        });
                        VizEngine.createSlider(controls, 'epsilon', 0.05, 1.0, epsilon, 0.05, v => {
                            epsilon = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Regenerate', () => {
                            for (let p = 0; p < numPaths; p++) {
                                paths[p] = [0];
                                for (let k = 1; k <= maxN; k++) {
                                    paths[p].push(paths[p][k - 1] + randNormal());
                                }
                            }
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(P(X_1 = 1) = P(X_1 = -1) = 1/2\\). Show directly from Chebyshev\'s inequality that \\(\\bar{X}_n \\xrightarrow{P} 0\\), and find the rate: give an explicit upper bound on \\(P(|\\bar{X}_n| > \\varepsilon)\\) in terms of \\(n\\) and \\(\\varepsilon\\).',
                    hint: 'Compute \\(E[X_1] = 0\\) and \\(\\operatorname{Var}(X_1) = 1\\). Apply Chebyshev to \\(\\bar{X}_n\\).',
                    solution: 'We have \\(E[X_1] = 0\\) and \\(\\operatorname{Var}(X_1) = E[X_1^2] = 1\\). Since the \\(X_k\\) are independent, \\(\\operatorname{Var}(\\bar{X}_n) = 1/n\\). By Chebyshev, \\(P(|\\bar{X}_n| > \\varepsilon) \\le 1/(n\\varepsilon^2)\\). This gives convergence of order \\(O(1/n)\\).'
                },
                {
                    question: 'Let \\(X_1, X_2, \\ldots\\) be independent (not necessarily identically distributed) with \\(E[X_k] = 0\\) and \\(\\operatorname{Var}(X_k) = \\sigma_k^2\\). Show that if \\(n^{-2} \\sum_{k=1}^n \\sigma_k^2 \\to 0\\), then \\(\\bar{X}_n \\xrightarrow{P} 0\\). Give an example where \\(\\sigma_k^2 \\to \\infty\\) but the WLLN still holds.',
                    hint: 'For the example, try \\(\\sigma_k^2 = k^\\alpha\\) for suitable \\(\\alpha < 1\\).',
                    solution: 'By Chebyshev, \\(P(|\\bar{X}_n| > \\varepsilon) \\le \\operatorname{Var}(\\bar{X}_n)/\\varepsilon^2 = (n^{-2} \\sum_{k=1}^n \\sigma_k^2)/\\varepsilon^2 \\to 0\\). For an example: take \\(\\sigma_k^2 = k^{1/2}\\). Then \\(n^{-2} \\sum_{k=1}^n k^{1/2} \\sim n^{-2} \\cdot \\frac{2}{3} n^{3/2} = \\frac{2}{3} n^{-1/2} \\to 0\\), so the WLLN holds despite \\(\\sigma_k^2 \\to \\infty\\).'
                },
                {
                    question: 'Prove that the condition \\(E[|X_1|] < \\infty\\) is necessary for Khintchine\'s WLLN: if \\(X_1, X_2, \\ldots\\) are i.i.d. and \\(\\bar{X}_n\\) converges in probability to a finite constant \\(c\\), then \\(E[|X_1|] < \\infty\\). (Hint: Use the fact that convergence in probability implies \\(nP(|X_1| > n) \\to 0\\), then apply a summation argument.)',
                    hint: 'Show that \\(P(|X_1| > n) \\le P(\\max_{1 \\le k \\le n} |X_k| > n)\\), bound the max event using the sample mean, and use \\(P(|\\bar{X}_n - c| > \\varepsilon) \\to 0\\).',
                    solution: 'If \\(\\bar{X}_n \\xrightarrow{P} c\\), then for large \\(n\\), \\(P(|\\bar{X}_n| > |c| + 1) < 1/2\\). Note \\(P(\\max_{k \\le n} |X_k| > 2n(|c|+1)) \\le P(|S_n| > 2n(|c|+1)) \\le P(|\\bar{X}_n| > 2(|c|+1)) \\to 0\\). Since \\(P(|X_1| > t) = P(|X_k| > t)\\), we get \\(nP(|X_1| > 2n(|c|+1)) \\to 0\\), which gives \\(nP(|X_1| > n) \\to 0\\). By the integral test criterion, \\(E[|X_1|] = \\int_0^\\infty P(|X_1| > t) \\, dt = \\sum_{n=0}^\\infty P(|X_1| > n) < \\infty\\), since \\(P(|X_1| > n) = o(1/n)\\) implies summability.'
                },
                {
                    question: 'Let \\(X\\) be a Cauchy random variable (density \\(f(x) = \\frac{1}{\\pi(1+x^2)}\\)). Show that \\(E[|X|] = \\infty\\), and verify that for i.i.d. Cauchy \\(X_1, X_2, \\ldots\\), the sample mean \\(\\bar{X}_n\\) has the same Cauchy distribution for every \\(n\\). In particular, the WLLN fails.',
                    hint: 'Use characteristic functions: the characteristic function of \\(X\\) is \\(e^{-|t|}\\). The characteristic function of \\(\\bar{X}_n\\) is \\((e^{-|t/n|})^n = e^{-|t|}\\).',
                    solution: 'First, \\(E[|X|] = \\frac{2}{\\pi} \\int_0^\\infty \\frac{x}{1+x^2} dx = \\frac{2}{\\pi} \\cdot \\frac{1}{2} \\ln(1+x^2) \\big|_0^\\infty = \\infty\\). For the distribution of \\(\\bar{X}_n\\): the characteristic function of \\(X_k\\) is \\(\\varphi(t) = e^{-|t|}\\). So \\(\\varphi_{S_n}(t) = e^{-n|t|}\\), and \\(\\varphi_{\\bar{X}_n}(t) = \\varphi_{S_n}(t/n) = e^{-n|t/n|} = e^{-|t|}\\). This is the characteristic function of a standard Cauchy, so \\(\\bar{X}_n \\sim \\text{Cauchy}\\) for all \\(n\\). There is no concentration around any constant.'
                }
            ]
        },

        // ===== SECTION 2: Strong Law of Large Numbers =====
        {
            id: 'ch17-sec02',
            title: 'Strong Law of Large Numbers (Kolmogorov)',
            content: `

<div class="env-block intuition">
    <div class="env-title">From Probability to Almost Sure</div>
    <div class="env-body">
        <p>The weak law tells us that the probability of \\(\\bar{X}_n\\) being far from \\(\\mu\\) vanishes. But it leaves open whether an individual sample path \\(\\omega\\) might have \\(\\bar{X}_n(\\omega)\\) oscillating away from \\(\\mu\\) infinitely often. The strong law of large numbers (SLLN) closes this gap: for <em>almost every</em> \\(\\omega\\), the sequence \\(\\bar{X}_n(\\omega)\\) converges to \\(\\mu\\). This is a dramatically stronger statement that requires substantially more machinery to prove.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Kolmogorov's strong law of large numbers for i.i.d. random variables using the subsequence and maximal inequality technique.</p>

<h2>17.2 Statement of the Strong Law</h2>

<div class="theorem">
<strong>Theorem 17.6 (Kolmogorov's Strong Law of Large Numbers).</strong>
Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables. Then
\\[
\\bar{X}_n \\xrightarrow{\\text{a.s.}} c \\quad \\text{for some constant } c \\in \\mathbb{R}
\\]
if and only if \\(E[|X_1|] < \\infty\\), in which case \\(c = E[X_1]\\).
</div>

<p>The "if" direction is the main content; the "only if" direction (necessity of finite mean) was discussed in Remark 17.4.</p>

<h3>Proof Strategy</h3>

<p>The proof of the SLLN is considerably more involved than the WLLN. We outline the key steps:</p>

<ol>
<li><strong>Truncation:</strong> Replace \\(X_k\\) by \\(Y_k = X_k \\mathbf{1}_{\\{|X_k| \\le k\\}}\\). Since \\(E[|X_1|] < \\infty\\), the Borel-Cantelli lemma gives \\(P(X_k \\ne Y_k \\text{ i.o.}) = 0\\), so \\(\\bar{X}_n - \\bar{Y}_n \\to 0\\) a.s.</li>
<li><strong>Centering:</strong> Let \\(Z_k = Y_k - E[Y_k]\\). Since \\(E[Y_k] \\to \\mu\\), it suffices to show \\(n^{-1} \\sum_{k=1}^n Z_k \\to 0\\) a.s.</li>
<li><strong>Kronecker's lemma:</strong> It suffices to show \\(\\sum_{k=1}^\\infty Z_k / k\\) converges a.s.</li>
<li><strong>Convergence of the series:</strong> Apply the three-series theorem (Section 4) or a direct variance bound to show that the series \\(\\sum Z_k / k\\) converges a.s.</li>
</ol>

<h3>Kronecker's Lemma</h3>

<div class="theorem">
<strong>Lemma 17.7 (Kronecker).</strong>
Let \\(0 < b_n \\uparrow \\infty\\) and let \\(\\{a_k\\}\\) be a sequence of real numbers. If \\(\\sum_{k=1}^\\infty a_k / b_k\\) converges, then
\\[
\\frac{1}{b_n} \\sum_{k=1}^n a_k \\to 0.
\\]
</div>

<div class="proof">
<strong>Proof.</strong>
Let \\(s_n = \\sum_{k=1}^n a_k / b_k\\) and \\(s_0 = 0\\). By Abel summation (summation by parts),
\\[
\\sum_{k=1}^n a_k = \\sum_{k=1}^n b_k (s_k - s_{k-1}) = b_n s_n - \\sum_{k=1}^{n-1} s_k (b_{k+1} - b_k).
\\]
Dividing by \\(b_n\\):
\\[
\\frac{1}{b_n} \\sum_{k=1}^n a_k = s_n - \\frac{1}{b_n} \\sum_{k=1}^{n-1} s_k (b_{k+1} - b_k).
\\]
Since \\(s_n \\to s\\) and \\(b_{k+1} - b_k \\ge 0\\) with \\(\\sum_{k=1}^{n-1} (b_{k+1} - b_k) = b_n - b_1\\), the second term is a weighted average of \\(s_k\\) converging to \\(s\\) (a Cesaro-type argument). The result is \\(s - s = 0\\). \\(\\square\\)
</div>

<h3>Completing the Proof</h3>

<div class="proof">
<strong>Proof of Theorem 17.6 (sufficiency).</strong>
<p>With \\(Y_k = X_k \\mathbf{1}_{\\{|X_k| \\le k\\}}\\) and \\(Z_k = Y_k - E[Y_k]\\), we show \\(\\sum_{k=1}^\\infty Z_k/k\\) converges a.s. It suffices (by the two-series criterion, a consequence of Theorem 17.14) to verify:</p>

\\[
\\sum_{k=1}^\\infty \\frac{\\operatorname{Var}(Z_k)}{k^2} = \\sum_{k=1}^\\infty \\frac{\\operatorname{Var}(Y_k)}{k^2} \\le \\sum_{k=1}^\\infty \\frac{E[Y_k^2]}{k^2} < \\infty.
\\]

<p>Computing:</p>
\\[
\\sum_{k=1}^\\infty \\frac{E[X_1^2 \\mathbf{1}_{\\{|X_1| \\le k\\}}]}{k^2}
= E\\bigg[X_1^2 \\sum_{k \\ge |X_1|} \\frac{1}{k^2}\\bigg]
\\le E\\bigg[X_1^2 \\cdot \\frac{C}{|X_1|}\\bigg]
= C \\cdot E[|X_1|] < \\infty.
\\]

<p>Here we used \\(\\sum_{k \\ge m} 1/k^2 \\le C/m\\). By the convergence of \\(\\sum Z_k/k\\) and Kronecker's lemma with \\(b_k = k\\), we get \\(n^{-1} \\sum_{k=1}^n Z_k \\to 0\\) a.s. Combined with the truncation and centering steps, this yields \\(\\bar{X}_n \\to \\mu\\) a.s. \\(\\square\\)</p>
</div>

<div class="env-block remark">
    <div class="env-title">Remark 17.8 (SLLN vs. WLLN)</div>
    <div class="env-body">
        <p>The strong law implies the weak law (a.s. convergence implies convergence in probability), but not conversely. There exist sequences converging in probability but not almost surely. The SLLN is genuinely deeper: it requires Borel-Cantelli, Kronecker's lemma, and control of a series, whereas the WLLN only needs Chebyshev.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch17-viz-slln"></div>
`,
            visualizations: [
                {
                    id: 'ch17-viz-slln',
                    title: 'Strong Law: Almost Sure Convergence of Sample Paths',
                    description: 'Each colored path shows \\(\\bar{X}_n(\\omega)\\) for one realization. Unlike the WLLN visualization, here we emphasize that <em>every single path</em> converges. Toggle between i.i.d. Normal (SLLN holds) and i.i.d. Cauchy (SLLN fails).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 380,
                            originX: 60, originY: 340, scale: 1
                        });

                        const maxN = 2000;
                        const numPaths = 8;

                        function randNormal() {
                            const u1 = Math.random(), u2 = Math.random();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }
                        function randCauchy() {
                            return Math.tan(Math.PI * (Math.random() - 0.5));
                        }

                        let distribution = 'normal';
                        let pathData = [];

                        const generatePaths = () => {
                            pathData = [];
                            for (let p = 0; p < numPaths; p++) {
                                const cumSum = [0];
                                for (let k = 1; k <= maxN; k++) {
                                    const x = distribution === 'normal' ? randNormal() : randCauchy();
                                    cumSum.push(cumSum[k - 1] + x);
                                }
                                pathData.push(cumSum);
                            }
                        };
                        generatePaths();

                        const plotW = 480, plotH = 280;
                        const plotL = 65, plotT = 30;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // Find y-range
                            let yMin = -2, yMax = 2;
                            if (distribution === 'cauchy') { yMin = -10; yMax = 10; }

                            const toX = (n) => plotL + (n / maxN) * plotW;
                            const toY = (val) => plotT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT + plotH); ctx.lineTo(plotL + plotW, plotT + plotH); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotT + plotH); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('n', plotL + plotW / 2, plotT + plotH + 14);
                            const nTicks = [1, 500, 1000, 1500, 2000];
                            for (const tick of nTicks) {
                                const tx = toX(tick);
                                ctx.beginPath(); ctx.moveTo(tx, plotT + plotH); ctx.lineTo(tx, plotT + plotH + 4); ctx.strokeStyle = viz.colors.axis; ctx.stroke();
                                ctx.fillText(tick.toString(), tx, plotT + plotH + 5);
                            }

                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            const yStep = distribution === 'cauchy' ? 5 : 1;
                            for (let v = yMin; v <= yMax; v += yStep) {
                                const ty = toY(v);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(v.toFixed(0), plotL - 5, ty);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(plotL, ty); ctx.lineTo(plotL + plotW, ty); ctx.stroke();
                            }

                            // Mean line at 0
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(plotL, toY(0)); ctx.lineTo(plotL + plotW, toY(0)); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw paths
                            const pathColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink, viz.colors.yellow, viz.colors.green, viz.colors.red];
                            const step = Math.max(1, Math.floor(maxN / plotW));
                            for (let p = 0; p < numPaths; p++) {
                                ctx.strokeStyle = pathColors[p % pathColors.length]; ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                for (let k = 1; k <= maxN; k += step) {
                                    const mean = pathData[p][k] / k;
                                    const clipped = Math.max(yMin, Math.min(yMax, mean));
                                    const px = toX(k), py = toY(clipped);
                                    k === 1 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            const label = distribution === 'normal'
                                ? 'SLLN holds: X ~ N(0,1), all paths converge to 0'
                                : 'SLLN fails: X ~ Cauchy, paths do NOT converge';
                            ctx.fillText(label, plotL + 5, plotT + 5);
                        };

                        draw();

                        VizEngine.createButton(controls, 'Normal (SLLN holds)', () => {
                            distribution = 'normal';
                            generatePaths();
                            draw();
                        });
                        VizEngine.createButton(controls, 'Cauchy (SLLN fails)', () => {
                            distribution = 'cauchy';
                            generatePaths();
                            draw();
                        });
                        VizEngine.createButton(controls, 'Regenerate', () => {
                            generatePaths();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(P(X_1 = 1) = p\\) and \\(P(X_1 = 0) = 1 - p\\). Show that \\(\\bar{X}_n \\to p\\) a.s. and interpret this result in terms of relative frequency.',
                    hint: 'This is a direct application of the SLLN since \\(E[|X_1|] = p < \\infty\\).',
                    solution: 'Since \\(E[|X_1|] = p < \\infty\\) and \\(E[X_1] = p\\), the SLLN gives \\(\\bar{X}_n \\to p\\) a.s. Note that \\(\\bar{X}_n = n^{-1} \\sum_{k=1}^n \\mathbf{1}_{\\{X_k = 1\\}}\\) is the relative frequency of successes in \\(n\\) trials. The SLLN says that with probability 1, the relative frequency of an event converges to its probability. This is the rigorous justification for the frequentist interpretation of probability.'
                },
                {
                    question: 'Give an example of a sequence of random variables for which the WLLN holds but the SLLN fails. (Hint: the variables need not be identically distributed.)',
                    hint: 'Consider independent random variables \\(X_n\\) with \\(P(X_n = n) = 1/n\\) and \\(P(X_n = 0) = 1 - 1/n\\).',
                    solution: 'Let \\(X_n\\) be independent with \\(P(X_n = n) = 1/n\\), \\(P(X_n = 0) = 1 - 1/n\\). Then \\(E[X_n] = 1\\) and \\(\\operatorname{Var}(X_n) = n - 1\\). The WLLN condition \\(n^{-2} \\sum_{k=1}^n \\operatorname{Var}(X_k) \\sim n^{-2} \\cdot n^2/2 = 1/2 \\not\\to 0\\) actually fails here too. A better example: let \\(Y_n\\) be independent with \\(P(Y_n = \\pm 1) = 1/2\\) if \\(n\\) is not a power of 2, and \\(P(Y_n = \\pm n) = 1/2\\) if \\(n = 2^k\\). Then \\(E[Y_n] = 0\\), \\(n^{-2} \\sum \\operatorname{Var}(Y_k) \\to 0\\) (the sparse large-variance terms contribute negligibly), so the WLLN holds. But \\(\\sum P(|Y_n| > n) = \\infty\\) along powers of 2, so by Borel-Cantelli (second lemma), the SLLN fails.'
                },
                {
                    question: 'State and prove Kronecker\'s lemma. Then use it to show: if \\(\\sum_{n=1}^\\infty a_n/n^2\\) converges, then \\(n^{-2} \\sum_{k=1}^n a_k \\to 0\\).',
                    hint: 'Apply Kronecker with \\(b_n = n^2\\).',
                    solution: 'Kronecker\'s lemma: if \\(b_n \\uparrow \\infty\\) and \\(\\sum a_k/b_k\\) converges, then \\(b_n^{-1} \\sum_{k=1}^n a_k \\to 0\\). Proof: by Abel summation, with \\(s_n = \\sum_{k=1}^n a_k/b_k\\), we get \\(b_n^{-1} \\sum a_k = s_n - b_n^{-1} \\sum_{k=1}^{n-1} s_k(b_{k+1} - b_k) \\to s - s = 0\\) by a Cesaro averaging argument. For the specific application, take \\(b_n = n^2\\). If \\(\\sum a_n/n^2\\) converges, Kronecker gives \\(n^{-2} \\sum_{k=1}^n a_k \\to 0\\).'
                }
            ]
        },

        // ===== SECTION 3: Kolmogorov's Maximal Inequality =====
        {
            id: 'ch17-sec03',
            title: 'Kolmogorov\'s Maximal Inequality',
            content: `

<div class="env-block intuition">
    <div class="env-title">Controlling the Maximum of Partial Sums</div>
    <div class="env-body">
        <p>Chebyshev's inequality bounds \\(P(|S_n| > \\lambda)\\) for a single index \\(n\\). But to prove the SLLN, we need to control the <em>maximum</em> \\(\\max_{1 \\le k \\le n} |S_k|\\). Kolmogorov's maximal inequality is the decisive tool: it shows that the maximum of partial sums is controlled by the variance of the final sum, up to a universal constant. This inequality is a precursor to Doob's martingale inequality and plays a central role in the theory of series of independent random variables.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Kolmogorov's maximal inequality and show how it implies the convergence of series of independent random variables.</p>

<h2>17.3 Kolmogorov's Maximal Inequality</h2>

<div class="theorem">
<strong>Theorem 17.9 (Kolmogorov's Maximal Inequality).</strong>
Let \\(X_1, \\ldots, X_n\\) be independent random variables with \\(E[X_k] = 0\\) and \\(E[X_k^2] < \\infty\\). Let \\(S_k = X_1 + \\cdots + X_k\\). Then for every \\(\\lambda > 0\\),
\\[
P\\Big(\\max_{1 \\le k \\le n} |S_k| \\ge \\lambda\\Big) \\le \\frac{\\operatorname{Var}(S_n)}{\\lambda^2} = \\frac{\\sum_{k=1}^n \\operatorname{Var}(X_k)}{\\lambda^2}.
\\]
</div>

<p>This is remarkable: the bound involves only \\(\\operatorname{Var}(S_n)\\), the same quantity appearing in Chebyshev's inequality for the <em>single</em> variable \\(S_n\\), yet it controls the entire trajectory \\(S_1, \\ldots, S_n\\).</p>

<div class="proof">
<strong>Proof.</strong>
Let \\(A = \\{\\max_{1 \\le k \\le n} |S_k| \\ge \\lambda\\}\\) and define the stopping time \\(\\tau = \\min\\{k : |S_k| \\ge \\lambda\\}\\) (with \\(\\tau = \\infty\\) if no such \\(k\\) exists). Set \\(A_k = \\{\\tau = k\\}\\) for \\(k = 1, \\ldots, n\\). These events are disjoint, \\(A = \\bigcup_{k=1}^n A_k\\), and crucially, \\(A_k \\in \\sigma(X_1, \\ldots, X_k)\\).

<p>Now, since \\(S_n = S_k + (S_n - S_k)\\) and \\(S_n - S_k\\) is independent of \\(\\sigma(X_1, \\ldots, X_k)\\):</p>

\\[
E[S_n^2] \\ge \\sum_{k=1}^n E[S_n^2 \\mathbf{1}_{A_k}].
\\]

<p>For each \\(k\\), write \\(S_n = S_k + (S_n - S_k)\\), so \\(S_n^2 = S_k^2 + 2S_k(S_n - S_k) + (S_n - S_k)^2\\). On \\(A_k\\), since \\(A_k \\in \\sigma(X_1, \\ldots, X_k)\\) and \\(S_n - S_k\\) has mean 0 and is independent of \\(\\sigma(X_1, \\ldots, X_k)\\):</p>

\\[
E[S_k(S_n - S_k) \\mathbf{1}_{A_k}] = E[S_k \\mathbf{1}_{A_k}] \\cdot E[S_n - S_k] = 0.
\\]

<p>Therefore \\(E[S_n^2 \\mathbf{1}_{A_k}] \\ge E[S_k^2 \\mathbf{1}_{A_k}] \\ge \\lambda^2 P(A_k)\\). Summing over \\(k\\):</p>

\\[
E[S_n^2] \\ge \\sum_{k=1}^n E[S_n^2 \\mathbf{1}_{A_k}] \\ge \\lambda^2 \\sum_{k=1}^n P(A_k) = \\lambda^2 P(A).
\\]

<p>This gives \\(P(A) \\le E[S_n^2] / \\lambda^2 = \\operatorname{Var}(S_n) / \\lambda^2\\). \\(\\square\\)</p>
</div>

<h3>Comparison with Other Inequalities</h3>

<div class="env-block remark">
    <div class="env-title">Remark 17.10</div>
    <div class="env-body">
        <p>Without the maximal inequality, a naive union bound gives \\(P(\\max_{k \\le n} |S_k| \\ge \\lambda) \\le \\sum_{k=1}^n P(|S_k| \\ge \\lambda) \\le \\sum_{k=1}^n \\operatorname{Var}(S_k)/\\lambda^2\\), which for equal variances is \\(O(n^2/\\lambda^2)\\). Kolmogorov's inequality gives \\(O(n/\\lambda^2)\\), saving a factor of \\(n\\). This improvement is essential for proving a.s. convergence of series.</p>
    </div>
</div>

<h3>Application: A.S. Convergence of Series</h3>

<div class="theorem">
<strong>Corollary 17.11.</strong>
Let \\(X_1, X_2, \\ldots\\) be independent with \\(E[X_k] = 0\\) and \\(\\sum_{k=1}^\\infty \\operatorname{Var}(X_k) < \\infty\\). Then \\(\\sum_{k=1}^\\infty X_k\\) converges almost surely.
</div>

<div class="proof">
<strong>Proof.</strong>
For \\(m < n\\), let \\(T_{m,k} = \\sum_{j=m+1}^{m+k} X_j\\) for \\(k = 1, \\ldots, n - m\\). By Kolmogorov's maximal inequality,
\\[
P\\Big(\\max_{m < k \\le n} |S_k - S_m| \\ge \\lambda\\Big) \\le \\frac{\\sum_{j=m+1}^n \\operatorname{Var}(X_j)}{\\lambda^2}.
\\]
Letting \\(n \\to \\infty\\), then \\(m \\to \\infty\\), the right side tends to 0 by the tail of a convergent series. This shows \\(S_n\\) is a.s. Cauchy, hence a.s. convergent. \\(\\square\\)
</div>

<div class="viz-placeholder" data-viz="ch17-viz-maximal"></div>

<h3>One-Sided Version</h3>

<div class="theorem">
<strong>Proposition 17.12 (One-sided Kolmogorov).</strong>
Under the same hypotheses as Theorem 17.9,
\\[
P\\Big(\\max_{1 \\le k \\le n} S_k \\ge \\lambda\\Big) \\le \\frac{\\operatorname{Var}(S_n)}{\\operatorname{Var}(S_n) + \\lambda^2}.
\\]
</div>

<p>This one-sided version is sharper than dividing the two-sided bound by 2. It is sometimes called the Kolmogorov-Hajek-Renyi inequality in the one-sided form.</p>
`,
            visualizations: [
                {
                    id: 'ch17-viz-maximal',
                    title: 'Kolmogorov\'s Maximal Inequality: Running Maximum of Partial Sums',
                    description: 'The blue curve shows \\(S_k\\) and the red curve shows \\(\\max_{j \\le k} |S_j|\\). The dashed line is the threshold \\(\\lambda\\). The shaded region shows the Kolmogorov bound \\(\\operatorname{Var}(S_n)/\\lambda^2\\).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 380,
                            originX: 60, originY: 340, scale: 1
                        });

                        const maxN = 200;
                        let lambda = 5;
                        let pathSums = [];
                        let runningMax = [];

                        function randNormal() {
                            const u1 = Math.random(), u2 = Math.random();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        const generatePath = () => {
                            pathSums = [0];
                            runningMax = [0];
                            for (let k = 1; k <= maxN; k++) {
                                pathSums.push(pathSums[k - 1] + randNormal());
                                runningMax.push(Math.max(runningMax[k - 1], Math.abs(pathSums[k])));
                            }
                        };
                        generatePath();

                        const plotW = 480, plotH = 300;
                        const plotL = 65, plotT = 20;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // Determine y range from data
                            const maxVal = Math.max(runningMax[maxN], lambda + 2);
                            const yMin = -maxVal * 0.8;
                            const yMax = maxVal * 1.2;

                            const toX = (n) => plotL + (n / maxN) * plotW;
                            const toY = (val) => plotT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT + plotH); ctx.lineTo(plotL + plotW, plotT + plotH); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotT + plotH); ctx.stroke();

                            // Zero line
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.beginPath(); ctx.moveTo(plotL, toY(0)); ctx.lineTo(plotL + plotW, toY(0)); ctx.stroke();

                            // Lambda threshold lines
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotL, toY(lambda)); ctx.lineTo(plotL + plotW, toY(lambda)); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, toY(-lambda)); ctx.lineTo(plotL + plotW, toY(-lambda)); ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = viz.colors.yellow; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            ctx.fillText('lambda = ' + lambda.toFixed(1), plotL + plotW - 80, toY(lambda) - 3);

                            // Partial sums S_k
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (let k = 0; k <= maxN; k++) {
                                const px = toX(k), py = toY(pathSums[k]);
                                k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Running max |S_k|
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (let k = 0; k <= maxN; k++) {
                                const px = toX(k), py = toY(runningMax[k]);
                                k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Running max negative
                            ctx.strokeStyle = viz.colors.red + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            for (let k = 0; k <= maxN; k++) {
                                const px = toX(k), py = toY(-runningMax[k]);
                                k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Kolmogorov bound info
                            const variance = maxN; // Var(S_n) = n for N(0,1)
                            const bound = Math.min(1, variance / (lambda * lambda));
                            const exceeded = runningMax[maxN] >= lambda ? 'Yes' : 'No';

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Kolmogorov bound: Var(S_n)/lambda^2 = ' + variance + '/' + (lambda * lambda).toFixed(1) + ' = ' + bound.toFixed(3), plotL + 5, plotT + 3);

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('max|S_k| >= lambda? ' + exceeded + '    max|S_k| = ' + runningMax[maxN].toFixed(2), plotL + 5, plotT + 20);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(plotL + 5, plotT + 38, 14, 3);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('S_k', plotL + 24, plotT + 38);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(plotL + 60, plotT + 38, 14, 3);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('max|S_j|', plotL + 79, plotT + 38);

                            // X-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (let tick = 0; tick <= maxN; tick += 50) {
                                const tx = toX(tick);
                                ctx.fillText(tick.toString(), tx, plotT + plotH + 4);
                            }
                            ctx.fillText('k', plotL + plotW / 2, plotT + plotH + 16);
                        };

                        draw();

                        VizEngine.createSlider(controls, 'lambda', 1, 20, lambda, 0.5, v => {
                            lambda = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Path', () => {
                            generatePath();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_1, \\ldots, X_n\\) be i.i.d. \\(N(0, \\sigma^2)\\). Use Kolmogorov\'s maximal inequality to show that \\(P(\\max_{k \\le n} |S_k| \\ge \\sigma \\sqrt{n} \\cdot t) \\le 1/t^2\\) for all \\(t > 0\\). Compare this with the naive union bound.',
                    hint: 'Direct application: \\(\\operatorname{Var}(S_n) = n\\sigma^2\\) and \\(\\lambda = \\sigma \\sqrt{n} \\cdot t\\).',
                    solution: 'By Kolmogorov, \\(P(\\max_{k \\le n} |S_k| \\ge \\sigma\\sqrt{n} t) \\le n\\sigma^2 / (n\\sigma^2 t^2) = 1/t^2\\). The naive union bound gives \\(\\sum_{k=1}^n P(|S_k| \\ge \\sigma\\sqrt{n} t) \\le \\sum_{k=1}^n k\\sigma^2/(n\\sigma^2 t^2) = (n+1)/(2t^2 n) \\approx 1/(2t^2)\\) for large \\(n\\), which is actually comparable here. But for non-identically distributed variables where variances grow, the savings from Kolmogorov can be huge.'
                },
                {
                    question: 'Prove Corollary 17.11 in detail: if \\(X_k\\) are independent, mean zero, and \\(\\sum \\operatorname{Var}(X_k) < \\infty\\), then \\(\\sum X_k\\) converges a.s. Fill in the Cauchy criterion argument.',
                    hint: 'Show that for every \\(\\varepsilon > 0\\), \\(P(\\sup_{n > m} |S_n - S_m| > \\varepsilon) \\to 0\\) as \\(m \\to \\infty\\), using Kolmogorov on the tail sums.',
                    solution: 'Fix \\(\\varepsilon > 0\\). For \\(m < N\\), Kolmogorov gives \\(P(\\max_{m < k \\le N} |S_k - S_m| \\ge \\varepsilon) \\le \\varepsilon^{-2} \\sum_{j=m+1}^N \\operatorname{Var}(X_j)\\). Let \\(N \\to \\infty\\): \\(P(\\sup_{k > m} |S_k - S_m| \\ge \\varepsilon) \\le \\varepsilon^{-2} \\sum_{j=m+1}^\\infty \\operatorname{Var}(X_j) \\to 0\\) as \\(m \\to \\infty\\), since the series \\(\\sum \\operatorname{Var}(X_j)\\) converges. This says \\(S_n\\) is a.s. Cauchy in \\(\\mathbb{R}\\), hence a.s. convergent.'
                },
                {
                    question: 'Show that Kolmogorov\'s maximal inequality is sharp in the following sense: for each \\(n\\), construct independent mean-zero random variables \\(X_1, \\ldots, X_n\\) and a value of \\(\\lambda\\) for which \\(P(\\max_{k \\le n} |S_k| \\ge \\lambda) = \\operatorname{Var}(S_n)/\\lambda^2\\).',
                    hint: 'Try \\(X_k = \\pm 1\\) with a carefully chosen stopping structure, or consider a single step: \\(n = 1\\).',
                    solution: 'For \\(n = 1\\), \\(\\max_{k \\le 1} |S_k| = |X_1|\\), and if \\(X_1\\) is chosen so that Chebyshev is tight (e.g., \\(P(X_1 = \\pm \\lambda) = \\sigma^2/(2\\lambda^2)\\) and \\(P(X_1 = 0) = 1 - \\sigma^2/\\lambda^2\\) with \\(\\sigma^2 = \\operatorname{Var}(X_1)\\)), then \\(P(|X_1| \\ge \\lambda) = \\sigma^2/\\lambda^2\\) exactly. For general \\(n\\), one can use "last step jumps": \\(X_k = 0\\) for \\(k < n\\) and \\(X_n\\) as above. This is degenerate but demonstrates tightness.'
                },
                {
                    question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(E[X_1] = 0\\) and \\(E[X_1^2] = 1\\). Use Kolmogorov\'s maximal inequality to prove that \\(S_n / n \\to 0\\) a.s. by considering the subsequence \\(n = 2^m\\) and then interpolating.',
                    hint: 'Apply the maximal inequality to blocks \\([2^{m-1}+1, 2^m]\\) and use Borel-Cantelli.',
                    solution: 'Fix \\(\\varepsilon > 0\\). By Kolmogorov, \\(P(\\max_{2^{m-1} < k \\le 2^m} |S_k - S_{2^{m-1}}| \\ge \\varepsilon 2^{m-1}) \\le 2^{m-1} / (\\varepsilon^2 2^{2(m-1)}) = 1/(\\varepsilon^2 2^{m-1})\\). Since \\(\\sum_m 1/2^{m-1} < \\infty\\), Borel-Cantelli gives: a.s. for large enough \\(m\\), \\(\\max_{2^{m-1} < k \\le 2^m} |S_k - S_{2^{m-1}}| < \\varepsilon 2^{m-1}\\). Combined with \\(|S_{2^m}|/2^m \\to 0\\) a.s. (proved similarly or by the SLLN for the subsequence), this gives \\(\\max_{2^{m-1} < k \\le 2^m} |S_k|/k \\to 0\\) a.s., and the full sequence follows.'
                }
            ]
        },

        // ===== SECTION 4: Three-Series Theorem =====
        {
            id: 'ch17-sec04',
            title: 'Kolmogorov\'s Three-Series Theorem',
            content: `

<div class="env-block intuition">
    <div class="env-title">When Does a Series of Independent Random Variables Converge?</div>
    <div class="env-body">
        <p>Given independent random variables \\(X_1, X_2, \\ldots\\), when does \\(\\sum_{n=1}^\\infty X_n\\) converge almost surely? Kolmogorov's three-series theorem gives a complete characterization: three series involving truncations, means, and variances must all converge. This theorem beautifully separates the contributions of the tails, the centering, and the fluctuations.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Kolmogorov's three-series theorem, connecting it to the maximal inequality and the zero-one law.</p>

<h2>17.4 The Three-Series Theorem</h2>

<p>Fix a truncation level \\(c > 0\\) and define \\(Y_n = X_n \\mathbf{1}_{\\{|X_n| \\le c\\}}\\).</p>

<div class="theorem">
<strong>Theorem 17.13 (Kolmogorov's Three-Series Theorem).</strong>
Let \\(X_1, X_2, \\ldots\\) be independent random variables and fix any \\(c > 0\\). Then \\(\\sum_{n=1}^\\infty X_n\\) converges a.s. if and only if all three of the following series converge:
<ol>
<li>\\(\\displaystyle \\sum_{n=1}^\\infty P(|X_n| > c) < \\infty\\) (tail probabilities),</li>
<li>\\(\\displaystyle \\sum_{n=1}^\\infty E[Y_n] \\text{ converges}\\) (centering),</li>
<li>\\(\\displaystyle \\sum_{n=1}^\\infty \\operatorname{Var}(Y_n) < \\infty\\) (fluctuations).</li>
</ol>
Moreover, the conditions are independent of the choice of \\(c > 0\\).
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Independence of \\(c\\))</div>
    <div class="env-body">
        <p>If the three conditions hold for some \\(c > 0\\), they hold for every \\(c > 0\\). This is because changing \\(c\\) only affects finitely many terms up to a tail, and convergence of a series is unaffected by finitely many terms.</p>
    </div>
</div>

<h3>Proof of the Sufficiency</h3>

<div class="proof">
<strong>Proof (sufficiency).</strong>
Assume the three series converge. By condition (1) and Borel-Cantelli, \\(P(X_n \\ne Y_n \\text{ i.o.}) = 0\\), so \\(\\sum X_n\\) and \\(\\sum Y_n\\) converge or diverge together a.s. By condition (2), \\(\\sum E[Y_n]\\) converges, so it suffices to show \\(\\sum (Y_n - E[Y_n])\\) converges a.s. The variables \\(Z_n = Y_n - E[Y_n]\\) are independent with mean 0, and \\(\\sum \\operatorname{Var}(Z_n) = \\sum \\operatorname{Var}(Y_n) < \\infty\\) by condition (3). By Corollary 17.11 (a consequence of the maximal inequality), \\(\\sum Z_n\\) converges a.s. \\(\\square\\)
</div>

<h3>Proof of the Necessity</h3>

<div class="proof">
<strong>Proof (necessity).</strong>
Suppose \\(\\sum X_n\\) converges a.s. Since the partial sums converge, \\(X_n \\to 0\\) a.s., so \\(P(|X_n| > c) \\to 0\\). In fact, \\(\\sum P(|X_n| > c) < \\infty\\) by the converse Borel-Cantelli (or directly: since \\(X_n \\to 0\\) a.s., eventually \\(|X_n| \\le c\\), so \\(X_n = Y_n\\) for large \\(n\\)). This gives condition (1), and again \\(\\sum Y_n\\) converges a.s.

<p>By Kolmogorov's zero-one law, \\(\\sum Y_n\\) converges a.s. or diverges a.s. (the tail event \\(\\{\\sum Y_n \\text{ converges}\\}\\) has probability 0 or 1). Since it converges a.s., the centered series \\(\\sum (Y_n - E[Y_n])\\) converges a.s. if and only if \\(\\sum E[Y_n]\\) converges (condition 2).</p>

<p>For condition (3): if \\(\\sum (Y_n - E[Y_n])\\) converges a.s. with the \\(Y_n - E[Y_n]\\) being independent, bounded, and mean-zero, then Kolmogorov's inequality and a converse argument (using the fact that convergence of the series implies \\(\\sum \\operatorname{Var}(Y_n) < \\infty\\)) complete the proof. The key is that for bounded independent mean-zero random variables, a.s. convergence of the sum implies convergence of the variance series. \\(\\square\\)</p>
</div>

<h3>Two-Series Criterion</h3>

<div class="theorem">
<strong>Corollary 17.14 (Two-Series Criterion).</strong>
Let \\(X_1, X_2, \\ldots\\) be independent with \\(E[X_n] = 0\\) for all \\(n\\). If
\\[
\\sum_{n=1}^\\infty \\operatorname{Var}(X_n) < \\infty,
\\]
then \\(\\sum_{n=1}^\\infty X_n\\) converges a.s.
</div>

<p>This is immediate from Corollary 17.11 but can also be deduced from the three-series theorem: condition (1) holds since \\(P(|X_n| > c) \\le \\operatorname{Var}(X_n)/c^2\\) by Chebyshev, condition (2) holds since \\(E[Y_n] \\to E[X_n] = 0\\), and condition (3) holds since \\(\\operatorname{Var}(Y_n) \\le \\operatorname{Var}(X_n)\\).</p>

<div class="viz-placeholder" data-viz="ch17-viz-three-series"></div>
`,
            visualizations: [
                {
                    id: 'ch17-viz-three-series',
                    title: 'Three-Series Theorem: Convergence vs. Divergence',
                    description: 'Compare two series of independent random variables. Left: all three conditions met, the partial sums converge. Right: a condition fails, causing divergence. The parameter \\(\\alpha\\) controls the tail decay of \\(X_n\\).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 400,
                            originX: 60, originY: 200, scale: 1
                        });

                        const maxN = 300;
                        let alpha = 1.5; // Controls X_n ~ +-n^(-alpha) with prob related to tail

                        function randUniform() { return Math.random(); }

                        let convergentSums = [];
                        let divergentSums = [];

                        const generate = () => {
                            // Convergent: X_n with P(|X_n| > c) summable, mean 0, var summable
                            // X_n = +-1/n^alpha with prob 1/2 each => Var = 1/n^(2*alpha), sum Var < inf when alpha > 0.5
                            convergentSums = [0];
                            for (let k = 1; k <= maxN; k++) {
                                const val = 1 / Math.pow(k, alpha);
                                const sign = randUniform() < 0.5 ? 1 : -1;
                                convergentSums.push(convergentSums[k - 1] + sign * val);
                            }

                            // Divergent: X_n = +-1/sqrt(n) with prob 1/2 each => Var = 1/n, sum Var = inf
                            divergentSums = [0];
                            for (let k = 1; k <= maxN; k++) {
                                const val = 1 / Math.sqrt(k);
                                const sign = randUniform() < 0.5 ? 1 : -1;
                                divergentSums.push(divergentSums[k - 1] + sign * val);
                            }
                        };
                        generate();

                        const plotW = 215, plotH = 300;
                        const plotL1 = 55, plotL2 = 310, plotT = 30;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // Two panels
                            const drawPanel = (sums, title, subtitle, plotL, color) => {
                                // Find y range
                                let yMin = Infinity, yMax = -Infinity;
                                for (let k = 0; k <= maxN; k++) {
                                    yMin = Math.min(yMin, sums[k]);
                                    yMax = Math.max(yMax, sums[k]);
                                }
                                const margin = Math.max(0.5, (yMax - yMin) * 0.15);
                                yMin -= margin; yMax += margin;

                                const toX = (n) => plotL + (n / maxN) * plotW;
                                const toY = (val) => plotT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

                                // Box
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1;
                                ctx.strokeRect(plotL, plotT, plotW, plotH);

                                // Zero line
                                if (yMin < 0 && yMax > 0) {
                                    ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 0.5;
                                    ctx.setLineDash([3, 3]);
                                    ctx.beginPath(); ctx.moveTo(plotL, toY(0)); ctx.lineTo(plotL + plotW, toY(0)); ctx.stroke();
                                    ctx.setLineDash([]);
                                }

                                // Path
                                ctx.strokeStyle = color; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (let k = 0; k <= maxN; k++) {
                                    const px = toX(k), py = toY(sums[k]);
                                    k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Title
                                ctx.fillStyle = viz.colors.white; ctx.font = 'bold 11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                ctx.fillText(title, plotL + plotW / 2, plotT - 12);
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.fillText(subtitle, plotL + plotW / 2, plotT - 1);

                                // Final value
                                ctx.fillStyle = color; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'top';
                                ctx.fillText('S_' + maxN + ' = ' + sums[maxN].toFixed(3), plotL + plotW - 3, plotT + 5);
                            };

                            const varSum = (a) => {
                                let s = 0;
                                for (let k = 1; k <= maxN; k++) s += 1 / Math.pow(k, 2 * a);
                                return s;
                            };

                            drawPanel(
                                convergentSums,
                                'Convergent (alpha=' + alpha.toFixed(1) + ')',
                                'sum Var = ' + varSum(alpha).toFixed(2) + ' < inf',
                                plotL1,
                                viz.colors.green
                            );
                            drawPanel(
                                divergentSums,
                                'Divergent (alpha=0.5)',
                                'sum Var = sum 1/n = inf',
                                plotL2,
                                viz.colors.red
                            );
                        };

                        draw();

                        VizEngine.createSlider(controls, 'alpha', 0.6, 2.0, alpha, 0.1, v => {
                            alpha = v;
                            generate();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Regenerate', () => {
                            generate();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_n\\) be independent with \\(P(X_n = n) = P(X_n = -n) = 1/(2n^2)\\) and \\(P(X_n = 0) = 1 - 1/n^2\\). Use the three-series theorem to determine whether \\(\\sum X_n\\) converges a.s.',
                    hint: 'Check the three conditions with \\(c = 1\\). Compute \\(P(|X_n| > 1)\\), \\(E[Y_n]\\), and \\(\\operatorname{Var}(Y_n)\\) where \\(Y_n = X_n \\mathbf{1}_{\\{|X_n| \\le 1\\}}\\).',
                    solution: 'With \\(c = 1\\): (1) \\(P(|X_n| > 1) = 1/n^2\\), and \\(\\sum 1/n^2 < \\infty\\). (2) \\(Y_n = X_n \\mathbf{1}_{\\{|X_n| \\le 1\\}} = 0\\) for \\(n \\ge 2\\) (since \\(|X_n|\\) is either 0 or \\(n \\ge 2 > 1\\)), so \\(E[Y_n] = 0\\) and \\(\\sum E[Y_n]\\) converges. (3) \\(\\operatorname{Var}(Y_n) = E[Y_n^2] = 0\\) for \\(n \\ge 2\\), so \\(\\sum \\operatorname{Var}(Y_n) < \\infty\\). All three conditions hold, so \\(\\sum X_n\\) converges a.s.'
                },
                {
                    question: 'Let \\(X_n\\) be independent with \\(P(X_n = n^{1/2}) = P(X_n = -n^{1/2}) = 1/2\\). Does \\(\\sum X_n\\) converge a.s.? Apply the three-series theorem.',
                    hint: 'Here \\(E[X_n] = 0\\) and \\(\\operatorname{Var}(X_n) = n\\). Choose \\(c\\) large enough.',
                    solution: 'With any \\(c > 0\\): for \\(n > c^2\\), we have \\(|X_n| = \\sqrt{n} > c\\), so \\(P(|X_n| > c) = 1\\) for all large \\(n\\). Hence \\(\\sum P(|X_n| > c) = \\infty\\), and condition (1) of the three-series theorem fails. Therefore \\(\\sum X_n\\) diverges a.s.'
                },
                {
                    question: 'Suppose \\(X_1, X_2, \\ldots\\) are independent and \\(P(X_n = 1/n) = 1 - 1/n\\), \\(P(X_n = -(n-1)/n \\cdot n) = 1/n\\) (chosen so \\(E[X_n] = 0\\)). Check the three conditions. Does \\(\\sum X_n\\) converge a.s.?',
                    hint: 'Compute \\(E[X_n] = 0\\). For the variance: \\(\\operatorname{Var}(X_n) = E[X_n^2]\\). Compute \\(E[X_n^2] = (1/n)^2(1 - 1/n) + ((n-1))^2 \\cdot (1/n)\\).',
                    solution: 'We have \\(E[X_n^2] = (1/n^2)(1 - 1/n) + (n-1)^2 \\cdot (1/n) = 1/n^2 - 1/n^3 + (n-1)^2/n \\sim n\\) as \\(n \\to \\infty\\). With \\(c = 1\\): \\(P(|X_n| > 1) \\ge P(X_n = -(n-1)) = 1/n\\) for large \\(n\\), so \\(\\sum P(|X_n| > 1) = \\infty\\). Condition (1) fails, hence \\(\\sum X_n\\) diverges a.s.'
                }
            ]
        },

        // ===== SECTION 5: Marcinkiewicz-Zygmund SLLN and Rates =====
        {
            id: 'ch17-sec05',
            title: 'Marcinkiewicz-Zygmund SLLN & Rates of Convergence',
            content: `

<div class="env-block intuition">
    <div class="env-title">Refining the Strong Law</div>
    <div class="env-body">
        <p>Kolmogorov's SLLN tells us \\(\\bar{X}_n \\to \\mu\\) a.s. under \\(E[|X_1|] < \\infty\\). But how fast? The Marcinkiewicz-Zygmund SLLN provides a precise characterization: by controlling \\(E[|X_1|^p]\\) for \\(p \\in [1, 2)\\), we can extract the rate \\((S_n - n\\mu)/n^{1/p} \\to 0\\) a.s. For \\(p = 1\\), this recovers the classical SLLN; for \\(p = 2\\) we reach the boundary of the CLT regime.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Marcinkiewicz-Zygmund strong law, discuss rates of convergence in the SLLN, and connect to the law of the iterated logarithm.</p>

<h2>17.5 The Marcinkiewicz-Zygmund Strong Law</h2>

<div class="theorem">
<strong>Theorem 17.15 (Marcinkiewicz-Zygmund SLLN).</strong>
Let \\(X_1, X_2, \\ldots\\) be i.i.d. and let \\(1 \\le p < 2\\). Then
\\[
\\frac{S_n - n\\mu}{n^{1/p}} \\to 0 \\quad \\text{a.s.}
\\]
if and only if \\(E[|X_1|^p] < \\infty\\), where \\(\\mu = E[X_1]\\) when \\(p = 1\\) and \\(\\mu = 0\\) is not needed when \\(p > 1\\) (in the sense that one can always center).

<p>Equivalently: \\(E[|X_1|^p] < \\infty\\) if and only if \\(n^{-1/p}(S_n - na) \\to 0\\) a.s. for some (equivalently, for a unique) constant \\(a\\).</p>
</div>

<p>The case \\(p = 1\\) is exactly Kolmogorov's SLLN. The result says that having \\(p\\)-th moments allows us to extract a faster rate of convergence.</p>

<h3>Interpretation of the Rate</h3>

<div class="env-block remark">
    <div class="env-title">Remark 17.16</div>
    <div class="env-body">
        <p>The Marcinkiewicz-Zygmund theorem says \\(S_n - n\\mu = o(n^{1/p})\\) a.s. Compare the different rates:</p>
        <ul>
            <li>\\(p = 1\\): \\(S_n/n \\to \\mu\\) a.s., i.e., \\(S_n - n\\mu = o(n)\\). (Classical SLLN.)</li>
            <li>\\(p = 3/2\\): \\(S_n - n\\mu = o(n^{2/3})\\) a.s., provided \\(E[|X_1|^{3/2}] < \\infty\\).</li>
            <li>\\(p \\to 2\\): \\(S_n - n\\mu = o(n^{1/2 + \\varepsilon})\\) for every \\(\\varepsilon > 0\\), if \\(E[|X_1|^{2-\\delta}] < \\infty\\) for all \\(\\delta > 0\\).</li>
        </ul>
        <p>The barrier at \\(p = 2\\) is the CLT scale: when \\(E[X_1^2] < \\infty\\), the CLT says \\((S_n - n\\mu)/\\sqrt{n}\\) converges in distribution (not to 0!), so \\(o(\\sqrt{n})\\) is not achievable by moment methods alone.</p>
    </div>
</div>

<h3>Proof Sketch</h3>

<div class="proof">
<strong>Proof sketch (sufficiency for \\(1 \\le p < 2\\)).</strong>
Without loss of generality, assume \\(\\mu = 0\\) (by centering). Define \\(Y_k = X_k \\mathbf{1}_{\\{|X_k| \\le k^{1/p}\\}}\\) and \\(Z_k = Y_k - E[Y_k]\\).

<p><em>Step 1.</em> \\(\\sum P(X_k \\ne Y_k) = \\sum P(|X_1| > k^{1/p}) \\le C \\cdot E[|X_1|^p] < \\infty\\), so \\(X_k = Y_k\\) eventually a.s.</p>

<p><em>Step 2.</em> Show \\(n^{-1/p} \\sum_{k=1}^n E[Y_k] \\to 0\\). This follows from \\(|E[Y_k]| = |E[X_1 \\mathbf{1}_{\\{|X_1| > k^{1/p}\\}}]| \\le E[|X_1| \\mathbf{1}_{\\{|X_1| > k^{1/p}\\}}]\\) and a summability argument.</p>

<p><em>Step 3.</em> Show \\(n^{-1/p} \\sum_{k=1}^n Z_k \\to 0\\) a.s. By Kronecker's lemma with \\(b_k = k^{1/p}\\), it suffices to show \\(\\sum Z_k / k^{1/p}\\) converges a.s. Using the two-series criterion:</p>

\\[
\\sum_{k=1}^\\infty \\frac{\\operatorname{Var}(Z_k)}{k^{2/p}} \\le \\sum_{k=1}^\\infty \\frac{E[X_1^2 \\mathbf{1}_{\\{|X_1| \\le k^{1/p}\\}}]}{k^{2/p}} < \\infty,
\\]

<p>where the last step uses \\(E[|X_1|^p] < \\infty\\) and the integral comparison \\(\\sum_{k \\ge m} k^{-2/p} \\sim C m^{1 - 2/p}\\) (valid since \\(2/p > 1\\)). \\(\\square\\)</p>
</div>

<h3>The Law of the Iterated Logarithm</h3>

<p>At the boundary \\(p = 2\\), the precise rate of fluctuation is given by a much deeper result.</p>

<div class="theorem">
<strong>Theorem 17.17 (Hartman-Wintner Law of the Iterated Logarithm).</strong>
Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(E[X_1] = 0\\) and \\(E[X_1^2] = \\sigma^2 < \\infty\\). Then
\\[
\\limsup_{n \\to \\infty} \\frac{S_n}{\\sqrt{2n \\log \\log n}} = \\sigma \\quad \\text{a.s.}
\\]
and
\\[
\\liminf_{n \\to \\infty} \\frac{S_n}{\\sqrt{2n \\log \\log n}} = -\\sigma \\quad \\text{a.s.}
\\]
</div>

<p>The LIL tells us the exact "envelope" of the random walk: \\(S_n\\) oscillates between \\(\\pm \\sigma \\sqrt{2n \\log \\log n}\\), hitting both barriers infinitely often. This is much more precise than the SLLN (which says \\(S_n = o(n)\\)) and the CLT (which describes the scale \\(\\sqrt{n}\\)).</p>

<div class="env-block remark">
    <div class="env-title">Remark 17.18 (Summary of Scales)</div>
    <div class="env-body">
        <p>For i.i.d. \\(X_k\\) with mean 0 and variance \\(\\sigma^2\\):</p>
        <table style="width:100%; border-collapse:collapse; margin:8px 0;">
            <tr style="border-bottom:1px solid #30363d;">
                <th style="text-align:left; padding:4px;">Result</th>
                <th style="text-align:left; padding:4px;">Normalization</th>
                <th style="text-align:left; padding:4px;">Limit</th>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:4px;">SLLN</td>
                <td style="padding:4px;">\\(S_n / n\\)</td>
                <td style="padding:4px;">\\(\\to 0\\) a.s.</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:4px;">MZ-SLLN (\\(p < 2\\))</td>
                <td style="padding:4px;">\\(S_n / n^{1/p}\\)</td>
                <td style="padding:4px;">\\(\\to 0\\) a.s.</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:4px;">LIL</td>
                <td style="padding:4px;">\\(S_n / \\sqrt{2n \\log \\log n}\\)</td>
                <td style="padding:4px;">\\(\\limsup = \\sigma\\) a.s.</td>
            </tr>
            <tr>
                <td style="padding:4px;">CLT</td>
                <td style="padding:4px;">\\(S_n / \\sqrt{n}\\)</td>
                <td style="padding:4px;">\\(\\xrightarrow{d} N(0, \\sigma^2)\\)</td>
            </tr>
        </table>
    </div>
</div>

<div class="viz-placeholder" data-viz="ch17-viz-rates"></div>

<div class="viz-placeholder" data-viz="ch17-viz-lil"></div>
`,
            visualizations: [
                {
                    id: 'ch17-viz-rates',
                    title: 'Marcinkiewicz-Zygmund: Rate of Convergence',
                    description: 'Plot \\(|S_n|/n^{1/p}\\) for different values of \\(p\\). As \\(p\\) increases toward 2, the normalization shrinks and the ratio oscillates more before settling. The red envelope is \\(n^{1/p - 1/2}\\) (approximate MZ scale).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 60, originY: 320, scale: 1
                        });

                        const maxN = 1000;
                        let p = 1.0;

                        // Pre-generate path
                        function randNormal() {
                            const u1 = Math.random(), u2 = Math.random();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        let cumSum = [0];
                        const generatePath = () => {
                            cumSum = [0];
                            for (let k = 1; k <= maxN; k++) {
                                cumSum.push(cumSum[k - 1] + randNormal());
                            }
                        };
                        generatePath();

                        const plotW = 480, plotH = 280;
                        const plotL = 65, plotT = 25;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // Compute normalized values
                            const vals = [];
                            for (let k = 1; k <= maxN; k++) {
                                vals.push(Math.abs(cumSum[k]) / Math.pow(k, 1 / p));
                            }

                            // Y range
                            let yMax = 0;
                            for (let k = 0; k < vals.length; k++) {
                                yMax = Math.max(yMax, vals[k]);
                            }
                            yMax = Math.min(yMax * 1.1, 50);
                            const yMin = 0;

                            const toX = (n) => plotL + (n / maxN) * plotW;
                            const toY = (val) => plotT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT + plotH); ctx.lineTo(plotL + plotW, plotT + plotH); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotT + plotH); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('n', plotL + plotW / 2, plotT + plotH + 14);
                            const nTicks = [200, 400, 600, 800, 1000];
                            for (const tick of nTicks) {
                                const tx = toX(tick);
                                ctx.fillText(tick.toString(), tx, plotT + plotH + 3);
                            }

                            // Path
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            const step = Math.max(1, Math.floor(maxN / plotW));
                            for (let k = 1; k <= maxN; k += step) {
                                const px = toX(k), py = toY(Math.min(vals[k - 1], yMax));
                                k <= step ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('|S_n| / n^(1/p),  p = ' + p.toFixed(2), plotL + 5, plotT + 3);

                            if (p >= 1 && p < 2) {
                                ctx.fillStyle = viz.colors.green; ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('MZ-SLLN: converges to 0 a.s.', plotL + 5, plotT + 20);
                            } else if (p >= 2) {
                                ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('p >= 2: does NOT converge to 0 (CLT scale)', plotL + 5, plotT + 20);
                            }
                        };

                        draw();

                        VizEngine.createSlider(controls, 'p', 1.0, 2.5, p, 0.05, v => {
                            p = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Regenerate', () => {
                            generatePath();
                            draw();
                        });

                        return viz;
                    }
                },
                {
                    id: 'ch17-viz-lil',
                    title: 'Law of the Iterated Logarithm',
                    description: 'The blue path shows \\(S_n / \\sqrt{2n \\log\\log n}\\). The dashed lines at \\(\\pm \\sigma = \\pm 1\\) are the LIL barriers. The random walk repeatedly touches both barriers, confirming \\(\\limsup = +1\\) and \\(\\liminf = -1\\).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 60, originY: 180, scale: 1
                        });

                        const maxN = 50000;

                        function randNormal() {
                            const u1 = Math.random(), u2 = Math.random();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        let cumSum = [0];
                        const generatePath = () => {
                            cumSum = [0];
                            for (let k = 1; k <= maxN; k++) {
                                cumSum.push(cumSum[k - 1] + randNormal());
                            }
                        };
                        generatePath();

                        const plotW = 480, plotH = 300;
                        const plotL = 65, plotT = 25;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            const yMin = -2.5, yMax = 2.5;
                            const toX = (n) => plotL + (Math.log(n + 1) / Math.log(maxN + 1)) * plotW;
                            const toY = (val) => plotT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT + plotH); ctx.lineTo(plotL + plotW, plotT + plotH); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotT + plotH); ctx.stroke();

                            // LIL barriers at +1 and -1
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotL, toY(1)); ctx.lineTo(plotL + plotW, toY(1)); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, toY(-1)); ctx.lineTo(plotL + plotW, toY(-1)); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            ctx.fillText('+sigma', plotL + plotW - 45, toY(1) - 3);
                            ctx.textBaseline = 'top';
                            ctx.fillText('-sigma', plotL + plotW - 45, toY(-1) + 3);

                            // Zero line
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.beginPath(); ctx.moveTo(plotL, toY(0)); ctx.lineTo(plotL + plotW, toY(0)); ctx.stroke();

                            // Compute LIL-normalized values and draw
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1;
                            ctx.beginPath();
                            let started = false;
                            let runMax = -Infinity, runMin = Infinity;
                            // Subsample for performance
                            const sampleStep = Math.max(1, Math.floor(maxN / 2000));
                            for (let k = 10; k <= maxN; k += sampleStep) {
                                const loglogn = Math.log(Math.log(k));
                                if (loglogn <= 0) continue;
                                const norm = Math.sqrt(2 * k * loglogn);
                                const val = cumSum[k] / norm;
                                runMax = Math.max(runMax, val);
                                runMin = Math.min(runMin, val);
                                const clipped = Math.max(yMin, Math.min(yMax, val));
                                const px = toX(k), py = toY(clipped);
                                if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();

                            // Info
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('LIL: S_n / sqrt(2n log log n)', plotL + 5, plotT + 3);
                            ctx.fillStyle = viz.colors.teal; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Running limsup: ' + runMax.toFixed(3) + '    liminf: ' + runMin.toFixed(3), plotL + 5, plotT + 20);

                            // X-axis label (log scale)
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('n (log scale)', plotL + plotW / 2, plotT + plotH + 8);
                            const logTicks = [100, 1000, 10000, 50000];
                            for (const t of logTicks) {
                                if (t > maxN) continue;
                                const tx = toX(t);
                                ctx.fillText(t.toString(), tx, plotT + plotH + 1);
                            }
                        };

                        draw();

                        VizEngine.createButton(controls, 'Regenerate', () => {
                            generatePath();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(E[|X_1|^p] < \\infty\\) for some \\(1 < p < 2\\) and \\(E[X_1] = 0\\). Show that \\(S_n / n^{1/p} \\to 0\\) a.s. by verifying the key variance bound: \\(\\sum_{k=1}^\\infty E[X_1^2 \\mathbf{1}_{\\{|X_1| \\le k^{1/p}\\}}] / k^{2/p} < \\infty\\).',
                    hint: 'Interchange the sum and expectation. For fixed \\(\\omega\\), the sum over \\(k \\ge |X_1(\\omega)|^p\\) of \\(k^{-2/p}\\) is \\(O(|X_1|^{p - 2})\\), giving \\(E[|X_1|^p]\\) after integration.',
                    solution: 'Swap sum and expectation: \\(\\sum_{k=1}^\\infty k^{-2/p} E[X_1^2 \\mathbf{1}_{\\{|X_1| \\le k^{1/p}\\}}] = E[X_1^2 \\sum_{k \\ge |X_1|^p} k^{-2/p}]\\). Since \\(2/p > 1\\), \\(\\sum_{k \\ge m} k^{-2/p} \\le C m^{1 - 2/p}\\). So the expression is bounded by \\(C \\cdot E[X_1^2 \\cdot |X_1|^{p(1 - 2/p)}] = C \\cdot E[X_1^2 \\cdot |X_1|^{p - 2}] = C \\cdot E[|X_1|^p] < \\infty\\).'
                },
                {
                    question: 'Use the law of the iterated logarithm to show that \\(S_n / n^{1/2 + \\varepsilon} \\to 0\\) a.s. for every \\(\\varepsilon > 0\\), whenever \\(E[X_1] = 0\\) and \\(E[X_1^2] < \\infty\\). Does \\(S_n / \\sqrt{n} \\to 0\\) a.s.?',
                    hint: 'Compare \\(|S_n|/n^{1/2+\\varepsilon}\\) with \\(|S_n|/\\sqrt{2n \\log\\log n}\\) times \\(\\sqrt{2 \\log\\log n}/n^\\varepsilon\\).',
                    solution: 'By the LIL, \\(|S_n| / \\sqrt{2n \\log\\log n} \\le 2\\sigma\\) a.s. eventually. So \\(|S_n| / n^{1/2 + \\varepsilon} \\le 2\\sigma \\sqrt{2 \\log\\log n} / n^\\varepsilon \\to 0\\) a.s. For \\(S_n / \\sqrt{n}\\), the answer is NO: the LIL says \\(\\limsup S_n / \\sqrt{2n \\log\\log n} = \\sigma > 0\\), which implies \\(S_n / \\sqrt{n}\\) does not converge to 0 (it takes values arbitrarily close to \\(\\pm \\sigma \\sqrt{2 \\log\\log n} \\to \\pm \\infty\\) along subsequences).'
                },
                {
                    question: 'Consider i.i.d. random variables with \\(P(X_1 = k) = P(X_1 = -k) = C / (k^2 \\log^2 k)\\) for \\(k \\ge 3\\), where \\(C\\) is a normalizing constant. Show that \\(E[|X_1|] < \\infty\\) but \\(E[X_1^2] = \\infty\\). What does the Marcinkiewicz-Zygmund theorem tell us about the rate of convergence of \\(S_n/n\\)?',
                    hint: 'Compute \\(E[|X_1|] = 2C \\sum_{k \\ge 3} 1/(k \\log^2 k)\\) and \\(E[X_1^2] = 2C \\sum_{k \\ge 3} 1/\\log^2 k\\). For the rate, check which \\(p \\in [1, 2)\\) satisfy \\(E[|X_1|^p] < \\infty\\).',
                    solution: 'We have \\(E[|X_1|] = 2C \\sum_{k \\ge 3} k \\cdot C/(k^2 \\log^2 k) = 2C^2 \\sum_{k \\ge 3} 1/(k \\log^2 k) < \\infty\\) (by integral test). \\(E[X_1^2] = 2C \\sum_{k \\ge 3} k^2 / (k^2 \\log^2 k) = 2C \\sum 1/\\log^2 k = \\infty\\). For \\(E[|X_1|^p]\\): \\(\\sum k^p / (k^2 \\log^2 k) = \\sum k^{p-2} / \\log^2 k < \\infty\\) iff \\(p < 1\\) (as the integral \\(\\int x^{p-2}/\\log^2 x \\, dx\\) converges iff \\(p - 2 < -1\\)). Wait, more carefully: \\(p - 2 < -1\\) means \\(p < 1\\), but for \\(p = 1\\) the extra \\(1/\\log^2 k\\) factor saves us. So \\(E[|X_1|^p] < \\infty\\) for \\(p = 1\\) but \\(E[|X_1|^p] = \\infty\\) for \\(p > 1\\). The MZ-SLLN with \\(p = 1\\) gives only \\(S_n/n \\to 0\\) a.s., with no improved rate.'
                },
                {
                    question: 'Prove the necessity direction of the Marcinkiewicz-Zygmund theorem for \\(p = 1\\): if \\(X_1, X_2, \\ldots\\) are i.i.d. and \\(S_n/n \\to c\\) a.s. for some finite constant \\(c\\), then \\(E[|X_1|] < \\infty\\). (This was Feller\'s result alluded to in Remark 17.4.)',
                    hint: 'If \\(S_n/n \\to c\\) a.s., then \\(X_n/n = S_n/n - ((n-1)/n) \\cdot S_{n-1}/(n-1) \\to c - c = 0\\) a.s. Deduce \\(nP(|X_1| > n) \\to 0\\).',
                    solution: 'Since \\(S_n/n \\to c\\) a.s., we get \\(X_n/n = S_n/n - (n-1)S_{n-1}/[n(n-1)] \\to c - c = 0\\) a.s. So \\(P(|X_n/n| > \\varepsilon \\text{ i.o.}) = 0\\) for every \\(\\varepsilon > 0\\). By Borel-Cantelli (first lemma), \\(\\sum P(|X_n|/n > \\varepsilon) < \\infty\\), i.e., \\(\\sum P(|X_1| > \\varepsilon n) < \\infty\\) for all \\(\\varepsilon > 0\\). Taking \\(\\varepsilon = 1\\): \\(\\sum_{n=1}^\\infty P(|X_1| > n) < \\infty\\). Since \\(E[|X_1|] \\le 1 + \\sum_{n=1}^\\infty P(|X_1| > n) < \\infty\\), we conclude \\(E[|X_1|] < \\infty\\). Since \\(S_n / n \\to c\\) a.s. with \\(E[|X_1|] < \\infty\\), the SLLN gives \\(c = E[X_1]\\).'
                }
            ]
        }
    ]
});
