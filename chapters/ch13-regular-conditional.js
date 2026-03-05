window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Regular Conditional Probability & Disintegration',
    subtitle: 'Constructing well-behaved conditional distributions via regular versions, disintegrating measures along maps, and the measure-theoretic foundations of Bayesian inference.',
    sections: [
        // ===== SECTION 1 =====
        {
            id: 'ch13-sec01',
            title: 'Regular Conditional Distributions: Definition',
            content: `
<div class="env-block intuition">
    <div class="env-title">Why Regular Versions?</div>
    <div class="env-body">
        <p>Recall that the conditional expectation \\(E[X \\mid \\mathcal{G}]\\) is defined only \\(\\mu\\)-a.e. as a \\(\\mathcal{G}\\)-measurable function. This is adequate for computing expectations, but does not give us a conditional probability measure \\(\\omega \\mapsto P(\\cdot \\mid \\mathcal{G})(\\omega)\\) that is a genuine probability measure for each \\(\\omega\\). A regular conditional distribution (r.c.d.) fills this gap: it is a version of conditional probability that is simultaneously a probability measure in the event argument and measurable in the sample point.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define regular conditional probabilities and distributions precisely, explain the two-variable structure, and illustrate why naive constructions fail without regularity.</p>

<h2>13.1 Regular Conditional Distributions</h2>

<h3>Setting</h3>

<p>Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space and \\(\\mathcal{G} \\subseteq \\mathcal{F}\\) a sub-\\(\\sigma\\)-algebra. For each \\(A \\in \\mathcal{F}\\), the conditional probability \\(P(A \\mid \\mathcal{G})\\) is a \\(\\mathcal{G}\\)-measurable function defined \\(P\\)-a.e. However, choosing one version for each \\(A\\) independently can produce a set function \\(A \\mapsto P(A \\mid \\mathcal{G})(\\omega)\\) that fails countable additivity for some \\(\\omega\\).</p>

<div class="definition">
<strong>Definition 13.1 (Regular Conditional Probability).</strong>
A <em>regular conditional probability</em> (r.c.p.) given \\(\\mathcal{G}\\) is a function \\(\\kappa: \\Omega \\times \\mathcal{F} \\to [0,1]\\) such that:
<ol>
<li>For each \\(A \\in \\mathcal{F}\\), the map \\(\\omega \\mapsto \\kappa(\\omega, A)\\) is \\(\\mathcal{G}\\)-measurable;</li>
<li>For \\(P\\)-a.e. \\(\\omega\\), the map \\(A \\mapsto \\kappa(\\omega, A)\\) is a probability measure on \\((\\Omega, \\mathcal{F})\\);</li>
<li>For each \\(A \\in \\mathcal{F}\\), \\(\\kappa(\\omega, A) = P(A \\mid \\mathcal{G})(\\omega)\\) for \\(P\\)-a.e. \\(\\omega\\).</li>
</ol>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Condition (2) is the "regularity" requirement: for a.e. \\(\\omega\\), \\(\\kappa(\\omega, \\cdot)\\) is a genuine probability measure, not merely a finitely additive set function. Condition (3) ties it back to the abstract conditional expectation.</p>
    </div>
</div>

<div class="definition">
<strong>Definition 13.2 (Regular Conditional Distribution).</strong>
Let \\(X: \\Omega \\to (S, \\mathcal{S})\\) be a measurable map. A <em>regular conditional distribution</em> of \\(X\\) given \\(\\mathcal{G}\\) is a function \\(\\mu_{\\cdot}(\\cdot): \\Omega \\times \\mathcal{S} \\to [0,1]\\) satisfying:
<ol>
<li>For each \\(B \\in \\mathcal{S}\\), \\(\\omega \\mapsto \\mu_{\\omega}(B)\\) is \\(\\mathcal{G}\\)-measurable;</li>
<li>For \\(P\\)-a.e. \\(\\omega\\), \\(\\mu_{\\omega}\\) is a probability measure on \\((S, \\mathcal{S})\\);</li>
<li>For each \\(B \\in \\mathcal{S}\\), \\(\\mu_{\\omega}(B) = P(X \\in B \\mid \\mathcal{G})(\\omega)\\) for \\(P\\)-a.e. \\(\\omega\\).</li>
</ol>
</div>

<h3>A Cautionary Example</h3>

<div class="theorem">
<strong>Example 13.3 (Failure without regularity).</strong>
Let \\(\\Omega = [0,1]\\), \\(\\mathcal{F} = \\mathcal{B}([0,1])\\), \\(P\\) = Lebesgue measure, and \\(\\mathcal{G} = \\{\\varnothing, \\Omega\\}\\). Then \\(P(A \\mid \\mathcal{G}) = P(A)\\) for every \\(A\\). Here one can construct a r.c.p. by setting \\(\\kappa(\\omega, A) = P(A)\\), which is Lebesgue measure for every \\(\\omega\\). But if we take \\(\\mathcal{G} = \\mathcal{F}\\), then \\(P(A \\mid \\mathcal{F})(\\omega) = \\mathbf{1}_A(\\omega)\\) a.s. One can verify that \\(\\kappa(\\omega, \\cdot) = \\delta_{\\omega}\\) gives a r.c.p. However, on non-standard spaces, no such coherent choice may exist.
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz01',
                    title: 'Regular Conditional Probability: Two-Variable Structure',
                    description: 'For a fixed sample point \\(\\omega\\), \\(\\kappa(\\omega, \\cdot)\\) is a probability measure (shown as a distribution). For a fixed event \\(A\\), \\(\\kappa(\\cdot, A)\\) is a measurable function. Drag the sliders to explore both directions.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 70, originY: 300, scale: 80
                        });
                        let omega = 0.5;
                        let aLeft = 0.2, aRight = 0.6;

                        const condDensity = (x, w) => {
                            const mu = w;
                            const sig = 0.15 + 0.1 * w;
                            return Math.exp(-0.5 * Math.pow((x - mu) / sig, 2)) / (sig * Math.sqrt(2 * Math.PI));
                        };

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw density for current omega
                            const f = (x) => condDensity(x, omega);
                            viz.drawFunction(f, -0.5, 1.5, viz.colors.cyan, 2.5);

                            // Shade region A = [aLeft, aRight]
                            const steps = 200;
                            for (let i = 0; i < steps; i++) {
                                const x0 = aLeft + (aRight - aLeft) * i / steps;
                                const x1 = aLeft + (aRight - aLeft) * (i + 1) / steps;
                                const y = f((x0 + x1) / 2);
                                const [sx0, sy0] = viz.toScreen(x0, y);
                                const [sx1] = viz.toScreen(x1, 0);
                                const [, syBase] = viz.toScreen(0, 0);
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.fillRect(sx0, Math.min(sy0, syBase), sx1 - sx0 + 1, Math.abs(sy0 - syBase));
                            }

                            // Numerically integrate for kappa(omega, A)
                            let integral = 0;
                            const dx = (aRight - aLeft) / 500;
                            for (let i = 0; i < 500; i++) {
                                integral += f(aLeft + (i + 0.5) * dx) * dx;
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Density for fixed w = ' + omega.toFixed(2), 300, 30);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('A = [' + aLeft.toFixed(2) + ', ' + aRight.toFixed(2) + ']', 300, 52);
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('k(w, A) = ' + integral.toFixed(3), 300, 78);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Fix w: see a probability measure', 300, 105);
                            ctx.fillText('Fix A: k(., A) is measurable', 300, 120);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'omega', 0.05, 0.95, omega, 0.01, v => { omega = v; draw(); });
                        VizEngine.createSlider(controls, 'A left', 0, 0.8, aLeft, 0.01, v => { aLeft = v; draw(); });
                        VizEngine.createSlider(controls, 'A right', 0.2, 1.0, aRight, 0.01, v => { aRight = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space and \\(\\mathcal{G} = \\{\\varnothing, \\Omega\\}\\). Show that \\(\\kappa(\\omega, A) = P(A)\\) defines a regular conditional probability given \\(\\mathcal{G}\\).',
                    hint: 'Verify the three conditions in Definition 13.1 directly. For measurability, note that constant functions are measurable with respect to any sigma-algebra.',
                    solution: '(1) For each \\(A\\), \\(\\omega \\mapsto P(A)\\) is constant, hence \\(\\mathcal{G}\\)-measurable. (2) For each \\(\\omega\\), \\(A \\mapsto P(A)\\) is a probability measure by assumption. (3) \\(P(A \\mid \\mathcal{G}) = E[\\mathbf{1}_A \\mid \\mathcal{G}] = E[\\mathbf{1}_A] = P(A)\\) a.s., so \\(\\kappa(\\omega, A) = P(A) = P(A \\mid \\mathcal{G})(\\omega)\\) a.s.'
                },
                {
                    question: 'Let \\(\\mathcal{G} = \\mathcal{F}\\). Show that \\(\\kappa(\\omega, A) = \\delta_\\omega(A) = \\mathbf{1}_A(\\omega)\\) is a regular conditional probability given \\(\\mathcal{F}\\).',
                    hint: 'Check that \\(\\delta_\\omega\\) is a probability measure and that \\(\\mathbf{1}_A\\) is \\(\\mathcal{F}\\)-measurable. For condition (3), recall \\(P(A \\mid \\mathcal{F}) = \\mathbf{1}_A\\) a.s.',
                    solution: '(1) \\(\\omega \\mapsto \\mathbf{1}_A(\\omega)\\) is \\(\\mathcal{F}\\)-measurable for each \\(A \\in \\mathcal{F}\\). (2) For each \\(\\omega\\), \\(\\delta_\\omega\\) is a probability measure (the Dirac mass at \\(\\omega\\)). (3) \\(P(A \\mid \\mathcal{F}) = \\mathbf{1}_A\\) a.s. by the defining property of conditional expectation with respect to the full sigma-algebra. So \\(\\kappa(\\omega, A) = \\mathbf{1}_A(\\omega) = P(A \\mid \\mathcal{F})(\\omega)\\) a.s.'
                },
                {
                    question: 'Show that if \\(\\kappa\\) is a regular conditional probability given \\(\\mathcal{G}\\), then for any bounded \\(\\mathcal{F}\\)-measurable \\(f\\), \\(E[f \\mid \\mathcal{G}](\\omega) = \\int_\\Omega f(\\omega\') \\, \\kappa(\\omega, d\\omega\')\\) for \\(P\\)-a.e. \\(\\omega\\).',
                    hint: 'First verify for indicators \\(f = \\mathbf{1}_A\\), then extend by linearity to simple functions, and finally use the monotone class theorem or bounded convergence.',
                    solution: 'For \\(f = \\mathbf{1}_A\\), \\(\\int \\mathbf{1}_A \\, d\\kappa(\\omega, \\cdot) = \\kappa(\\omega, A) = P(A \\mid \\mathcal{G})(\\omega)\\) a.s. by definition. By linearity, the identity extends to simple functions. For bounded measurable \\(f\\), approximate by simple functions \\(f_n \\to f\\) with \\(|f_n| \\le \\|f\\|_\\infty\\). By bounded convergence in both \\(E[\\cdot \\mid \\mathcal{G}]\\) and \\(\\int \\cdot \\, d\\kappa(\\omega, \\cdot)\\), the identity passes to the limit.'
                }
            ]
        },

        // ===== SECTION 2 =====
        {
            id: 'ch13-sec02',
            title: 'Existence on Polish Spaces',
            content: `
<p class="section-bridge"><em>Not every measurable space admits a regular conditional probability. The key structural assumption that guarantees existence is that the underlying space be a standard Borel (equivalently, Polish) space. This section presents the classical existence theorem and its proof strategy.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the existence of regular conditional distributions when the target space is Polish, and discuss the role of the topological assumption.</p>

<h2>13.2 Existence on Polish Spaces</h2>

<h3>Polish and Standard Borel Spaces</h3>

<div class="definition">
<strong>Definition 13.4 (Polish Space).</strong>
A topological space \\(S\\) is <em>Polish</em> if it is separable and completely metrizable (i.e., there exists a complete metric on \\(S\\) that induces the given topology).
</div>

<p>Examples include \\(\\mathbb{R}^n\\), separable Banach spaces, the space \\(C([0,1])\\) with the sup-norm, and any countable discrete space. A measurable space \\((S, \\mathcal{S})\\) is <em>standard Borel</em> if \\(\\mathcal{S}\\) is the Borel \\(\\sigma\\)-algebra of some Polish topology on \\(S\\).</p>

<h3>The Existence Theorem</h3>

<div class="theorem">
<strong>Theorem 13.5 (Existence of r.c.d. on Polish Spaces).</strong>
Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space, \\(\\mathcal{G} \\subseteq \\mathcal{F}\\) a sub-\\(\\sigma\\)-algebra, and \\(X: \\Omega \\to (S, \\mathcal{S})\\) a measurable map where \\((S, \\mathcal{S})\\) is a standard Borel space. Then a regular conditional distribution of \\(X\\) given \\(\\mathcal{G}\\) exists.
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p><strong>Step 1.</strong> Since \\(S\\) is Polish, it has a countable base \\(\\{U_n\\}\\) for its topology. For each \\(n\\), fix a version of \\(P(X \\in U_n \\mid \\mathcal{G})(\\omega)\\).</p>
        <p><strong>Step 2.</strong> By countability, there is a single \\(P\\)-null set \\(N\\) outside which all the following hold simultaneously: \\(P(X \\in S \\mid \\mathcal{G})(\\omega) = 1\\), \\(P(X \\in \\varnothing \\mid \\mathcal{G})(\\omega) = 0\\), and the finite additivity and monotonicity relations for the countable base are consistent.</p>
        <p><strong>Step 3.</strong> For \\(\\omega \\notin N\\), the assignment \\(U_n \\mapsto P(X \\in U_n \\mid \\mathcal{G})(\\omega)\\) extends to a (pre-)measure on the base and then, by the Caratheodory extension theorem, to a probability measure \\(\\mu_\\omega\\) on \\(\\mathcal{S}\\). The key point is that the countable base provides enough control to enforce countable additivity.</p>
        <p><strong>Step 4.</strong> For \\(\\omega \\in N\\), set \\(\\mu_\\omega\\) to be any fixed probability measure (e.g., a Dirac mass). Verify that \\(\\omega \\mapsto \\mu_\\omega(B)\\) is \\(\\mathcal{G}\\)-measurable for each \\(B \\in \\mathcal{S}\\) and satisfies the defining relation. \\(\\square\\)</p>
    </div>
</div>

<h3>Counterexample on Non-Standard Spaces</h3>

<div class="theorem">
<strong>Example 13.6 (Failure without Polish assumption).</strong>
There exist probability spaces \\((\\Omega, \\mathcal{F}, P)\\) with sub-\\(\\sigma\\)-algebras \\(\\mathcal{G}\\) for which no regular conditional probability exists. The classical construction uses a non-measurable cardinal: if \\(|\\Omega|\\) is a measurable cardinal and \\(\\mathcal{F} = 2^\\Omega\\), pathologies arise because the uncountable collection of atoms of \\(\\mathcal{G}\\) cannot be coherently assigned probability measures.
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Practical Scope)</div>
    <div class="env-body">
        <p>For essentially all spaces encountered in probability and statistics (\\(\\mathbb{R}^n\\), function spaces, sequence spaces), the Polish assumption is satisfied. The existence theorem is therefore available in virtually all applications.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz02',
                    title: 'Building an r.c.d. from a Countable Base',
                    description: 'On \\(\\mathbb{R}\\), the rational intervals form a countable base. For each \\(\\omega\\), the values \\(P(X \\in (a,b) \\mid \\mathcal{G})(\\omega)\\) on base sets (shown as colored bars) extend uniquely to a full probability measure \\(\\mu_\\omega\\). Vary \\(\\omega\\) to see the conditional distribution change.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 60, originY: 280, scale: 100
                        });
                        let omega = 0.5;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Conditional density depends on omega
                            const mu = omega * 2;
                            const sig = 0.2 + 0.15 * omega;
                            const pdf = (x) => Math.exp(-0.5 * ((x - mu) / sig) ** 2) / (sig * Math.sqrt(2 * Math.PI));

                            viz.drawFunction(pdf, -0.5, 3, viz.colors.cyan, 2.5);

                            // Show a few base intervals and their probabilities
                            const intervals = [[0, 0.5], [0.5, 1.0], [1.0, 1.5], [1.5, 2.0], [2.0, 2.5]];
                            const barColors = [viz.colors.red, viz.colors.orange, viz.colors.yellow, viz.colors.green, viz.colors.blue];

                            for (let k = 0; k < intervals.length; k++) {
                                const [a, b] = intervals[k];
                                // Numerical integration
                                let prob = 0;
                                const dx = (b - a) / 200;
                                for (let i = 0; i < 200; i++) prob += pdf(a + (i + 0.5) * dx) * dx;

                                // Draw bar at bottom
                                const [sxA] = viz.toScreen(a, 0);
                                const [sxB] = viz.toScreen(b, 0);
                                const barH = prob * 150;
                                ctx.fillStyle = barColors[k] + '88';
                                ctx.fillRect(sxA, 310 - barH, sxB - sxA - 2, barH);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(prob.toFixed(2), (sxA + sxB) / 2, 325);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('w = ' + omega.toFixed(2), 400, 30);
                            ctx.fillText('mean = ' + mu.toFixed(2) + ', sd = ' + sig.toFixed(2), 400, 50);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Bars = P(X in interval | G)(w)', 400, 75);
                            ctx.fillText('Extend from base to full measure', 400, 90);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'omega', 0.05, 0.95, omega, 0.01, v => { omega = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(\\mathbb{R}^n\\) with the Euclidean topology is a Polish space.',
                    hint: 'You need to verify separability and complete metrizability. For separability, consider \\(\\mathbb{Q}^n\\).',
                    solution: 'The Euclidean metric \\(d(x,y) = \\|x - y\\|\\) is complete (every Cauchy sequence in \\(\\mathbb{R}^n\\) converges). The set \\(\\mathbb{Q}^n\\) is countable and dense in \\(\\mathbb{R}^n\\) (for any \\(x \\in \\mathbb{R}^n\\) and \\(\\varepsilon > 0\\), there exists \\(q \\in \\mathbb{Q}^n\\) with \\(\\|x - q\\| < \\varepsilon\\)). Hence \\(\\mathbb{R}^n\\) is separable and completely metrizable, so it is Polish.'
                },
                {
                    question: 'Let \\(X \\sim N(\\theta, 1)\\) where \\(\\theta \\sim N(0, \\tau^2)\\). Write down the regular conditional distribution of \\(\\theta\\) given \\(X = x\\) and verify it is a probability measure for each \\(x\\).',
                    hint: 'Use the conjugate prior formula for normal-normal models. The posterior is normal with updated mean and variance.',
                    solution: 'By the conjugate normal update, \\(\\theta \\mid X = x \\sim N\\left(\\frac{\\tau^2}{1 + \\tau^2} x, \\; \\frac{\\tau^2}{1 + \\tau^2}\\right)\\). For each fixed \\(x \\in \\mathbb{R}\\), this is a Gaussian distribution with well-defined mean and positive variance, hence a probability measure on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\). The map \\(x \\mapsto N\\left(\\frac{\\tau^2 x}{1+\\tau^2}, \\frac{\\tau^2}{1+\\tau^2}\\right)\\) is a Markov kernel and provides the r.c.d.'
                },
                {
                    question: 'Explain why the proof of Theorem 13.5 fails if \\(S\\) does not have a countable base for its topology.',
                    hint: 'The proof uses countability to find a single null set \\(N\\) that works for all base sets simultaneously.',
                    solution: 'The proof selects versions of \\(P(X \\in U_n \\mid \\mathcal{G})\\) for each base set \\(U_n\\) and takes the union of the associated exceptional null sets. If the base is countable, this union is a countable union of null sets, hence null. If the base is uncountable, the union of the exceptional sets need not be measurable or null, so there may not exist a single set of full measure on which all the consistency conditions hold simultaneously. This prevents the extension to a genuine probability measure for each \\(\\omega\\).'
                }
            ]
        },

        // ===== SECTION 3 =====
        {
            id: 'ch13-sec03',
            title: 'Disintegration of Measures',
            content: `
<p class="section-bridge"><em>Regular conditional distributions give us, for each sample point \\(\\omega\\), a conditional measure on the range of a random variable. Disintegration of measures is the generalization: given a measure \\(\\mu\\) on a product-like structure and a projection map, decompose \\(\\mu\\) into a family of measures on the fibers. This is one of the most powerful tools in modern probability theory.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State the disintegration theorem, explain its geometric meaning, and show how it unifies and extends the notion of regular conditional distributions.</p>

<h2>13.3 Disintegration of Measures</h2>

<h3>The Setup</h3>

<p>Let \\(\\pi: (X, \\mathcal{B}_X) \\to (Y, \\mathcal{B}_Y)\\) be a measurable map between standard Borel spaces, and let \\(\\mu\\) be a probability measure on \\(X\\). The <em>pushforward</em> \\(\\nu = \\pi_* \\mu\\) is the probability measure on \\(Y\\) defined by \\(\\nu(B) = \\mu(\\pi^{-1}(B))\\). For each \\(y \\in Y\\), the <em>fiber</em> is \\(X_y = \\pi^{-1}(\\{y\\})\\).</p>

<div class="theorem">
<strong>Theorem 13.7 (Disintegration Theorem).</strong>
Let \\(\\pi: X \\to Y\\) be a measurable map between standard Borel spaces, \\(\\mu\\) a probability measure on \\(X\\), and \\(\\nu = \\pi_* \\mu\\). Then there exists a family \\(\\{\\mu_y\\}_{y \\in Y}\\) of probability measures on \\(X\\) such that:
<ol>
<li><strong>(Concentration on fibers)</strong> \\(\\mu_y(X_y) = 1\\) for \\(\\nu\\)-a.e. \\(y\\);</li>
<li><strong>(Measurability)</strong> For every measurable \\(A \\subseteq X\\), the map \\(y \\mapsto \\mu_y(A)\\) is \\(\\mathcal{B}_Y\\)-measurable;</li>
<li><strong>(Reconstruction)</strong> For every measurable \\(A \\subseteq X\\),
\\[
\\mu(A) = \\int_Y \\mu_y(A) \\, d\\nu(y).
\\]</li>
</ol>
Moreover, the family \\(\\{\\mu_y\\}\\) is \\(\\nu\\)-a.e. unique.
</div>

<p>The reconstruction formula is often written suggestively as \\(\\mu = \\int_Y \\mu_y \\, d\\nu(y)\\), expressing \\(\\mu\\) as a "mixture" of the fiber measures \\(\\mu_y\\) weighted by the marginal \\(\\nu\\).</p>

<h3>Connection to Regular Conditional Distributions</h3>

<div class="env-block remark">
    <div class="env-title">Remark (r.c.d. as Disintegration)</div>
    <div class="env-body">
        <p>Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space and \\(Y: \\Omega \\to (S, \\mathcal{S})\\) a random variable with \\(S\\) Polish. Setting \\(\\pi = Y\\), \\(\\mu = P\\), and \\(\\nu = P_Y\\) (the law of \\(Y\\)), the disintegration gives \\(\\{P_y\\}_{y \\in S}\\) with \\(P = \\int_S P_y \\, dP_Y(y)\\). Each \\(P_y\\) is the conditional law of the "full experiment" given \\(Y = y\\). This is precisely the regular conditional distribution of \\(\\mathrm{id}_\\Omega\\) given \\(\\sigma(Y)\\), evaluated at \\(Y(\\omega) = y\\).</p>
    </div>
</div>

<h3>Example: Product Measures and Fubini</h3>

<div class="theorem">
<strong>Example 13.8.</strong>
Let \\(X = \\mathbb{R}^2\\), \\(\\pi(x_1, x_2) = x_1\\), and \\(\\mu\\) a probability measure on \\(\\mathbb{R}^2\\) with marginal \\(\\nu\\) on \\(\\mathbb{R}\\). The disintegration gives \\(\\mu_y\\) concentrated on \\(\\{y\\} \\times \\mathbb{R}\\), which we may identify with a measure on \\(\\mathbb{R}\\). Then:
\\[
\\int_{\\mathbb{R}^2} f \\, d\\mu = \\int_{\\mathbb{R}} \\left( \\int_{\\mathbb{R}} f(y, x_2) \\, d\\mu_y(x_2) \\right) d\\nu(y).
\\]
When \\(\\mu = \\nu \\otimes \\lambda\\) is a product measure, \\(\\mu_y = \\lambda\\) for \\(\\nu\\)-a.e. \\(y\\), recovering the Fubini theorem.
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz03',
                    title: 'Disintegration Along a Projection',
                    description: 'A joint distribution \\(\\mu\\) on \\(\\mathbb{R}^2\\) is disintegrated along the projection \\(\\pi(x,y)=x\\). The blue curve is the marginal \\(\\nu\\). For each \\(x\\), the vertical green slice shows the fiber measure \\(\\mu_x\\). Drag to move the conditioning value.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 80, originY: 280, scale: 60
                        });
                        let xSlice = 1.0;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // Draw joint density as heatmap
                            const muX = 1.5, muY = 1.5, sx = 0.8, sy = 0.6, rho = 0.4;
                            const jointPdf = (x, y) => {
                                const zx = (x - muX) / sx;
                                const zy = (y - muY) / sy;
                                const q = (zx * zx - 2 * rho * zx * zy + zy * zy) / (1 - rho * rho);
                                return Math.exp(-0.5 * q) / (2 * Math.PI * sx * sy * Math.sqrt(1 - rho * rho));
                            };

                            // Heatmap
                            const res = 3;
                            for (let px = 0; px < 560; px += res) {
                                for (let py = 0; py < 300; py += res) {
                                    const [wx, wy] = viz.fromScreen(px, py);
                                    const val = jointPdf(wx, wy);
                                    const intensity = Math.min(255, Math.floor(val * 800));
                                    if (intensity > 5) {
                                        ctx.fillStyle = 'rgba(0,' + intensity + ',' + Math.floor(intensity * 0.7) + ',0.6)';
                                        ctx.fillRect(px, py, res, res);
                                    }
                                }
                            }

                            // Axes
                            viz.drawAxes();

                            // Marginal on x-axis
                            const marginal = (x) => {
                                let s = 0;
                                for (let y = -1; y < 4; y += 0.02) s += jointPdf(x, y) * 0.02;
                                return s;
                            };
                            viz.drawFunction(marginal, -0.5, 4, viz.colors.blue, 2);

                            // Vertical slice line
                            const [sliceX] = viz.toScreen(xSlice, 0);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sliceX, 0);
                            ctx.lineTo(sliceX, 300);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Conditional (fiber) density at xSlice
                            const condMean = muY + rho * (sy / sx) * (xSlice - muX);
                            const condVar = sy * sy * (1 - rho * rho);
                            const condSd = Math.sqrt(condVar);
                            const condPdf = (y) => Math.exp(-0.5 * ((y - condMean) / condSd) ** 2) / (condSd * Math.sqrt(2 * Math.PI));

                            // Draw fiber density horizontally from the slice line
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            let first = true;
                            for (let y = -0.5; y < 4; y += 0.02) {
                                const [, sy2] = viz.toScreen(0, y);
                                const barLen = condPdf(y) * 80;
                                if (first) { ctx.moveTo(sliceX + barLen, sy2); first = false; }
                                else ctx.lineTo(sliceX + barLen, sy2);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('x = ' + xSlice.toFixed(2), 420, 20);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Fiber: mean=' + condMean.toFixed(2) + ' sd=' + condSd.toFixed(2), 420, 40);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Blue: marginal v', 420, 60);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('mu = integral of mu_x dv(x)', 420, 80);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'x slice', -0.3, 3.5, xSlice, 0.05, v => { xSlice = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\mu\\) be the uniform distribution on the triangle \\(T = \\{(x,y): 0 \\le x \\le 1, \\, 0 \\le y \\le x\\}\\), so \\(d\\mu = 2 \\, dx \\, dy\\) on \\(T\\). Find the disintegration of \\(\\mu\\) along \\(\\pi(x,y) = x\\).',
                    hint: 'Compute the marginal \\(\\nu\\) on \\([0,1]\\) by integrating out \\(y\\), then find the conditional on each fiber.',
                    solution: 'The marginal is \\(\\nu(dx) = \\int_0^x 2 \\, dy \\, dx = 2x \\, dx\\) on \\([0,1]\\). The fiber over \\(x\\) is \\(\\{x\\} \\times [0,x]\\). The conditional density of \\(y\\) given \\(x\\) is \\(f(y|x) = \\frac{2}{2x} = \\frac{1}{x}\\) for \\(0 \\le y \\le x\\). Thus \\(\\mu_x = \\mathrm{Uniform}([0,x])\\) for \\(\\nu\\)-a.e. \\(x \\in (0,1]\\). One verifies: \\(\\mu(A) = \\int_0^1 \\mu_x(A_x) \\cdot 2x \\, dx\\) where \\(A_x = \\{y: (x,y) \\in A\\}\\).'
                },
                {
                    question: 'Prove the uniqueness statement in the disintegration theorem: if \\(\\{\\mu_y\\}\\) and \\(\\{\\mu_y\'\\}\\) are two disintegrations of \\(\\mu\\) along \\(\\pi\\) with respect to \\(\\nu = \\pi_*\\mu\\), then \\(\\mu_y = \\mu_y\'\\) for \\(\\nu\\)-a.e. \\(y\\).',
                    hint: 'Use the reconstruction formula on a countable generating class for \\(\\mathcal{B}_X\\) and conclude equality on the full sigma-algebra.',
                    solution: 'Let \\(\\{A_n\\}\\) be a countable algebra generating \\(\\mathcal{B}_X\\). For each \\(A_n\\), the reconstruction formula gives \\(\\int_B \\mu_y(A_n) \\, d\\nu(y) = \\mu(A_n \\cap \\pi^{-1}(B)) = \\int_B \\mu_y\'(A_n) \\, d\\nu(y)\\) for all \\(B \\in \\mathcal{B}_Y\\). By the uniqueness of Radon-Nikodym derivatives, \\(\\mu_y(A_n) = \\mu_y\'(A_n)\\) for \\(\\nu\\)-a.e. \\(y\\). Taking the countable intersection over all \\(n\\), there is a single \\(\\nu\\)-null set \\(N\\) outside which \\(\\mu_y\\) and \\(\\mu_y\'\\) agree on the generating algebra. Two measures agreeing on a generating \\(\\pi\\)-system agree on the generated sigma-algebra, so \\(\\mu_y = \\mu_y\'\\) for \\(y \\notin N\\).'
                },
                {
                    question: 'Let \\(\\mu = \\frac{1}{2}\\delta_{(0,0)} + \\frac{1}{2}\\mathrm{Uniform}([0,1]^2)\\) and \\(\\pi(x,y) = x\\). Find the disintegration.',
                    hint: 'The marginal \\(\\nu\\) has an atom at \\(x=0\\) and a continuous part. Handle the atom and the continuous part separately.',
                    solution: 'The marginal is \\(\\nu = \\frac{1}{2}\\delta_0 + \\frac{1}{2}\\mathrm{Uniform}([0,1])\\). For \\(x \\in (0,1]\\) (the continuous part), the fiber measure is \\(\\mu_x = \\mathrm{Uniform}([0,1])\\) (restricted to \\(\\{x\\} \\times [0,1]\\)). At \\(x = 0\\), the fiber measure must account for both the atom \\(\\delta_{(0,0)}\\) and the continuous part at \\(x=0\\) (which has Lebesgue measure zero). The atom contributes all mass, so \\(\\mu_0 = \\delta_{(0,0)}\\) (identified with \\(\\delta_0\\) on the \\(y\\)-fiber). One verifies: \\(\\mu(A) = \\frac{1}{2}\\mu_0(A) + \\int_0^1 \\mu_x(A) \\cdot \\frac{1}{2} dx\\).'
                }
            ]
        },

        // ===== SECTION 4 =====
        {
            id: 'ch13-sec04',
            title: 'Conditional Independence Given a Sigma-Algebra',
            content: `
<p class="section-bridge"><em>Having defined conditional distributions rigorously, we can now formalize what it means for random variables to be "independent given the information in a sigma-algebra." This extends the elementary notion of conditional independence to the measure-theoretic setting and is fundamental in filtering, graphical models, and Bayesian statistics.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define conditional independence given a sub-\\(\\sigma\\)-algebra, establish equivalent characterizations, and prove the key properties.</p>

<h2>13.4 Conditional Independence Given a Sigma-Algebra</h2>

<h3>Definition and Equivalent Formulations</h3>

<div class="definition">
<strong>Definition 13.9 (Conditional Independence).</strong>
Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space and \\(\\mathcal{G} \\subseteq \\mathcal{F}\\) a sub-\\(\\sigma\\)-algebra. Sub-\\(\\sigma\\)-algebras \\(\\mathcal{A}, \\mathcal{B} \\subseteq \\mathcal{F}\\) are <em>conditionally independent given \\(\\mathcal{G}\\)</em>, written \\(\\mathcal{A} \\perp\\!\\!\\!\\perp \\mathcal{B} \\mid \\mathcal{G}\\), if for all \\(A \\in \\mathcal{A}\\) and \\(B \\in \\mathcal{B}\\):
\\[
P(A \\cap B \\mid \\mathcal{G}) = P(A \\mid \\mathcal{G}) \\cdot P(B \\mid \\mathcal{G}) \\quad P\\text{-a.s.}
\\]
Random variables \\(X\\) and \\(Y\\) are conditionally independent given \\(\\mathcal{G}\\) if \\(\\sigma(X) \\perp\\!\\!\\!\\perp \\sigma(Y) \\mid \\mathcal{G}\\).
</div>

<div class="theorem">
<strong>Proposition 13.10 (Equivalent Characterizations).</strong>
The following are equivalent:
<ol>
<li>\\(\\mathcal{A} \\perp\\!\\!\\!\\perp \\mathcal{B} \\mid \\mathcal{G}\\).</li>
<li>For every bounded \\(\\mathcal{A}\\)-measurable \\(f\\): \\(E[f \\mid \\sigma(\\mathcal{B}, \\mathcal{G})] = E[f \\mid \\mathcal{G}]\\) a.s.</li>
<li>For every bounded \\(\\mathcal{A}\\)-measurable \\(f\\) and bounded \\(\\mathcal{B}\\)-measurable \\(g\\): \\(E[fg \\mid \\mathcal{G}] = E[f \\mid \\mathcal{G}] \\cdot E[g \\mid \\mathcal{G}]\\) a.s.</li>
<li>If r.c.d.s exist, the regular conditional distribution of \\((X,Y)\\) given \\(\\mathcal{G}\\) is the product of the marginal r.c.d.s: \\(\\mu_\\omega^{X,Y} = \\mu_\\omega^X \\otimes \\mu_\\omega^Y\\) for a.e. \\(\\omega\\).</li>
</ol>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch (1 implies 2)</div>
    <div class="env-body">
        <p>We verify the defining property of conditional expectation. For any \\(C \\in \\sigma(\\mathcal{B}, \\mathcal{G})\\), it suffices to check the identity on the \\(\\pi\\)-system of sets \\(B \\cap G\\) with \\(B \\in \\mathcal{B}\\), \\(G \\in \\mathcal{G}\\). Compute: \\(E[f \\cdot \\mathbf{1}_{B \\cap G}] = E[E[f \\cdot \\mathbf{1}_B \\mid \\mathcal{G}] \\cdot \\mathbf{1}_G]\\). By the conditional independence hypothesis (applied through characterization 3 for indicators), \\(E[f \\cdot \\mathbf{1}_B \\mid \\mathcal{G}] = E[f \\mid \\mathcal{G}] \\cdot P(B \\mid \\mathcal{G})\\). Then \\(E[E[f \\mid \\mathcal{G}] \\cdot P(B \\mid \\mathcal{G}) \\cdot \\mathbf{1}_G] = E[E[f \\mid \\mathcal{G}] \\cdot \\mathbf{1}_{B \\cap G}]\\) after pulling \\(\\mathbf{1}_G\\) into the \\(\\mathcal{G}\\)-tower. This shows \\(E[f \\mid \\sigma(\\mathcal{B}, \\mathcal{G})] = E[f \\mid \\mathcal{G}]\\). \\(\\square\\)</p>
    </div>
</div>

<h3>Properties</h3>

<div class="theorem">
<strong>Proposition 13.11.</strong>
<ol>
<li><strong>(Symmetry)</strong> \\(\\mathcal{A} \\perp\\!\\!\\!\\perp \\mathcal{B} \\mid \\mathcal{G}\\) iff \\(\\mathcal{B} \\perp\\!\\!\\!\\perp \\mathcal{A} \\mid \\mathcal{G}\\).</li>
<li><strong>(Reduction)</strong> If \\(\\mathcal{A}\' \\subseteq \\mathcal{A}\\) and \\(\\mathcal{A} \\perp\\!\\!\\!\\perp \\mathcal{B} \\mid \\mathcal{G}\\), then \\(\\mathcal{A}\' \\perp\\!\\!\\!\\perp \\mathcal{B} \\mid \\mathcal{G}\\).</li>
<li><strong>(Conditional on trivial)</strong> When \\(\\mathcal{G} = \\{\\varnothing, \\Omega\\}\\), conditional independence reduces to (unconditional) independence.</li>
</ol>
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz04',
                    title: 'Conditional Independence: Product Structure of Fibers',
                    description: 'Two variables \\(X\\) and \\(Y\\) are conditionally independent given \\(Z\\) iff, for each value of \\(Z\\), the conditional joint distribution factors as a product. Drag \\(Z\\) to see the conditional joint change; when the correlation (rho) is zero, we have conditional independence.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 160, originY: 200, scale: 70
                        });
                        let zVal = 0;
                        let condRho = 0;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // Draw conditional joint density contours
                            const muX = 0.3 * zVal;
                            const muY = 0.2 * zVal;
                            const sX = 0.8, sY = 0.6;

                            // Draw contour ellipses
                            const levels = [0.5, 1.0, 1.5, 2.0];
                            const colors = [viz.colors.blue + '22', viz.colors.blue + '44', viz.colors.blue + '66', viz.colors.blue + '88'];

                            for (let li = levels.length - 1; li >= 0; li--) {
                                const r = levels[li];
                                ctx.fillStyle = colors[li];
                                ctx.beginPath();
                                // Parametric ellipse with rotation from correlation
                                const angle = 0.5 * Math.atan2(2 * condRho * sX * sY, sX * sX - sY * sY);
                                const steps = 80;
                                for (let i = 0; i <= steps; i++) {
                                    const t = (2 * Math.PI * i) / steps;
                                    const ex = r * sX * Math.cos(t);
                                    const ey = r * sY * Math.sin(t);
                                    const rx = ex * Math.cos(angle) - ey * Math.sin(angle) + muX;
                                    const ry = ex * Math.sin(angle) + ey * Math.cos(angle) + muY;
                                    const [sx2, sy2] = viz.toScreen(rx, ry);
                                    if (i === 0) ctx.moveTo(sx2, sy2);
                                    else ctx.lineTo(sx2, sy2);
                                }
                                ctx.closePath();
                                ctx.fill();
                            }

                            // Axes
                            viz.drawAxes();

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Z = ' + zVal.toFixed(1), 380, 30);
                            ctx.fillText('Cond. corr = ' + condRho.toFixed(2), 380, 52);

                            ctx.fillStyle = condRho === 0 ? viz.colors.green : viz.colors.orange;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText(Math.abs(condRho) < 0.01 ? 'X ind. Y | Z' : 'X NOT ind. Y | Z', 380, 80);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Contours: conditional joint', 380, 110);
                            ctx.fillText('rho=0 => product structure', 380, 125);

                            // Axis labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            const [lx] = viz.toScreen(2.5, 0);
                            ctx.fillText('X', lx, viz.originY + 18);
                            const [, ly] = viz.toScreen(0, 2.2);
                            ctx.fillText('Y', viz.originX - 18, ly);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'Z', -2, 2, zVal, 0.1, v => { zVal = v; draw(); });
                        VizEngine.createSlider(controls, 'cond. rho', -0.9, 0.9, condRho, 0.01, v => { condRho = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X, Y, Z\\) be jointly normal with \\(Z \\sim N(0,1)\\), \\(X = Z + \\varepsilon_1\\), \\(Y = Z + \\varepsilon_2\\), where \\(\\varepsilon_1, \\varepsilon_2 \\sim N(0,1)\\) are independent of each other and of \\(Z\\). Show that \\(X \\perp\\!\\!\\!\\perp Y \\mid Z\\).',
                    hint: 'Given \\(Z\\), \\(X\\) and \\(Y\\) are functions of independent noise terms \\(\\varepsilon_1\\) and \\(\\varepsilon_2\\). Use the factorization of the conditional density.',
                    solution: 'Conditional on \\(Z = z\\), \\(X = z + \\varepsilon_1 \\sim N(z, 1)\\) and \\(Y = z + \\varepsilon_2 \\sim N(z, 1)\\). Since \\(\\varepsilon_1\\) and \\(\\varepsilon_2\\) are independent (and independent of \\(Z\\)), the conditional joint density factors: \\(f_{X,Y|Z}(x,y|z) = f_{X|Z}(x|z) \\cdot f_{Y|Z}(y|z)\\). This factorization holds for all \\(z\\), establishing \\(X \\perp\\!\\!\\!\\perp Y \\mid Z\\). Note that marginally, \\(X\\) and \\(Y\\) are correlated (both depend on \\(Z\\)), so conditional independence does not imply marginal independence.'
                },
                {
                    question: 'Prove that if \\(\\mathcal{A} \\perp\\!\\!\\!\\perp \\mathcal{B} \\mid \\mathcal{G}\\), then for all bounded \\(\\mathcal{A}\\)-measurable \\(f\\) and bounded \\(\\mathcal{B}\\)-measurable \\(g\\), \\(E[fg \\mid \\mathcal{G}] = E[f \\mid \\mathcal{G}] \\cdot E[g \\mid \\mathcal{G}]\\) a.s.',
                    hint: 'Start with \\(f = \\mathbf{1}_A\\), \\(g = \\mathbf{1}_B\\), extend to simple functions by linearity, and use monotone convergence or bounded convergence for the general case.',
                    solution: 'For \\(f = \\mathbf{1}_A\\), \\(g = \\mathbf{1}_B\\): \\(E[\\mathbf{1}_A \\mathbf{1}_B \\mid \\mathcal{G}] = P(A \\cap B \\mid \\mathcal{G}) = P(A \\mid \\mathcal{G}) P(B \\mid \\mathcal{G})\\) by the conditional independence definition. By linearity, the identity extends to non-negative simple functions \\(f = \\sum a_i \\mathbf{1}_{A_i}\\) and \\(g = \\sum b_j \\mathbf{1}_{B_j}\\). For bounded measurable \\(f \\ge 0\\), approximate by simple functions \\(f_n \\uparrow f\\) with \\(f_n\\) \\(\\mathcal{A}\\)-measurable. By the monotone convergence theorem for conditional expectations, \\(E[f_n g \\mid \\mathcal{G}] \\uparrow E[fg \\mid \\mathcal{G}]\\) and \\(E[f_n \\mid \\mathcal{G}] \\uparrow E[f \\mid \\mathcal{G}]\\). The general bounded case follows by writing \\(f = f^+ - f^-\\).'
                },
                {
                    question: 'Give an example showing that \\(X \\perp\\!\\!\\!\\perp Y\\) (marginal independence) does not imply \\(X \\perp\\!\\!\\!\\perp Y \\mid Z\\).',
                    hint: 'Consider a simple example where \\(Z\\) is a function of \\(X\\) and \\(Y\\).',
                    solution: 'Let \\(X, Y\\) be independent Bernoulli(1/2) random variables and \\(Z = X \\oplus Y\\) (XOR, i.e., \\(Z = (X+Y) \\bmod 2\\)). Then \\(X \\perp\\!\\!\\!\\perp Y\\) by construction. However, \\(P(X = 1 \\mid Z = 0) = P(X = 0 \\mid Z = 0) = 1/2\\), but \\(P(X = 1, Y = 1 \\mid Z = 0) = 0 \\ne P(X=1 \\mid Z=0) P(Y=1 \\mid Z=0) = 1/4\\). So \\(X \\not\\perp\\!\\!\\!\\perp Y \\mid Z\\). Conditioning on \\(Z\\) creates dependence between \\(X\\) and \\(Y\\) (this is the "explaining away" phenomenon).'
                }
            ]
        },

        // ===== SECTION 5 =====
        {
            id: 'ch13-sec05',
            title: 'Applications: Bayesian Inference, Sufficient Statistics',
            content: `
<p class="section-bridge"><em>The theory of regular conditional distributions and disintegration is not merely an abstract nicety; it is the rigorous foundation of Bayesian inference, the theory of sufficient statistics, and many constructions in modern probability. This section demonstrates these connections.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Show how disintegration provides the measure-theoretic backbone of Bayes' theorem, and how conditional independence characterizes sufficiency.</p>

<h2>13.5 Applications</h2>

<h3>Bayesian Inference via Disintegration</h3>

<p>Consider a statistical model: a parameter \\(\\theta \\in \\Theta\\) governs the distribution of data \\(X \\in \\mathcal{X}\\). In the Bayesian framework, \\(\\theta\\) is itself random with prior distribution \\(\\pi\\). The joint distribution on \\(\\Theta \\times \\mathcal{X}\\) is:</p>

\\[
\\mu(d\\theta, dx) = P(dx \\mid \\theta) \\, \\pi(d\\theta).
\\]

<p>This is precisely a product of a kernel and a measure, and Bayes' theorem is the disintegration in the opposite direction.</p>

<div class="theorem">
<strong>Theorem 13.12 (Bayes' Theorem via Disintegration).</strong>
Let \\(\\Theta\\) and \\(\\mathcal{X}\\) be Polish spaces, \\(\\pi\\) a prior on \\(\\Theta\\), and \\(P(\\cdot \\mid \\theta)\\) a Markov kernel from \\(\\Theta\\) to \\(\\mathcal{X}\\). Define the joint measure \\(\\mu(d\\theta, dx) = P(dx \\mid \\theta) \\pi(d\\theta)\\) and let \\(m(dx) = \\int_\\Theta P(dx \\mid \\theta) \\pi(d\\theta)\\) be the marginal (predictive) distribution of \\(X\\). Then the disintegration of \\(\\mu\\) along the projection \\((\\theta, x) \\mapsto x\\) yields the posterior:
\\[
\\pi(d\\theta \\mid x) = \\frac{P(dx \\mid \\theta) \\pi(d\\theta)}{m(dx)},
\\]
understood as \\(\\mu = \\int_{\\mathcal{X}} \\pi(\\cdot \\mid x) \\, m(dx)\\). When densities exist, this recovers the familiar formula \\(\\pi(\\theta \\mid x) \\propto L(\\theta; x) \\pi(\\theta)\\).
</div>

<h3>Sufficient Statistics</h3>

<div class="definition">
<strong>Definition 13.13 (Sufficiency, Measure-Theoretic).</strong>
Let \\(X\\) be an observation with distribution \\(P_\\theta\\) for \\(\\theta \\in \\Theta\\). A statistic \\(T = T(X)\\) is <em>sufficient</em> for the family \\(\\{P_\\theta\\}_{\\theta \\in \\Theta}\\) if the regular conditional distribution of \\(X\\) given \\(T\\) does not depend on \\(\\theta\\). That is, there exists a Markov kernel \\(K\\) from \\(\\sigma(T)\\) to \\(\\mathcal{X}\\) such that for every \\(\\theta \\in \\Theta\\):
\\[
P_\\theta(X \\in A \\mid T) = K(T, A) \\quad P_\\theta\\text{-a.s.}
\\]
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Conditional Independence Interpretation)</div>
    <div class="env-body">
        <p>In the Bayesian framework where \\(\\theta\\) is random, sufficiency of \\(T\\) for \\(\\theta\\) is equivalent to: \\(\\theta \\perp\\!\\!\\!\\perp X \\mid T\\). That is, once we know \\(T(X)\\), the full data \\(X\\) provides no additional information about \\(\\theta\\). This elegantly connects sufficiency with the conditional independence machinery developed in Section 13.4.</p>
    </div>
</div>

<div class="theorem">
<strong>Theorem 13.14 (Halmos-Savage).</strong>
Let \\(\\{P_\\theta : \\theta \\in \\Theta\\}\\) be a dominated family (i.e., there exists a \\(\\sigma\\)-finite measure \\(\\mu\\) with \\(P_\\theta \\ll \\mu\\) for all \\(\\theta\\)). A statistic \\(T\\) is sufficient if and only if the Radon-Nikodym derivative \\(dP_\\theta / d\\mu\\) admits a factorization:
\\[
\\frac{dP_\\theta}{d\\mu}(x) = g_\\theta(T(x)) \\cdot h(x),
\\]
where \\(g_\\theta\\) depends on \\(x\\) only through \\(T(x)\\) and \\(h\\) does not depend on \\(\\theta\\). This is the measure-theoretic version of the Fisher-Neyman factorization theorem.
</div>

<h3>Rao-Blackwell Theorem</h3>

<div class="theorem">
<strong>Theorem 13.15 (Rao-Blackwell).</strong>
Let \\(T\\) be sufficient for \\(\\{P_\\theta\\}\\) and let \\(\\delta(X)\\) be an unbiased estimator of \\(g(\\theta)\\) with \\(E_\\theta[\\delta^2] < \\infty\\). Define \\(\\tilde{\\delta}(T) = E[\\delta(X) \\mid T]\\), computed via the regular conditional distribution. Then \\(\\tilde{\\delta}\\) is also unbiased and \\(\\mathrm{Var}_\\theta(\\tilde{\\delta}) \\le \\mathrm{Var}_\\theta(\\delta)\\) for all \\(\\theta\\).
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Unbiasedness: \\(E_\\theta[\\tilde{\\delta}] = E_\\theta[E[\\delta \\mid T]] = E_\\theta[\\delta] = g(\\theta)\\) by the tower property. Variance reduction: by the conditional variance formula, \\(\\mathrm{Var}_\\theta(\\delta) = \\mathrm{Var}_\\theta(E[\\delta \\mid T]) + E_\\theta[\\mathrm{Var}(\\delta \\mid T)] = \\mathrm{Var}_\\theta(\\tilde{\\delta}) + E_\\theta[\\mathrm{Var}(\\delta \\mid T)] \\ge \\mathrm{Var}_\\theta(\\tilde{\\delta})\\). The r.c.d. of \\(X\\) given \\(T\\) is well-defined (\\(\\mathcal{X}\\) is Polish) and does not depend on \\(\\theta\\) (sufficiency), so \\(\\tilde{\\delta}\\) is a function of \\(T\\) alone. \\(\\square\\)</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz05',
                    title: 'Bayesian Updating via Disintegration',
                    description: 'Observe data \\(x\\) from \\(N(\\theta, 1)\\) with prior \\(\\theta \\sim N(0, \\tau^2)\\). The prior (blue), likelihood (red), and posterior (green) are shown. The posterior is the disintegration fiber at \\(x\\). Drag to change the observed data and prior variance.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 80, originY: 300, scale: 60
                        });
                        let xObs = 1.5;
                        let tau2 = 2.0;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Prior: N(0, tau2)
                            const priorSd = Math.sqrt(tau2);
                            const prior = (t) => Math.exp(-0.5 * (t / priorSd) ** 2) / (priorSd * Math.sqrt(2 * Math.PI));

                            // Likelihood: N(xObs, 1) as function of theta
                            const lik = (t) => Math.exp(-0.5 * (t - xObs) ** 2) / Math.sqrt(2 * Math.PI);

                            // Posterior: N(postMean, postVar)
                            const postVar = tau2 / (1 + tau2);
                            const postMean = (tau2 / (1 + tau2)) * xObs;
                            const postSd = Math.sqrt(postVar);
                            const posterior = (t) => Math.exp(-0.5 * ((t - postMean) / postSd) ** 2) / (postSd * Math.sqrt(2 * Math.PI));

                            // Draw
                            viz.drawFunction(prior, -5, 5, viz.colors.blue, 2);
                            viz.drawFunction(lik, -5, 5, viz.colors.red, 2);
                            viz.drawFunction(posterior, -5, 5, viz.colors.green, 2.5);

                            // Observed x marker
                            const [sxObs] = viz.toScreen(xObs, 0);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(sxObs, 0);
                            ctx.lineTo(sxObs, 300);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Legend
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Prior: N(0, ' + tau2.toFixed(1) + ')', 380, 25);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('Likelihood: N(x, 1)', 380, 45);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Posterior: N(' + postMean.toFixed(2) + ', ' + postVar.toFixed(2) + ')', 380, 65);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('x = ' + xObs.toFixed(2), 380, 90);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Posterior = fiber of disintegration', 380, 115);
                            ctx.fillText('along x-projection', 380, 130);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'x observed', -3, 4, xObs, 0.05, v => { xObs = v; draw(); });
                        VizEngine.createSlider(controls, 'prior var', 0.2, 5, tau2, 0.1, v => { tau2 = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} \\text{Exp}(\\theta)\\) with prior \\(\\theta \\sim \\text{Gamma}(\\alpha, \\beta)\\). Using disintegration, derive the posterior distribution of \\(\\theta\\) given \\((X_1, \\ldots, X_n)\\).',
                    hint: 'Write the joint density, identify the marginal of the data, and read off the posterior. The Gamma-Exponential conjugacy should yield a Gamma posterior.',
                    solution: 'The joint density is \\(f(x, \\theta) = \\prod_{i=1}^n \\theta e^{-\\theta x_i} \\cdot \\frac{\\beta^\\alpha}{\\Gamma(\\alpha)} \\theta^{\\alpha-1} e^{-\\beta \\theta} = \\frac{\\beta^\\alpha}{\\Gamma(\\alpha)} \\theta^{n+\\alpha-1} e^{-\\theta(\\sum x_i + \\beta)}\\). By disintegration along the projection to data space, the posterior is proportional (as a function of \\(\\theta\\)) to \\(\\theta^{(n+\\alpha)-1} e^{-(\\sum x_i + \\beta)\\theta}\\), which is the kernel of \\(\\text{Gamma}(n + \\alpha, \\sum x_i + \\beta)\\). Thus \\(\\theta \\mid X_1, \\ldots, X_n \\sim \\text{Gamma}(n + \\alpha, \\sum x_i + \\beta)\\).'
                },
                {
                    question: 'Let \\(X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} N(\\theta, \\sigma^2)\\) with \\(\\sigma^2\\) known. Prove that \\(T = \\bar{X} = \\frac{1}{n}\\sum X_i\\) is sufficient for \\(\\theta\\) using the measure-theoretic factorization criterion (Theorem 13.14).',
                    hint: 'Write \\(dP_\\theta / d\\mu\\) where \\(\\mu\\) is Lebesgue measure on \\(\\mathbb{R}^n\\), and factor the exponential.',
                    solution: 'The density is \\(f_\\theta(x) = (2\\pi\\sigma^2)^{-n/2} \\exp\\left(-\\frac{1}{2\\sigma^2}\\sum (x_i - \\theta)^2\\right)\\). Expand: \\(\\sum(x_i - \\theta)^2 = \\sum x_i^2 - 2\\theta \\sum x_i + n\\theta^2 = \\sum x_i^2 - 2n\\theta \\bar{x} + n\\theta^2\\). So \\(f_\\theta(x) = \\underbrace{\\exp\\left(-\\frac{n}{2\\sigma^2}(\\bar{x}^2 - 2\\theta\\bar{x} + \\theta^2)\\right) (2\\pi\\sigma^2)^{-n/2}}_{g_\\theta(\\bar{x})} \\cdot \\underbrace{\\exp\\left(-\\frac{1}{2\\sigma^2}(\\sum x_i^2 - n\\bar{x}^2)\\right)}_{h(x)}\\). This gives the required factorization \\(f_\\theta(x) = g_\\theta(T(x)) \\cdot h(x)\\), proving sufficiency of \\(T = \\bar{X}\\).'
                },
                {
                    question: 'State and prove the Rao-Blackwell improvement for the following: \\(X_1, X_2 \\overset{\\text{iid}}{\\sim} \\text{Bernoulli}(p)\\), \\(\\delta(X_1, X_2) = X_1\\) estimates \\(p\\), and \\(T = X_1 + X_2\\) is sufficient. Find \\(\\tilde{\\delta} = E[X_1 \\mid T]\\) and verify the variance reduction.',
                    hint: 'Compute \\(E[X_1 \\mid X_1 + X_2 = t]\\) for \\(t = 0, 1, 2\\). Use symmetry.',
                    solution: 'By symmetry of \\(X_1\\) and \\(X_2\\), \\(E[X_1 \\mid T = t] = E[X_2 \\mid T = t]\\), and \\(E[X_1 \\mid T] + E[X_2 \\mid T] = E[T \\mid T] = T\\). So \\(\\tilde{\\delta} = E[X_1 \\mid T] = T/2 = (X_1 + X_2)/2 = \\bar{X}\\). Verification: \\(\\mathrm{Var}(X_1) = p(1-p)\\), while \\(\\mathrm{Var}(\\bar{X}) = p(1-p)/2\\). Indeed \\(p(1-p)/2 \\le p(1-p)\\), confirming the Rao-Blackwell variance reduction. The improvement is strict whenever \\(0 < p < 1\\).'
                }
            ]
        }
    ]
});
