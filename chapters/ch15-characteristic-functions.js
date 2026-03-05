// === Chapter 15: Characteristic Functions: Inversion & Continuity ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Characteristic Functions: Inversion & Continuity',
    subtitle: 'Fourier analysis on probability measures: the characteristic function, inversion, uniqueness, and the continuity theorem',
    sections: [
        // ========== SECTION 1: Definition and Basic Properties ==========
        {
            id: 'ch15-sec01',
            title: 'Definition and Basic Properties of Characteristic Functions',
            content: `
<div class="env-block intuition">
    <div class="env-title">Why Characteristic Functions?</div>
    <div class="env-body">
        <p>The characteristic function is the Fourier transform of a probability measure. Unlike the moment generating function, it always exists and completely determines the distribution. It converts convolution of measures into pointwise multiplication, turning independence into a multiplicative identity. This makes it the most powerful analytic tool in probability theory for studying sums of independent random variables, limit theorems, and distributional convergence.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define the characteristic function of a probability measure, establish its fundamental properties, and show how it encodes distributional information through Fourier-analytic techniques.</p>

<h2>15.1 Definition and Basic Properties of Characteristic Functions</h2>

<p>Let \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) be a probability space and \\(X : \\Omega \\to \\mathbb{R}\\) a random variable with distribution \\(\\mu_X = \\mathbb{P} \\circ X^{-1}\\). The characteristic function provides a complete analytic description of \\(\\mu_X\\) via integration against complex exponentials.</p>

<div class="env-block definition">
<strong>Definition 15.1.1 (Characteristic Function).</strong> The <em>characteristic function</em> of a random variable \\(X\\) (or equivalently, of the probability measure \\(\\mu_X\\) on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\)) is the function \\(\\varphi_X : \\mathbb{R} \\to \\mathbb{C}\\) defined by
\\[
\\varphi_X(t) = \\mathbb{E}[e^{itX}] = \\int_{\\mathbb{R}} e^{itx} \\, d\\mu_X(x) = \\int_{\\mathbb{R}} e^{itx} \\, dF_X(x),
\\]
where \\(F_X\\) is the cumulative distribution function of \\(X\\).
</div>

<div class="env-block remark">
<strong>Remark 15.1.2.</strong> Since \\(|e^{itx}| = 1\\) for all \\(t, x \\in \\mathbb{R}\\), the integral always converges absolutely:
\\[
|\\varphi_X(t)| \\le \\int_{\\mathbb{R}} |e^{itx}| \\, d\\mu_X(x) = 1.
\\]
This is a crucial advantage over the moment generating function \\(M_X(t) = \\mathbb{E}[e^{tX}]\\), which may not exist for any \\(t \\neq 0\\) (e.g., for the Cauchy distribution). The characteristic function exists for <em>every</em> probability measure on \\(\\mathbb{R}\\).
</div>

<p>We now catalog the fundamental properties that make characteristic functions so useful.</p>

<div class="env-block theorem">
<strong>Theorem 15.1.3 (Basic Properties).</strong> Let \\(X\\) be a random variable with characteristic function \\(\\varphi_X\\). Then:
<ol>
<li>\\(\\varphi_X(0) = 1\\).</li>
<li>\\(|\\varphi_X(t)| \\le 1\\) for all \\(t \\in \\mathbb{R}\\).</li>
<li>\\(\\varphi_X(-t) = \\overline{\\varphi_X(t)}\\) (Hermitian symmetry). If \\(X\\) has a symmetric distribution, then \\(\\varphi_X\\) is real-valued.</li>
<li>\\(\\varphi_X\\) is uniformly continuous on \\(\\mathbb{R}\\).</li>
<li>If \\(Y = aX + b\\) for \\(a, b \\in \\mathbb{R}\\), then \\(\\varphi_Y(t) = e^{ibt} \\varphi_X(at)\\).</li>
<li>If \\(X\\) and \\(Y\\) are independent, then \\(\\varphi_{X+Y}(t) = \\varphi_X(t) \\cdot \\varphi_Y(t)\\).</li>
</ol>
</div>

<div class="env-block proof">
<strong>Proof.</strong> Properties (1) and (2) are immediate from the definition and the bound \\(|e^{itx}| = 1\\). For (3), \\(\\varphi_X(-t) = \\mathbb{E}[e^{-itX}] = \\overline{\\mathbb{E}[e^{itX}]} = \\overline{\\varphi_X(t)}\\).

<p>For (4), observe that</p>
\\[
|\\varphi_X(t+h) - \\varphi_X(t)| = \\left|\\mathbb{E}[e^{itX}(e^{ihX} - 1)]\\right| \\le \\mathbb{E}|e^{ihX} - 1|.
\\]
Since \\(|e^{ihX} - 1| \\le 2\\) and \\(e^{ihX} \\to 1\\) pointwise as \\(h \\to 0\\), the dominated convergence theorem gives \\(\\mathbb{E}|e^{ihX} - 1| \\to 0\\). The bound is independent of \\(t\\), establishing uniform continuity.

<p>For (5), \\(\\varphi_Y(t) = \\mathbb{E}[e^{it(aX+b)}] = e^{ibt}\\mathbb{E}[e^{i(at)X}] = e^{ibt}\\varphi_X(at)\\).</p>

<p>For (6), independence gives \\(\\mathbb{E}[e^{it(X+Y)}] = \\mathbb{E}[e^{itX}]\\mathbb{E}[e^{itY}]\\). \\(\\square\\)</p>
</div>

<div class="env-block definition">
<strong>Definition 15.1.4 (Positive Definiteness).</strong> A function \\(\\varphi : \\mathbb{R} \\to \\mathbb{C}\\) is <em>positive definite</em> if for every \\(n \\ge 1\\), every \\(t_1, \\ldots, t_n \\in \\mathbb{R}\\), and every \\(z_1, \\ldots, z_n \\in \\mathbb{C}\\),
\\[
\\sum_{j=1}^n \\sum_{k=1}^n z_j \\overline{z_k} \\, \\varphi(t_j - t_k) \\ge 0.
\\]
</div>

<div class="env-block theorem">
<strong>Theorem 15.1.5 (Bochner's Theorem).</strong> A function \\(\\varphi : \\mathbb{R} \\to \\mathbb{C}\\) is the characteristic function of a probability measure on \\(\\mathbb{R}\\) if and only if \\(\\varphi\\) is continuous, positive definite, and \\(\\varphi(0) = 1\\).
</div>

<div class="env-block remark">
<strong>Remark 15.1.6.</strong> Bochner's theorem is a deep result connecting Fourier analysis and measure theory. It provides a complete characterization: the set of characteristic functions is precisely the set of continuous, positive-definite functions normalized at the origin. The proof requires constructing the measure via the inversion formula (Section 3).
</div>

<h3>Moments and the Characteristic Function</h3>

<div class="env-block theorem">
<strong>Theorem 15.1.7 (Moments via Derivatives).</strong> If \\(\\mathbb{E}|X|^n < \\infty\\) for some integer \\(n \\ge 1\\), then \\(\\varphi_X\\) is \\(n\\)-times continuously differentiable and
\\[
\\varphi_X^{(k)}(0) = i^k \\, \\mathbb{E}[X^k] \\quad \\text{for } k = 0, 1, \\ldots, n.
\\]
In particular, \\(\\mathbb{E}[X] = -i \\varphi_X'(0)\\) and \\(\\mathrm{Var}(X) = -\\varphi_X''(0) + (\\varphi_X'(0))^2\\).
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> We differentiate under the integral sign. For \\(k \\le n\\),
\\[
\\varphi_X^{(k)}(t) = \\int_{\\mathbb{R}} (ix)^k e^{itx} \\, d\\mu_X(x).
\\]
The interchange is justified by the dominated convergence theorem, using the bound \\(|(ix)^k e^{itx}| = |x|^k\\) and the integrability condition \\(\\mathbb{E}|X|^k \\le \\mathbb{E}|X|^n < \\infty\\). Setting \\(t = 0\\) gives \\(\\varphi_X^{(k)}(0) = i^k \\mathbb{E}[X^k]\\). \\(\\square\\)
</div>

<div class="viz-placeholder" data-viz="viz-cf-complex-plane"></div>
<div class="viz-placeholder" data-viz="viz-cf-real-imag"></div>
`,
            visualizations: [
                {
                    id: 'viz-cf-complex-plane',
                    title: 'Characteristic Function in the Complex Plane',
                    description: 'The characteristic function traces a curve in the complex plane as t varies. Adjust the distribution parameter to see how the curve changes. The real part is on the horizontal axis and the imaginary part on the vertical axis.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 420, scale: 150, originX: 350, originY: 210 });
                        var sigma = 1.0;
                        var distType = 0; // 0 = Gaussian, 1 = Uniform, 2 = Exponential

                        VizEngine.createSlider(controls, 'sigma/param', 0.2, 3.0, 1.0, 0.1, function(v) { sigma = v; });
                        VizEngine.createButton(controls, 'Gaussian', function() { distType = 0; });
                        VizEngine.createButton(controls, 'Uniform', function() { distType = 1; });
                        VizEngine.createButton(controls, 'Exponential', function() { distType = 2; });

                        function cfReal(t) {
                            if (distType === 0) return Math.exp(-sigma * sigma * t * t / 2);
                            if (distType === 1) {
                                var a = sigma;
                                if (Math.abs(t) < 1e-10) return 1;
                                return Math.sin(a * t) / (a * t);
                            }
                            var lam = sigma;
                            return lam * lam / (lam * lam + t * t);
                        }

                        function cfImag(t) {
                            if (distType === 0) return 0;
                            if (distType === 1) return 0;
                            var lam = sigma;
                            return lam * t / (lam * lam + t * t);
                        }

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw unit circle
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.arc(viz.originX, viz.originY, viz.scale, 0, Math.PI * 2);
                            ctx.stroke();

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(0, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, 0);
                            ctx.lineTo(viz.originX, viz.height);
                            ctx.stroke();

                            viz.screenText('Re', viz.width - 20, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('Im', viz.originX + 15, 15, viz.colors.text, 12);

                            var labels = ['Gaussian N(0,s^2)', 'Uniform[-a,a]', 'Exp(lam)'];
                            viz.screenText('Distribution: ' + labels[distType], viz.width / 2, 15, viz.colors.white, 14);

                            // Trace the curve phi(t) for t in [-tMax, tMax]
                            var tMax = 8;
                            var steps = 600;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= steps; i++) {
                                var t = -tMax + 2 * tMax * i / steps;
                                var re = cfReal(t);
                                var im = cfImag(t);
                                var sx = viz.originX + re * viz.scale;
                                var sy = viz.originY - im * viz.scale;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Mark phi(0) = 1
                            var s0x = viz.originX + 1 * viz.scale;
                            var s0y = viz.originY;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(s0x, s0y, 5, 0, Math.PI * 2);
                            ctx.fill();
                            viz.screenText('phi(0)=1', s0x + 10, s0y - 12, viz.colors.orange, 12);

                            // Mark a sample point
                            var tSample = 2.0;
                            var reS = cfReal(tSample);
                            var imS = cfImag(tSample);
                            var ssx = viz.originX + reS * viz.scale;
                            var ssy = viz.originY - imS * viz.scale;
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.arc(ssx, ssy, 4, 0, Math.PI * 2);
                            ctx.fill();
                            viz.screenText('phi(2)', ssx + 10, ssy - 10, viz.colors.teal, 11);

                            viz.screenText('param = ' + sigma.toFixed(1), 80, viz.height - 15, viz.colors.yellow, 12);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-cf-real-imag',
                    title: 'Real and Imaginary Parts of the Characteristic Function',
                    description: 'View the real and imaginary parts of the characteristic function as separate curves plotted against t. Switch between distributions to compare their Fourier signatures.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 400, scale: 35, originX: 350, originY: 220 });
                        var sigma = 1.0;
                        var distType = 0;

                        VizEngine.createSlider(controls, 'parameter', 0.2, 3.0, 1.0, 0.1, function(v) { sigma = v; });
                        VizEngine.createButton(controls, 'Gaussian', function() { distType = 0; });
                        VizEngine.createButton(controls, 'Uniform', function() { distType = 1; });
                        VizEngine.createButton(controls, 'Exponential', function() { distType = 2; });

                        function cfRe(t) {
                            if (distType === 0) return Math.exp(-sigma * sigma * t * t / 2);
                            if (distType === 1) {
                                var a = sigma;
                                if (Math.abs(t) < 1e-10) return 1;
                                return Math.sin(a * t) / (a * t);
                            }
                            var lam = sigma;
                            return lam * lam / (lam * lam + t * t);
                        }

                        function cfIm(t) {
                            if (distType === 0) return 0;
                            if (distType === 1) return 0;
                            var lam = sigma;
                            return lam * t / (lam * lam + t * t);
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var labels = ['Gaussian N(0,s^2)', 'Uniform[-a,a]', 'Exp(lam)'];
                            viz.screenText(labels[distType] + '  |  param = ' + sigma.toFixed(1), viz.width / 2, 15, viz.colors.white, 13);

                            // Draw Re(phi)
                            viz.drawFunction(cfRe, -10, 10, viz.colors.blue, 2.5);
                            // Draw Im(phi)
                            viz.drawFunction(cfIm, -10, 10, viz.colors.orange, 2.5);

                            viz.screenText('Re(phi) (blue)', 120, viz.height - 30, viz.colors.blue, 12);
                            viz.screenText('Im(phi) (orange)', 350, viz.height - 30, viz.colors.orange, 12);
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex01',
                    type: 'proof',
                    difficulty: 2,
                    title: 'Characteristic Function of a Constant',
                    question: 'Let X = c for some constant c. Compute the characteristic function of X and verify all six properties of Theorem 15.1.3 directly.',
                    hint: 'The distribution of X = c is the Dirac mass at c.',
                    solution: 'Since X = c a.s., we have phi_X(t) = E[exp(itc)] = exp(itc). (1) phi_X(0) = 1. (2) |phi_X(t)| = |exp(itc)| = 1. (3) phi_X(-t) = exp(-itc) = conjugate of exp(itc). (4) phi_X is infinitely differentiable hence uniformly continuous. (5) For Y = aX + b = ac + b, phi_Y(t) = exp(it(ac+b)) = exp(ibt) exp(iatc) = exp(ibt) phi_X(at). (6) If Y is independent of X with Y = d a.s., phi_{X+Y}(t) = exp(it(c+d)) = exp(itc) exp(itd) = phi_X(t) phi_Y(t).'
                },
                {
                    id: 'ch15-ex02',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Recovering Moments',
                    question: 'Let X have characteristic function phi_X(t) = (1 - t^2 + t^4/3)e^{-t^2/2} for a suitably defined random variable. If phi_X is differentiable at 0 with phi\'_X(0) = 0 and phi\'\'_X(0) = -1, find E[X] and Var(X).',
                    hint: 'Use Theorem 15.1.7: E[X] = -i phi\'(0) and Var(X) = -phi\'\'(0) + (phi\'(0))^2.',
                    solution: 'From Theorem 15.1.7, E[X] = -i phi\'_X(0) = -i(0) = 0. Var(X) = -phi\'\'_X(0) + (phi\'_X(0))^2 = -(-1) + 0 = 1. So E[X] = 0 and Var(X) = 1.'
                },
                {
                    id: 'ch15-ex03',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Positive Definiteness',
                    question: 'Show directly from the definition that every characteristic function is positive definite. That is, for any t_1, ..., t_n and z_1, ..., z_n in C, prove that the sum over j,k of z_j * conjugate(z_k) * phi_X(t_j - t_k) is non-negative.',
                    hint: 'Write the double sum using the expectation and show it equals E[|sum_j z_j exp(it_j X)|^2].',
                    solution: 'We compute: sum_{j,k} z_j bar{z_k} phi_X(t_j - t_k) = sum_{j,k} z_j bar{z_k} E[exp(i(t_j - t_k)X)] = E[sum_{j,k} z_j bar{z_k} exp(it_j X) exp(-it_k X)] = E[|sum_j z_j exp(it_j X)|^2] >= 0. The last step uses that |w|^2 = w bar{w} >= 0 for any complex number w.'
                },
                {
                    id: 'ch15-ex04',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Non-vanishing at the Origin',
                    question: 'Show that if phi_X(t_0) = 1 for some t_0 > 0, then X is a.s. a multiple of 2*pi/t_0. That is, P(X in (2*pi/t_0)*Z) = 1, where Z denotes the integers.',
                    hint: 'If |phi_X(t_0)| = 1, then exp(it_0 X) must be a.s. constant. Use |E[Z]| = 1 implies Z is a.s. constant for |Z| = 1.',
                    solution: '|phi_X(t_0)| = |E[exp(it_0 X)]| = 1. Since |exp(it_0 X)| = 1 a.s., the equality |E[Z]| = E[|Z|] = 1 for |Z| <= 1 a.s. implies Z is a.s. constant. Thus exp(it_0 X) = c a.s. for some |c| = 1. Since phi_X(t_0) = E[exp(it_0 X)] = c and |c| = 1, we have exp(it_0 X) = exp(it_0 X_0) a.s. for some X_0. Hence t_0(X - X_0) is in 2*pi*Z a.s., giving X in X_0 + (2*pi/t_0)*Z a.s.'
                }
            ]
        },
        // ========== SECTION 2: Examples ==========
        {
            id: 'ch15-sec02',
            title: 'Examples: Gaussian, Poisson, and Stable Distributions',
            content: `
<div class="env-block intuition">
    <div class="env-title">A Gallery of Characteristic Functions</div>
    <div class="env-body">
        <p>Explicit computation of characteristic functions for classical distributions reveals the remarkable ways different distributional structures manifest in the Fourier domain. The Gaussian yields a Gaussian, the Poisson an exponential of a trigonometric expression, and the stable distributions exhibit a specific power-law decay pattern. These examples build the intuition needed for the deeper theorems ahead.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Compute characteristic functions for the most important probability distributions and introduce the class of stable laws.</p>

<h2>15.2 Examples: Gaussian, Poisson, and Stable Distributions</h2>

<h3>The Gaussian Distribution</h3>

<div class="env-block example">
<strong>Example 15.2.1 (Standard Normal).</strong> Let \\(Z \\sim N(0,1)\\). Then
\\[
\\varphi_Z(t) = \\int_{-\\infty}^{\\infty} e^{itx} \\frac{1}{\\sqrt{2\\pi}} e^{-x^2/2} \\, dx = e^{-t^2/2}.
\\]
<strong>Proof.</strong> Complete the square in the exponent: \\(itx - x^2/2 = -(x - it)^2/2 - t^2/2\\). The integral \\(\\int e^{-(x-it)^2/2} dx = \\sqrt{2\\pi}\\) by contour integration (shifting the real line by \\(it\\) in the complex plane does not change the Gaussian integral). Hence \\(\\varphi_Z(t) = e^{-t^2/2}\\).
</div>

<div class="env-block example">
<strong>Example 15.2.2 (General Gaussian).</strong> Let \\(X \\sim N(\\mu, \\sigma^2)\\). Writing \\(X = \\sigma Z + \\mu\\) with \\(Z \\sim N(0,1)\\) and applying the affine property (Theorem 15.1.3(5)):
\\[
\\varphi_X(t) = e^{i\\mu t} \\varphi_Z(\\sigma t) = \\exp\\!\\left(i\\mu t - \\frac{\\sigma^2 t^2}{2}\\right).
\\]
The characteristic function of a Gaussian is itself a (complex) Gaussian. This self-dual property under the Fourier transform is unique to the Gaussian family.
</div>

<h3>The Poisson Distribution</h3>

<div class="env-block example">
<strong>Example 15.2.3 (Poisson).</strong> Let \\(X \\sim \\mathrm{Poisson}(\\lambda)\\). Then
\\[
\\varphi_X(t) = \\sum_{k=0}^{\\infty} e^{itk} \\frac{\\lambda^k e^{-\\lambda}}{k!} = e^{-\\lambda} \\sum_{k=0}^{\\infty} \\frac{(\\lambda e^{it})^k}{k!} = e^{-\\lambda} e^{\\lambda e^{it}} = \\exp\\!\\left(\\lambda(e^{it} - 1)\\right).
\\]
Note that \\(|\\varphi_X(t)| = \\exp(\\lambda(\\cos t - 1)) \\le 1\\), with equality iff \\(\\cos t = 1\\), i.e., \\(t \\in 2\\pi\\mathbb{Z}\\). This periodicity reflects the discrete, integer-valued nature of the Poisson distribution.
</div>

<h3>Other Classical Distributions</h3>

<div class="env-block example">
<strong>Example 15.2.4 (Uniform Distribution).</strong> Let \\(X \\sim \\mathrm{Unif}[-a, a]\\) for \\(a > 0\\). Then
\\[
\\varphi_X(t) = \\frac{1}{2a} \\int_{-a}^{a} e^{itx} \\, dx = \\frac{\\sin(at)}{at} \\quad \\text{for } t \\neq 0, \\qquad \\varphi_X(0) = 1.
\\]
This is the sinc function, which is real-valued (reflecting the symmetry of the uniform distribution) and decays as \\(O(1/t)\\).
</div>

<div class="env-block example">
<strong>Example 15.2.5 (Exponential).</strong> Let \\(X \\sim \\mathrm{Exp}(\\lambda)\\). Then
\\[
\\varphi_X(t) = \\int_0^{\\infty} e^{itx} \\lambda e^{-\\lambda x} \\, dx = \\frac{\\lambda}{\\lambda - it} = \\frac{1}{1 - it/\\lambda}.
\\]
Note \\(\\varphi_X\\) is not real-valued, reflecting the asymmetry of the exponential distribution.
</div>

<div class="env-block example">
<strong>Example 15.2.6 (Cauchy).</strong> Let \\(X \\sim \\mathrm{Cauchy}(0, \\gamma)\\). Then
\\[
\\varphi_X(t) = e^{-\\gamma|t|}.
\\]
The Cauchy distribution has no finite moments (not even the first), yet its characteristic function is remarkably simple. The non-differentiability at \\(t = 0\\) reflects the non-existence of the first moment.
</div>

<h3>Stable Distributions</h3>

<div class="env-block definition">
<strong>Definition 15.2.7 (Stable Distribution).</strong> A random variable \\(X\\) (or its distribution) is said to be <em>stable</em> if for every \\(n \\ge 2\\), given i.i.d. copies \\(X_1, \\ldots, X_n\\) of \\(X\\), there exist constants \\(a_n > 0\\) and \\(b_n \\in \\mathbb{R}\\) such that
\\[
X_1 + X_2 + \\cdots + X_n \\overset{d}{=} a_n X + b_n.
\\]
The distribution is <em>strictly stable</em> if \\(b_n = 0\\) for all \\(n\\).
</div>

<div class="env-block theorem">
<strong>Theorem 15.2.8 (Characteristic Function of Stable Laws).</strong> A random variable \\(X\\) has a stable distribution if and only if its characteristic function takes the form
\\[
\\varphi_X(t) = \\exp\\!\\left(i\\mu t - |ct|^{\\alpha}\\left[1 - i\\beta \\operatorname{sgn}(t) \\tan\\!\\left(\\frac{\\pi\\alpha}{2}\\right)\\right]\\right)
\\]
for \\(\\alpha \\in (0, 2]\\), \\(\\beta \\in [-1, 1]\\), \\(c > 0\\), and \\(\\mu \\in \\mathbb{R}\\) (with a logarithmic modification when \\(\\alpha = 1\\)). The parameter \\(\\alpha\\) is called the <em>stability index</em> or <em>characteristic exponent</em>.
</div>

<div class="env-block remark">
<strong>Remark 15.2.9.</strong> Important special cases:
<ul>
<li>\\(\\alpha = 2\\): the Gaussian distribution (the only stable law with finite variance).</li>
<li>\\(\\alpha = 1, \\beta = 0\\): the Cauchy distribution.</li>
<li>\\(\\alpha = 1/2, \\beta = 1\\): the Levy distribution.</li>
</ul>
The stability index \\(\\alpha\\) governs the tail behavior: for \\(\\alpha < 2\\), the tails decay as \\(x^{-1-\\alpha}\\) (heavy tails), and \\(\\mathbb{E}|X|^p < \\infty\\) iff \\(p < \\alpha\\).
</div>

<div class="viz-placeholder" data-viz="viz-cf-comparison"></div>
`,
            visualizations: [
                {
                    id: 'viz-cf-comparison',
                    title: 'Comparing Characteristic Functions of Different Distributions',
                    description: 'Toggle distributions on/off and adjust parameters to compare their characteristic functions. The real parts are shown as solid lines, imaginary parts as dashed.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 420, scale: 35, originX: 350, originY: 230 });

                        var showGauss = true, showPoisson = true, showCauchy = true, showUnif = true;
                        var gaussSigma = 1.0;
                        var poisLambda = 3.0;
                        var cauchyGamma = 1.0;
                        var unifA = 1.0;

                        VizEngine.createSlider(controls, 'Gauss sigma', 0.3, 3.0, 1.0, 0.1, function(v) { gaussSigma = v; });
                        VizEngine.createSlider(controls, 'Poisson lam', 0.5, 10.0, 3.0, 0.5, function(v) { poisLambda = v; });
                        VizEngine.createSlider(controls, 'Cauchy gamma', 0.2, 3.0, 1.0, 0.1, function(v) { cauchyGamma = v; });
                        VizEngine.createButton(controls, 'Toggle Gauss', function() { showGauss = !showGauss; });
                        VizEngine.createButton(controls, 'Toggle Poisson', function() { showPoisson = !showPoisson; });
                        VizEngine.createButton(controls, 'Toggle Cauchy', function() { showCauchy = !showCauchy; });
                        VizEngine.createButton(controls, 'Toggle Uniform', function() { showUnif = !showUnif; });

                        function drawCurve(f, xMin, xMax, color, lw, dashed) {
                            var ctx = viz.ctx;
                            ctx.strokeStyle = color;
                            ctx.lineWidth = lw;
                            if (dashed) ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 500; i++) {
                                var x = xMin + (xMax - xMin) * i / 500;
                                var y = f(x);
                                if (!isFinite(y)) { started = false; continue; }
                                var pt = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else { ctx.lineTo(pt[0], pt[1]); }
                            }
                            ctx.stroke();
                            if (dashed) ctx.setLineDash([]);
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var tMin = -10, tMax = 10;
                            var legendY = 15;

                            if (showGauss) {
                                drawCurve(function(t) { return Math.exp(-gaussSigma * gaussSigma * t * t / 2); }, tMin, tMax, viz.colors.blue, 2.5, false);
                                viz.screenText('Gaussian Re (s=' + gaussSigma.toFixed(1) + ')', 120, legendY, viz.colors.blue, 11);
                                legendY += 16;
                            }

                            if (showPoisson) {
                                drawCurve(function(t) { return Math.exp(poisLambda * (Math.cos(t) - 1)); }, tMin, tMax, viz.colors.teal, 2.5, false);
                                drawCurve(function(t) { return Math.exp(poisLambda * (Math.cos(t) - 1)) * Math.sin(poisLambda * Math.sin(t)); }, tMin, tMax, viz.colors.teal, 1.5, true);
                                viz.screenText('Poisson Re/Im (lam=' + poisLambda.toFixed(1) + ')', 120, legendY, viz.colors.teal, 11);
                                legendY += 16;
                            }

                            if (showCauchy) {
                                drawCurve(function(t) { return Math.exp(-cauchyGamma * Math.abs(t)); }, tMin, tMax, viz.colors.orange, 2.5, false);
                                viz.screenText('Cauchy Re (g=' + cauchyGamma.toFixed(1) + ')', 120, legendY, viz.colors.orange, 11);
                                legendY += 16;
                            }

                            if (showUnif) {
                                drawCurve(function(t) {
                                    if (Math.abs(t) < 1e-10) return 1;
                                    return Math.sin(unifA * t) / (unifA * t);
                                }, tMin, tMax, viz.colors.purple, 2.5, false);
                                viz.screenText('Uniform Re (a=' + unifA.toFixed(1) + ')', 120, legendY, viz.colors.purple, 11);
                            }

                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('Solid = Re(phi), Dashed = Im(phi)', viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex05',
                    type: 'computation',
                    difficulty: 2,
                    title: 'Characteristic Function of the Binomial',
                    question: 'Compute the characteristic function of X ~ Binomial(n, p) directly from the definition, and verify it by using the fact that X = X_1 + ... + X_n where X_i ~ Bernoulli(p) are independent.',
                    hint: 'For the Bernoulli: phi(t) = pe^{it} + (1-p). Then use the product property for sums of independent variables.',
                    solution: 'Direct: phi_X(t) = sum_{k=0}^n exp(itk) C(n,k) p^k (1-p)^{n-k} = sum_{k=0}^n C(n,k) (pe^{it})^k (1-p)^{n-k} = (pe^{it} + 1-p)^n by the binomial theorem. Via independence: phi_{X_i}(t) = pe^{it} + (1-p) for each Bernoulli X_i, so phi_X(t) = product of phi_{X_i}(t) = (pe^{it} + 1-p)^n. Both approaches agree.'
                },
                {
                    id: 'ch15-ex06',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Uniqueness of the Gaussian under Fourier Self-Duality',
                    question: 'Show that if X has a density f such that its characteristic function phi_X is proportional to f (in the sense that phi_X(t) = f(ct) for some c > 0), then X must be Gaussian (up to scaling).',
                    hint: 'If phi_X(t) = f(ct), use the Fourier inversion and the fact that the Fourier transform of the Fourier transform (with appropriate normalization) returns the original function reflected. The Gaussian is the unique eigenfunction of the Fourier transform.',
                    solution: 'The condition says the density is a fixed point of the Fourier transform (up to scaling). Formally, let g = f(c * . ). Then the Fourier transform of g is proportional to g itself. The Fourier transform equation g_hat(t) = A g(Bt) for constants A, B > 0 is a functional equation whose unique (among L^1) solution is the Gaussian g(x) = C exp(-ax^2). Hence f must be Gaussian.'
                },
                {
                    id: 'ch15-ex07',
                    type: 'computation',
                    difficulty: 3,
                    title: 'Stable Distribution Sum Property',
                    question: 'Let X_1, X_2 be i.i.d. Cauchy(0, 1) random variables. Show directly from the characteristic function that X_1 + X_2 ~ Cauchy(0, 2), confirming stability with alpha = 1.',
                    hint: 'Recall phi_{Cauchy(0,gamma)}(t) = exp(-gamma|t|).',
                    solution: 'We have phi_{X_1}(t) = exp(-|t|) and phi_{X_2}(t) = exp(-|t|). By independence, phi_{X_1+X_2}(t) = exp(-|t|) * exp(-|t|) = exp(-2|t|). This is the characteristic function of Cauchy(0, 2). Since the characteristic function uniquely determines the distribution (by the uniqueness theorem), X_1 + X_2 ~ Cauchy(0, 2). We have a_2 = 2 and b_2 = 0, confirming strict stability with the relation a_n = n^{1/alpha} = n for alpha = 1.'
                }
            ]
        },
        // ========== SECTION 3: Levy's Inversion Formula ==========
        {
            id: 'ch15-sec03',
            title: "Levy's Inversion Formula",
            content: `
<div class="env-block intuition">
    <div class="env-title">Recovering the Distribution from Its Transform</div>
    <div class="env-body">
        <p>The characteristic function encodes all distributional information, but can we actually <em>recover</em> the distribution from it? The inversion formula says yes: it provides an explicit integral expression that reconstructs the distribution function from the characteristic function. This is the probabilistic counterpart of the Fourier inversion theorem, and it is the engine behind the uniqueness theorem and many limit results.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Levy's inversion formula and derive key consequences for recovering probability measures from characteristic functions.</p>

<h2>15.3 Levy's Inversion Formula</h2>

<p>The central question is: given \\(\\varphi_X\\), can we reconstruct the distribution function \\(F_X\\)? The answer is given by one of the most important results in probability theory.</p>

<div class="env-block theorem">
<strong>Theorem 15.3.1 (Levy's Inversion Formula).</strong> Let \\(X\\) be a random variable with characteristic function \\(\\varphi_X\\) and distribution function \\(F_X\\). For any continuity points \\(a < b\\) of \\(F_X\\),
\\[
F_X(b) - F_X(a) = \\lim_{T \\to \\infty} \\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\varphi_X(t) \\, dt.
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong> We compute the right-hand side. Using Fubini's theorem (justified since the integrand is bounded by \\((b-a)\\) near \\(t = 0\\)):
\\[
\\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\varphi_X(t) \\, dt = \\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\left(\\int_{\\mathbb{R}} e^{itx} \\, dF_X(x)\\right) dt.
\\]
Interchanging integrals gives
\\[
= \\int_{\\mathbb{R}} \\left(\\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{it(x-a)} - e^{it(x-b)}}{it} \\, dt \\right) dF_X(x).
\\]

<p>The inner integral involves the Dirichlet kernel. Using the identity</p>
\\[
\\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{itu}}{it} \\, dt = \\frac{1}{\\pi} \\int_0^T \\frac{\\sin(tu)}{t} \\, dt,
\\]
and the classical result \\(\\frac{1}{\\pi} \\int_0^{\\infty} \\frac{\\sin(tu)}{t} dt = \\frac{1}{2} \\operatorname{sgn}(u)\\), we obtain as \\(T \\to \\infty\\):
\\[
\\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{it(x-a)} - e^{it(x-b)}}{it} \\, dt \\to \\begin{cases} 1 & \\text{if } a < x < b, \\\\ \\frac{1}{2} & \\text{if } x = a \\text{ or } x = b, \\\\ 0 & \\text{otherwise.} \\end{cases}
\\]

<p>By the bounded convergence theorem (the integrand is bounded by 1), taking \\(T \\to \\infty\\) under the outer integral yields \\(F_X(b) - F_X(a)\\) when \\(a\\) and \\(b\\) are continuity points of \\(F_X\\). \\(\\square\\)</p>
</div>

<h3>Consequences of the Inversion Formula</h3>

<div class="env-block corollary">
<strong>Corollary 15.3.2 (Point Mass Recovery).</strong> For any \\(x \\in \\mathbb{R}\\),
\\[
\\mathbb{P}(X = x) = \\lim_{T \\to \\infty} \\frac{1}{2T} \\int_{-T}^{T} e^{-itx} \\varphi_X(t) \\, dt.
\\]
In particular, \\(X\\) has a continuous distribution (no atoms) if and only if this limit equals 0 for all \\(x\\).
</div>

<div class="env-block theorem">
<strong>Theorem 15.3.3 (Density Recovery).</strong> If \\(\\varphi_X \\in L^1(\\mathbb{R})\\) (i.e., \\(\\int_{\\mathbb{R}} |\\varphi_X(t)| \\, dt < \\infty\\)), then \\(X\\) has a bounded continuous density given by
\\[
f_X(x) = \\frac{1}{2\\pi} \\int_{\\mathbb{R}} e^{-itx} \\varphi_X(t) \\, dt.
\\]
This is the standard Fourier inversion formula applied to probability measures.
</div>

<div class="env-block proof">
<strong>Proof.</strong> When \\(\\varphi_X \\in L^1\\), the integral \\(g(x) = \\frac{1}{2\\pi} \\int e^{-itx} \\varphi_X(t) \\, dt\\) is well-defined and continuous by the dominated convergence theorem. We verify it is a density: \\(\\int g(x) dx = \\frac{1}{2\\pi} \\int \\int e^{-itx} \\varphi_X(t) \\, dt \\, dx\\). By Fubini, this becomes \\(\\int \\varphi_X(t) \\left(\\frac{1}{2\\pi} \\int e^{-itx} dx\\right) dt\\). The inner integral is \\(\\delta(t)\\) in the distributional sense, so the result is \\(\\varphi_X(0) = 1\\). A rigorous argument uses the inversion formula (Theorem 15.3.1) and the fundamental theorem of calculus: \\(F_X(b) - F_X(a) = \\int_a^b g(x) dx\\), so \\(F_X' = g = f_X\\). \\(\\square\\)
</div>

<div class="env-block example">
<strong>Example 15.3.4.</strong> The characteristic function of \\(N(0, \\sigma^2)\\) is \\(\\varphi(t) = e^{-\\sigma^2 t^2/2}\\), which is in \\(L^1(\\mathbb{R})\\). Applying the density recovery formula:
\\[
f(x) = \\frac{1}{2\\pi} \\int_{\\mathbb{R}} e^{-itx} e^{-\\sigma^2 t^2/2} \\, dt = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-x^2/(2\\sigma^2)},
\\]
recovering the Gaussian density, as expected.
</div>

<div class="viz-placeholder" data-viz="viz-inversion-illustration"></div>
`,
            visualizations: [
                {
                    id: 'viz-inversion-illustration',
                    title: "Levy's Inversion Formula in Action",
                    description: 'Watch how increasing the truncation parameter T in the inversion integral progressively recovers the distribution function F(b) - F(a). The blue region shows the recovered probability as T grows.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 420, scale: 50, originX: 350, originY: 300 });
                        var T = 5;
                        var aVal = -1.0;
                        var bVal = 1.0;
                        var distChoice = 0; // 0 = Gaussian, 1 = Cauchy

                        VizEngine.createSlider(controls, 'T (truncation)', 1, 50, 5, 1, function(v) { T = v; });
                        VizEngine.createSlider(controls, 'a', -3.0, 0.0, -1.0, 0.1, function(v) { aVal = v; });
                        VizEngine.createSlider(controls, 'b', 0.0, 3.0, 1.0, 0.1, function(v) { bVal = v; });
                        VizEngine.createButton(controls, 'Gaussian', function() { distChoice = 0; });
                        VizEngine.createButton(controls, 'Cauchy', function() { distChoice = 1; });

                        function gaussCF(t) { return Math.exp(-t * t / 2); }
                        function cauchyCF(t) { return Math.exp(-Math.abs(t)); }

                        function trueProb(a, b) {
                            if (distChoice === 0) {
                                return normalCDF(b) - normalCDF(a);
                            }
                            return (Math.atan(b) - Math.atan(a)) / Math.PI;
                        }

                        function normalCDF(x) {
                            var t = 1 / (1 + 0.2316419 * Math.abs(x));
                            var d = 0.3989422804014327;
                            var p = d * Math.exp(-x * x / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.8212560 + t * 1.3302744))));
                            return x > 0 ? 1 - p : p;
                        }

                        // Numerical inversion integral
                        function inversionIntegral(a, b, Tval) {
                            var steps = 1000;
                            var dt = 2 * Tval / steps;
                            var sum = 0;
                            var cf = distChoice === 0 ? gaussCF : cauchyCF;
                            for (var i = 0; i <= steps; i++) {
                                var t = -Tval + i * dt;
                                if (Math.abs(t) < 1e-12) {
                                    sum += (b - a) * cf(0) * dt;
                                } else {
                                    var integrand = (Math.cos(t * a) - Math.cos(t * b)) / t * cf(t);
                                    var integrandIm = (Math.sin(t * b) - Math.sin(t * a)) / t * cf(t);
                                    sum += integrand * dt;
                                }
                            }
                            return sum / (2 * Math.PI);
                        }

                        // Compute density for display
                        function density(x) {
                            if (distChoice === 0) {
                                return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
                            }
                            return 1 / (Math.PI * (1 + x * x));
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var labels = ['Gaussian N(0,1)', 'Cauchy(0,1)'];
                            viz.screenText(labels[distChoice], viz.width / 2, 15, viz.colors.white, 14);

                            // Shade the region [a,b] under the density
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.beginPath();
                            var pt0 = viz.toScreen(aVal, 0);
                            ctx.moveTo(pt0[0], pt0[1]);
                            for (var i = 0; i <= 100; i++) {
                                var x = aVal + (bVal - aVal) * i / 100;
                                var y = density(x);
                                var pt = viz.toScreen(x, y);
                                ctx.lineTo(pt[0], pt[1]);
                            }
                            var ptEnd = viz.toScreen(bVal, 0);
                            ctx.lineTo(ptEnd[0], ptEnd[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Draw density
                            viz.drawFunction(density, -5, 5, viz.colors.blue, 2);

                            // Draw vertical lines at a and b
                            viz.drawSegment(aVal, 0, aVal, density(aVal), viz.colors.orange, 2, true);
                            viz.drawSegment(bVal, 0, bVal, density(bVal), viz.colors.orange, 2, true);

                            viz.drawText('a=' + aVal.toFixed(1), aVal, -0.15, viz.colors.orange, 11);
                            viz.drawText('b=' + bVal.toFixed(1), bVal, -0.15, viz.colors.orange, 11);

                            // Compute inversion approximation and true value
                            var approxP = inversionIntegral(aVal, bVal, T);
                            var trueP = trueProb(aVal, bVal);

                            viz.screenText('T = ' + T.toFixed(0), 80, 50, viz.colors.yellow, 13);
                            viz.screenText('Inversion: ' + approxP.toFixed(5), 120, 70, viz.colors.teal, 13);
                            viz.screenText('True P(a<X<b): ' + trueP.toFixed(5), 140, 90, viz.colors.green, 13);
                            viz.screenText('Error: ' + Math.abs(approxP - trueP).toExponential(2), 120, 110, viz.colors.red, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex08',
                    type: 'computation',
                    difficulty: 3,
                    title: 'Inversion for the Cauchy Distribution',
                    question: 'Use the density recovery formula (Theorem 15.3.3) to recover the density of the Cauchy(0, 1) distribution from its characteristic function phi(t) = e^{-|t|}.',
                    hint: 'Compute (1/2pi) integral from -infty to infty of e^{-itx} e^{-|t|} dt by splitting into t > 0 and t < 0.',
                    solution: 'f(x) = (1/2pi) integral e^{-itx-|t|} dt = (1/2pi) [integral_0^infty e^{-(1+ix)t} dt + integral_0^infty e^{-(1-ix)t} dt] = (1/2pi)[1/(1+ix) + 1/(1-ix)] = (1/2pi) * 2/(1+x^2) = 1/(pi(1+x^2)), which is the Cauchy(0,1) density.'
                },
                {
                    id: 'ch15-ex09',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Point Mass Detection',
                    question: 'Prove the point mass recovery formula (Corollary 15.3.2): P(X = x) = lim_{T->infty} (1/2T) integral_{-T}^{T} e^{-itx} phi_X(t) dt.',
                    hint: 'Write the integral as E[(1/2T) integral_{-T}^{T} e^{it(X-x)} dt], evaluate the inner integral as sin(T(X-x))/(T(X-x)), and use the dominated convergence theorem.',
                    solution: 'By Fubini: (1/2T) integral_{-T}^{T} e^{-itx} phi_X(t) dt = E[(1/2T) integral_{-T}^T e^{it(X-x)} dt]. The inner integral equals sin(T(X-x))/(T(X-x)) when X != x (using integral of e^{itu} = 2 sin(Tu)/u), and equals 1 when X = x. As T -> infty, sin(T(X-x))/(T(X-x)) -> 0 when X != x (by the Riemann-Lebesgue type argument: the integrand is bounded by 1). By DCT, the limit is E[1_{X=x}] = P(X = x).'
                },
                {
                    id: 'ch15-ex10',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Smoothing and Approximate Inversion',
                    question: 'Let phi be a characteristic function. Show that for any epsilon > 0, the function F_epsilon(x) = (1/2pi) integral_{-infty}^{infty} e^{-itx} phi(t) e^{-epsilon t^2/2} (1/(it)) dt (interpreted properly at t=0) defines a smoothed approximation to the distribution function, and that it converges to F(x) at continuity points as epsilon -> 0.',
                    hint: 'The Gaussian damping factor e^{-epsilon t^2/2} ensures integrability. Show this corresponds to convolving F with a Gaussian kernel of variance epsilon.',
                    solution: 'The factor e^{-epsilon t^2/2} is the characteristic function of N(0, epsilon). So phi(t) e^{-epsilon t^2/2} = phi_{X + sqrt(epsilon) Z}(t) where Z ~ N(0,1) independent of X. Therefore F_epsilon is the distribution function of X + sqrt(epsilon) Z. As epsilon -> 0, X + sqrt(epsilon) Z -> X a.s., so F_epsilon(x) -> F(x) at every continuity point of F by the portmanteau lemma (or direct dominated convergence). The integrability of the damped integrand is guaranteed by the Gaussian decay factor.'
                }
            ]
        },
        // ========== SECTION 4: Levy's Continuity Theorem ==========
        {
            id: 'ch15-sec04',
            title: "Levy's Continuity Theorem",
            content: `
<div class="env-block intuition">
    <div class="env-title">Pointwise Convergence of Transforms Implies Weak Convergence</div>
    <div class="env-body">
        <p>One of the most powerful aspects of characteristic functions is their behavior under limits. Levy's continuity theorem establishes a beautiful equivalence: a sequence of distributions converges weakly if and only if their characteristic functions converge pointwise to a function that is continuous at the origin. This theorem is the key to proving the Central Limit Theorem and many other limit results via the Fourier-analytic route.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Levy's continuity theorem, connecting pointwise convergence of characteristic functions to weak convergence of probability measures.</p>

<h2>15.4 Levy's Continuity Theorem</h2>

<p>Recall that a sequence of probability measures \\(\\{\\mu_n\\}\\) on \\(\\mathbb{R}\\) converges <em>weakly</em> to \\(\\mu\\) (written \\(\\mu_n \\Rightarrow \\mu\\)) if \\(\\int f \\, d\\mu_n \\to \\int f \\, d\\mu\\) for every bounded continuous function \\(f : \\mathbb{R} \\to \\mathbb{R}\\). Equivalently, \\(F_n(x) \\to F(x)\\) at every continuity point \\(x\\) of the limit distribution function \\(F\\).</p>

<div class="env-block definition">
<strong>Definition 15.4.1 (Tightness).</strong> A family \\(\\{\\mu_n\\}\\) of probability measures on \\(\\mathbb{R}\\) is <em>tight</em> if for every \\(\\varepsilon > 0\\) there exists a compact set \\(K \\subset \\mathbb{R}\\) such that \\(\\mu_n(K) \\ge 1 - \\varepsilon\\) for all \\(n\\).
</div>

<div class="env-block theorem">
<strong>Theorem 15.4.2 (Prohorov's Theorem).</strong> A family of probability measures on \\(\\mathbb{R}\\) is tight if and only if it is relatively compact in the topology of weak convergence. That is, every sequence from a tight family has a weakly convergent subsequence.
</div>

<div class="env-block theorem">
<strong>Theorem 15.4.3 (Levy's Continuity Theorem).</strong> Let \\(\\{X_n\\}_{n \\ge 1}\\) be a sequence of random variables with characteristic functions \\(\\{\\varphi_n\\}\\) and distribution functions \\(\\{F_n\\}\\).
<ol>
<li><strong>(Forward direction)</strong> If \\(X_n \\xrightarrow{d} X\\), then \\(\\varphi_n(t) \\to \\varphi_X(t)\\) for every \\(t \\in \\mathbb{R}\\).</li>
<li><strong>(Reverse direction)</strong> If \\(\\varphi_n(t) \\to \\varphi(t)\\) for every \\(t \\in \\mathbb{R}\\), and \\(\\varphi\\) is continuous at \\(t = 0\\), then \\(\\varphi\\) is the characteristic function of some random variable \\(X\\), and \\(X_n \\xrightarrow{d} X\\).</li>
</ol>
</div>

<div class="env-block remark">
<strong>Remark 15.4.4.</strong> The continuity condition at \\(t = 0\\) in part (2) is essential. Without it, mass can "escape to infinity." For example, let \\(X_n \\sim N(0, n)\\). Then \\(\\varphi_n(t) = e^{-nt^2/2} \\to 0\\) for \\(t \\neq 0\\), and the limit is \\(\\varphi(t) = \\mathbf{1}_{t=0}\\), which is not continuous at 0. The sequence \\(\\{X_n\\}\\) is not tight, and no weak limit exists.
</div>

<div class="env-block proof">
<strong>Proof sketch of Levy's Continuity Theorem.</strong>

<p><em>Forward direction.</em> If \\(X_n \\xrightarrow{d} X\\), then \\(\\mathbb{E}[f(X_n)] \\to \\mathbb{E}[f(X)]\\) for every bounded continuous \\(f\\). Since \\(x \\mapsto e^{itx}\\) is bounded and continuous for each fixed \\(t\\), we get \\(\\varphi_n(t) = \\mathbb{E}[e^{itX_n}] \\to \\mathbb{E}[e^{itX}] = \\varphi_X(t)\\).</p>

<p><em>Reverse direction (key ideas).</em> Assume \\(\\varphi_n(t) \\to \\varphi(t)\\) pointwise with \\(\\varphi\\) continuous at 0.</p>

<p><strong>Step 1: Tightness.</strong> We show \\(\\{\\mu_n\\}\\) is tight. Using the identity</p>
\\[
\\frac{1}{2\\tau} \\int_{-\\tau}^{\\tau} (1 - \\varphi_n(t)) \\, dt = \\int_{\\mathbb{R}} \\left(1 - \\frac{\\sin(\\tau x)}{\\tau x}\\right) d\\mu_n(x),
\\]
<p>and the bound \\(1 - \\frac{\\sin u}{u} \\ge c > 0\\) for \\(|u| \\ge 2\\), we get</p>
\\[
\\mu_n(\\{|x| \\ge 2/\\tau\\}) \\le \\frac{1}{c} \\cdot \\frac{1}{2\\tau} \\int_{-\\tau}^{\\tau} (1 - \\varphi_n(t)) \\, dt.
\\]
Since \\(\\varphi_n(t) \\to \\varphi(t)\\) and \\(\\varphi(0) = 1\\) with \\(\\varphi\\) continuous at 0, for small \\(\\tau > 0\\) the right side is uniformly small. This gives tightness.

<p><strong>Step 2: Identification.</strong> By Prohorov's theorem, there is a subsequence \\(\\mu_{n_k} \\Rightarrow \\mu\\) for some probability measure \\(\\mu\\). By the forward direction, the characteristic function of \\(\\mu\\) is \\(\\varphi\\). Since \\(\\varphi\\) determines \\(\\mu\\) uniquely (by the inversion formula), every convergent subsequence has the same limit, so the full sequence converges: \\(\\mu_n \\Rightarrow \\mu\\). \\(\\square\\)</p>
</div>

<h3>Application: A Fourier-Analytic Proof of the Central Limit Theorem</h3>

<div class="env-block theorem">
<strong>Theorem 15.4.5 (Central Limit Theorem via Characteristic Functions).</strong> Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(\\mathbb{E}[X_1] = 0\\) and \\(\\mathrm{Var}(X_1) = \\sigma^2 \\in (0, \\infty)\\). Let \\(S_n = X_1 + \\cdots + X_n\\). Then
\\[
\\frac{S_n}{\\sigma \\sqrt{n}} \\xrightarrow{d} N(0, 1).
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong> Let \\(\\varphi\\) be the characteristic function of \\(X_1\\). Since \\(\\mathbb{E}[X_1] = 0\\) and \\(\\mathbb{E}[X_1^2] = \\sigma^2\\), by Theorem 15.1.7:
\\[
\\varphi(t) = 1 + it \\cdot 0 + \\frac{(it)^2}{2} \\sigma^2 + o(t^2) = 1 - \\frac{\\sigma^2 t^2}{2} + o(t^2).
\\]
The characteristic function of \\(S_n / (\\sigma\\sqrt{n})\\) is
\\[
\\varphi_{S_n/(\\sigma\\sqrt{n})}(t) = \\left[\\varphi\\!\\left(\\frac{t}{\\sigma\\sqrt{n}}\\right)\\right]^n = \\left[1 - \\frac{t^2}{2n} + o\\!\\left(\\frac{t^2}{n}\\right)\\right]^n \\to e^{-t^2/2}
\\]
as \\(n \\to \\infty\\), using the fact that \\((1 + a_n/n)^n \\to e^a\\) when \\(a_n \\to a\\). The limit \\(e^{-t^2/2}\\) is continuous (everywhere, hence at 0) and is the characteristic function of \\(N(0,1)\\). By Levy's continuity theorem, \\(S_n/(\\sigma\\sqrt{n}) \\xrightarrow{d} N(0,1)\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 15.4.6.</strong> This proof is remarkably concise. The hard analytic work is contained in Levy's continuity theorem. The Taylor expansion of \\(\\varphi\\) reduces the CLT to a simple algebraic computation.
</div>

<div class="viz-placeholder" data-viz="viz-cf-convergence"></div>
`,
            visualizations: [
                {
                    id: 'viz-cf-convergence',
                    title: 'Convergence of Characteristic Functions and the CLT',
                    description: 'Watch the characteristic function of the normalized sum S_n/(sigma*sqrt(n)) converge pointwise to the Gaussian characteristic function exp(-t^2/2) as n grows. The underlying distribution can be changed.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 420, scale: 35, originX: 350, originY: 230 });
                        var n = 1;
                        var distType = 0; // 0 = Bernoulli(1/2), 1 = Uniform[-1,1], 2 = Exponential(1) centered

                        VizEngine.createSlider(controls, 'n (sample size)', 1, 100, 1, 1, function(v) { n = Math.round(v); });
                        VizEngine.createButton(controls, 'Bernoulli(1/2)', function() { distType = 0; });
                        VizEngine.createButton(controls, 'Uniform[-1,1]', function() { distType = 1; });
                        VizEngine.createButton(controls, 'Exp(1) centered', function() { distType = 2; });

                        // CF of individual centered variable
                        function singleCF_re(t) {
                            if (distType === 0) {
                                // Bernoulli(1/2) centered: X - 1/2, so phi(t) = e^{-it/2}(e^{it}/2 + 1/2) = cos(t/2)
                                return Math.cos(t / 2);
                            }
                            if (distType === 1) {
                                // Uniform[-1,1]: phi(t) = sin(t)/t
                                if (Math.abs(t) < 1e-10) return 1;
                                return Math.sin(t) / t;
                            }
                            // Exp(1) centered: X - 1, phi(t) = e^{-it}/(1-it)
                            var denom = 1 + t * t;
                            return (Math.cos(t) + t * Math.sin(t)) / denom;
                        }

                        function singleCF_im(t) {
                            if (distType === 0) return 0;
                            if (distType === 1) return 0;
                            var denom = 1 + t * t;
                            return (t * Math.cos(t) - Math.sin(t)) / denom;
                        }

                        function cfSigma() {
                            if (distType === 0) return 0.5; // Var = 1/4, sigma = 1/2
                            if (distType === 1) return Math.sqrt(1 / 3); // Var = 1/3
                            return 1; // Var = 1
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var labels = ['Bernoulli(1/2) centered', 'Uniform[-1,1]', 'Exp(1) centered'];
                            viz.screenText(labels[distType] + '  |  n = ' + n, viz.width / 2, 15, viz.colors.white, 14);

                            // Gaussian limit: exp(-t^2/2)
                            viz.drawFunction(function(t) { return Math.exp(-t * t / 2); }, -10, 10, viz.colors.yellow, 2, 400);

                            // CF of S_n/(sigma*sqrt(n))
                            var sig = cfSigma();
                            viz.drawFunction(function(t) {
                                var s = t / (sig * Math.sqrt(n));
                                var reN = 1, imN = 0;
                                var reS = singleCF_re(s);
                                var imS = singleCF_im(s);
                                // Compute [phi(s)]^n by repeated multiplication
                                reN = 1; imN = 0;
                                for (var k = 0; k < n; k++) {
                                    var newRe = reN * reS - imN * imS;
                                    var newIm = reN * imS + imN * reS;
                                    reN = newRe;
                                    imN = newIm;
                                }
                                return reN;
                            }, -10, 10, viz.colors.blue, 2.5, 500);

                            // Imaginary part of normalized sum CF
                            viz.drawFunction(function(t) {
                                var s = t / (sig * Math.sqrt(n));
                                var reN = 1, imN = 0;
                                var reS = singleCF_re(s);
                                var imS = singleCF_im(s);
                                for (var k = 0; k < n; k++) {
                                    var newRe = reN * reS - imN * imS;
                                    var newIm = reN * imS + imN * reS;
                                    reN = newRe;
                                    imN = newIm;
                                }
                                return imN;
                            }, -10, 10, viz.colors.orange, 1.5, 500);

                            viz.screenText('Yellow: Gaussian limit exp(-t^2/2)', 180, viz.height - 45, viz.colors.yellow, 11);
                            viz.screenText('Blue: Re[phi_{S_n}(t)]', 140, viz.height - 28, viz.colors.blue, 11);
                            viz.screenText('Orange: Im[phi_{S_n}(t)]', 450, viz.height - 28, viz.colors.orange, 11);
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex11',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Mass Escape without Continuity at Zero',
                    question: 'Let X_n ~ N(0, n). Show that phi_n(t) = exp(-nt^2/2) converges pointwise to the function g(t) = 1 if t = 0 and g(t) = 0 if t != 0. Verify that g is not continuous at 0, and explain why the sequence X_n does not converge in distribution to any random variable.',
                    hint: 'For any fixed t != 0, exp(-nt^2/2) -> 0 as n -> infty. The lack of tightness (P(|X_n| > M) -> 1 for any fixed M) prevents weak convergence.',
                    solution: 'For t = 0: phi_n(0) = 1 for all n, so g(0) = 1. For t != 0: phi_n(t) = exp(-nt^2/2) -> 0 since nt^2/2 -> infty. So g(t) = 1_{t=0}, which is discontinuous at 0. By Levy continuity theorem, if X_n converged in distribution, the limit CF would be continuous, contradiction. Alternatively, P(|X_n| > M) = P(|Z| > M/sqrt(n)) -> 1 for any fixed M, so the family is not tight. Mass escapes to infinity.'
                },
                {
                    id: 'ch15-ex12',
                    type: 'computation',
                    difficulty: 3,
                    title: 'CLT for Poisson via Characteristic Functions',
                    question: 'Let X_1, X_2, ... be i.i.d. Poisson(1). Use characteristic functions and Levy continuity to show that (S_n - n)/sqrt(n) converges in distribution to N(0,1), where S_n = X_1 + ... + X_n.',
                    hint: 'phi_{S_n}(t) = exp(n(e^{it}-1)). Apply the centering shift and Taylor expand.',
                    solution: 'phi_{(S_n - n)/sqrt(n)}(t) = exp(-int/sqrt(n)) * phi_{S_n}(t/sqrt(n)) = exp(-int/sqrt(n)) * exp(n(exp(it/sqrt(n)) - 1)). Now exp(it/sqrt(n)) = 1 + it/sqrt(n) - t^2/(2n) + O(n^{-3/2}). So n(exp(it/sqrt(n)) - 1) = n(it/sqrt(n) - t^2/(2n) + O(n^{-3/2})) = it*sqrt(n) - t^2/2 + O(n^{-1/2}). Hence phi = exp(-it*sqrt(n)) * exp(it*sqrt(n) - t^2/2 + O(n^{-1/2})) = exp(-t^2/2 + O(n^{-1/2})) -> exp(-t^2/2). By Levy continuity, (S_n-n)/sqrt(n) -> N(0,1).'
                },
                {
                    id: 'ch15-ex13',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Tightness from Characteristic Functions',
                    question: 'Prove the tightness step in Levy continuity theorem in detail: if phi_n(t) -> phi(t) pointwise with phi continuous at 0, show that {mu_n} is tight. Use the identity (1/2T) integral_{-T}^{T} (1 - Re phi_n(t)) dt = integral (1 - sin(Tx)/(Tx)) dmu_n(x).',
                    hint: 'Note that 1 - sin(u)/u >= 1/2 for |u| >= 3. Since phi(0) = 1 and phi is continuous at 0, for small tau: (1/2tau) integral (1 - Re phi(t)) dt is small. Use dominated convergence to pass the limit from phi_n to phi.',
                    solution: 'Fix epsilon > 0. Since phi is continuous at 0 and phi(0) = 1, there exists tau > 0 such that |1 - phi(t)| < epsilon/2 for |t| < tau. Then (1/2tau) integral_{-tau}^{tau} (1 - Re phi(t)) dt < epsilon/2. Since phi_n -> phi pointwise with |1 - Re phi_n(t)| <= 2, by DCT: (1/2tau) integral (1 - Re phi_n(t)) dt -> (1/2tau) integral (1 - Re phi(t)) dt < epsilon/2. So for large n, the left side is < epsilon. From the identity, integral (1 - sin(tau x)/(tau x)) dmu_n(x) < epsilon. Since 1 - sin(u)/u >= c > 0 for |u| >= A (some universal constant), we get mu_n({|x| >= A/tau}) <= epsilon/c, proving tightness.'
                }
            ]
        },
        // ========== SECTION 5: Uniqueness Theorem and Moment Problems ==========
        {
            id: 'ch15-sec05',
            title: 'Uniqueness Theorem and Moment Problems',
            content: `
<div class="env-block intuition">
    <div class="env-title">When Does a Distribution Determine (and When Is It Determined by) Its Moments?</div>
    <div class="env-body">
        <p>The uniqueness theorem states that the characteristic function uniquely determines the probability measure. Combined with the moment-CF relationship, this raises a natural question: do the moments of a distribution uniquely determine it? The answer is subtle: sometimes yes, sometimes no. The moment problem, one of the classic questions in analysis and probability, explores the boundary between these cases.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Prove the uniqueness theorem for characteristic functions, explore the moment problem, and present Carleman's condition as a sufficient criterion for moment determinacy.</p>

<h2>15.5 Uniqueness Theorem and Moment Problems</h2>

<div class="env-block theorem">
<strong>Theorem 15.5.1 (Uniqueness Theorem).</strong> Two probability measures \\(\\mu\\) and \\(\\nu\\) on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) are equal if and only if their characteristic functions agree:
\\[
\\hat{\\mu}(t) = \\hat{\\nu}(t) \\quad \\text{for all } t \\in \\mathbb{R} \\quad \\Longleftrightarrow \\quad \\mu = \\nu.
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong> The forward implication (\\(\\mu = \\nu \\Rightarrow \\hat{\\mu} = \\hat{\\nu}\\)) is immediate. For the converse, assume \\(\\hat{\\mu} = \\hat{\\nu}\\). By Levy's inversion formula (Theorem 15.3.1), for any continuity points \\(a < b\\) of both \\(F_\\mu\\) and \\(F_\\nu\\):
\\[
F_\\mu(b) - F_\\mu(a) = \\lim_{T \\to \\infty} \\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\hat{\\mu}(t) \\, dt = \\lim_{T \\to \\infty} \\frac{1}{2\\pi} \\int_{-T}^{T} \\frac{e^{-ita} - e^{-itb}}{it} \\hat{\\nu}(t) \\, dt = F_\\nu(b) - F_\\nu(a).
\\]
Since the discontinuity points of any distribution function are at most countable, and both \\(F_\\mu\\) and \\(F_\\nu\\) are right-continuous with limits 0 at \\(-\\infty\\), choosing \\(a \\to -\\infty\\) through continuity points gives \\(F_\\mu(b) = F_\\nu(b)\\) at a dense set of points. Right-continuity then gives \\(F_\\mu = F_\\nu\\), hence \\(\\mu = \\nu\\). \\(\\square\\)
</div>

<h3>The Moment Problem</h3>

<p>Given a sequence of real numbers \\(m_0 = 1, m_1, m_2, \\ldots\\), the <em>moment problem</em> asks two questions:</p>
<ol>
<li><strong>Existence:</strong> Is there a probability measure \\(\\mu\\) on \\(\\mathbb{R}\\) with \\(\\int x^k \\, d\\mu(x) = m_k\\) for all \\(k \\ge 0\\)?</li>
<li><strong>Uniqueness (Determinacy):</strong> If such a \\(\\mu\\) exists, is it the only one?</li>
</ol>

<div class="env-block definition">
<strong>Definition 15.5.2 (Moment-Determinate).</strong> A probability measure \\(\\mu\\) on \\(\\mathbb{R}\\) with finite moments of all orders is said to be <em>moment-determinate</em> (or <em>M-determinate</em>) if it is the only probability measure with those moments. Otherwise it is <em>moment-indeterminate</em>.
</div>

<div class="env-block theorem">
<strong>Theorem 15.5.3 (Carleman's Condition).</strong> Let \\(\\mu\\) be a probability measure on \\(\\mathbb{R}\\) with \\(m_k = \\int |x|^k \\, d\\mu(x) < \\infty\\) for all \\(k \\ge 0\\). If Carleman's condition holds:
\\[
\\sum_{k=1}^{\\infty} m_{2k}^{-1/(2k)} = +\\infty,
\\]
then \\(\\mu\\) is uniquely determined by its moments.
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> Carleman's condition ensures that the moment generating function \\(M(t) = \\sum m_k t^k / k!\\) has a positive radius of convergence around the origin. In a neighborhood of 0, \\(M(t)\\) agrees with the characteristic function (via analytic continuation: \\(\\varphi(t) = M(it)\\) in some strip). Since the characteristic function determines the distribution uniquely (Theorem 15.5.1), and two analytic functions that agree on a set with an accumulation point must be identical, the moments determine \\(\\varphi\\) and hence \\(\\mu\\). \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 15.5.4.</strong> Carleman's condition is satisfied whenever the moments grow at most factorially: \\(m_{2k} \\le C^k (2k)!\\) for some constant \\(C\\). In particular:
<ul>
<li>All distributions with bounded support are moment-determinate (since \\(m_{2k} \\le M^{2k}\\) and \\(\\sum M^{-1} = \\infty\\)).</li>
<li>The Gaussian distribution is moment-determinate (since \\(m_{2k} = (2k)!/(2^k k!)\\) and \\(m_{2k}^{-1/(2k)} \\sim c/\\sqrt{k}\\), giving a divergent series).</li>
</ul>
</div>

<h3>Moment-Indeterminate Distributions</h3>

<div class="env-block example">
<strong>Example 15.5.5 (The Lognormal Distribution).</strong> Let \\(X \\sim \\mathrm{Lognormal}(0, 1)\\), i.e., \\(\\log X \\sim N(0, 1)\\). The moments are
\\[
m_k = \\mathbb{E}[X^k] = e^{k^2/2}.
\\]
Then \\(m_{2k}^{-1/(2k)} = e^{-k}\\) and \\(\\sum_{k=1}^{\\infty} e^{-k} < \\infty\\), so Carleman's condition fails. Indeed, the lognormal is <em>not</em> determined by its moments.
</div>

<div class="env-block theorem">
<strong>Theorem 15.5.6 (Stieltjes Class).</strong> Let \\(X \\sim \\mathrm{Lognormal}(0, 1)\\) with density \\(f\\). For every function \\(h\\) satisfying \\(|h(x)| \\le 1\\) for all \\(x > 0\\) and \\(\\int_0^{\\infty} x^k h(x) f(x) \\, dx = 0\\) for all \\(k \\ge 0\\), the density \\(f_\\varepsilon(x) = f(x)(1 + \\varepsilon h(x))\\) defines a valid probability distribution with the same moments as \\(f\\) for all \\(\\varepsilon \\in [-1, 1]\\).

<p>A specific example: \\(h(x) = \\sin(2\\pi \\log x)\\) satisfies \\(\\int_0^{\\infty} x^k \\sin(2\\pi \\log x) f(x) \\, dx = 0\\) for all integers \\(k \\ge 0\\). Hence the family \\(f_\\varepsilon(x) = f(x)(1 + \\varepsilon \\sin(2\\pi \\log x))\\) gives uncountably many distinct distributions sharing all moments of the lognormal.</p>
</div>

<h3>Sufficient Conditions for Moment Determinacy</h3>

<div class="env-block theorem">
<strong>Theorem 15.5.7 (MGF Criterion).</strong> If the moment generating function \\(M_X(t) = \\mathbb{E}[e^{tX}]\\) exists (and is finite) for all \\(t\\) in some interval \\((-\\delta, \\delta)\\) with \\(\\delta > 0\\), then \\(X\\) is moment-determinate.
</div>

<div class="env-block proof">
<strong>Proof.</strong> If \\(M_X(t) < \\infty\\) for \\(|t| < \\delta\\), then by dominated convergence \\(M_X(t) = \\sum_{k=0}^{\\infty} m_k t^k / k!\\) converges in \\((-\\delta, \\delta)\\). The characteristic function \\(\\varphi_X(t) = M_X(it)\\) extends to an analytic function in a strip around the real axis. Two probability measures with the same moments would produce the same power series, hence the same \\(\\varphi_X\\) in a neighborhood of 0, hence the same \\(\\varphi_X\\) everywhere (by analytic continuation or the identity theorem). By the uniqueness theorem 15.5.1, the measures are equal. \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 15.5.8 (Hamburger vs. Stieltjes Moment Problems).</strong> The <em>Hamburger moment problem</em> asks for determinacy among measures on all of \\(\\mathbb{R}\\); the <em>Stieltjes moment problem</em> restricts to measures on \\([0, \\infty)\\). A distribution can be Hamburger-determinate but Stieltjes-indeterminate. The lognormal example above is indeterminate in both senses.
</div>

<div class="viz-placeholder" data-viz="viz-moment-determinacy"></div>
<div class="viz-placeholder" data-viz="viz-stieltjes-class"></div>
`,
            visualizations: [
                {
                    id: 'viz-moment-determinacy',
                    title: "Carleman's Condition: Moment Growth",
                    description: 'Compare the growth rates of moments for different distributions and see whether Carleman condition (divergence of the sum) is satisfied. Green indicates determinacy, red indicates indeterminacy.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 420, scale: 1, originX: 70, originY: 380 });
                        var distType = 0; // 0 = Gaussian, 1 = Exponential, 2 = Lognormal

                        VizEngine.createButton(controls, 'Gaussian', function() { distType = 0; });
                        VizEngine.createButton(controls, 'Exponential', function() { distType = 1; });
                        VizEngine.createButton(controls, 'Lognormal', function() { distType = 2; });

                        function factorial(n) {
                            var r = 1;
                            for (var i = 2; i <= n; i++) r *= i;
                            return r;
                        }

                        function moment2k(k) {
                            if (distType === 0) {
                                // N(0,1): m_{2k} = (2k)! / (2^k k!)
                                return factorial(2 * k) / (Math.pow(2, k) * factorial(k));
                            }
                            if (distType === 1) {
                                // Exp(1): m_{2k} = (2k)!
                                return factorial(2 * k);
                            }
                            // Lognormal(0,1): m_{2k} = exp(2k^2)
                            return Math.exp(2 * k * k);
                        }

                        function carlemanTerm(k) {
                            if (k === 0) return 0;
                            return Math.pow(moment2k(k), -1 / (2 * k));
                        }

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var maxK = 20;
                            var barW = 25;
                            var startX = 80;
                            var baseY = 350;
                            var labels = ['Gaussian N(0,1)', 'Exponential Exp(1)', 'Lognormal LN(0,1)'];

                            viz.screenText(labels[distType], viz.width / 2, 20, viz.colors.white, 15);

                            // Compute partial sums and individual terms
                            var terms = [];
                            var partialSum = 0;
                            for (var k = 1; k <= maxK; k++) {
                                var term = carlemanTerm(k);
                                terms.push(term);
                                partialSum += term;
                            }

                            // Scale bars to fit
                            var maxTerm = 0;
                            for (var i = 0; i < terms.length; i++) {
                                if (terms[i] > maxTerm) maxTerm = terms[i];
                            }
                            var scaleY = maxTerm > 0 ? 250 / maxTerm : 1;

                            var isDeterminate = (distType !== 2);
                            var barColor = isDeterminate ? viz.colors.green : viz.colors.red;

                            // Draw bars for Carleman terms
                            for (var k = 0; k < terms.length; k++) {
                                var bx = startX + k * (barW + 4);
                                var bh = terms[k] * scaleY;
                                ctx.fillStyle = barColor + '88';
                                ctx.fillRect(bx, baseY - bh, barW, bh);
                                ctx.strokeStyle = barColor;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx, baseY - bh, barW, bh);

                                if (k < 10 || k % 5 === 0) {
                                    viz.screenText(String(k + 1), bx + barW / 2, baseY + 14, viz.colors.text, 10);
                                }
                            }

                            // Axis labels
                            viz.screenText('k', viz.width / 2, baseY + 30, viz.colors.text, 12);
                            viz.screenText('m_{2k}^{-1/(2k)}', 35, 80, viz.colors.text, 11, 'center');

                            // Partial sum info
                            var sumText = 'Partial sum (k=1..20): ' + (isFinite(partialSum) ? partialSum.toFixed(4) : 'Infinity');
                            viz.screenText(sumText, viz.width / 2, 50, viz.colors.yellow, 13);

                            var verdict = isDeterminate ? 'Sum DIVERGES => Moment-Determinate' : 'Sum CONVERGES => Carleman fails';
                            viz.screenText(verdict, viz.width / 2, 72, isDeterminate ? viz.colors.green : viz.colors.red, 13);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-stieltjes-class',
                    title: 'Stieltjes Class: Lognormal Indeterminacy',
                    description: 'The lognormal density f(x) and the perturbed density f(x)(1 + eps*sin(2*pi*log(x))) share all moments. Adjust epsilon to see different densities with identical moments.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { width: 700, height: 420, scale: 60, originX: 60, originY: 340 });
                        var eps = 0.0;

                        VizEngine.createSlider(controls, 'epsilon', -1.0, 1.0, 0.0, 0.05, function(v) { eps = v; });

                        function lognormalPdf(x) {
                            if (x <= 0) return 0;
                            var logx = Math.log(x);
                            return Math.exp(-logx * logx / 2) / (x * Math.sqrt(2 * Math.PI));
                        }

                        function perturbedPdf(x) {
                            if (x <= 0) return 0;
                            return lognormalPdf(x) * (1 + eps * Math.sin(2 * Math.PI * Math.log(x)));
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.screenText('Lognormal Moment Indeterminacy', viz.width / 2, 15, viz.colors.white, 14);
                            viz.screenText('eps = ' + eps.toFixed(2), viz.width - 80, 40, viz.colors.yellow, 13);

                            // Draw original lognormal
                            viz.drawFunction(lognormalPdf, 0.01, 8, viz.colors.blue, 2);
                            // Draw perturbed
                            viz.drawFunction(perturbedPdf, 0.01, 8, viz.colors.orange, 2.5);

                            viz.screenText('Blue: LN(0,1) density', 200, viz.height - 40, viz.colors.blue, 11);
                            viz.screenText('Orange: f(x)(1+eps*sin(2pi*log(x)))', 450, viz.height - 40, viz.colors.orange, 11);
                            viz.screenText('Both have IDENTICAL moments for all k!', viz.width / 2, viz.height - 18, viz.colors.teal, 12);
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch15-ex14',
                    type: 'proof',
                    difficulty: 3,
                    title: 'Uniqueness from Inversion',
                    question: 'Give a complete proof that if two probability measures mu and nu have the same characteristic function, then mu = nu. You may use Levy inversion freely.',
                    hint: 'Use the inversion formula to show F_mu(b) - F_mu(a) = F_nu(b) - F_nu(a) at continuity points, then let a -> -infty.',
                    solution: 'Assume hat{mu}(t) = hat{nu}(t) for all t. Let a < b be continuity points of both F_mu and F_nu. By Levy inversion, F_mu(b) - F_mu(a) = lim_{T->infty} (1/2pi) integral_{-T}^T (e^{-ita}-e^{-itb})/(it) hat{mu}(t) dt = same expression with hat{nu} = F_nu(b) - F_nu(a). The set of common continuity points is co-countable (since each CDF has at most countably many discontinuities). Letting a -> -infty through common continuity points, F_mu(a) -> 0 and F_nu(a) -> 0, giving F_mu(b) = F_nu(b) at a dense set of points. Both F_mu and F_nu are right-continuous (cadlag), so F_mu = F_nu everywhere. Hence mu = nu.'
                },
                {
                    id: 'ch15-ex15',
                    type: 'computation',
                    difficulty: 3,
                    title: "Verifying Carleman's Condition for the Gaussian",
                    question: 'For X ~ N(0, 1), compute the moments m_{2k} = E[X^{2k}] = (2k)!/(2^k k!) and verify that Carleman condition holds by showing that the sum of m_{2k}^{-1/(2k)} diverges.',
                    hint: 'Use Stirling approximation: (2k)! ~ sqrt(4*pi*k) (2k/e)^{2k} and k! ~ sqrt(2*pi*k) (k/e)^k.',
                    solution: 'The moments are m_{2k} = (2k)!/(2^k k!). By Stirling: m_{2k} ~ sqrt(2) (2k/e)^k (using the double factorial relation). Then m_{2k}^{1/(2k)} ~ (2k/e)^{1/2} * 2^{1/(2k)} ~ sqrt(2k/e). Therefore m_{2k}^{-1/(2k)} ~ sqrt(e/(2k)) = c/sqrt(k). The sum over k >= 1 of 1/sqrt(k) diverges (p-series with p = 1/2 < 1). Hence Carleman condition is satisfied and N(0,1) is moment-determinate.'
                },
                {
                    id: 'ch15-ex16',
                    type: 'proof',
                    difficulty: 4,
                    title: 'Lognormal Stieltjes Class Verification',
                    question: 'Let f be the LN(0,1) density and h(x) = sin(2*pi*log(x)) for x > 0. Prove that integral_0^infty x^k h(x) f(x) dx = 0 for every non-negative integer k, confirming that f(x)(1 + eps*h(x)) has the same moments as f for |eps| <= 1.',
                    hint: 'Substitute u = log(x) to reduce to a Gaussian integral of sin(2*pi*u) times exp(ku - u^2/2), then complete the square and use the periodicity of sine.',
                    solution: 'Let u = log x, so x = e^u, dx = e^u du. Then integral_0^infty x^k sin(2pi log x) f(x) dx = integral_{-infty}^{infty} e^{ku} sin(2pi u) (1/sqrt(2pi)) e^{-u^2/2} du = (1/sqrt(2pi)) integral e^{ku - u^2/2} sin(2pi u) du. Complete the square: ku - u^2/2 = -(u-k)^2/2 + k^2/2. So the integral becomes e^{k^2/2}/sqrt(2pi) integral e^{-(u-k)^2/2} sin(2pi u) du. Substituting v = u - k: = e^{k^2/2}/sqrt(2pi) integral e^{-v^2/2} sin(2pi(v+k)) dv = e^{k^2/2}/sqrt(2pi) integral e^{-v^2/2} [sin(2pi v)cos(2pi k) + cos(2pi v)sin(2pi k)] dv. Since k is an integer, cos(2pi k) = 1 and sin(2pi k) = 0. By symmetry, integral e^{-v^2/2} sin(2pi v) dv = 0 (odd integrand). Hence the entire expression is 0.'
                },
                {
                    id: 'ch15-ex17',
                    type: 'proof',
                    difficulty: 3,
                    title: 'MGF Existence Implies Moment Determinacy',
                    question: 'Prove Theorem 15.5.7: if M_X(t) = E[e^{tX}] < infty for all t in (-delta, delta) for some delta > 0, then X is moment-determinate.',
                    hint: 'Show that M_X(t) = sum m_k t^k/k! converges in (-delta, delta), then the CF phi_X(s) = M_X(is) is analytic near s=0. Use the identity theorem for analytic functions.',
                    solution: 'If M_X(t) < infty for |t| < delta, then E[|X|^k] = m_k satisfies m_k <= k! M_X(t_0) / t_0^k for any 0 < t_0 < delta (from e^{t_0|x|} >= (t_0|x|)^k/k!). Hence the power series sum m_k t^k/k! converges for |t| < delta. Therefore phi_X(s) = M_X(is) = sum m_k (is)^k/k! = sum (i^k m_k/k!) s^k is analytic in a neighborhood of 0. Now suppose mu and nu have the same moments. Then M_mu(t) = M_nu(t) as power series in (-delta, delta), hence phi_mu(s) = phi_nu(s) in a neighborhood of 0. Since phi_mu and phi_nu are continuous on all of R and analytic near 0 (they agree on an interval), by the identity theorem for analytic functions they agree everywhere. By the uniqueness theorem 15.5.1, mu = nu.'
                }
            ]
        }
    ]
});
