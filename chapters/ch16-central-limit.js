// === Chapter 16: The Central Limit Problem: Lindeberg-Feller ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'The Central Limit Problem: Lindeberg-Feller',
    subtitle: 'Convergence of normalized sums to Gaussian limits, with quantitative bounds and multivariate extensions',
    sections: [
        // ========== SECTION 1 ==========
        {
            id: 'ch16-sec01',
            title: 'Classical CLT via Characteristic Functions',
            content: `
<h2>16.1 Classical CLT via Characteristic Functions</h2>

<div class="env-block motivation">
<strong>Motivation.</strong> The Central Limit Theorem is arguably the most important result in probability theory. It explains why the Gaussian distribution appears so ubiquitously: the sum of many small, independent contributions, after centering and scaling, converges in distribution to a standard normal. In this section, we prove the classical i.i.d. version using the machinery of characteristic functions developed in Chapter 15.
</div>

<p>Throughout this chapter, we work on a probability space \\((\\Omega, \\mathcal{F}, P)\\). We write \\(\\Phi\\) for the standard normal CDF and \\(\\varphi\\) for the standard normal characteristic function \\(\\varphi(t) = e^{-t^2/2}\\).</p>

<div class="env-block definition">
<strong>Definition 16.1.1 (Standardized Partial Sum).</strong> Let \\(X_1, X_2, \\ldots\\) be independent random variables with \\(E[X_k] = \\mu_k\\) and \\(\\operatorname{Var}(X_k) = \\sigma_k^2 < \\infty\\). Define \\(S_n = \\sum_{k=1}^n X_k\\), \\(B_n^2 = \\operatorname{Var}(S_n) = \\sum_{k=1}^n \\sigma_k^2\\). The <em>standardized partial sum</em> is
\\[
Z_n = \\frac{S_n - E[S_n]}{B_n} = \\frac{\\sum_{k=1}^n (X_k - \\mu_k)}{B_n}.
\\]
</div>

<p>In the i.i.d. case, each \\(X_k\\) has the same distribution with mean \\(\\mu\\) and variance \\(\\sigma^2\\), so \\(B_n = \\sigma\\sqrt{n}\\) and \\(Z_n = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}}\\).</p>

<div class="env-block lemma">
<strong>Lemma 16.1.2 (Key Expansion).</strong> If \\(E[X^2] < \\infty\\) and \\(E[X] = 0\\), \\(E[X^2] = \\sigma^2\\), then the characteristic function \\(\\varphi_X(t) = E[e^{itX}]\\) satisfies
\\[
\\varphi_X(t) = 1 - \\frac{\\sigma^2 t^2}{2} + o(t^2) \\quad \\text{as } t \\to 0.
\\]
</div>

<div class="env-block proof-toggle">
<strong>Proof.</strong> Since \\(E[X^2] < \\infty\\), we may write \\(e^{itX} = 1 + itX - \\frac{t^2 X^2}{2} + R\\) where \\(|R| \\le \\min\\{\\frac{|t|^3|X|^3}{6}, t^2 X^2\\}\\). Taking expectations and using \\(E[X] = 0\\):
\\[
\\varphi_X(t) = 1 - \\frac{\\sigma^2 t^2}{2} + E[R].
\\]
By dominated convergence, \\(E[R]/t^2 \\to 0\\) as \\(t \\to 0\\), giving the result. \\(\\square\\)
</div>

<div class="env-block theorem">
<strong>Theorem 16.1.3 (Classical CLT, Lindeberg-Levy).</strong> Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables with \\(E[X_1] = \\mu\\) and \\(0 < \\operatorname{Var}(X_1) = \\sigma^2 < \\infty\\). Then
\\[
Z_n = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} N(0,1).
\\]
That is, for every \\(x \\in \\mathbb{R}\\), \\(P(Z_n \\le x) \\to \\Phi(x)\\).
</div>

<div class="env-block proof-toggle">
<strong>Proof.</strong> Without loss of generality, assume \\(\\mu = 0\\) (otherwise replace \\(X_k\\) by \\(X_k - \\mu\\)). Let \\(\\varphi\\) denote the common characteristic function. The characteristic function of \\(Z_n\\) is
\\[
\\varphi_{Z_n}(t) = \\left[\\varphi\\!\\left(\\frac{t}{\\sigma\\sqrt{n}}\\right)\\right]^n.
\\]
By Lemma 16.1.2, for each fixed \\(t\\),
\\[
\\varphi\\!\\left(\\frac{t}{\\sigma\\sqrt{n}}\\right) = 1 - \\frac{t^2}{2n} + o\\!\\left(\\frac{1}{n}\\right).
\\]
Therefore,
\\[
\\varphi_{Z_n}(t) = \\left(1 - \\frac{t^2}{2n} + o\\!\\left(\\frac{1}{n}\\right)\\right)^n \\to e^{-t^2/2}
\\]
as \\(n \\to \\infty\\). Since \\(e^{-t^2/2}\\) is the characteristic function of \\(N(0,1)\\) and is continuous at \\(0\\), the Levy continuity theorem gives \\(Z_n \\xrightarrow{d} N(0,1)\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 16.1.4.</strong> The proof crucially uses two facts: (i) the second-order Taylor expansion of the characteristic function requires only finite variance, and (ii) the Levy continuity theorem converts pointwise convergence of characteristic functions into convergence in distribution. The i.i.d. assumption is used only to factorize the joint characteristic function as a product.
</div>

<div class="env-block example">
<strong>Example 16.1.5 (Bernoulli sums).</strong> Let \\(X_k \\sim \\text{Bernoulli}(p)\\) i.i.d. Then \\(S_n \\sim \\text{Binomial}(n, p)\\) and the CLT gives
\\[
\\frac{S_n - np}{\\sqrt{np(1-p)}} \\xrightarrow{d} N(0,1).
\\]
The De Moivre-Laplace theorem is a special case with \\(p = 1/2\\).
</div>

<div class="viz-placeholder" data-viz="viz-clt-convergence"></div>

<div class="env-block example">
<strong>Example 16.1.6 (Exponential sums).</strong> If \\(X_k \\sim \\text{Exp}(\\lambda)\\) i.i.d., then \\(\\mu = 1/\\lambda\\), \\(\\sigma^2 = 1/\\lambda^2\\), and \\(S_n\\) is Gamma-distributed. The CLT gives \\(\\frac{S_n - n/\\lambda}{\\sqrt{n}/\\lambda} \\xrightarrow{d} N(0,1)\\).
</div>

<div class="viz-placeholder" data-viz="viz-histogram-sums"></div>
`,
            visualizations: [
                {
                    id: 'viz-clt-convergence',
                    title: 'CLT Convergence: Sum of IID Variables Approaching Gaussian',
                    description: 'Watch the distribution of standardized sums converge to the standard normal as n increases. Choose the underlying distribution and adjust n with the slider.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 60, originX: 280, originY: 320, height: 400 });

                        let n = 1;
                        let distType = 'uniform';
                        const numSamples = 8000;

                        const sel = document.createElement('select');
                        ['uniform', 'exponential', 'bernoulli'].forEach(d => {
                            const o = document.createElement('option');
                            o.value = d; o.textContent = d.charAt(0).toUpperCase() + d.slice(1);
                            sel.appendChild(o);
                        });
                        sel.value = distType;
                        sel.addEventListener('change', () => { distType = sel.value; draw(); });
                        controls.appendChild(sel);

                        const slider = document.createElement('input');
                        slider.type = 'range'; slider.min = '1'; slider.max = '80'; slider.value = '1';
                        slider.style.width = '200px';
                        const label = document.createElement('span');
                        label.style.color = '#8b949e'; label.style.marginLeft = '8px';
                        label.textContent = 'n = 1';
                        slider.addEventListener('input', () => {
                            n = parseInt(slider.value);
                            label.textContent = 'n = ' + n;
                            draw();
                        });
                        controls.appendChild(slider);
                        controls.appendChild(label);

                        function sampleOne() {
                            if (distType === 'uniform') return Math.random();
                            if (distType === 'exponential') return -Math.log(Math.random());
                            return Math.random() < 0.5 ? 0 : 1;
                        }

                        function getMuSigma() {
                            if (distType === 'uniform') return [0.5, Math.sqrt(1/12)];
                            if (distType === 'exponential') return [1, 1];
                            return [0.5, 0.5];
                        }

                        function draw() {
                            viz.clear();
                            const ctx = viz.ctx;
                            const [mu, sigma] = getMuSigma();
                            const samples = [];
                            for (let i = 0; i < numSamples; i++) {
                                let s = 0;
                                for (let j = 0; j < n; j++) s += sampleOne();
                                samples.push((s - n * mu) / (sigma * Math.sqrt(n)));
                            }

                            const nbins = 60;
                            const binW = 8 / nbins;
                            const bins = new Array(nbins).fill(0);
                            for (const v of samples) {
                                const idx = Math.floor((v + 4) / binW);
                                if (idx >= 0 && idx < nbins) bins[idx]++;
                            }
                            const maxCount = Math.max(...bins);
                            const plotH = 280;
                            const plotW = viz.width - 60;
                            const left = 40;
                            const bottom = viz.height - 40;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(left, bottom);
                            ctx.lineTo(left + plotW, bottom);
                            ctx.stroke();

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (let x = -4; x <= 4; x++) {
                                const px = left + (x + 4) / 8 * plotW;
                                ctx.fillText(x.toString(), px, bottom + 14);
                            }

                            const barW = plotW / nbins;
                            for (let i = 0; i < nbins; i++) {
                                const h = maxCount > 0 ? (bins[i] / maxCount) * plotH : 0;
                                const x = left + i * barW;
                                ctx.fillStyle = 'rgba(88,166,255,0.5)';
                                ctx.fillRect(x, bottom - h, barW - 1, h);
                            }

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            const scale = numSamples * binW;
                            for (let px = 0; px < plotW; px++) {
                                const xv = (px / plotW) * 8 - 4;
                                const phi = Math.exp(-xv * xv / 2) / Math.sqrt(2 * Math.PI);
                                const hy = maxCount > 0 ? (phi * scale / maxCount) * plotH : 0;
                                if (px === 0) ctx.moveTo(left + px, bottom - hy);
                                else ctx.lineTo(left + px, bottom - hy);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('n = ' + n + '  (' + distType + ')', left + 10, 24);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(left + 10, 36, 20, 3);
                            ctx.fillStyle = '#8b949e';
                            ctx.font = '11px sans-serif';
                            ctx.fillText('N(0,1) density', left + 36, 42);
                        }
                        draw();
                    }
                },
                {
                    id: 'viz-histogram-sums',
                    title: 'Histogram of Standardized Sums',
                    description: 'Generates samples of standardized sums and overlays the Gaussian density. Press "Resample" to draw fresh samples.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { height: 360 });
                        let n = 10;

                        const nSlider = document.createElement('input');
                        nSlider.type = 'range'; nSlider.min = '2'; nSlider.max = '100'; nSlider.value = '10';
                        nSlider.style.width = '160px';
                        const nLabel = document.createElement('span');
                        nLabel.style.color = '#8b949e'; nLabel.style.marginLeft = '6px';
                        nLabel.textContent = 'n = 10';
                        nSlider.addEventListener('input', () => {
                            n = parseInt(nSlider.value);
                            nLabel.textContent = 'n = ' + n;
                            draw();
                        });
                        controls.appendChild(nSlider);
                        controls.appendChild(nLabel);

                        const btn = document.createElement('button');
                        btn.textContent = 'Resample';
                        btn.style.marginLeft = '12px';
                        btn.addEventListener('click', draw);
                        controls.appendChild(btn);

                        function draw() {
                            viz.clear();
                            const ctx = viz.ctx;
                            const M = 6000;
                            const vals = [];
                            for (let i = 0; i < M; i++) {
                                let s = 0;
                                for (let j = 0; j < n; j++) s += Math.random();
                                vals.push((s - n * 0.5) / (Math.sqrt(n / 12)));
                            }
                            const nbins = 50;
                            const bw = 8 / nbins;
                            const bins = new Array(nbins).fill(0);
                            for (const v of vals) {
                                const idx = Math.floor((v + 4) / bw);
                                if (idx >= 0 && idx < nbins) bins[idx]++;
                            }
                            const mx = Math.max(...bins);
                            const left = 40, bottom = viz.height - 36;
                            const pw = viz.width - 60, ph = 280;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left + pw, bottom); ctx.stroke();

                            const bwPx = pw / nbins;
                            for (let i = 0; i < nbins; i++) {
                                const h = mx > 0 ? bins[i] / mx * ph : 0;
                                ctx.fillStyle = 'rgba(63,185,80,0.45)';
                                ctx.fillRect(left + i * bwPx, bottom - h, bwPx - 1, h);
                            }
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            const sc = M * bw;
                            for (let px = 0; px < pw; px++) {
                                const xv = (px / pw) * 8 - 4;
                                const phi = Math.exp(-xv * xv / 2) / Math.sqrt(2 * Math.PI);
                                const hy = mx > 0 ? (phi * sc / mx) * ph : 0;
                                if (px === 0) ctx.moveTo(left + px, bottom - hy);
                                else ctx.lineTo(left + px, bottom - hy);
                            }
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Uniform IID, n = ' + n, left + 10, 22);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex01',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let X_1, X_2, ... be i.i.d. with P(X_k = 1) = P(X_k = -1) = 1/2. Compute the characteristic function of Z_n = S_n / sqrt(n) explicitly and verify that it converges pointwise to exp(-t^2/2).',
                    hint: 'The characteristic function of X_k is cos(t). Use the identity lim (cos(t/sqrt(n)))^n = exp(-t^2/2).',
                    solution: 'We have phi_{X_k}(t) = E[e^{itX_k}] = (e^{it} + e^{-it})/2 = cos(t). Thus phi_{Z_n}(t) = [cos(t/sqrt(n))]^n. Using cos(u) = 1 - u^2/2 + O(u^4), we get [1 - t^2/(2n) + O(1/n^2)]^n -> exp(-t^2/2) as n -> infinity.'
                },
                {
                    id: 'ch16-ex02',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Show that the finite variance assumption is necessary for the CLT: if X_1, X_2, ... are i.i.d. Cauchy random variables, then S_n/n has the same Cauchy distribution for all n, so no normalization yields convergence to a Gaussian.',
                    hint: 'The characteristic function of a standard Cauchy is exp(-|t|). Use the product formula.',
                    solution: 'If X_k are i.i.d. standard Cauchy, phi_{X_k}(t) = exp(-|t|). Then phi_{S_n/n}(t) = [phi_X(t/n)]^n = [exp(-|t|/n)]^n = exp(-|t|), which is the Cauchy CF for all n. Hence S_n/n is Cauchy, and S_n/sqrt(n) has CF exp(-sqrt(n)|t|) -> 0 for t != 0. No normalization a_n gives a Gaussian limit.'
                },
                {
                    id: 'ch16-ex03',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let X_1, X_2, ... be i.i.d. with E[X_1] = 0 and E[X_1^2] = sigma^2 < infinity. Prove that E[Z_n^2] = 1 for all n and that E[Z_n^4] -> 3 (the fourth moment of N(0,1)) provided E[X_1^4] < infinity.',
                    hint: 'Expand (sum X_k)^4 and use independence to evaluate cross terms.',
                    solution: 'E[Z_n^2] = E[S_n^2]/(n*sigma^2) = n*sigma^2/(n*sigma^2) = 1. For the fourth moment, Z_n^4 = S_n^4/(n^2*sigma^4). Expanding S_n^4 = (sum X_k)^4, by independence the non-vanishing terms give E[S_n^4] = n*E[X^4] + 3n(n-1)*sigma^4. Thus E[Z_n^4] = E[X^4]/(n*sigma^4) + 3(n-1)/n -> 3 as n -> infinity.'
                }
            ]
        },

        // ========== SECTION 2 ==========
        {
            id: 'ch16-sec02',
            title: 'Lindeberg Condition and Lindeberg-Feller CLT',
            content: `
<h2>16.2 Lindeberg Condition and Lindeberg-Feller CLT</h2>

<div class="env-block motivation">
<strong>Motivation.</strong> The classical CLT requires the summands to be identically distributed. In many applications (sums of heterogeneous effects, triangular arrays in statistical theory), we need a CLT for independent but <em>not</em> identically distributed random variables. The Lindeberg-Feller theorem provides the definitive answer: the Lindeberg condition is necessary and sufficient (under the uniform negligibility condition) for the CLT to hold.
</div>

<p>We work with a <em>triangular array</em> \\(\\{X_{n,k} : 1 \\le k \\le k_n\\}\\) of row-independent random variables with \\(E[X_{n,k}] = 0\\) and \\(\\sigma_{n,k}^2 = \\operatorname{Var}(X_{n,k})\\). Set \\(S_n = \\sum_{k=1}^{k_n} X_{n,k}\\) and \\(B_n^2 = \\sum_{k=1}^{k_n} \\sigma_{n,k}^2\\).</p>

<div class="env-block definition">
<strong>Definition 16.2.1 (Lindeberg Condition).</strong> The array satisfies the <em>Lindeberg condition</em> if for every \\(\\varepsilon > 0\\),
\\[
L_n(\\varepsilon) := \\frac{1}{B_n^2} \\sum_{k=1}^{k_n} E\\!\\left[X_{n,k}^2 \\,\\mathbf{1}_{\\{|X_{n,k}| > \\varepsilon B_n\\}}\\right] \\to 0 \\quad \\text{as } n \\to \\infty.
\\]
</div>

<div class="env-block remark">
<strong>Remark 16.2.2 (Interpretation).</strong> The Lindeberg condition says that no single summand contributes a disproportionate share of the total variance. Specifically, the variance coming from the "large" values (those exceeding \\(\\varepsilon B_n\\)) is negligible compared to the total variance \\(B_n^2\\). This is a precise formulation of the idea that the sum is driven by many small, roughly comparable contributions.
</div>

<div class="env-block definition">
<strong>Definition 16.2.3 (Uniform Asymptotic Negligibility).</strong> The array is <em>uniformly asymptotically negligible</em> (UAN) if
\\[
\\max_{1 \\le k \\le k_n} \\frac{\\sigma_{n,k}^2}{B_n^2} \\to 0 \\quad \\text{as } n \\to \\infty.
\\]
</div>

<div class="env-block lemma">
<strong>Lemma 16.2.4.</strong> The Lindeberg condition implies UAN. That is, if \\(L_n(\\varepsilon) \\to 0\\) for all \\(\\varepsilon > 0\\), then \\(\\max_k \\sigma_{n,k}^2 / B_n^2 \\to 0\\).
</div>

<div class="env-block proof-toggle">
<strong>Proof.</strong> For any \\(k\\), we have \\(\\sigma_{n,k}^2 = E[X_{n,k}^2] = E[X_{n,k}^2 \\mathbf{1}_{|X_{n,k}| \\le \\varepsilon B_n}] + E[X_{n,k}^2 \\mathbf{1}_{|X_{n,k}| > \\varepsilon B_n}]\\). The first term is at most \\(\\varepsilon^2 B_n^2\\). Summing the Lindeberg terms gives that the second term, when summed and divided by \\(B_n^2\\), vanishes. Hence \\(\\max_k \\sigma_{n,k}^2 / B_n^2 \\le \\varepsilon^2 + L_n(\\varepsilon) \\to \\varepsilon^2\\). Since \\(\\varepsilon\\) is arbitrary, the result follows. \\(\\square\\)
</div>

<div class="env-block theorem">
<strong>Theorem 16.2.5 (Lindeberg-Feller CLT).</strong> Let \\(\\{X_{n,k}\\}\\) be a triangular array of row-independent, centered random variables with finite variances. Then:
<ol>
<li><strong>(Sufficiency)</strong> If the Lindeberg condition holds, then \\(S_n / B_n \\xrightarrow{d} N(0,1)\\).</li>
<li><strong>(Necessity)</strong> If the UAN condition holds and \\(S_n / B_n \\xrightarrow{d} N(0,1)\\), then the Lindeberg condition holds.</li>
</ol>
</div>

<div class="env-block proof-toggle">
<strong>Proof sketch (Sufficiency).</strong> The characteristic function of \\(S_n/B_n\\) is \\(\\prod_{k=1}^{k_n} \\varphi_{n,k}(t/B_n)\\), where \\(\\varphi_{n,k}\\) is the CF of \\(X_{n,k}\\). The strategy is to show that \\(\\sum_k \\log \\varphi_{n,k}(t/B_n) \\to -t^2/2\\).

<p>Write \\(\\varphi_{n,k}(t/B_n) = 1 - \\frac{\\sigma_{n,k}^2 t^2}{2 B_n^2} + r_{n,k}\\) where the remainder \\(r_{n,k}\\) is controlled by the Lindeberg condition. By truncation at level \\(\\varepsilon B_n\\):</p>
\\[
|r_{n,k}| \\le \\frac{t^2}{2B_n^2} E[X_{n,k}^2 \\mathbf{1}_{|X_{n,k}| > \\varepsilon B_n}] + \\frac{|t|^3}{6 B_n^3} E[|X_{n,k}|^3 \\mathbf{1}_{|X_{n,k}| \\le \\varepsilon B_n}].
\\]
The first sum is bounded by \\(\\frac{t^2}{2} L_n(\\varepsilon) \\to 0\\). The second sum is bounded by \\(\\frac{|t|^3 \\varepsilon}{6}\\) (since \\(|X_{n,k}| \\le \\varepsilon B_n\\) in the integrand). Letting \\(\\varepsilon \\to 0\\) after \\(n \\to \\infty\\) shows \\(\\sum_k r_{n,k} \\to 0\\), so the log-sum converges to \\(-t^2/2\\). \\(\\square\\)
</div>

<div class="env-block example">
<strong>Example 16.2.6.</strong> Consider independent \\(X_k\\) with \\(P(X_k = k) = P(X_k = -k) = 1/(2k^2)\\) and \\(P(X_k = 0) = 1 - 1/k^2\\). Then \\(E[X_k] = 0\\), \\(\\sigma_k^2 = 1\\), \\(B_n^2 = n\\). The Lindeberg condition becomes: for \\(\\varepsilon > 0\\),
\\[
L_n(\\varepsilon) = \\frac{1}{n} \\sum_{k: k > \\varepsilon\\sqrt{n}} k^2 \\cdot \\frac{1}{k^2} = \\frac{1}{n} \\#\\{k \\le n : k > \\varepsilon\\sqrt{n}\\}.
\\]
For large \\(n\\), this is approximately \\(\\frac{n - \\varepsilon\\sqrt{n}}{n} \\to 1 \\neq 0\\). The Lindeberg condition <em>fails</em>, and indeed the CLT need not hold for this array.
</div>

<div class="viz-placeholder" data-viz="viz-lindeberg-check"></div>
`,
            visualizations: [
                {
                    id: 'viz-lindeberg-check',
                    title: 'Interactive Lindeberg Condition Checker',
                    description: 'Visualize the Lindeberg function L_n(epsilon) for different arrays. Adjust epsilon with the slider and observe how the truncated second moments behave. When L_n(epsilon) vanishes for all epsilon > 0, the CLT holds.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { height: 380 });
                        let epsilon = 0.5;
                        let nVal = 30;
                        let arrayType = 'iid';

                        const sel = document.createElement('select');
                        ['iid', 'growing-variance', 'mixed'].forEach(d => {
                            const o = document.createElement('option');
                            o.value = d;
                            if (d === 'iid') o.textContent = 'IID (CLT holds)';
                            if (d === 'growing-variance') o.textContent = 'Growing Variance (CLT may fail)';
                            if (d === 'mixed') o.textContent = 'Mixed (borderline)';
                            sel.appendChild(o);
                        });
                        sel.addEventListener('change', () => { arrayType = sel.value; draw(); });
                        controls.appendChild(sel);

                        const epsSlider = document.createElement('input');
                        epsSlider.type = 'range'; epsSlider.min = '5'; epsSlider.max = '200'; epsSlider.value = '50';
                        epsSlider.style.width = '160px';
                        const epsLabel = document.createElement('span');
                        epsLabel.style.color = '#8b949e'; epsLabel.style.marginLeft = '6px';
                        epsLabel.textContent = 'eps = 0.50';
                        epsSlider.addEventListener('input', () => {
                            epsilon = parseInt(epsSlider.value) / 100;
                            epsLabel.textContent = 'eps = ' + epsilon.toFixed(2);
                            draw();
                        });
                        controls.appendChild(epsSlider);
                        controls.appendChild(epsLabel);

                        const nSlider = document.createElement('input');
                        nSlider.type = 'range'; nSlider.min = '5'; nSlider.max = '100'; nSlider.value = '30';
                        nSlider.style.width = '120px'; nSlider.style.marginLeft = '12px';
                        const nLabel = document.createElement('span');
                        nLabel.style.color = '#8b949e'; nLabel.style.marginLeft = '6px';
                        nLabel.textContent = 'n = 30';
                        nSlider.addEventListener('input', () => {
                            nVal = parseInt(nSlider.value);
                            nLabel.textContent = 'n = ' + nVal;
                            draw();
                        });
                        controls.appendChild(nSlider);
                        controls.appendChild(nLabel);

                        function getVariances(nn) {
                            const v = [];
                            for (let k = 1; k <= nn; k++) {
                                if (arrayType === 'iid') v.push(1);
                                else if (arrayType === 'growing-variance') v.push(k);
                                else v.push(1 + 0.5 * Math.sin(k));
                            }
                            return v;
                        }

                        function draw() {
                            viz.clear();
                            const ctx = viz.ctx;
                            const left = 50, bottom = viz.height - 50;
                            const pw = viz.width - 80, ph = 280;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left + pw, bottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left, bottom - ph); ctx.stroke();

                            const pts = [];
                            for (let nn = 2; nn <= nVal; nn++) {
                                const vars = getVariances(nn);
                                const Bn2 = vars.reduce((a, b) => a + b, 0);
                                const Bn = Math.sqrt(Bn2);
                                let Ln = 0;
                                for (let k = 0; k < nn; k++) {
                                    const sigk = Math.sqrt(vars[k]);
                                    if (sigk > epsilon * Bn) {
                                        Ln += vars[k] / Bn2;
                                    }
                                }
                                pts.push({ n: nn, L: Ln });
                            }

                            const maxL = Math.max(0.01, ...pts.map(p => p.L));

                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (let nn = 10; nn <= nVal; nn += 10) {
                                const px = left + ((nn - 2) / (nVal - 2)) * pw;
                                ctx.fillText(nn.toString(), px, bottom + 16);
                            }
                            ctx.textAlign = 'right';
                            for (let i = 0; i <= 4; i++) {
                                const val = (maxL * i / 4);
                                const py = bottom - (i / 4) * ph;
                                ctx.fillText(val.toFixed(2), left - 6, py + 4);
                            }

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (let i = 0; i < pts.length; i++) {
                                const px = left + (i / (pts.length - 1)) * pw;
                                const py = bottom - (pts[i].L / maxL) * ph;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            for (let i = 0; i < pts.length; i++) {
                                const px = left + (i / (pts.length - 1)) * pw;
                                const py = bottom - (pts[i].L / maxL) * ph;
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(px, py, 3, 0, 2 * Math.PI); ctx.fill();
                            }

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'left';
                            const label2 = pts.length > 0 ? 'L_n(' + epsilon.toFixed(2) + ') = ' + pts[pts.length - 1].L.toFixed(4) : '';
                            ctx.fillText(label2, left + 10, 24);

                            ctx.fillStyle = pts[pts.length - 1].L < 0.05 ? viz.colors.green : viz.colors.red;
                            ctx.font = '12px sans-serif';
                            ctx.fillText(pts[pts.length - 1].L < 0.05 ? 'Lindeberg condition appears satisfied' : 'Lindeberg condition may fail', left + 10, 44);

                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('n', left + pw / 2, bottom + 34);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex04',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Verify the Lindeberg condition for i.i.d. random variables with mean 0 and finite variance sigma^2. That is, if X_{n,k} = X_k/sqrt(n) where X_k are i.i.d., show L_n(epsilon) -> 0.',
                    hint: 'B_n^2 = sigma^2, and X_{n,k} = X_k/sqrt(n) satisfies |X_{n,k}| > epsilon * B_n iff |X_k| > epsilon * sigma * sqrt(n). Use DCT.',
                    solution: 'We have B_n^2 = n * sigma^2/n = sigma^2, so L_n(eps) = (1/sigma^2) * n * E[(X_1^2/n) * 1_{|X_1|/sqrt(n) > eps*sigma}] = E[X_1^2 * 1_{|X_1| > eps*sigma*sqrt(n)}]/sigma^2. Since X_1^2 * 1_{|X_1| > eps*sigma*sqrt(n)} -> 0 a.s. and is dominated by X_1^2 which is integrable, DCT gives L_n(eps) -> 0.'
                },
                {
                    id: 'ch16-ex05',
                    type: 'proof',
                    difficulty: 5,
                    question: 'Prove the necessity part of Lindeberg-Feller: if UAN holds and S_n/B_n -> N(0,1) in distribution, then the Lindeberg condition holds. (Hint: Use the convergence of characteristic functions and the UAN condition to control individual terms.)',
                    hint: 'Show that phi_{n,k}(t/B_n) -> 1 uniformly in k under UAN. Then use log(1+z) approximation and compare with the Gaussian CF.',
                    solution: 'Under UAN, for each fixed t, max_k |1 - phi_{n,k}(t/B_n)| <= max_k E[t^2 X_{n,k}^2/B_n^2] = t^2 max_k sigma_{n,k}^2/B_n^2 -> 0. Since prod phi_{n,k}(t/B_n) -> exp(-t^2/2), taking logs and using the expansion log(1+z) = z + O(z^2) valid when |z| is small: sum log phi_{n,k} ~ sum (phi_{n,k} - 1). Comparing real parts with -t^2/2 and analyzing the truncated terms yields the Lindeberg condition.'
                },
                {
                    id: 'ch16-ex06',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Give an example of a triangular array where UAN fails but S_n/B_n still converges in distribution (though not necessarily to N(0,1)). What does the limit look like?',
                    hint: 'Consider X_{n,1} = Z a standard normal and X_{n,k} = 0 for k >= 2.',
                    solution: 'Let X_{n,1} = Z ~ N(0,1) and X_{n,k} = Y_k/sqrt(n) where Y_k are i.i.d. N(0,1) independent of Z. Then B_n^2 = 1 + (n-1)/n -> 2, and sigma_{n,1}^2/B_n^2 -> 1/2 != 0, so UAN fails. But S_n/B_n = (Z + sum Y_k/sqrt(n))/B_n -> N(0,1) anyway (the Z contribution has a fixed normal distribution). This shows UAN is not necessary for convergence to normal, but is needed for the Lindeberg condition to be necessary.'
                }
            ]
        },

        // ========== SECTION 3 ==========
        {
            id: 'ch16-sec03',
            title: 'Lyapunov Condition as Sufficient Condition',
            content: `
<h2>16.3 Lyapunov Condition as Sufficient Condition</h2>

<div class="env-block motivation">
<strong>Motivation.</strong> The Lindeberg condition, while necessary and sufficient, can be difficult to verify because it involves indicator functions inside expectations. Lyapunov's condition provides a simpler, easily checkable sufficient condition that covers most applications. It requires only a moment bound strictly above the second moment.
</div>

<div class="env-block definition">
<strong>Definition 16.3.1 (Lyapunov Condition).</strong> Let \\(\\{X_{n,k}\\}\\) be a triangular array with \\(E[X_{n,k}] = 0\\). The <em>Lyapunov condition of order \\(\\delta > 0\\)</em> holds if
\\[
\\Lambda_n(\\delta) := \\frac{1}{B_n^{2+\\delta}} \\sum_{k=1}^{k_n} E\\!\\left[|X_{n,k}|^{2+\\delta}\\right] \\to 0 \\quad \\text{as } n \\to \\infty.
\\]
The most common case is \\(\\delta = 1\\) (third absolute moment).
</div>

<div class="env-block theorem">
<strong>Theorem 16.3.2 (Lyapunov CLT).</strong> If the Lyapunov condition holds for some \\(\\delta > 0\\), then the Lindeberg condition holds, and consequently \\(S_n / B_n \\xrightarrow{d} N(0,1)\\).
</div>

<div class="env-block proof-toggle">
<strong>Proof.</strong> We show Lyapunov implies Lindeberg. For any \\(\\varepsilon > 0\\),
\\[
E\\!\\left[X_{n,k}^2 \\,\\mathbf{1}_{\\{|X_{n,k}| > \\varepsilon B_n\\}}\\right] \\le E\\!\\left[\\frac{|X_{n,k}|^{2+\\delta}}{(\\varepsilon B_n)^\\delta} \\,\\mathbf{1}_{\\{|X_{n,k}| > \\varepsilon B_n\\}}\\right] \\le \\frac{E[|X_{n,k}|^{2+\\delta}]}{\\varepsilon^\\delta B_n^\\delta}.
\\]
The inequality uses \\(|X_{n,k}| > \\varepsilon B_n \\Rightarrow 1 \\le (|X_{n,k}|/(\\varepsilon B_n))^\\delta\\). Summing over \\(k\\) and dividing by \\(B_n^2\\):
\\[
L_n(\\varepsilon) \\le \\frac{1}{\\varepsilon^\\delta B_n^{2+\\delta}} \\sum_k E[|X_{n,k}|^{2+\\delta}] = \\frac{\\Lambda_n(\\delta)}{\\varepsilon^\\delta} \\to 0.
\\]
Since this holds for all \\(\\varepsilon > 0\\), the Lindeberg condition is satisfied. \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 16.3.3.</strong> The Lyapunov condition is strictly stronger than the Lindeberg condition. There exist arrays satisfying Lindeberg but not Lyapunov for any \\(\\delta > 0\\). However, in practice, Lyapunov is far easier to check because it involves a single global moment bound rather than a truncated expectation.
</div>

<div class="env-block corollary">
<strong>Corollary 16.3.4.</strong> Let \\(X_1, X_2, \\ldots\\) be independent (not necessarily identically distributed) random variables with \\(E[X_k] = 0\\), \\(\\sigma_k^2 = E[X_k^2]\\), and \\(E[|X_k|^3] < \\infty\\). If
\\[
\\frac{\\sum_{k=1}^n E[|X_k|^3]}{\\left(\\sum_{k=1}^n \\sigma_k^2\\right)^{3/2}} \\to 0,
\\]
then \\(S_n / B_n \\xrightarrow{d} N(0,1)\\).
</div>

<div class="env-block example">
<strong>Example 16.3.5.</strong> Let \\(X_k\\) be independent with \\(X_k \\sim \\text{Uniform}[-k, k]\\). Then \\(\\mu_k = 0\\), \\(\\sigma_k^2 = k^2/3\\), \\(E[|X_k|^3] = k^3/4\\), \\(B_n^2 = \\sum k^2/3 \\sim n^3/9\\). The Lyapunov ratio with \\(\\delta = 1\\) is
\\[
\\frac{\\sum_{k=1}^n k^3/4}{(n^3/9)^{3/2}} \\sim \\frac{n^4/16}{n^{9/2}/27} = \\frac{27}{16 n^{1/2}} \\to 0.
\\]
So the CLT holds.
</div>

<div class="env-block example">
<strong>Example 16.3.6 (Weighted sums).</strong> Let \\(Y_1, Y_2, \\ldots\\) be i.i.d. with \\(E[Y_1] = 0\\), \\(E[Y_1^2] = 1\\), \\(E[|Y_1|^3] = \\rho < \\infty\\). Let \\(a_1, \\ldots, a_n\\) be constants with \\(A_n^2 = \\sum a_k^2 > 0\\). Then \\(\\sum a_k Y_k / A_n \\xrightarrow{d} N(0,1)\\) provided \\(\\max_k |a_k| / A_n \\to 0\\). Indeed, the Lyapunov ratio is \\(\\rho \\sum |a_k|^3 / A_n^3 \\le \\rho \\max_k |a_k| / A_n \\to 0\\).
</div>

<div class="viz-placeholder" data-viz="viz-lyapunov-ratio"></div>
`,
            visualizations: [
                {
                    id: 'viz-lyapunov-ratio',
                    title: 'Lyapunov Ratio Decay',
                    description: 'Plot the Lyapunov ratio Lambda_n(delta) as a function of n for independent variables with different moment structures. Observe that when the ratio decays to zero, the CLT holds.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { height: 360 });
                        let delta = 1;

                        const dSlider = document.createElement('input');
                        dSlider.type = 'range'; dSlider.min = '1'; dSlider.max = '30'; dSlider.value = '10';
                        dSlider.style.width = '160px';
                        const dLabel = document.createElement('span');
                        dLabel.style.color = '#8b949e'; dLabel.style.marginLeft = '6px';
                        dLabel.textContent = 'delta = 1.00';
                        dSlider.addEventListener('input', () => {
                            delta = parseInt(dSlider.value) / 10;
                            dLabel.textContent = 'delta = ' + delta.toFixed(2);
                            draw();
                        });
                        controls.appendChild(dSlider);
                        controls.appendChild(dLabel);

                        function draw() {
                            viz.clear();
                            const ctx = viz.ctx;
                            const left = 60, bottom = viz.height - 50;
                            const pw = viz.width - 90, ph = 260;
                            const maxN = 80;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left + pw, bottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left, bottom - ph); ctx.stroke();

                            // Compute Lyapunov ratio for X_k ~ Uniform[-1,1] iid
                            // sigma_k^2 = 1/3, E[|X_k|^{2+delta}] = 2/(3+delta)
                            // B_n^{2+delta} = (n/3)^{(2+delta)/2}
                            // Lambda_n = n * 2/(3+delta) / (n/3)^{(2+delta)/2}
                            const pts = [];
                            for (let nn = 2; nn <= maxN; nn++) {
                                const num = nn * 2 / (3 + delta);
                                const den = Math.pow(nn / 3, (2 + delta) / 2);
                                pts.push(num / den);
                            }
                            const maxVal = Math.max(0.001, ...pts);

                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (let nn = 10; nn <= maxN; nn += 10) {
                                const px = left + ((nn - 2) / (maxN - 2)) * pw;
                                ctx.fillText(nn.toString(), px, bottom + 16);
                            }
                            ctx.textAlign = 'right';
                            for (let i = 0; i <= 4; i++) {
                                const v = (maxVal * i / 4).toFixed(3);
                                const py = bottom - (i / 4) * ph;
                                ctx.fillText(v, left - 6, py + 4);
                            }

                            // IID uniform
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (let i = 0; i < pts.length; i++) {
                                const px = left + (i / (pts.length - 1)) * pw;
                                const py = bottom - (pts[i] / maxVal) * ph;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Growing variance: X_k ~ Uniform[-k, k]
                            // sigma_k^2 = k^2/3, E[|X_k|^{2+delta}] = 2k^{2+delta}/(3+delta)
                            const pts2 = [];
                            for (let nn = 2; nn <= maxN; nn++) {
                                let num2 = 0, Bn2 = 0;
                                for (let k = 1; k <= nn; k++) {
                                    Bn2 += k * k / 3;
                                    num2 += 2 * Math.pow(k, 2 + delta) / (3 + delta);
                                }
                                pts2.push(num2 / Math.pow(Bn2, (2 + delta) / 2));
                            }
                            const maxVal2 = Math.max(...pts2);
                            const globalMax = Math.max(maxVal, maxVal2);

                            // Redraw with global scale
                            viz.clear();
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left + pw, bottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left, bottom - ph); ctx.stroke();

                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (let nn = 10; nn <= maxN; nn += 10) {
                                const px = left + ((nn - 2) / (maxN - 2)) * pw;
                                ctx.fillText(nn.toString(), px, bottom + 16);
                            }
                            ctx.textAlign = 'right';
                            for (let i = 0; i <= 4; i++) {
                                const v = (globalMax * i / 4).toFixed(3);
                                const py = bottom - (i / 4) * ph;
                                ctx.fillText(v, left - 6, py + 4);
                            }

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (let i = 0; i < pts.length; i++) {
                                const px = left + (i / (pts.length - 1)) * pw;
                                const py = bottom - (pts[i] / globalMax) * ph;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (let i = 0; i < pts2.length; i++) {
                                const px = left + (i / (pts2.length - 1)) * pw;
                                const py = bottom - (pts2[i] / globalMax) * ph;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Lyapunov ratio (delta = ' + delta.toFixed(2) + ')', left + 10, 22);

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(left + 10, 38, 20, 3);
                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.fillText('IID Uniform[-1,1]', left + 36, 43);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(left + 10, 54, 20, 3);
                            ctx.fillStyle = '#8b949e';
                            ctx.fillText('X_k ~ Uniform[-k,k]', left + 36, 59);

                            ctx.fillStyle = '#8b949e';
                            ctx.textAlign = 'center';
                            ctx.fillText('n', left + pw / 2, bottom + 34);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let X_1, X_2, ... be independent with X_k ~ Bernoulli(p_k) - p_k where p_k = 1/k. Determine whether the Lyapunov condition (delta = 1) holds, and if so, conclude the CLT applies.',
                    hint: 'Compute sigma_k^2 = p_k(1-p_k) and E[|X_k|^3], then estimate the Lyapunov ratio.',
                    solution: 'sigma_k^2 = p_k(1-p_k) = (k-1)/k^2 ~ 1/k. So B_n^2 = sum 1/k ~ log n. Also E[|X_k|^3] <= E[X_k^2] = sigma_k^2 ~ 1/k. The Lyapunov ratio is sum (1/k) / (log n)^{3/2} ~ log(n)/(log n)^{3/2} = 1/sqrt(log n) -> 0. So Lyapunov holds and the CLT applies.'
                },
                {
                    id: 'ch16-ex08',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Show that the Lyapunov condition with delta = 1 is strictly stronger than Lindeberg: construct an array satisfying Lindeberg but not Lyapunov for delta = 1.',
                    hint: 'Consider X_{n,k} that occasionally take very large values but with small probability, so the truncated moments vanish but the third absolute moments do not.',
                    solution: 'Let X_k be independent with P(X_k = k) = P(X_k = -k) = 1/(2k^2) and P(X_k = 0) = 1 - 1/k^2. Then sigma_k^2 = 1 and E[|X_k|^3] = k. So B_n^2 = n and sum E[|X_k|^3] = n(n+1)/2. The Lyapunov ratio is n(n+1)/(2n^{3/2}) ~ sqrt(n)/2 -> infinity. But the Lindeberg function L_n(eps) = (1/n) sum_{k > eps sqrt(n)} 1 -> 0 (finitely many terms, each contributing 1/n). So Lindeberg holds but Lyapunov fails.'
                },
                {
                    id: 'ch16-ex09',
                    type: 'calculation',
                    difficulty: 3,
                    question: 'Suppose X_1, ..., X_n are independent with X_k uniformly distributed on [-a_k, a_k] where a_k = k^alpha for some alpha > 0. For which values of alpha does the Lyapunov condition (delta = 1) hold?',
                    hint: 'Compute sigma_k^2 = a_k^2/3 and E[|X_k|^3] = a_k^3/4. Express the Lyapunov ratio in terms of alpha and find when it vanishes.',
                    solution: 'sigma_k^2 = k^{2alpha}/3, B_n^2 ~ n^{2alpha+1}/(3(2alpha+1)). E[|X_k|^3] = k^{3alpha}/4, sum ~ n^{3alpha+1}/(4(3alpha+1)). Lyapunov ratio ~ C * n^{3alpha+1} / n^{(2alpha+1)*3/2} = C * n^{3alpha+1 - 3alpha - 3/2} = C * n^{-1/2} -> 0 for all alpha > 0. So the Lyapunov condition holds for all alpha > 0.'
                }
            ]
        },

        // ========== SECTION 4 ==========
        {
            id: 'ch16-sec04',
            title: 'Berry-Esseen Theorem and Convergence Rates',
            content: `
<h2>16.4 Berry-Esseen Theorem and Convergence Rates</h2>

<div class="env-block motivation">
<strong>Motivation.</strong> The CLT tells us <em>that</em> the distribution of \\(Z_n\\) converges to the Gaussian, but says nothing about <em>how fast</em>. For statistical applications (confidence intervals, hypothesis tests), we need quantitative error bounds. The Berry-Esseen theorem provides the answer: the CDF approximation error is \\(O(1/\\sqrt{n})\\), and the constant depends on the third absolute moment.
</div>

<div class="env-block theorem">
<strong>Theorem 16.4.1 (Berry-Esseen).</strong> Let \\(X_1, \\ldots, X_n\\) be independent random variables with \\(E[X_k] = 0\\), \\(\\sigma_k^2 = E[X_k^2] > 0\\), and \\(\\rho_k = E[|X_k|^3] < \\infty\\). Let \\(B_n^2 = \\sum_{k=1}^n \\sigma_k^2\\). Then
\\[
\\sup_{x \\in \\mathbb{R}} \\left|P\\!\\left(\\frac{S_n}{B_n} \\le x\\right) - \\Phi(x)\\right| \\le \\frac{C \\sum_{k=1}^n \\rho_k}{B_n^3}
\\]
where \\(C\\) is an absolute constant. The best known value is \\(C \\le 0.4748\\) (Shevtsova, 2011).
</div>

<div class="env-block remark">
<strong>Remark 16.4.2.</strong> In the i.i.d. case with \\(E[X_1] = 0\\), \\(E[X_1^2] = \\sigma^2\\), \\(E[|X_1|^3] = \\rho\\), the bound simplifies to
\\[
\\sup_x \\left|P(Z_n \\le x) - \\Phi(x)\\right| \\le \\frac{C \\rho}{\\sigma^3 \\sqrt{n}}.
\\]
The \\(1/\\sqrt{n}\\) rate is <em>optimal</em>: it cannot be improved in general, as shown by the Bernoulli case.
</div>

<div class="env-block proof-toggle">
<strong>Proof sketch.</strong> The proof uses the <em>smoothing inequality</em> (Esseen's lemma): for any distribution function \\(F\\) and the normal CDF \\(\\Phi\\),
\\[
\\sup_x |F(x) - \\Phi(x)| \\le \\frac{1}{\\pi} \\int_{-T}^{T} \\left|\\frac{\\varphi_F(t) - e^{-t^2/2}}{t}\\right| dt + \\frac{24}{\\pi T \\sqrt{2\\pi}}
\\]
for any \\(T > 0\\). Choosing \\(T = B_n / (C'\\max_k \\rho_k^{1/3})\\) and carefully bounding \\(|\\varphi_{S_n/B_n}(t) - e^{-t^2/2}|\\) using the third-moment Taylor expansion of each factor yields the result. \\(\\square\\)
</div>

<div class="env-block example">
<strong>Example 16.4.3 (Bernoulli, \\(p = 1/2\\)).</strong> For \\(X_k \\in \\{\\pm 1\\}\\) equally likely: \\(\\sigma^2 = 1\\), \\(\\rho = 1\\). The Berry-Esseen bound gives
\\[
\\sup_x |P(Z_n \\le x) - \\Phi(x)| \\le \\frac{0.4748}{\\sqrt{n}}.
\\]
For \\(n = 100\\), this yields a bound of approximately \\(0.0475\\), while the actual supremum error is around \\(0.03\\).
</div>

<div class="env-block theorem">
<strong>Theorem 16.4.4 (Non-uniform Berry-Esseen).</strong> Under the same conditions as Theorem 16.4.1,
\\[
\\left|P\\!\\left(\\frac{S_n}{B_n} \\le x\\right) - \\Phi(x)\\right| \\le \\frac{C'}{(1+|x|)^3} \\cdot \\frac{\\sum_k \\rho_k}{B_n^3}
\\]
for an absolute constant \\(C'\\). This shows the approximation is better in the tails.
</div>

<div class="env-block definition">
<strong>Definition 16.4.5 (Edgeworth Expansion).</strong> Under stronger moment conditions, one can refine the normal approximation. If \\(E[X_1^4] < \\infty\\) in the i.i.d. case, the <em>one-term Edgeworth expansion</em> is
\\[
P(Z_n \\le x) = \\Phi(x) + \\frac{\\kappa_3}{6\\sqrt{n}}(1 - x^2)\\varphi(x) + O(1/n)
\\]
where \\(\\kappa_3 = E[X_1^3]/\\sigma^3\\) is the skewness and \\(\\varphi(x) = \\Phi'(x)\\) is the standard normal density.
</div>

<div class="viz-placeholder" data-viz="viz-berry-esseen"></div>
`,
            visualizations: [
                {
                    id: 'viz-berry-esseen',
                    title: 'Berry-Esseen Bound vs Actual CDF Difference',
                    description: 'Compare the actual supremum distance between the CDF of standardized Bernoulli sums and the normal CDF, against the Berry-Esseen upper bound C*rho/(sigma^3 * sqrt(n)). Adjust n with the slider.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { height: 400 });
                        let nVal = 10;

                        const slider = document.createElement('input');
                        slider.type = 'range'; slider.min = '2'; slider.max = '120'; slider.value = '10';
                        slider.style.width = '200px';
                        const label = document.createElement('span');
                        label.style.color = '#8b949e'; label.style.marginLeft = '8px';
                        label.textContent = 'n = 10';
                        slider.addEventListener('input', () => {
                            nVal = parseInt(slider.value);
                            label.textContent = 'n = ' + nVal;
                            draw();
                        });
                        controls.appendChild(slider);
                        controls.appendChild(label);

                        function normalCDF(x) {
                            var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
                            var a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
                            var sign = 1;
                            if (x < 0) { sign = -1; x = -x; }
                            var t = 1.0 / (1.0 + p * x);
                            var y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x / 2);
                            return 0.5 * (1.0 + sign * y);
                        }

                        function binomialCDF(k, n, p) {
                            if (k < 0) return 0;
                            if (k >= n) return 1;
                            var sum = 0;
                            var logCoeff = 0;
                            for (var i = 0; i <= Math.floor(k); i++) {
                                if (i > 0) logCoeff += Math.log(n - i + 1) - Math.log(i);
                                sum += Math.exp(logCoeff + i * Math.log(p) + (n - i) * Math.log(1 - p));
                            }
                            return Math.min(1, sum);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var left = 60, bottom = viz.height - 50;
                            var pw = viz.width - 90, ph = 300;
                            var p = 0.5;
                            var mu = nVal * p, sig = Math.sqrt(nVal * p * (1 - p));

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left + pw, bottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left, bottom - ph); ctx.stroke();

                            // Plot |F_n(x) - Phi(x)| as a function of x
                            var xmin = -4, xmax = 4;
                            var diffs = [];
                            var npts = 400;
                            var maxDiff = 0;
                            for (var i = 0; i <= npts; i++) {
                                var x = xmin + (xmax - xmin) * i / npts;
                                var k = Math.floor(x * sig + mu);
                                var Fn = binomialCDF(k, nVal, p);
                                var Phix = normalCDF(x);
                                var diff = Math.abs(Fn - Phix);
                                diffs.push({ x: x, diff: diff });
                                if (diff > maxDiff) maxDiff = diff;
                            }

                            var BEbound = 0.4748 / Math.sqrt(nVal);
                            var ymax = Math.max(maxDiff * 1.2, BEbound * 1.1);

                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (var xx = -4; xx <= 4; xx++) {
                                var px = left + ((xx - xmin) / (xmax - xmin)) * pw;
                                ctx.fillText(xx.toString(), px, bottom + 16);
                            }
                            ctx.textAlign = 'right';
                            for (var j = 0; j <= 4; j++) {
                                var v = (ymax * j / 4).toFixed(3);
                                var py = bottom - (j / 4) * ph;
                                ctx.fillText(v, left - 6, py + 4);
                            }

                            // Actual difference curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i2 = 0; i2 < diffs.length; i2++) {
                                var px2 = left + ((diffs[i2].x - xmin) / (xmax - xmin)) * pw;
                                var py2 = bottom - (diffs[i2].diff / ymax) * ph;
                                if (i2 === 0) ctx.moveTo(px2, py2);
                                else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            // Berry-Esseen bound line
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            var bey = bottom - (BEbound / ymax) * ph;
                            ctx.beginPath(); ctx.moveTo(left, bey); ctx.lineTo(left + pw, bey); ctx.stroke();
                            ctx.setLineDash([]);

                            // Actual sup
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5;
                            ctx.setLineDash([3, 3]);
                            var supy = bottom - (maxDiff / ymax) * ph;
                            ctx.beginPath(); ctx.moveTo(left, supy); ctx.lineTo(left + pw, supy); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('n = ' + nVal + ', Bernoulli(1/2)', left + 10, 22);

                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(left + 10, 40, 20, 3);
                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.fillText('Berry-Esseen bound = ' + BEbound.toFixed(4), left + 36, 45);

                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(left + 10, 56, 20, 3);
                            ctx.fillStyle = '#8b949e';
                            ctx.fillText('Actual sup |F_n - Phi| = ' + maxDiff.toFixed(4), left + 36, 61);

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(left + 10, 72, 20, 3);
                            ctx.fillStyle = '#8b949e';
                            ctx.fillText('|F_n(x) - Phi(x)| curve', left + 36, 77);

                            ctx.fillStyle = '#8b949e'; ctx.textAlign = 'center';
                            ctx.fillText('x', left + pw / 2, bottom + 36);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex10',
                    type: 'calculation',
                    difficulty: 3,
                    question: 'For X_k ~ Exp(1) - 1 (centered exponential) i.i.d., compute the Berry-Esseen bound for n = 50. Compare with the actual sup distance (which for the Gamma(50,1) distribution is approximately 0.020).',
                    hint: 'sigma^2 = 1, rho = E[|X_1|^3]. Compute E[|Exp(1) - 1|^3] by splitting at x = 1.',
                    solution: 'For Y ~ Exp(1), E[Y] = 1, Var(Y) = 1, so sigma = 1. E[|Y-1|^3] = int_0^1 (1-y)^3 e^{-y} dy + int_1^infty (y-1)^3 e^{-y} dy. The first integral gives 1 - 3 + 11/2 - 6 + ... by parts, yielding E[|Y-1|^3] = 2(3e^{-1} + 1 - 2) approximately 2.21. So BE bound = 0.4748 * 2.21 / sqrt(50) ~ 0.148. The actual sup distance ~ 0.020 shows the bound is conservative.'
                },
                {
                    id: 'ch16-ex11',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove that the Berry-Esseen rate 1/sqrt(n) is optimal: show there exists a distribution such that sup_x |P(Z_n <= x) - Phi(x)| >= c/sqrt(n) for all n, where c > 0 is a constant.',
                    hint: 'Use X_k in {-1, +1} with equal probability (Rademacher). Evaluate the CDF at x = 0.',
                    solution: 'For Rademacher X_k, S_n takes only values with the same parity as n. When n is odd, P(S_n/sqrt(n) <= 0) = P(S_n <= 0) = P(S_n <= -1) + P(S_n = 0)/2, but S_n cannot be 0 since n is odd. We get P(Z_n <= 0) = 1/2 exactly (by symmetry), same as Phi(0). Instead evaluate near x = 1/sqrt(n): the CDF has a jump of size binom(n, (n-1)/2)/2^n ~ c/sqrt(n), so the sup distance is at least of order 1/sqrt(n).'
                },
                {
                    id: 'ch16-ex12',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Use the one-term Edgeworth expansion to show that for i.i.d. variables with finite fourth moment and zero skewness, the normal approximation error improves to O(1/n) rather than O(1/sqrt(n)).',
                    hint: 'When kappa_3 = 0, the leading correction term in the Edgeworth expansion vanishes.',
                    solution: 'The Edgeworth expansion gives P(Z_n <= x) = Phi(x) + (kappa_3/(6*sqrt(n)))(1-x^2)*phi(x) + O(1/n). When kappa_3 = E[X^3]/sigma^3 = 0 (e.g., for symmetric distributions), the 1/sqrt(n) term vanishes, and the error is O(1/n). The next term involves kappa_4 - 3 (excess kurtosis) and is of order 1/n. This explains why the normal approximation is particularly good for symmetric distributions like Rademacher or Uniform[-1,1].'
                }
            ]
        },

        // ========== SECTION 5 ==========
        {
            id: 'ch16-sec05',
            title: 'Multivariate CLT and Cramer-Wold Device',
            content: `
<h2>16.5 Multivariate CLT and Cramer-Wold Device</h2>

<div class="env-block motivation">
<strong>Motivation.</strong> Many statistical problems involve vector-valued observations. To extend the CLT to \\(\\mathbb{R}^d\\), we need the <em>Cramer-Wold device</em>, which reduces multivariate convergence in distribution to convergence of all one-dimensional projections. This elegant technique allows us to leverage the univariate CLT for the multivariate case.
</div>

<div class="env-block theorem">
<strong>Theorem 16.5.1 (Cramer-Wold Device).</strong> Let \\(\\mathbf{Y}_n, \\mathbf{Y}\\) be random vectors in \\(\\mathbb{R}^d\\). Then \\(\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{Y}\\) if and only if
\\[
\\mathbf{t}^\\top \\mathbf{Y}_n \\xrightarrow{d} \\mathbf{t}^\\top \\mathbf{Y} \\quad \\text{for all } \\mathbf{t} \\in \\mathbb{R}^d.
\\]
</div>

<div class="env-block proof-toggle">
<strong>Proof.</strong> <em>Necessity</em> follows from the continuous mapping theorem, since \\(\\mathbf{y} \\mapsto \\mathbf{t}^\\top \\mathbf{y}\\) is continuous.

<p><em>Sufficiency:</em> The characteristic function of \\(\\mathbf{Y}_n\\) is \\(\\varphi_{\\mathbf{Y}_n}(\\mathbf{t}) = E[e^{i\\mathbf{t}^\\top \\mathbf{Y}_n}]\\). By assumption, for each fixed \\(\\mathbf{t}\\), \\(\\mathbf{t}^\\top \\mathbf{Y}_n \\xrightarrow{d} \\mathbf{t}^\\top \\mathbf{Y}\\), so by the univariate Levy continuity theorem, \\(\\varphi_{\\mathbf{Y}_n}(\\mathbf{t}) \\to \\varphi_{\\mathbf{Y}}(\\mathbf{t})\\) for all \\(\\mathbf{t}\\). Since \\(\\varphi_{\\mathbf{Y}}\\) is continuous at \\(\\mathbf{0}\\), the multivariate Levy continuity theorem gives \\(\\mathbf{Y}_n \\xrightarrow{d} \\mathbf{Y}\\). \\(\\square\\)</p>
</div>

<div class="env-block definition">
<strong>Definition 16.5.2 (Multivariate Normal).</strong> A random vector \\(\\mathbf{X} \\in \\mathbb{R}^d\\) has a <em>multivariate normal distribution</em> \\(N(\\boldsymbol{\\mu}, \\Sigma)\\) if every linear combination \\(\\mathbf{t}^\\top \\mathbf{X}\\) is univariate normal (or a constant). Equivalently, the characteristic function is
\\[
\\varphi_{\\mathbf{X}}(\\mathbf{t}) = \\exp\\!\\left(i\\mathbf{t}^\\top \\boldsymbol{\\mu} - \\frac{1}{2}\\mathbf{t}^\\top \\Sigma\\, \\mathbf{t}\\right).
\\]
</div>

<div class="env-block theorem">
<strong>Theorem 16.5.3 (Multivariate CLT).</strong> Let \\(\\mathbf{X}_1, \\mathbf{X}_2, \\ldots\\) be i.i.d. random vectors in \\(\\mathbb{R}^d\\) with \\(E[\\mathbf{X}_1] = \\boldsymbol{\\mu}\\) and covariance matrix \\(\\Sigma = \\operatorname{Cov}(\\mathbf{X}_1)\\) (finite). Then
\\[
\\frac{1}{\\sqrt{n}} \\sum_{k=1}^n (\\mathbf{X}_k - \\boldsymbol{\\mu}) \\xrightarrow{d} N(\\mathbf{0}, \\Sigma).
\\]
</div>

<div class="env-block proof-toggle">
<strong>Proof.</strong> By the Cramer-Wold device, it suffices to show that for each \\(\\mathbf{t} \\in \\mathbb{R}^d\\),
\\[
\\frac{1}{\\sqrt{n}} \\sum_{k=1}^n \\mathbf{t}^\\top(\\mathbf{X}_k - \\boldsymbol{\\mu}) \\xrightarrow{d} N(0, \\mathbf{t}^\\top \\Sigma\\, \\mathbf{t}).
\\]
The left side is \\(\\frac{1}{\\sqrt{n}} \\sum_{k=1}^n Y_k\\) where \\(Y_k = \\mathbf{t}^\\top(\\mathbf{X}_k - \\boldsymbol{\\mu})\\) are i.i.d. with mean \\(0\\) and variance \\(\\mathbf{t}^\\top \\Sigma\\,\\mathbf{t}\\). By the univariate CLT (Theorem 16.1.3), this converges to \\(N(0, \\mathbf{t}^\\top \\Sigma\\,\\mathbf{t})\\), which is the distribution of \\(\\mathbf{t}^\\top \\mathbf{Z}\\) where \\(\\mathbf{Z} \\sim N(\\mathbf{0}, \\Sigma)\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 16.5.4.</strong> The multivariate CLT extends to the non-i.i.d. case via the multivariate Lindeberg condition: for row-independent random vectors \\(\\mathbf{X}_{n,k}\\) in \\(\\mathbb{R}^d\\) with \\(E[\\mathbf{X}_{n,k}] = \\mathbf{0}\\), the CLT holds provided the Lindeberg condition is satisfied for every projection \\(\\mathbf{t}^\\top \\mathbf{X}_{n,k}\\).
</div>

<div class="env-block example">
<strong>Example 16.5.5 (Delta Method).</strong> A powerful application of the multivariate CLT is the <em>delta method</em>. If \\(\\sqrt{n}(\\mathbf{T}_n - \\boldsymbol{\\theta}) \\xrightarrow{d} N(\\mathbf{0}, \\Sigma)\\) and \\(g: \\mathbb{R}^d \\to \\mathbb{R}^m\\) is differentiable at \\(\\boldsymbol{\\theta}\\) with Jacobian \\(J = Dg(\\boldsymbol{\\theta})\\), then
\\[
\\sqrt{n}(g(\\mathbf{T}_n) - g(\\boldsymbol{\\theta})) \\xrightarrow{d} N(\\mathbf{0}, J \\Sigma J^\\top).
\\]
This follows from the continuous mapping theorem and the multivariate CLT.
</div>

<div class="env-block example">
<strong>Example 16.5.6 (Multinomial CLT).</strong> Let \\((N_1, \\ldots, N_d) \\sim \\text{Multinomial}(n; p_1, \\ldots, p_d)\\). Write \\(\\hat{p}_j = N_j/n\\). Then
\\[
\\sqrt{n}(\\hat{\\mathbf{p}} - \\mathbf{p}) \\xrightarrow{d} N(\\mathbf{0}, \\Sigma)
\\]
where \\(\\Sigma_{jj} = p_j(1 - p_j)\\) and \\(\\Sigma_{jk} = -p_j p_k\\) for \\(j \\neq k\\). This follows from the multivariate CLT applied to the indicator vectors \\(\\mathbf{X}_i = (\\mathbf{1}_{\\{\\text{outcome } j\\}})_{j=1}^d\\).
</div>

<div class="viz-placeholder" data-viz="viz-multivariate-clt"></div>

<div class="viz-placeholder" data-viz="viz-cramer-wold"></div>
`,
            visualizations: [
                {
                    id: 'viz-multivariate-clt',
                    title: 'Bivariate CLT: Scatter Plot of Standardized Sums',
                    description: 'Visualize the convergence of bivariate standardized sums to a 2D Gaussian. Each dot represents a sample of (Z_n^{(1)}, Z_n^{(2)}). As n increases, the cloud converges to the bivariate normal contours.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 60, originX: 280, originY: 200, height: 400 });
                        let n = 1;

                        const slider = document.createElement('input');
                        slider.type = 'range'; slider.min = '1'; slider.max = '60'; slider.value = '1';
                        slider.style.width = '180px';
                        const label = document.createElement('span');
                        label.style.color = '#8b949e'; label.style.marginLeft = '8px';
                        label.textContent = 'n = 1';
                        slider.addEventListener('input', () => {
                            n = parseInt(slider.value);
                            label.textContent = 'n = ' + n;
                            draw();
                        });
                        controls.appendChild(slider);
                        controls.appendChild(label);

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            const ctx = viz.ctx;

                            // Draw standard bivariate normal contours
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            for (let r = 1; r <= 3; r++) {
                                ctx.beginPath();
                                for (let a = 0; a <= 200; a++) {
                                    const angle = (a / 200) * 2 * Math.PI;
                                    const sx = viz.originX + r * Math.cos(angle) * viz.scale;
                                    const sy = viz.originY - r * Math.sin(angle) * viz.scale;
                                    if (a === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.closePath();
                                ctx.stroke();
                            }

                            // Generate bivariate samples: X_k ~ (Uniform[-1,1], Uniform[-1,1]) iid
                            var M = 800;
                            var mu1 = 0, mu2 = 0, sig1 = Math.sqrt(1/3), sig2 = Math.sqrt(1/3);
                            for (var i = 0; i < M; i++) {
                                var s1 = 0, s2 = 0;
                                for (var j = 0; j < n; j++) {
                                    s1 += 2 * Math.random() - 1;
                                    s2 += 2 * Math.random() - 1;
                                }
                                var z1 = (s1 - n * mu1) / (sig1 * Math.sqrt(n));
                                var z2 = (s2 - n * mu2) / (sig2 * Math.sqrt(n));
                                var sx2 = viz.originX + z1 * viz.scale;
                                var sy2 = viz.originY - z2 * viz.scale;
                                ctx.fillStyle = 'rgba(88,166,255,0.3)';
                                ctx.beginPath();
                                ctx.arc(sx2, sy2, 2, 0, 2 * Math.PI);
                                ctx.fill();
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Bivariate CLT, n = ' + n, 10, 18);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '11px sans-serif';
                            ctx.fillText('Orange circles: N(0,I) contours at 1,2,3 sigma', 10, 36);
                        }
                        draw();
                    }
                },
                {
                    id: 'viz-cramer-wold',
                    title: 'Cramer-Wold Projections',
                    description: 'Visualize the Cramer-Wold device: choose a projection direction t in R^2 and see the histogram of the projected 1D standardized sums alongside the corresponding normal density.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { height: 380 });
                        let angle = 0;
                        let n = 10;

                        const aSlider = document.createElement('input');
                        aSlider.type = 'range'; aSlider.min = '0'; aSlider.max = '314'; aSlider.value = '0';
                        aSlider.style.width = '140px';
                        const aLabel = document.createElement('span');
                        aLabel.style.color = '#8b949e'; aLabel.style.marginLeft = '6px';
                        aLabel.textContent = 'angle = 0.00';
                        aSlider.addEventListener('input', () => {
                            angle = parseInt(aSlider.value) / 100;
                            aLabel.textContent = 'angle = ' + angle.toFixed(2);
                            draw();
                        });
                        controls.appendChild(aSlider);
                        controls.appendChild(aLabel);

                        const nSlider = document.createElement('input');
                        nSlider.type = 'range'; nSlider.min = '1'; nSlider.max = '60'; nSlider.value = '10';
                        nSlider.style.width = '120px'; nSlider.style.marginLeft = '12px';
                        const nLabel = document.createElement('span');
                        nLabel.style.color = '#8b949e'; nLabel.style.marginLeft = '6px';
                        nLabel.textContent = 'n = 10';
                        nSlider.addEventListener('input', () => {
                            n = parseInt(nSlider.value);
                            nLabel.textContent = 'n = ' + n;
                            draw();
                        });
                        controls.appendChild(nSlider);
                        controls.appendChild(nLabel);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var t1 = Math.cos(angle), t2 = Math.sin(angle);
                            var M = 5000;
                            var sig = Math.sqrt(1/3);
                            var projVar = t1 * t1 + t2 * t2; // = 1 for unit vector
                            var projSig = sig * Math.sqrt(projVar);

                            var vals = [];
                            for (var i = 0; i < M; i++) {
                                var s1 = 0, s2 = 0;
                                for (var j = 0; j < n; j++) {
                                    s1 += 2 * Math.random() - 1;
                                    s2 += 2 * Math.random() - 1;
                                }
                                var z1 = s1 / (sig * Math.sqrt(n));
                                var z2 = s2 / (sig * Math.sqrt(n));
                                vals.push(t1 * z1 + t2 * z2);
                            }

                            // Standardize the projected values
                            var pSig = Math.sqrt(projVar);
                            var standardized = vals.map(function(v) { return v / pSig; });

                            var nbins = 50;
                            var bw = 8 / nbins;
                            var bins = new Array(nbins).fill(0);
                            for (var ii = 0; ii < standardized.length; ii++) {
                                var idx = Math.floor((standardized[ii] + 4) / bw);
                                if (idx >= 0 && idx < nbins) bins[idx]++;
                            }
                            var mx = Math.max(1, Math.max.apply(null, bins));

                            var left = 50, bottom = viz.height - 45;
                            var pw = viz.width - 80, ph = 270;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(left + pw, bottom); ctx.stroke();

                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (var xx = -4; xx <= 4; xx++) {
                                var px = left + (xx + 4) / 8 * pw;
                                ctx.fillText(xx.toString(), px, bottom + 14);
                            }

                            var barW = pw / nbins;
                            for (var bi = 0; bi < nbins; bi++) {
                                var h = (bins[bi] / mx) * ph;
                                ctx.fillStyle = 'rgba(188,140,255,0.45)';
                                ctx.fillRect(left + bi * barW, bottom - h, barW - 1, h);
                            }

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var sc = M * bw;
                            for (var px2 = 0; px2 < pw; px2++) {
                                var xv = (px2 / pw) * 8 - 4;
                                var phi = Math.exp(-xv * xv / 2) / Math.sqrt(2 * Math.PI);
                                var hy = (phi * sc / mx) * ph;
                                if (px2 === 0) ctx.moveTo(left + px2, bottom - hy);
                                else ctx.lineTo(left + px2, bottom - hy);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Projection t = (' + t1.toFixed(2) + ', ' + t2.toFixed(2) + '), n = ' + n, left + 10, 22);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(left + 10, 38, 20, 3);
                            ctx.fillStyle = '#8b949e'; ctx.font = '11px sans-serif';
                            ctx.fillText('N(0,1) density', left + 36, 43);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch16-ex13',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove the multivariate CLT for independent (not identically distributed) random vectors using the Cramer-Wold device and the Lindeberg-Feller theorem. State the precise multivariate Lindeberg condition.',
                    hint: 'For each t in R^d, apply the univariate Lindeberg-Feller theorem to the projections t^T X_{n,k}. The multivariate Lindeberg condition should ensure the univariate condition holds for all projections.',
                    solution: 'The multivariate Lindeberg condition: for all eps > 0, (1/B_n^2) sum_k E[||X_{n,k}||^2 * 1_{||X_{n,k}|| > eps*B_n}] -> 0, where B_n^2 = tr(Sigma_n) with Sigma_n = sum Cov(X_{n,k}). For any t, let Y_{n,k} = t^T X_{n,k}. Then Var(Y_{n,k}) = t^T Cov(X_{n,k}) t, and |Y_{n,k}| <= ||t|| * ||X_{n,k}||. The multivariate condition implies the univariate Lindeberg condition for each projection, so t^T S_n/B_n -> N(0, t^T Sigma t / B_n^2) after proper normalization. Cramer-Wold gives the joint convergence.'
                },
                {
                    id: 'ch16-ex14',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Use the delta method (Example 16.5.5) to derive the asymptotic distribution of the sample correlation coefficient. Specifically, if (X_i, Y_i) are i.i.d. bivariate with correlation rho, find the asymptotic distribution of the sample correlation r_n.',
                    hint: 'Express r_n as a smooth function of the vector of sample moments (means, variances, covariance). Apply the delta method to the multivariate CLT for these moments.',
                    solution: 'Let T_n = (X_bar, Y_bar, S_{XX}/n, S_{YY}/n, S_{XY}/n) be the vector of sample moments. By the multivariate CLT, sqrt(n)(T_n - theta) -> N(0, Sigma) where theta = (mu_X, mu_Y, sigma_X^2, sigma_Y^2, sigma_{XY}). The correlation is g(T_n) = S_{XY} / sqrt(S_{XX} * S_{YY}). Computing the gradient Dg at theta and applying the delta method gives sqrt(n)(r_n - rho) -> N(0, (1-rho^2)^2). This is Fisher\'s classical result.'
                },
                {
                    id: 'ch16-ex15',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove that convergence in distribution to N(0, Sigma) in R^d is equivalent to: for all t in R^d, E[exp(i t^T Z_n)] -> exp(-t^T Sigma t / 2). Show this directly without using the Cramer-Wold device (use the multivariate Levy continuity theorem instead).',
                    hint: 'The multivariate Levy continuity theorem states that mu_n -> mu weakly iff the characteristic functions converge pointwise, provided the limit is continuous at 0.',
                    solution: 'Forward direction: if Z_n -> N(0,Sigma) in distribution, then by definition of weak convergence, E[f(Z_n)] -> E[f(Z)] for all bounded continuous f. In particular, for f(x) = cos(t^T x) and f(x) = sin(t^T x), we get phi_{Z_n}(t) -> phi_Z(t) = exp(-t^T Sigma t/2). Backward: if phi_{Z_n}(t) -> exp(-t^T Sigma t/2) for all t, and the limit is continuous at 0 (it equals 1 at 0), then by the multivariate Levy continuity theorem (which extends the univariate version using the same tightness argument via the continuity-at-zero condition), Z_n -> N(0, Sigma) weakly.'
                },
                {
                    id: 'ch16-ex16',
                    type: 'proof',
                    difficulty: 5,
                    question: 'Let X_1, X_2, ... be i.i.d. in R^d with E[X_1] = 0 and Cov(X_1) = Sigma (positive definite). Prove a multivariate Berry-Esseen theorem: there exists C_d such that sup over convex sets A in R^d of |P(S_n/sqrt(n) in A) - Gamma(A)| <= C_d * E[||X_1||^3] / sqrt(n), where Gamma = N(0, Sigma). (You may cite the Bentkus (2003) result.)',
                    hint: 'The key result is due to Bentkus (2003): the bound over convex sets replaces the supremum over half-planes in 1D. The constant C_d depends polynomially on d.',
                    solution: 'Bentkus (2003) proved that sup_A |P(S_n/sqrt(n) in A) - Gamma(A)|, where the sup is over all convex Borel sets A in R^d, is bounded by C * d^{1/4} * E[||Sigma^{-1/2} X_1||^3] / sqrt(n). The proof uses an induction on dimension and Stein\'s method. The key insight is that convex sets are the natural class in higher dimensions (the class of all Borel sets gives trivially poor bounds). The constant C is universal. This extends the univariate Berry-Esseen theorem, where convex sets reduce to intervals and we recover the classical bound.'
                }
            ]
        }
    ]
});
