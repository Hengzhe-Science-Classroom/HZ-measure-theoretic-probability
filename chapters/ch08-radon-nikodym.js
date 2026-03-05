window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Absolute Continuity & the Radon-Nikodym Theorem',
    subtitle: 'Derivatives of Measures and the Geometry of Domination',
    sections: [

    // ─────────────────────────────────────────────────────────────
    // SECTION 1: Absolute Continuity of Measures
    // ─────────────────────────────────────────────────────────────
    {
      id: 'ch08-sec01',
      title: 'Absolute Continuity of Measures',
      content: `
<div class="env-block motivation"><div class="env-title">Motivation</div><div class="env-body"><p>
In Chapter 7 we studied signed measures and the Hahn-Jordan decomposition, which revealed how a signed measure splits into positive and negative parts. A natural follow-up question arises: given two (positive) measures on the same measurable space, when can one be "recovered" from the other? The notion of absolute continuity captures the idea that one measure is completely subordinate to another in terms of which sets are negligible. This relationship turns out to be the key hypothesis of the Radon-Nikodym theorem and underpins the entire theory of densities and conditional expectations.
</p></div></div>

<h2>Definition and First Examples</h2>
<p class="section-roadmap"><em>In this section we define absolute continuity of one measure with respect to another and build intuition through concrete examples.</em></p>

<div class="env-block definition"><div class="env-title">Definition 8.1 (Absolute Continuity)</div><div class="env-body"><p>
Let \\((\\Omega, \\mathcal{F})\\) be a measurable space and let \\(\\mu, \\nu\\) be measures on \\(\\mathcal{F}\\). We say that \\(\\nu\\) is <strong>absolutely continuous</strong> with respect to \\(\\mu\\), written \\(\\nu \\ll \\mu\\), if for every \\(A \\in \\mathcal{F}\\),
</p>
<p style="text-align:center;">\\(\\mu(A) = 0 \\implies \\nu(A) = 0.\\)</p>
<p>Equivalently, every \\(\\mu\\)-null set is also \\(\\nu\\)-null.</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 8.2</div><div class="env-body"><p>
Let \\(\\mu\\) be Lebesgue measure on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) and define \\(\\nu(A) = \\int_A f \\, d\\mu\\) where \\(f \\geq 0\\) is measurable. If \\(\\mu(A) = 0\\), then \\(\\int_A f \\, d\\mu = 0\\), so \\(\\nu \\ll \\mu\\). In fact, the Radon-Nikodym theorem tells us this is the <em>only</em> way absolute continuity arises for \\(\\sigma\\)-finite measures.
</p></div></div>

<div class="env-block example"><div class="env-title">Example 8.3 (Non-example)</div><div class="env-body"><p>
Let \\(\\mu\\) be Lebesgue measure on \\([0,1]\\) and let \\(\\nu = \\delta_0\\) be the Dirac mass at 0. Then \\(\\mu(\\{0\\}) = 0\\) but \\(\\nu(\\{0\\}) = 1\\), so \\(\\nu \\not\\ll \\mu\\). However, \\(\\mu \\ll \\nu\\) also fails since \\(\\nu((0,1]) = 0\\) but \\(\\mu((0,1]) = 1\\). Thus neither dominates the other.
</p></div></div>

<h2>The Epsilon-Delta Characterization</h2>

<div class="env-block theorem"><div class="env-title">Theorem 8.4 (Epsilon-Delta Criterion)</div><div class="env-body"><p>
Let \\(\\mu\\) be a measure and \\(\\nu\\) a <em>finite</em> measure on \\((\\Omega, \\mathcal{F})\\). Then \\(\\nu \\ll \\mu\\) if and only if for every \\(\\varepsilon > 0\\), there exists \\(\\delta > 0\\) such that
</p>
<p style="text-align:center;">\\(\\mu(A) < \\delta \\implies \\nu(A) < \\varepsilon\\)</p>
<p>for all \\(A \\in \\mathcal{F}\\).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body"><p>
<strong>(\\(\\Leftarrow\\))</strong> If \\(\\mu(A) = 0 < \\delta\\) for every \\(\\delta > 0\\), then \\(\\nu(A) < \\varepsilon\\) for every \\(\\varepsilon > 0\\), so \\(\\nu(A) = 0\\). This gives \\(\\nu \\ll \\mu\\).
</p><p>
<strong>(\\(\\Rightarrow\\))</strong> Suppose the epsilon-delta condition fails. Then there exists \\(\\varepsilon_0 > 0\\) and sets \\(A_n \\in \\mathcal{F}\\) with \\(\\mu(A_n) < 2^{-n}\\) but \\(\\nu(A_n) \\geq \\varepsilon_0\\). Let \\(B_k = \\bigcup_{n \\geq k} A_n\\). Then \\(\\mu(B_k) \\leq \\sum_{n \\geq k} 2^{-n} = 2^{1-k} \\to 0\\). Setting \\(B = \\bigcap_k B_k\\), we get \\(\\mu(B) = 0\\) by continuity from above. But \\(\\nu(B_k) \\geq \\nu(A_k) \\geq \\varepsilon_0\\) for each \\(k\\), and since \\(\\nu\\) is finite, \\(\\nu(B) = \\lim_k \\nu(B_k) \\geq \\varepsilon_0 > 0\\). This contradicts \\(\\nu \\ll \\mu\\). \\(\\square\\)
</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 8.5</div><div class="env-body"><p>
The finiteness of \\(\\nu\\) is essential. Consider \\(\\nu = \\mu =\\) Lebesgue measure on \\([0,\\infty)\\). Certainly \\(\\nu \\ll \\mu\\), but the epsilon-delta condition fails: take \\(A_n = [n, n+1)\\) with \\(\\mu(A_n) = 1\\) for all \\(n\\), so no \\(\\delta < 1\\) prevents \\(\\nu(A_n) = 1\\).
</p></div></div>

<h2>Mutual Absolute Continuity and Equivalence</h2>

<div class="env-block definition"><div class="env-title">Definition 8.6 (Equivalence of Measures)</div><div class="env-body"><p>
Two measures \\(\\mu\\) and \\(\\nu\\) are <strong>equivalent</strong>, written \\(\\mu \\sim \\nu\\), if \\(\\mu \\ll \\nu\\) and \\(\\nu \\ll \\mu\\). Equivalently, \\(\\mu\\) and \\(\\nu\\) have exactly the same null sets.
</p></div></div>

<div class="env-block example"><div class="env-title">Example 8.7</div><div class="env-body"><p>
Let \\(f: \\mathbb{R} \\to (0, \\infty)\\) be strictly positive and integrable on every bounded interval. Then \\(\\nu(A) = \\int_A f \\, d\\mu\\) is equivalent to Lebesgue measure \\(\\mu\\): if \\(\\mu(A) = 0\\) then \\(\\nu(A) = 0\\) trivially; conversely, if \\(\\nu(A) = 0\\) and \\(f > 0\\), then the set where \\(f > 0\\) intersected with \\(A\\) has measure zero, forcing \\(\\mu(A) = 0\\).
</p></div></div>
`,
      visualizations: [
        {
          id: 'viz-abs-continuity-null-sets',
          title: 'Absolute Continuity: Null Sets Map to Null Sets',
          description: 'Drag the slider to shrink sets under measure mu. When mu(A) = 0, observe that nu(A) = 0 as well for absolutely continuous nu. Compare with a singular measure where this fails.',
          setup(container) {
            const W = 680, H = 400;
            const viz = new VizEngine(container, { width: W, height: H, scale: 1, originX: 0, originY: 0 });
            const ctx = viz.ctx;

            let muThreshold = 0.5;
            let mode = 'ac'; // 'ac' or 'singular'

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'mu(A) threshold', 0, 1, muThreshold, 0.01, v => { muThreshold = v; draw(); });

            const modeBtn = VizEngine.createButton(controls, 'Mode: Abs. Continuous', () => {
              mode = mode === 'ac' ? 'singular' : 'ac';
              modeBtn.textContent = mode === 'ac' ? 'Mode: Abs. Continuous' : 'Mode: Singular';
              draw();
            });

            function draw() {
              viz.clear();

              const leftX = 40, rightX = W / 2 + 20;
              const topY = 50, barH = 260, barW = 240;

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 15px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Measure mu', leftX + barW / 2, 30);
              ctx.fillText('Measure nu', rightX + barW / 2, 30);

              // Generate set intervals
              const nSets = 8;
              const setH = barH / nSets;

              for (let i = 0; i < nSets; i++) {
                const y = topY + i * setH;
                const muVal = (i + 1) / nSets;
                const nuValAC = muVal * 0.7 + 0.1 * Math.sin(i * 2.1);
                const nuValSingular = i < 3 ? 0 : (i === 3 ? 0.8 : 0.3 * Math.random() + 0.1);

                const isNull = muVal <= muThreshold;
                const nuVal = mode === 'ac' ? (isNull ? 0 : nuValAC) : nuValSingular;

                // mu bar
                ctx.fillStyle = isNull ? viz.colors.red + '55' : viz.colors.blue + '88';
                ctx.fillRect(leftX, y + 2, barW * Math.min(muVal, muThreshold + 0.001), setH - 4);
                ctx.strokeStyle = viz.colors.axis;
                ctx.lineWidth = 1;
                ctx.strokeRect(leftX, y + 2, barW, setH - 4);

                // nu bar
                const nuColor = (isNull && nuVal > 0.001) ? viz.colors.red : viz.colors.teal;
                ctx.fillStyle = nuColor + '88';
                ctx.fillRect(rightX, y + 2, barW * nuVal, setH - 4);
                ctx.strokeStyle = viz.colors.axis;
                ctx.strokeRect(rightX, y + 2, barW, setH - 4);

                // Labels
                ctx.fillStyle = viz.colors.text;
                ctx.font = '11px -apple-system,sans-serif';
                ctx.textAlign = 'left';
                const muDisplay = isNull ? '0' : muVal.toFixed(2);
                const nuDisplay = nuVal.toFixed(2);
                ctx.fillText('A' + (i + 1) + ': ' + muDisplay, leftX + barW + 6, y + setH / 2 + 4);
                ctx.fillText(nuDisplay, rightX + barW + 6, y + setH / 2 + 4);
              }

              // Legend
              ctx.fillStyle = viz.colors.white;
              ctx.font = '13px -apple-system,sans-serif';
              ctx.textAlign = 'center';

              if (mode === 'ac') {
                ctx.fillStyle = viz.colors.teal;
                ctx.fillText('nu << mu: whenever mu(A) = 0, we get nu(A) = 0', W / 2, H - 30);
              } else {
                ctx.fillStyle = viz.colors.red;
                ctx.fillText('nu is singular: nu can charge sets where mu = 0', W / 2, H - 30);
              }

              ctx.fillStyle = viz.colors.text;
              ctx.font = '11px -apple-system,sans-serif';
              ctx.fillText('Sets with mu(A) <= threshold are shown in red (treated as null)', W / 2, H - 10);
            }

            draw();
          }
        },
        {
          id: 'viz-epsilon-delta-criterion',
          title: 'Epsilon-Delta Criterion for Absolute Continuity',
          description: 'For a finite measure nu << mu, observe how choosing epsilon determines a delta such that mu(A) < delta implies nu(A) < epsilon. The density f controls the relationship.',
          setup(container) {
            const W = 680, H = 380;
            const viz = new VizEngine(container, { width: W, height: H, scale: 40, originX: 80, originY: H - 60 });
            const ctx = viz.ctx;

            let epsilon = 0.5;
            let densityPeak = 2.0;

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'epsilon', 0.1, 2, epsilon, 0.05, v => { epsilon = v; draw(); });
            VizEngine.createSlider(controls, 'density peak', 0.5, 5, densityPeak, 0.1, v => { densityPeak = v; draw(); });

            function density(x) {
              return densityPeak * Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) + 0.1;
            }

            function draw() {
              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              // Draw the density
              viz.drawFunction(density, -3, 3, viz.colors.blue, 2.5);

              // Compute delta: find delta such that integral of f over any interval of length < delta gives nu < epsilon
              // For simplicity, delta = epsilon / max(f)
              const maxF = densityPeak / Math.sqrt(2 * Math.PI) + 0.1;
              const delta = epsilon / maxF;

              // Show epsilon band
              const [, syEps] = viz.toScreen(0, epsilon);
              ctx.strokeStyle = viz.colors.orange;
              ctx.lineWidth = 1.5;
              ctx.setLineDash([6, 4]);
              ctx.beginPath();
              ctx.moveTo(80, syEps);
              ctx.lineTo(W - 20, syEps);
              ctx.stroke();
              ctx.setLineDash([]);

              ctx.fillStyle = viz.colors.orange;
              ctx.font = '13px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('epsilon = ' + epsilon.toFixed(2), W - 120, syEps - 8);

              // Show a sample interval of width delta centered at origin
              const halfDelta = delta / 2;
              viz.shadeBetween(density, () => 0, -halfDelta, halfDelta, viz.colors.teal + '44');

              // Delta markers
              const [sxLeft] = viz.toScreen(-halfDelta, 0);
              const [sxRight] = viz.toScreen(halfDelta, 0);
              const [, syAxis] = viz.toScreen(0, 0);

              ctx.strokeStyle = viz.colors.green;
              ctx.lineWidth = 2;
              ctx.setLineDash([4, 3]);
              ctx.beginPath(); ctx.moveTo(sxLeft, 20); ctx.lineTo(sxLeft, syAxis); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(sxRight, 20); ctx.lineTo(sxRight, syAxis); ctx.stroke();
              ctx.setLineDash([]);

              ctx.fillStyle = viz.colors.green;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('delta = ' + delta.toFixed(3), (sxLeft + sxRight) / 2, syAxis + 18);

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('mu(A) < delta => nu(A) = integral_A f dmu < epsilon', W / 2, 18);

              // Axis labels
              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, H - 8);
              ctx.save();
              ctx.translate(14, H / 2);
              ctx.rotate(-Math.PI / 2);
              ctx.fillText('f(x) = dnu/dmu', 0, 0);
              ctx.restore();
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch08-ex01',
          type: 'proof',
          difficulty: 3,
          question: 'Let mu and nu be sigma-finite measures on (Omega, F). Show that nu << mu if and only if for every epsilon > 0, there exists delta > 0 and a set F in F with mu(F) < infinity such that for all A in F, mu(A intersect F) < delta implies nu(A) < epsilon + nu(A intersect F^c). (This extends the epsilon-delta criterion to the sigma-finite case.)',
          hint: 'Write Omega as a countable union of sets of finite mu-measure. Use the finite case on each piece and patch together.',
          solution: 'Decompose Omega = union of F_n with mu(F_n) < infinity. For each n, apply the finite epsilon-delta criterion to the restricted measures on F_n. Given epsilon > 0, choose N large enough that nu(F_N^c) is controlled (using sigma-finiteness of nu as well or the structure). Then apply the finite criterion on F_N to get the required delta.'
        },
        {
          id: 'ch08-ex02',
          type: 'proof',
          difficulty: 2,
          question: 'Let nu << mu and let f be a measurable function with integral_Omega |f| dnu < infinity. Show that integral_Omega |f| dnu = 0 implies f = 0 nu-a.e., and that f = 0 nu-a.e. implies f = 0 mu-a.e. on the set where dnu/dmu > 0.',
          hint: 'Use the definition of absolute continuity and the fact that {|f| > 0} = union of {|f| > 1/n}.',
          solution: 'If integral |f| dnu = 0, then nu({|f| > 1/n}) <= n * integral |f| dnu = 0 for each n. Since {|f| > 0} = union of {|f| > 1/n}, we get nu({|f| > 0}) = 0, so f = 0 nu-a.e. For the second part, on the set S where dnu/dmu > 0, if nu({f != 0} intersect S) = 0, then since dnu/dmu > 0 on S, we need mu({f != 0} intersect S) = 0 (otherwise nu would be positive there).'
        },
        {
          id: 'ch08-ex03',
          type: 'calculation',
          difficulty: 2,
          question: 'Let mu be Lebesgue measure on [0,1] and nu(A) = integral_A 2x dx. Verify that nu << mu. For epsilon = 0.01, find an explicit delta satisfying the epsilon-delta criterion.',
          hint: 'The density f(x) = 2x is bounded above by 2 on [0,1].',
          solution: 'Since f(x) = 2x is non-negative and integrable, nu(A) = integral_A f dmu = 0 whenever mu(A) = 0. For the epsilon-delta criterion: nu(A) = integral_A 2x dx <= 2 * mu(A). So if mu(A) < delta = epsilon/2 = 0.005, then nu(A) < 2 * 0.005 = 0.01 = epsilon. Any delta <= 0.005 works.'
        }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // SECTION 2: The Radon-Nikodym Theorem: Statement and Proof
    // ─────────────────────────────────────────────────────────────
    {
      id: 'ch08-sec02',
      title: 'The Radon-Nikodym Theorem: Statement and Proof',
      content: `
<div class="env-block motivation"><div class="env-title">Motivation</div><div class="env-body"><p>
The Radon-Nikodym theorem provides a fundamental converse to the observation that densities create absolutely continuous measures. It asserts that under sigma-finiteness, absolute continuity is equivalent to the existence of a density. This result is one of the cornerstones of modern analysis, probability theory, and mathematical statistics.
</p></div></div>

<h2>Statement of the Theorem</h2>

<div class="env-block theorem"><div class="env-title">Theorem 8.8 (Radon-Nikodym)</div><div class="env-body"><p>
Let \\(\\mu\\) and \\(\\nu\\) be \\(\\sigma\\)-finite measures on \\((\\Omega, \\mathcal{F})\\) with \\(\\nu \\ll \\mu\\). Then there exists a measurable function \\(f: \\Omega \\to [0, \\infty)\\) such that
</p>
<p style="text-align:center;">\\(\\nu(A) = \\int_A f \\, d\\mu \\quad \\text{for all } A \\in \\mathcal{F}.\\)</p>
<p>
Moreover, \\(f\\) is unique \\(\\mu\\)-a.e.: if \\(g\\) also satisfies the above, then \\(f = g\\) \\(\\mu\\)-a.e. The function \\(f\\) is called the <strong>Radon-Nikodym derivative</strong> of \\(\\nu\\) with respect to \\(\\mu\\), denoted \\(\\frac{d\\nu}{d\\mu}\\).
</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 8.9</div><div class="env-body"><p>
The sigma-finiteness hypothesis is essential. Consider counting measure \\(\\mu\\) on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) and Lebesgue measure \\(\\lambda\\). Then \\(\\lambda \\ll \\mu\\) (since \\(\\mu(A) = 0\\) only when \\(A = \\emptyset\\)), but there is no density \\(f\\) with \\(\\lambda(A) = \\int_A f \\, d\\mu = \\sum_{x \\in A} f(x)\\) for all Borel \\(A\\).
</p></div></div>

<h2>Proof of the Radon-Nikodym Theorem (von Neumann's Approach)</h2>

<p>We present von Neumann's elegant proof using Hilbert space techniques, which proceeds in stages.</p>

<div class="env-block proof"><div class="env-title">Proof (Finite Case)</div><div class="env-body"><p>
<strong>Step 1: Reduction to the finite case.</strong> First assume \\(\\mu\\) and \\(\\nu\\) are finite. The sigma-finite case follows by decomposing \\(\\Omega\\) into countably many pieces of finite measure and patching.
</p><p>
<strong>Step 2: A Hilbert space argument.</strong> Let \\(\\rho = \\mu + \\nu\\) and consider \\(L^2(\\Omega, \\mathcal{F}, \\rho)\\). The linear functional
</p>
<p style="text-align:center;">\\(\\Lambda(g) = \\int_\\Omega g \\, d\\nu\\)</p>
<p>
is bounded on \\(L^2(\\rho)\\) since \\(|\\Lambda(g)| \\leq \\int |g| \\, d\\nu \\leq \\int |g| \\, d\\rho \\leq \\|g\\|_{L^2(\\rho)} \\cdot \\rho(\\Omega)^{1/2}\\) by Cauchy-Schwarz.
</p><p>
<strong>Step 3: Riesz representation.</strong> By the Riesz representation theorem for Hilbert spaces, there exists \\(h \\in L^2(\\rho)\\) with
</p>
<p style="text-align:center;">\\(\\int_\\Omega g \\, d\\nu = \\int_\\Omega g h \\, d\\rho \\quad \\text{for all } g \\in L^2(\\rho).\\)</p>
<p>
<strong>Step 4: The function h satisfies 0 <= h < 1 rho-a.e.</strong> Taking \\(g = \\mathbf{1}_A\\) for \\(A \\in \\mathcal{F}\\), we get \\(\\nu(A) = \\int_A h \\, d\\rho\\). Since \\(\\nu(A) \\geq 0\\), taking \\(A = \\{h < 0\\}\\) forces \\(\\rho(\\{h < 0\\}) = 0\\), so \\(h \\geq 0\\) \\(\\rho\\)-a.e. Similarly, \\(\\nu(A) \\leq \\rho(A)\\) gives \\(\\int_A (1-h) \\, d\\rho \\geq 0\\) for all \\(A\\), so \\(h \\leq 1\\) \\(\\rho\\)-a.e. On the set \\(\\{h = 1\\}\\), we have \\(\\nu = \\rho\\), hence \\(\\mu = 0\\), so \\(\\mu(\\{h=1\\}) = 0\\) and by absolute continuity \\(\\nu(\\{h=1\\}) = 0\\). So \\(0 \\leq h < 1\\) \\(\\rho\\)-a.e. on the support of \\(\\nu\\).
</p><p>
<strong>Step 5: Extracting the density.</strong> From \\(\\nu(A) = \\int_A h \\, d\\rho = \\int_A h \\, d\\mu + \\int_A h \\, d\\nu\\), we get
</p>
<p style="text-align:center;">\\(\\int_A (1-h) \\, d\\nu = \\int_A h \\, d\\mu.\\)</p>
<p>
Setting \\(f = h/(1-h)\\) on \\(\\{h < 1\\}\\) (and 0 elsewhere), we use the monotone convergence theorem with simple function approximations to conclude \\(\\nu(A) = \\int_A f \\, d\\mu\\) for all \\(A \\in \\mathcal{F}\\).
</p><p>
<strong>Uniqueness:</strong> If \\(\\int_A f \\, d\\mu = \\int_A g \\, d\\mu\\) for all \\(A\\), take \\(A = \\{f > g\\}\\) to get \\(\\int_{\\{f>g\\}} (f-g) \\, d\\mu = 0\\), forcing \\(f \\leq g\\) \\(\\mu\\)-a.e. By symmetry, \\(f = g\\) \\(\\mu\\)-a.e. \\(\\square\\)
</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 8.10</div><div class="env-body"><p>
There are several other proofs: (1) the classical proof via a maximization argument (Halmos), which constructs \\(f\\) as the supremum of a certain family of functions; (2) the martingale proof, which obtains \\(f\\) as the limit of conditional expectations over refining partitions. Each proof illuminates different aspects of the result.
</p></div></div>

<h2>Extension to Signed Measures</h2>

<div class="env-block corollary"><div class="env-title">Corollary 8.11 (Radon-Nikodym for Signed Measures)</div><div class="env-body"><p>
Let \\(\\mu\\) be a \\(\\sigma\\)-finite measure and \\(\\nu\\) a \\(\\sigma\\)-finite signed measure with \\(\\nu \\ll \\mu\\). Then there exists a measurable function \\(f\\) (possibly taking negative values) such that \\(\\nu(A) = \\int_A f \\, d\\mu\\) for all \\(A\\). The function \\(f\\) is \\(\\mu\\)-integrable and unique \\(\\mu\\)-a.e.
</p></div></div>

<div class="env-block proof"><div class="env-title">Proof Sketch</div><div class="env-body"><p>
Write \\(\\nu = \\nu^+ - \\nu^-\\) (Hahn-Jordan decomposition). Since \\(\\nu \\ll \\mu\\), both \\(\\nu^+ \\ll \\mu\\) and \\(\\nu^- \\ll \\mu\\). Apply the Radon-Nikodym theorem to each positive part to get \\(f^+, f^-\\), and set \\(f = f^+ - f^-\\). \\(\\square\\)
</p></div></div>
`,
      visualizations: [
        {
          id: 'viz-radon-nikodym-density',
          title: 'Radon-Nikodym Derivative as Local Density',
          description: 'Visualize nu(A) = integral_A f dmu. Drag the interval endpoints to see how the Radon-Nikodym derivative f = dnu/dmu serves as the local density converting mu-measure to nu-measure.',
          setup(container) {
            const W = 680, H = 400;
            const viz = new VizEngine(container, { width: W, height: H, scale: 50, originX: 60, originY: H - 70 });
            const ctx = viz.ctx;

            let a = 0.5, b = 2.5;
            let densityType = 0;

            const densities = [
              { name: 'Gaussian', fn: x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * 2.5 },
              { name: 'Exponential', fn: x => x >= 0 ? 1.5 * Math.exp(-1.5 * x) : 0 },
              { name: 'Step', fn: x => (x >= 0 && x < 1) ? 0.5 : ((x >= 1 && x < 2) ? 2.0 : ((x >= 2 && x < 3) ? 1.0 : 0.2)) }
            ];

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'a', -2, 3, a, 0.1, v => { a = v; draw(); });
            VizEngine.createSlider(controls, 'b', -1, 5, b, 0.1, v => { b = v; draw(); });

            const cycleBtn = VizEngine.createButton(controls, 'Density: Gaussian', () => {
              densityType = (densityType + 1) % densities.length;
              cycleBtn.textContent = 'Density: ' + densities[densityType].name;
              draw();
            });

            function draw() {
              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              const f = densities[densityType].fn;
              const lo = Math.min(a, b);
              const hi = Math.max(a, b);

              // Shade the integral region
              viz.shadeBetween(f, () => 0, lo, hi, viz.colors.teal + '55');

              // Draw the density function
              viz.drawFunction(f, -3, 5.5, viz.colors.blue, 2.5);

              // Numerical integration
              const steps = 200;
              const dx = (hi - lo) / steps;
              let integral = 0;
              for (let i = 0; i < steps; i++) {
                const x = lo + (i + 0.5) * dx;
                integral += f(x) * dx;
              }

              // Interval markers
              const [sxA, syA] = viz.toScreen(lo, 0);
              const [sxB] = viz.toScreen(hi, 0);
              ctx.strokeStyle = viz.colors.orange;
              ctx.lineWidth = 2;
              ctx.setLineDash([5, 3]);
              ctx.beginPath(); ctx.moveTo(sxA, 20); ctx.lineTo(sxA, syA); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(sxB, 20); ctx.lineTo(sxB, syA); ctx.stroke();
              ctx.setLineDash([]);

              // Labels
              ctx.fillStyle = viz.colors.orange;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('a=' + lo.toFixed(1), sxA, syA + 16);
              ctx.fillText('b=' + hi.toFixed(1), sxB, syA + 16);

              // Display integral value
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('nu([a,b]) = integral f dmu = ' + integral.toFixed(4), 80, 28);
              ctx.fillText('mu([a,b]) = b - a = ' + (hi - lo).toFixed(2), 80, 48);

              if ((hi - lo) > 0.001) {
                const avgDensity = integral / (hi - lo);
                ctx.fillStyle = viz.colors.teal;
                ctx.fillText('Average density = nu/mu = ' + avgDensity.toFixed(4), 80, 68);
              }

              // Axis labels
              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, H - 10);
              ctx.save();
              ctx.translate(14, H / 2);
              ctx.rotate(-Math.PI / 2);
              ctx.fillText('f(x) = dnu/dmu', 0, 0);
              ctx.restore();
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch08-ex04',
          type: 'proof',
          difficulty: 4,
          question: 'Complete the sigma-finite extension of the Radon-Nikodym theorem. Suppose Omega = union of E_n with mu(E_n) < infinity and nu(E_n) < infinity. Apply the finite case to each (E_n, F|_{E_n}, mu|_{E_n}, nu|_{E_n}) and show how to construct a globally valid density f.',
          hint: 'Define f = f_n on E_n \\ (E_1 union ... union E_{n-1}). Check consistency by uniqueness on overlaps.',
          solution: 'WLOG take E_n disjoint (replace E_n by E_n \\ (E_1 union ... union E_{n-1})). Apply the finite Radon-Nikodym theorem on each E_n to get f_n with nu(A intersect E_n) = integral_{A intersect E_n} f_n dmu. Define f = sum_n f_n * 1_{E_n}. Then for any A in F, nu(A) = sum_n nu(A intersect E_n) = sum_n integral_{A intersect E_n} f_n dmu = integral_A f dmu by the monotone convergence theorem. Uniqueness follows since f is unique mu-a.e. on each E_n.'
        },
        {
          id: 'ch08-ex05',
          type: 'proof',
          difficulty: 3,
          question: 'Show the uniqueness of the Radon-Nikodym derivative in detail. If f and g both satisfy nu(A) = integral_A f dmu = integral_A g dmu for all A in F, prove that f = g mu-a.e.',
          hint: 'Consider the set {f > g + 1/n} and use the hypothesis with this particular A.',
          solution: 'For each n >= 1, let A_n = {f - g > 1/n}. Then 0 = integral_{A_n} (f - g) dmu >= (1/n) mu(A_n), so mu(A_n) = 0. Hence mu({f > g}) = mu(union_n A_n) <= sum_n mu(A_n) = 0. By symmetry, mu({g > f}) = 0. Therefore f = g mu-a.e.'
        },
        {
          id: 'ch08-ex06',
          type: 'proof',
          difficulty: 3,
          question: 'Give an example showing that the sigma-finiteness hypothesis in the Radon-Nikodym theorem cannot be dropped. Specifically, let Omega = [0,1], F = Borel sets, mu = counting measure, nu = Lebesgue measure. Show nu << mu but no Radon-Nikodym derivative exists.',
          hint: 'If f existed, what would f({x}) have to be for each singleton? What does that imply for nu([0,1])?',
          solution: 'mu(A) = 0 iff A = emptyset, so nu << mu trivially. If f exists with nu(A) = integral_A f dmu = sum_{x in A} f(x), then nu({x}) = f(x) for each x. But nu({x}) = 0, so f(x) = 0 for all x. Then nu([0,1]) = sum_{x in [0,1]} f(x) = 0, contradicting nu([0,1]) = 1. Hence no density exists. The issue is that mu is not sigma-finite.'
        },
        {
          id: 'ch08-ex07',
          type: 'proof',
          difficulty: 4,
          question: 'Prove the Radon-Nikodym theorem using Halmos\'s maximization approach: define S = {f >= 0 measurable : integral_A f dmu <= nu(A) for all A in F}. Show that f_0 = sup of integrals over Omega is achieved and that the remainder nu - f_0 * mu must be the zero measure.',
          hint: 'The key step is to show that S is closed under pointwise suprema of countable families (take pairwise maxima), and that if nu - f_0 * mu is nonzero, you can find a set where it dominates a small multiple of mu, contradicting maximality.',
          solution: 'Given f, g in S, max(f,g) is also in S since integral_A max(f,g) dmu = integral_{A intersect {f>=g}} f dmu + integral_{A intersect {f<g}} g dmu <= nu(A intersect {f>=g}) + nu(A intersect {f<g}) = nu(A). Choose a sequence f_n in S with integrals approaching the supremum; replace f_n by max(f_1,...,f_n) to get an increasing sequence. By MCT, f_0 = lim f_n achieves the supremum and is in S. If nu_0 = nu - f_0 * mu != 0, then nu_0 is a nonzero measure (since nu_0(A) >= 0 for all A by definition of S). Apply the Hahn decomposition to nu_0 - epsilon * mu for small epsilon to find a positive set P with mu(P) > 0 and nu_0(A intersect P) >= epsilon * mu(A intersect P). Then f_0 + epsilon * 1_P is in S with a strictly larger integral, contradicting maximality.'
        }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // SECTION 3: The Radon-Nikodym Derivative and Its Properties
    // ─────────────────────────────────────────────────────────────
    {
      id: 'ch08-sec03',
      title: 'The Radon-Nikodym Derivative and Its Properties',
      content: `
<div class="env-block motivation"><div class="env-title">Motivation</div><div class="env-body"><p>
The Radon-Nikodym derivative \\(\\frac{d\\nu}{d\\mu}\\) behaves much like a classical derivative. It satisfies a chain rule, an inverse rule, and transforms integrals via a change-of-measure formula. These algebraic properties make it a powerful computational tool in probability and statistics.
</p></div></div>

<h2>Basic Properties</h2>

<div class="env-block theorem"><div class="env-title">Theorem 8.12 (Change of Variable / Layer Cake)</div><div class="env-body"><p>
Let \\(\\nu \\ll \\mu\\) with \\(f = \\frac{d\\nu}{d\\mu}\\). If \\(g\\) is a measurable function (either non-negative or \\(\\nu\\)-integrable), then
</p>
<p style="text-align:center;">\\(\\int_\\Omega g \\, d\\nu = \\int_\\Omega g \\cdot f \\, d\\mu.\\)</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body"><p>
For \\(g = \\mathbf{1}_A\\), both sides equal \\(\\nu(A) = \\int_A f \\, d\\mu\\). By linearity, it extends to simple functions. For non-negative measurable \\(g\\), approximate by an increasing sequence of simple functions and apply the monotone convergence theorem on both sides. The integrable case follows by writing \\(g = g^+ - g^-\\). \\(\\square\\)
</p></div></div>

<h2>Chain Rule and Inverse</h2>

<div class="env-block theorem"><div class="env-title">Theorem 8.13 (Chain Rule for Radon-Nikodym Derivatives)</div><div class="env-body"><p>
Let \\(\\lambda, \\mu, \\nu\\) be \\(\\sigma\\)-finite measures with \\(\\nu \\ll \\mu \\ll \\lambda\\). Then \\(\\nu \\ll \\lambda\\) and
</p>
<p style="text-align:center;">\\(\\dfrac{d\\nu}{d\\lambda} = \\dfrac{d\\nu}{d\\mu} \\cdot \\dfrac{d\\mu}{d\\lambda} \\quad \\lambda\\text{-a.e.}\\)</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body"><p>
Let \\(f = \\frac{d\\nu}{d\\mu}\\) and \\(g = \\frac{d\\mu}{d\\lambda}\\). For any \\(A \\in \\mathcal{F}\\):
</p>
<p style="text-align:center;">\\(\\nu(A) = \\int_A f \\, d\\mu = \\int_A f \\cdot g \\, d\\lambda\\)</p>
<p>
where we applied Theorem 8.12 with the pair \\((\\mu, \\lambda)\\). Since \\(fg\\) serves as the density of \\(\\nu\\) with respect to \\(\\lambda\\), uniqueness gives \\(\\frac{d\\nu}{d\\lambda} = fg\\) \\(\\lambda\\)-a.e. \\(\\square\\)
</p></div></div>

<div class="env-block corollary"><div class="env-title">Corollary 8.14 (Inverse Rule)</div><div class="env-body"><p>
If \\(\\mu \\sim \\nu\\) (mutual absolute continuity), then
</p>
<p style="text-align:center;">\\(\\dfrac{d\\mu}{d\\nu} = \\left(\\dfrac{d\\nu}{d\\mu}\\right)^{-1} \\quad \\mu\\text{-a.e.}\\)</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body"><p>
By the chain rule, \\(1 = \\frac{d\\mu}{d\\mu} = \\frac{d\\mu}{d\\nu} \\cdot \\frac{d\\nu}{d\\mu}\\) \\(\\mu\\)-a.e. Since \\(\\frac{d\\nu}{d\\mu} > 0\\) \\(\\mu\\)-a.e. (otherwise \\(\\nu\\) would have a null set that \\(\\mu\\) does not), we can divide. \\(\\square\\)
</p></div></div>

<h2>Linearity and Lattice Properties</h2>

<div class="env-block proposition"><div class="env-title">Proposition 8.15</div><div class="env-body"><p>
Let \\(\\nu_1, \\nu_2 \\ll \\mu\\) and \\(\\alpha, \\beta \\geq 0\\). Then \\(\\alpha\\nu_1 + \\beta\\nu_2 \\ll \\mu\\) and
</p>
<p style="text-align:center;">\\(\\dfrac{d(\\alpha\\nu_1 + \\beta\\nu_2)}{d\\mu} = \\alpha \\dfrac{d\\nu_1}{d\\mu} + \\beta \\dfrac{d\\nu_2}{d\\mu} \\quad \\mu\\text{-a.e.}\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 8.16 (Gaussian Change of Measure)</div><div class="env-body"><p>
Let \\(\\mu = N(0,1)\\) and \\(\\nu = N(\\theta, 1)\\) be Gaussian measures on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\). Both are absolutely continuous with respect to Lebesgue measure \\(\\lambda\\), with densities \\(\\phi(x)\\) and \\(\\phi(x - \\theta)\\). By the chain rule:
</p>
<p style="text-align:center;">\\(\\dfrac{d\\nu}{d\\mu}(x) = \\dfrac{d\\nu/d\\lambda}{d\\mu/d\\lambda}(x) = \\dfrac{\\phi(x-\\theta)}{\\phi(x)} = \\exp\\!\\left(\\theta x - \\dfrac{\\theta^2}{2}\\right).\\)</p>
<p>This is the likelihood ratio, fundamental to hypothesis testing and exponential families.</p>
</div></div>
`,
      visualizations: [
        {
          id: 'viz-chain-rule',
          title: 'Chain Rule for Radon-Nikodym Derivatives',
          description: 'Visualize the chain rule: dnu/dlambda = (dnu/dmu)(dmu/dlambda). Adjust the intermediate density dmu/dlambda and see how the composition produces dnu/dlambda.',
          setup(container) {
            const W = 680, H = 420;
            const viz = new VizEngine(container, { width: W, height: H, scale: 55, originX: 60, originY: H - 60 });
            const ctx = viz.ctx;

            let shift = 1.0;

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'theta (shift)', -2, 3, shift, 0.1, v => { shift = v; draw(); });

            function phi(x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); }
            function phiShifted(x) { return Math.exp(-(x - shift) * (x - shift) / 2) / Math.sqrt(2 * Math.PI); }
            function likelihood(x) {
              const p = phi(x);
              if (p < 1e-12) return 0;
              return phiShifted(x) / p;
            }

            function draw() {
              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              // dmu/dlambda = phi
              viz.drawFunction(phi, -4, 5, viz.colors.blue, 2, 300);
              // dnu/dlambda = phi shifted
              viz.drawFunction(phiShifted, -4, 5, viz.colors.teal, 2, 300);
              // dnu/dmu = likelihood ratio
              viz.drawFunction(likelihood, -4, 5, viz.colors.orange, 2.5, 300);

              // Legend
              const legX = W - 200, legY = 30;
              ctx.font = '12px -apple-system,sans-serif';

              ctx.fillStyle = viz.colors.blue;
              ctx.fillRect(legX, legY, 16, 3);
              ctx.textAlign = 'left';
              ctx.fillText('dmu/dlambda = phi(x)', legX + 22, legY + 5);

              ctx.fillStyle = viz.colors.teal;
              ctx.fillRect(legX, legY + 20, 16, 3);
              ctx.fillText('dnu/dlambda = phi(x - theta)', legX + 22, legY + 25);

              ctx.fillStyle = viz.colors.orange;
              ctx.fillRect(legX, legY + 40, 16, 3);
              ctx.fillText('dnu/dmu = exp(theta*x - theta^2/2)', legX + 22, legY + 45);

              // Info
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('Chain rule: (dnu/dlambda) = (dnu/dmu) * (dmu/dlambda)', 70, 20);

              // Axis labels
              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, H - 8);
            }

            draw();
          }
        },
        {
          id: 'viz-rn-derivative-properties',
          title: 'Linearity and Inverse of Radon-Nikodym Derivatives',
          description: 'See how combining measures via alpha*nu_1 + beta*nu_2 combines their densities linearly, and how the inverse rule dmu/dnu = 1/(dnu/dmu) works when measures are equivalent.',
          setup(container) {
            const W = 680, H = 380;
            const viz = new VizEngine(container, { width: W, height: H, scale: 50, originX: 60, originY: H - 60 });
            const ctx = viz.ctx;

            let alpha = 0.6, beta = 0.4;
            let showInverse = false;

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'alpha', 0, 2, alpha, 0.1, v => { alpha = v; draw(); });
            VizEngine.createSlider(controls, 'beta', 0, 2, beta, 0.1, v => { beta = v; draw(); });

            const invBtn = VizEngine.createButton(controls, 'Show: Linear Combo', () => {
              showInverse = !showInverse;
              invBtn.textContent = showInverse ? 'Show: Inverse Rule' : 'Show: Linear Combo';
              draw();
            });

            function f1(x) { return Math.exp(-x * x) * 1.5; }
            function f2(x) { return 0.5 + 0.3 * Math.cos(x * 2); }

            function draw() {
              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              if (!showInverse) {
                // Linear combination
                viz.drawFunction(f1, -3.5, 3.5, viz.colors.blue, 2);
                viz.drawFunction(f2, -3.5, 3.5, viz.colors.teal, 2);
                viz.drawFunction(x => alpha * f1(x) + beta * f2(x), -3.5, 3.5, viz.colors.orange, 2.5);

                const legX = W - 220, legY = 26;
                ctx.font = '12px -apple-system,sans-serif';
                ctx.fillStyle = viz.colors.blue;
                ctx.textAlign = 'left';
                ctx.fillText('f1 = dnu1/dmu', legX, legY);
                ctx.fillStyle = viz.colors.teal;
                ctx.fillText('f2 = dnu2/dmu', legX, legY + 18);
                ctx.fillStyle = viz.colors.orange;
                ctx.fillText('alpha*f1 + beta*f2 = d(alpha*nu1+beta*nu2)/dmu', legX, legY + 36);
              } else {
                // Inverse rule
                const fwd = x => Math.exp(-x * x) * 1.5 + 0.3;
                const inv = x => {
                  const val = fwd(x);
                  return val > 0.01 ? 1 / val : 0;
                };
                viz.drawFunction(fwd, -3.5, 3.5, viz.colors.blue, 2.5);
                viz.drawFunction(inv, -3.5, 3.5, viz.colors.orange, 2.5);

                // Check product = 1
                viz.drawFunction(x => {
                  const val = fwd(x);
                  return val > 0.01 ? fwd(x) * inv(x) : 0;
                }, -3.5, 3.5, viz.colors.green, 1.5);

                const legX = W - 200, legY = 26;
                ctx.font = '12px -apple-system,sans-serif';
                ctx.fillStyle = viz.colors.blue;
                ctx.textAlign = 'left';
                ctx.fillText('dnu/dmu = f', legX, legY);
                ctx.fillStyle = viz.colors.orange;
                ctx.fillText('dmu/dnu = 1/f', legX, legY + 18);
                ctx.fillStyle = viz.colors.green;
                ctx.fillText('f * (1/f) = 1', legX, legY + 36);
              }

              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, H - 8);
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch08-ex08',
          type: 'proof',
          difficulty: 3,
          question: 'Prove the change-of-variable formula (Theorem 8.12) in detail. Start from indicator functions and extend via the standard machine (linearity, monotone convergence).',
          hint: 'The four-step approach: indicators, simple functions (by linearity), non-negative measurable (MCT), integrable (decompose into positive and negative parts).',
          solution: 'Step 1: For g = 1_A, integral g dnu = nu(A) = integral_A f dmu = integral 1_A * f dmu. Step 2: For simple g = sum c_i 1_{A_i}, use linearity of the integral on both sides. Step 3: For non-negative measurable g, choose simple s_n increasing to g. Then integral s_n dnu = integral s_n * f dmu by Step 2, and both sides converge by MCT. Step 4: For integrable g, write g = g+ - g- and apply Step 3 to each part; integrability of g*f with respect to mu follows from integral |g|*f dmu = integral |g| dnu < infinity.'
        },
        {
          id: 'ch08-ex09',
          type: 'calculation',
          difficulty: 3,
          question: 'Let P = N(0,1) and Q = N(mu_0, sigma^2) on R. Compute dQ/dP explicitly. Verify that E_P[dQ/dP] = 1 and compute E_P[(dQ/dP)^2] (the chi-squared divergence plus 1).',
          hint: 'Both are absolutely continuous w.r.t. Lebesgue measure. Use the ratio of densities and complete the square.',
          solution: 'dQ/dP(x) = (1/sigma) * exp(-(x-mu_0)^2/(2*sigma^2) + x^2/2). For sigma = 1: dQ/dP(x) = exp(mu_0*x - mu_0^2/2). Then E_P[dQ/dP] = integral exp(mu_0*x - mu_0^2/2) * phi(x) dx = exp(-mu_0^2/2) * exp(mu_0^2/2) = 1 (MGF of N(0,1)). E_P[(dQ/dP)^2] = integral exp(2*mu_0*x - mu_0^2) * phi(x) dx = exp(-mu_0^2) * exp(2*mu_0^2) = exp(mu_0^2). So chi^2(Q||P) = exp(mu_0^2) - 1.'
        },
        {
          id: 'ch08-ex10',
          type: 'proof',
          difficulty: 3,
          question: 'Let mu, nu, lambda be sigma-finite with nu << mu << lambda. Prove the chain rule dnu/dlambda = (dnu/dmu)(dmu/dlambda) lambda-a.e. directly using the uniqueness of the Radon-Nikodym derivative.',
          hint: 'Show both sides integrate to the same value over every measurable set A, then invoke uniqueness.',
          solution: 'Let f = dnu/dmu and g = dmu/dlambda. For any A in F: nu(A) = integral_A f dmu (by definition) = integral_A f * g dlambda (by the change-of-variable formula applied to (mu, lambda)). So h = f*g satisfies nu(A) = integral_A h dlambda for all A. By uniqueness of the Radon-Nikodym derivative, dnu/dlambda = f*g = (dnu/dmu)(dmu/dlambda) lambda-a.e.'
        }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // SECTION 4: Lebesgue Decomposition Theorem
    // ─────────────────────────────────────────────────────────────
    {
      id: 'ch08-sec04',
      title: 'Lebesgue Decomposition Theorem',
      content: `
<div class="env-block motivation"><div class="env-title">Motivation</div><div class="env-body"><p>
Not every measure is absolutely continuous with respect to another. The Lebesgue decomposition theorem provides a canonical way to split any measure into two parts: one that is absolutely continuous and one that is singular with respect to a given reference measure. This decomposition clarifies the structure of measures and generalizes the classical decomposition of distribution functions into continuous and jump parts.
</p></div></div>

<h2>Mutual Singularity</h2>

<div class="env-block definition"><div class="env-title">Definition 8.17 (Mutually Singular Measures)</div><div class="env-body"><p>
Let \\(\\mu\\) and \\(\\nu\\) be measures on \\((\\Omega, \\mathcal{F})\\). We say \\(\\mu\\) and \\(\\nu\\) are <strong>mutually singular</strong>, written \\(\\mu \\perp \\nu\\), if there exist disjoint sets \\(A, B \\in \\mathcal{F}\\) with \\(\\Omega = A \\cup B\\), \\(\\mu(B) = 0\\), and \\(\\nu(A) = 0\\).
</p><p>In other words, \\(\\mu\\) and \\(\\nu\\) "live on" disjoint parts of the space.</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 8.18</div><div class="env-body"><p>
Let \\(\\mu =\\) Lebesgue measure on \\([0,1]\\) and \\(\\nu = \\delta_{1/2}\\). Then \\(\\mu \\perp \\nu\\): take \\(A = [0,1] \\setminus \\{1/2\\}\\) and \\(B = \\{1/2\\}\\). We have \\(\\mu(B) = 0\\) and \\(\\nu(A) = 0\\).
</p></div></div>

<div class="env-block example"><div class="env-title">Example 8.19 (Cantor Measure)</div><div class="env-body"><p>
The Cantor measure \\(\\nu_C\\) is supported on the Cantor set \\(C\\), which has Lebesgue measure zero. Thus \\(\\nu_C \\perp \\lambda\\). Yet \\(\\nu_C\\) is continuous (it has no atoms). This shows that singularity does not require point masses; a measure can be continuous and still singular.
</p></div></div>

<h2>Statement and Proof</h2>

<div class="env-block theorem"><div class="env-title">Theorem 8.20 (Lebesgue Decomposition)</div><div class="env-body"><p>
Let \\(\\mu\\) and \\(\\nu\\) be \\(\\sigma\\)-finite measures on \\((\\Omega, \\mathcal{F})\\). Then there exist unique measures \\(\\nu_{ac}\\) and \\(\\nu_s\\) on \\(\\mathcal{F}\\) such that
</p>
<p style="text-align:center;">\\(\\nu = \\nu_{ac} + \\nu_s, \\quad \\nu_{ac} \\ll \\mu, \\quad \\nu_s \\perp \\mu.\\)</p>
<p>Moreover, \\(\\nu_{ac}(A) = \\int_A f \\, d\\mu\\) where \\(f = \\frac{d\\nu_{ac}}{d\\mu}\\) is the Radon-Nikodym derivative.</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body"><p>
<strong>Existence.</strong> Let \\(\\rho = \\mu + \\nu\\). Since \\(\\nu \\ll \\rho\\), the Radon-Nikodym theorem gives \\(h = \\frac{d\\nu}{d\\rho}\\) with \\(0 \\leq h \\leq 1\\) \\(\\rho\\)-a.e. Define
</p>
<p style="text-align:center;">\\(S = \\{h > 0\\}, \\quad S^c = \\{h = 0\\}.\\)</p>
<p>
Set \\(\\nu_{ac}(A) = \\nu(A \\cap S)\\) and \\(\\nu_s(A) = \\nu(A \\cap S^c)\\). Then \\(\\nu = \\nu_{ac} + \\nu_s\\).
</p><p>
<em>\\(\\nu_s \\perp \\mu\\):</em> We have \\(\\nu_s(S) = \\nu(S \\cap S^c) = 0\\). For \\(\\mu(S^c)\\): since \\(h = 0\\) on \\(S^c\\), \\(\\nu(S^c) = \\int_{S^c} h \\, d\\rho = 0\\), so \\(\\mu(S^c) \\leq \\rho(S^c) = \\mu(S^c) + \\nu(S^c) = \\mu(S^c)\\). Actually, for any \\(A \\subseteq S^c\\), \\(\\nu(A) = \\int_A h \\, d\\rho = 0\\), so \\(\\mu(A) + 0 = \\rho(A)\\) and we need a different argument. More carefully: on \\(S^c\\), \\(\\nu(A) = 0\\) for any \\(A \\subseteq S^c\\), so \\(\\nu_s\\) lives on \\(S^c\\) while \\(\\mu\\) might still charge \\(S^c\\). We fix this: since \\(\\nu(A \\cap S^c) = 0\\) for all \\(A\\), \\(\\nu_s(A) = \\nu(A \\cap S^c) = 0\\) unless we refine.
</p><p>
Let us instead proceed directly. Since \\(\\nu \\leq \\rho\\) and \\(h = d\\nu/d\\rho\\), define \\(\\nu_{ac}(A) = \\int_A h \\cdot \\mathbf{1}_S \\, d\\rho\\) restricted to where \\(h > 0\\). On \\(S = \\{h > 0\\}\\), if \\(\\mu(A) = 0\\), then \\(\\rho(A) = \\nu(A) = \\int_A h \\, d\\rho\\). For \\(A \\subseteq S\\) with \\(\\mu(A) = 0\\): \\(\\rho(A) = \\mu(A) + \\nu(A) = \\nu(A)\\), and \\(\\nu(A) = \\int_A h \\, d\\rho \\leq \\rho(A) = \\nu(A)\\), forcing \\(h = 1\\) \\(\\rho\\)-a.e. on such sets. Using the function \\(f = h/(1-h)\\) on \\(\\{0 < h < 1\\}\\) as in the Radon-Nikodym proof, we obtain \\(\\nu_{ac}(A) = \\int_A f \\, d\\mu\\), giving \\(\\nu_{ac} \\ll \\mu\\). The remainder \\(\\nu_s = \\nu - \\nu_{ac}\\) concentrates on \\(\\{h = 1\\} \\cup S^c\\), where \\(\\mu\\) vanishes, so \\(\\nu_s \\perp \\mu\\).
</p><p>
<strong>Uniqueness.</strong> If \\(\\nu = \\nu_{ac}' + \\nu_s'\\) is another decomposition, then \\(\\nu_{ac} - \\nu_{ac}' = \\nu_s' - \\nu_s\\). The left side is absolutely continuous w.r.t. \\(\\mu\\), and the right side is singular to \\(\\mu\\). A measure that is both absolutely continuous and singular must be zero (it vanishes on a set of full \\(\\mu\\)-measure and is supported on a \\(\\mu\\)-null set). \\(\\square\\)
</p>
</div></div>

<h2>Examples of Lebesgue Decomposition</h2>

<div class="env-block example"><div class="env-title">Example 8.21</div><div class="env-body"><p>
Let \\(\\nu\\) be a probability measure on \\(\\mathbb{R}\\) with CDF \\(F(x) = 0.5(1-e^{-x})\\mathbf{1}_{x \\geq 0} + 0.5\\mathbf{1}_{x \\geq 0} \\cdot \\delta_0((-\\infty,x])\\). Decomposing:
</p>
<ul>
<li>\\(\\nu_{ac}(dx) = 0.5 e^{-x} \\mathbf{1}_{x > 0} \\, dx\\) (absolutely continuous part with density \\(0.5e^{-x}\\))</li>
<li>\\(\\nu_s = 0.5 \\delta_0\\) (singular part, a point mass at 0)</li>
</ul>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 8.22</div><div class="env-body"><p>
For distribution functions on \\(\\mathbb{R}\\), the Lebesgue decomposition refines further into three parts: absolutely continuous, discrete (sum of point masses), and singular continuous (like the Cantor function). The singular continuous part has no density and no atoms.
</p></div></div>
`,
      visualizations: [
        {
          id: 'viz-lebesgue-decomposition',
          title: 'Lebesgue Decomposition: nu = nu_ac + nu_s',
          description: 'Visualize how a measure decomposes into an absolutely continuous part (with density) and a singular part (point masses or Cantor-like). Adjust the weight between the two components.',
          setup(container) {
            const W = 680, H = 420;
            const viz = new VizEngine(container, { width: W, height: H, scale: 60, originX: 60, originY: H - 70 });
            const ctx = viz.ctx;

            let acWeight = 0.6;
            let nAtoms = 3;

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'AC weight', 0, 1, acWeight, 0.05, v => { acWeight = v; draw(); });
            VizEngine.createSlider(controls, 'Number of atoms', 1, 6, nAtoms, 1, v => { nAtoms = Math.round(v); draw(); });

            const atomPositions = [-1.5, 0, 1, 2, 3, -0.5];
            const atomWeights = [0.3, 0.4, 0.2, 0.05, 0.03, 0.02];

            function acDensity(x) {
              return acWeight * Math.exp(-(x - 0.5) * (x - 0.5) / 1.5) / Math.sqrt(1.5 * Math.PI);
            }

            function draw() {
              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              const singWeight = 1 - acWeight;

              // Draw AC part: shaded area under density
              viz.shadeBetween(acDensity, () => 0, -4, 5, viz.colors.blue + '33');
              viz.drawFunction(acDensity, -4, 5, viz.colors.blue, 2.5);

              // Draw singular part: vertical bars at atom positions
              let totalAtomW = 0;
              for (let i = 0; i < nAtoms; i++) totalAtomW += atomWeights[i];

              for (let i = 0; i < nAtoms; i++) {
                const xPos = atomPositions[i];
                const w = singWeight * atomWeights[i] / totalAtomW;
                const [sx, sy0] = viz.toScreen(xPos, 0);
                const [, syW] = viz.toScreen(0, w * 3);

                // Draw spike
                ctx.strokeStyle = viz.colors.orange;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(sx, sy0);
                ctx.lineTo(sx, syW);
                ctx.stroke();

                // Draw circle at top
                ctx.fillStyle = viz.colors.orange;
                ctx.beginPath();
                ctx.arc(sx, syW, 5, 0, Math.PI * 2);
                ctx.fill();

                // Label
                ctx.fillStyle = viz.colors.orange;
                ctx.font = '10px -apple-system,sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText((w).toFixed(2), sx, syW - 10);
              }

              // Legend
              const legX = W - 230, legY = 20;
              ctx.font = '13px -apple-system,sans-serif';

              ctx.fillStyle = viz.colors.blue;
              ctx.textAlign = 'left';
              ctx.fillText('nu_ac (density, weight = ' + acWeight.toFixed(2) + ')', legX, legY);

              ctx.fillStyle = viz.colors.orange;
              ctx.fillText('nu_s (point masses, weight = ' + singWeight.toFixed(2) + ')', legX, legY + 20);

              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.fillText('nu = nu_ac + nu_s', legX, legY + 42);

              // Axis labels
              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, H - 10);
            }

            draw();
          }
        },
        {
          id: 'viz-singular-continuous',
          title: 'Singular Continuous Measures: The Cantor Function',
          description: 'The Cantor function (devil\'s staircase) defines a measure that is singular continuous: no density and no atoms, yet its CDF increases from 0 to 1.',
          setup(container) {
            const W = 680, H = 380;
            const viz = new VizEngine(container, { width: W, height: H, scale: 1, originX: 0, originY: 0 });
            const ctx = viz.ctx;

            let depth = 7;

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'Iteration depth', 1, 10, depth, 1, v => { depth = Math.round(v); draw(); });

            function cantor(x, n) {
              // Compute Cantor function iteratively
              let lo = 0, hi = 1, result = 0, step = 0.5;
              for (let i = 0; i < n; i++) {
                const third = (hi - lo) / 3;
                if (x < lo + third) {
                  hi = lo + third;
                } else if (x > hi - third) {
                  result += step;
                  lo = hi - third;
                } else {
                  return result + step;
                }
                step /= 2;
              }
              return result + step * (x - lo) / (hi - lo);
            }

            function draw() {
              viz.clear();

              const padL = 60, padR = 30, padT = 40, padB = 50;
              const plotW = W - padL - padR;
              const plotH = H - padT - padB;

              function sx(x) { return padL + x * plotW; }
              function sy(y) { return padT + (1 - y) * plotH; }

              // Grid
              ctx.strokeStyle = viz.colors.grid;
              ctx.lineWidth = 0.5;
              for (let i = 0; i <= 10; i++) {
                const x = i / 10;
                ctx.beginPath(); ctx.moveTo(sx(x), padT); ctx.lineTo(sx(x), padT + plotH); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(padL, sy(x)); ctx.lineTo(padL + plotW, sy(x)); ctx.stroke();
              }

              // Axes
              ctx.strokeStyle = viz.colors.axis;
              ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(padL, padT + plotH); ctx.lineTo(padL + plotW, padT + plotH); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + plotH); ctx.stroke();

              // Labels
              ctx.fillStyle = viz.colors.text;
              ctx.font = '11px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              for (let i = 0; i <= 10; i += 2) {
                ctx.fillText((i / 10).toFixed(1), sx(i / 10), padT + plotH + 16);
                ctx.textAlign = 'right';
                ctx.fillText((i / 10).toFixed(1), padL - 6, sy(i / 10) + 4);
                ctx.textAlign = 'center';
              }

              // Draw Cantor function
              ctx.strokeStyle = viz.colors.teal;
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              const steps = 1000;
              for (let i = 0; i <= steps; i++) {
                const x = i / steps;
                const y = cantor(x, depth);
                if (i === 0) ctx.moveTo(sx(x), sy(y));
                else ctx.lineTo(sx(x), sy(y));
              }
              ctx.stroke();

              // Highlight removed intervals (middle thirds)
              function drawRemovedIntervals(lo, hi, level, maxLevel) {
                if (level > maxLevel) return;
                const third = (hi - lo) / 3;
                const midLo = lo + third;
                const midHi = hi - third;
                const y = cantor((midLo + midHi) / 2, depth);

                ctx.fillStyle = viz.colors.red + '15';
                ctx.fillRect(sx(midLo), padT, sx(midHi) - sx(midLo), plotH);

                drawRemovedIntervals(lo, midLo, level + 1, maxLevel);
                drawRemovedIntervals(midHi, hi, level + 1, maxLevel);
              }
              drawRemovedIntervals(0, 1, 1, Math.min(depth, 5));

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Cantor Function (Depth ' + depth + ')', W / 2, 22);

              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.fillText('Derivative = 0 a.e., yet F increases from 0 to 1: singular continuous', W / 2, H - 8);

              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, padT + plotH + 34);
              ctx.save();
              ctx.translate(14, H / 2);
              ctx.rotate(-Math.PI / 2);
              ctx.fillText('F(x)', 0, 0);
              ctx.restore();
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch08-ex11',
          type: 'proof',
          difficulty: 3,
          question: 'Prove the uniqueness of the Lebesgue decomposition. If nu = nu_ac + nu_s = nu_ac\' + nu_s\' are two decompositions, show that nu_ac = nu_ac\' and nu_s = nu_s\'.',
          hint: 'Show that nu_ac - nu_ac\' is both absolutely continuous and singular with respect to mu, hence zero.',
          solution: 'We have nu_ac - nu_ac\' = nu_s\' - nu_s. The left side is a signed measure absolutely continuous w.r.t. mu (since both nu_ac and nu_ac\' are). The right side is singular w.r.t. mu: if nu_s lives on S_1 with mu(S_1^c) = 0 and nu_s\' lives on S_2 with mu(S_2^c) = 0, then nu_s\' - nu_s lives on S_1 union S_2 with mu((S_1 union S_2)^c) = 0, so the signed measure is supported on a mu-null set. A measure that is both absolutely continuous and singular w.r.t. mu must be zero: it is supported on some N with mu(N) = 0, but absolute continuity says its value on any mu-null set is zero. Hence nu_ac = nu_ac\' and nu_s = nu_s\'.'
        },
        {
          id: 'ch08-ex12',
          type: 'calculation',
          difficulty: 2,
          question: 'Find the Lebesgue decomposition of nu = 2*lambda|_{[0,1]} + 3*delta_0 + delta_{1/2} with respect to Lebesgue measure lambda on R, where lambda|_{[0,1]} denotes Lebesgue measure restricted to [0,1].',
          hint: 'Separate the parts that have densities from the point masses.',
          solution: 'nu_ac = 2*lambda|_{[0,1]}, which has density f(x) = 2 * 1_{[0,1]}(x) w.r.t. Lebesgue measure. nu_s = 3*delta_0 + delta_{1/2}, which is singular (supported on the two-point set {0, 1/2} of Lebesgue measure zero).'
        },
        {
          id: 'ch08-ex13',
          type: 'proof',
          difficulty: 4,
          question: 'Show that the Cantor measure nu_C (the measure whose CDF is the Cantor function) is singular continuous: it is singular with respect to Lebesgue measure and has no atoms (nu_C({x}) = 0 for all x).',
          hint: 'For singularity, observe that nu_C is supported on the Cantor set C, which has Lebesgue measure zero. For no atoms, show that the Cantor function is continuous.',
          solution: 'Singularity: The Cantor set C has Lebesgue measure 0 (lambda(C) = 0 since the total length of removed intervals is 1/3 + 2/9 + 4/27 + ... = 1). The Cantor measure satisfies nu_C(C) = 1, so it is supported on a Lebesgue-null set, giving nu_C perp lambda. No atoms: The Cantor function F is continuous (it is the uniform limit of continuous piecewise-linear functions). For any x in R, nu_C({x}) = F(x) - F(x^-) = 0 since F is continuous. Thus nu_C has no point masses, making it singular continuous: singular w.r.t. lambda but with no discrete part.'
        }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // SECTION 5: Applications
    // ─────────────────────────────────────────────────────────────
    {
      id: 'ch08-sec05',
      title: 'Applications: Densities, Likelihood Ratios, Change of Variables',
      content: `
<div class="env-block motivation"><div class="env-title">Motivation</div><div class="env-body"><p>
The Radon-Nikodym theorem is not merely an abstract existence result; it serves as the theoretical engine behind many concrete tools in probability, statistics, and analysis. In this section we explore the most important applications: the existence and interpretation of probability densities, likelihood ratios in hypothesis testing, change-of-measure techniques, and the change-of-variables formula.
</p></div></div>

<h2>Probability Densities</h2>

<div class="env-block theorem"><div class="env-title">Theorem 8.23 (Existence of Densities)</div><div class="env-body"><p>
Let \\(P\\) be a probability measure on \\((\\mathbb{R}^n, \\mathcal{B}(\\mathbb{R}^n))\\). Then \\(P\\) has a density \\(f\\) with respect to Lebesgue measure \\(\\lambda_n\\) (i.e., \\(P(A) = \\int_A f \\, d\\lambda_n\\)) if and only if \\(P \\ll \\lambda_n\\).
</p></div></div>

<div class="env-block remark"><div class="env-title">Remark 8.24</div><div class="env-body"><p>
In probability, we often write "\\(X\\) has density \\(f\\)" as shorthand for "the law of \\(X\\) is absolutely continuous with respect to Lebesgue measure and \\(f = dP_X/d\\lambda\\)." The Radon-Nikodym theorem guarantees that this density is essentially unique.
</p></div></div>

<h2>Likelihood Ratios and Hypothesis Testing</h2>

<div class="env-block definition"><div class="env-title">Definition 8.25 (Likelihood Ratio)</div><div class="env-body"><p>
Let \\(P\\) and \\(Q\\) be probability measures on \\((\\Omega, \\mathcal{F})\\) with \\(Q \\ll P\\). The <strong>likelihood ratio</strong> is the Radon-Nikodym derivative
</p>
<p style="text-align:center;">\\(L(\\omega) = \\dfrac{dQ}{dP}(\\omega).\\)</p>
<p>It measures how much more likely an outcome \\(\\omega\\) is under \\(Q\\) than under \\(P\\).</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Theorem 8.26 (Neyman-Pearson Lemma, Simplified)</div><div class="env-body"><p>
Consider testing \\(H_0: P\\) vs. \\(H_1: Q\\) where \\(Q \\ll P\\). Among all tests with significance level \\(\\alpha\\), the most powerful test rejects \\(H_0\\) when the likelihood ratio \\(L = dQ/dP\\) exceeds a threshold \\(c_{\\alpha}\\).
</p></div></div>

<div class="env-block example"><div class="env-title">Example 8.27</div><div class="env-body"><p>
Testing \\(N(0,1)\\) vs. \\(N(\\theta,1)\\) with \\(\\theta > 0\\): the likelihood ratio is \\(L(x) = \\exp(\\theta x - \\theta^2/2)\\), which is monotone increasing in \\(x\\). So the Neyman-Pearson test reduces to rejecting when \\(x > c\\), recovering the one-sided z-test.
</p></div></div>

<h2>Change of Measure and the Girsanov Framework</h2>

<div class="env-block proposition"><div class="env-title">Proposition 8.28 (Change of Measure for Expectations)</div><div class="env-body"><p>
If \\(Q \\ll P\\) with \\(L = dQ/dP\\), then for any \\(Q\\)-integrable function \\(g\\):
</p>
<p style="text-align:center;">\\(E_Q[g] = E_P[g \\cdot L].\\)</p>
<p>This is simply the change-of-variable formula applied to the pair \\((Q, P)\\).</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 8.29</div><div class="env-body"><p>
In mathematical finance, this identity underlies the concept of risk-neutral pricing. The fundamental theorem of asset pricing asserts the existence of an equivalent martingale measure \\(Q \\sim P\\), and option prices are computed as \\(E_Q[\\text{payoff}] = E_P[\\text{payoff} \\cdot L]\\). The Radon-Nikodym derivative \\(L\\) is the state-price density (or pricing kernel).
</p></div></div>

<h2>Change of Variables Formula</h2>

<div class="env-block theorem"><div class="env-title">Theorem 8.30 (Change of Variables)</div><div class="env-body"><p>
Let \\(T: \\mathbb{R}^n \\to \\mathbb{R}^n\\) be a \\(C^1\\)-diffeomorphism (bijective with continuous derivative and nonzero Jacobian). If \\(\\mu\\) is a measure on \\(\\mathbb{R}^n\\) with density \\(f\\) w.r.t. Lebesgue measure, then the pushforward \\(\\nu = \\mu \\circ T^{-1}\\) has density
</p>
<p style="text-align:center;">\\(g(y) = f(T^{-1}(y)) \\cdot |\\det J_{T^{-1}}(y)|\\)</p>
<p>where \\(J_{T^{-1}}\\) is the Jacobian matrix of \\(T^{-1}\\).</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 8.31 (Polar Coordinates)</div><div class="env-body"><p>
Let \\(T(r,\\theta) = (r\\cos\\theta, r\\sin\\theta)\\). The Jacobian determinant is \\(|\\det J_T| = r\\). For a density \\(f(x,y)\\) in Cartesian coordinates:
</p>
<p style="text-align:center;">\\(\\int_{\\mathbb{R}^2} f(x,y) \\, dx \\, dy = \\int_0^\\infty \\int_0^{2\\pi} f(r\\cos\\theta, r\\sin\\theta) \\, r \\, dr \\, d\\theta.\\)</p>
</div></div>

<h2>Information-Theoretic Applications</h2>

<div class="env-block definition"><div class="env-title">Definition 8.32 (KL Divergence)</div><div class="env-body"><p>
Let \\(Q \\ll P\\) be probability measures. The <strong>Kullback-Leibler divergence</strong> is
</p>
<p style="text-align:center;">\\(D_{KL}(Q \\| P) = \\int \\log \\frac{dQ}{dP} \\, dQ = E_Q\\left[\\log \\frac{dQ}{dP}\\right].\\)</p>
<p>By Jensen's inequality, \\(D_{KL}(Q \\| P) \\geq 0\\) with equality iff \\(Q = P\\).</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 8.33</div><div class="env-body"><p>
The Radon-Nikodym derivative is the bridge between abstract measure theory and concrete information theory. All f-divergences (KL, chi-squared, total variation, Hellinger) are functionals of the likelihood ratio \\(dQ/dP\\).
</p></div></div>
`,
      visualizations: [
        {
          id: 'viz-likelihood-ratio',
          title: 'Likelihood Ratio and Neyman-Pearson Testing',
          description: 'Visualize the likelihood ratio L = dQ/dP for testing N(0,1) vs N(theta,1). The rejection region is where L exceeds a threshold. Adjust theta and the significance level.',
          setup(container) {
            const W = 680, H = 420;
            const viz = new VizEngine(container, { width: W, height: H, scale: 55, originX: 80, originY: H / 2 + 30 });
            const ctx = viz.ctx;

            let theta = 1.0;
            let alphaLevel = 0.05;

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'theta', 0.1, 3, theta, 0.1, v => { theta = v; draw(); });
            VizEngine.createSlider(controls, 'alpha', 0.01, 0.2, alphaLevel, 0.01, v => { alphaLevel = v; draw(); });

            function phi(x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); }

            // Inverse normal CDF approximation (rational approximation)
            function qnorm(p) {
              if (p <= 0) return -Infinity;
              if (p >= 1) return Infinity;
              if (p < 0.5) return -qnorm(1 - p);
              const t = Math.sqrt(-2 * Math.log(1 - p));
              const c0 = 2.515517, c1 = 0.802853, c2 = 0.010328;
              const d1 = 1.432788, d2 = 0.189269, d3 = 0.001308;
              return t - (c0 + c1 * t + c2 * t * t) / (1 + d1 * t + d2 * t * t + d3 * t * t * t);
            }

            function draw() {
              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              // Critical value for rejection
              const criticalX = qnorm(1 - alphaLevel);

              // Draw P = N(0,1)
              viz.drawFunction(phi, -4, 5, viz.colors.blue, 2);

              // Draw Q = N(theta,1)
              const phiQ = x => phi(x - theta);
              viz.drawFunction(phiQ, -4, 5, viz.colors.orange, 2);

              // Shade rejection region under P (Type I error = alpha)
              viz.shadeBetween(phi, () => 0, criticalX, 5, viz.colors.red + '33');

              // Shade power region under Q
              viz.shadeBetween(phiQ, () => 0, criticalX, 5, viz.colors.green + '33');

              // Draw critical value line
              const [sxC, syC] = viz.toScreen(criticalX, 0);
              ctx.strokeStyle = viz.colors.white;
              ctx.lineWidth = 1.5;
              ctx.setLineDash([5, 3]);
              ctx.beginPath();
              ctx.moveTo(sxC, 10);
              ctx.lineTo(sxC, syC);
              ctx.stroke();
              ctx.setLineDash([]);

              ctx.fillStyle = viz.colors.white;
              ctx.font = '11px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('c = ' + criticalX.toFixed(2), sxC, syC + 14);

              // Compute power (approximate)
              let power = 0;
              const dx = 0.01;
              for (let x = criticalX; x < 8; x += dx) {
                power += phiQ(x) * dx;
              }

              // Draw likelihood ratio in upper portion
              const lrScale = 0.15;
              const lr = x => {
                const val = Math.exp(theta * x - theta * theta / 2);
                return Math.min(val * lrScale, 4);
              };
              viz.drawFunction(lr, -4, 5, viz.colors.teal, 2);

              // Legend
              ctx.font = '12px -apple-system,sans-serif';
              const legX = W - 240, legY = 14;

              ctx.fillStyle = viz.colors.blue;
              ctx.textAlign = 'left';
              ctx.fillText('P = N(0,1) [H0]', legX, legY);

              ctx.fillStyle = viz.colors.orange;
              ctx.fillText('Q = N(' + theta.toFixed(1) + ',1) [H1]', legX, legY + 16);

              ctx.fillStyle = viz.colors.teal;
              ctx.fillText('L(x) = dQ/dP (scaled)', legX, legY + 32);

              ctx.fillStyle = viz.colors.red;
              ctx.fillText('alpha = ' + alphaLevel.toFixed(2), legX, legY + 50);

              ctx.fillStyle = viz.colors.green;
              ctx.fillText('Power = ' + power.toFixed(3), legX, legY + 66);

              // Axis labels
              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, H - 8);
            }

            draw();
          }
        },
        {
          id: 'viz-kl-divergence',
          title: 'KL Divergence and the Radon-Nikodym Derivative',
          description: 'Visualize the KL divergence D_KL(Q||P) = E_Q[log(dQ/dP)] as the area under the log-likelihood ratio weighted by Q. Adjust the parameters of Q to see how divergence changes.',
          setup(container) {
            const W = 680, H = 380;
            const viz = new VizEngine(container, { width: W, height: H, scale: 50, originX: 70, originY: H - 60 });
            const ctx = viz.ctx;

            let muQ = 1.0;
            let sigmaQ = 1.0;

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;';
            container.insertBefore(controls, viz.canvas);

            VizEngine.createSlider(controls, 'mu_Q', -2, 3, muQ, 0.1, v => { muQ = v; draw(); });
            VizEngine.createSlider(controls, 'sigma_Q', 0.3, 3, sigmaQ, 0.1, v => { sigmaQ = v; draw(); });

            function phi(x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); }
            function phiQ(x) { return Math.exp(-(x - muQ) * (x - muQ) / (2 * sigmaQ * sigmaQ)) / (sigmaQ * Math.sqrt(2 * Math.PI)); }
            function logLR(x) {
              const p = phi(x);
              const q = phiQ(x);
              if (p < 1e-15 || q < 1e-15) return 0;
              return Math.log(q / p);
            }

            function draw() {
              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              // Densities
              viz.drawFunction(phi, -4, 5, viz.colors.blue, 2);
              viz.drawFunction(phiQ, -4, 5, viz.colors.orange, 2);

              // Log likelihood ratio (scaled for visibility)
              const llrScale = 0.3;
              viz.drawFunction(x => logLR(x) * llrScale, -4, 5, viz.colors.teal, 2);

              // Weighted log LR: q(x) * log(q(x)/p(x)) (integrand of KL)
              const integrand = x => {
                const q = phiQ(x);
                const lr = logLR(x);
                return q * lr;
              };

              viz.shadeBetween(x => Math.max(integrand(x), 0), () => 0, -4, 5, viz.colors.green + '33');
              viz.shadeBetween(() => 0, x => Math.min(integrand(x), 0), -4, 5, viz.colors.red + '22');

              // Compute KL divergence numerically
              let kl = 0;
              const dx = 0.01;
              for (let x = -6; x <= 8; x += dx) {
                const q = phiQ(x);
                if (q > 1e-15) {
                  const p = phi(x);
                  if (p > 1e-15) {
                    kl += q * Math.log(q / p) * dx;
                  }
                }
              }

              // Analytic KL for Gaussians: KL(N(mu,sigma^2) || N(0,1)) = log(1/sigma) + (sigma^2 + mu^2 - 1)/2
              const klAnalytic = Math.log(1 / sigmaQ) + (sigmaQ * sigmaQ + muQ * muQ - 1) / 2;

              // Display
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('D_KL(Q || P) = ' + klAnalytic.toFixed(4) + ' nats', 80, 20);

              // Legend
              const legX = W - 220, legY = 40;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.fillStyle = viz.colors.blue;
              ctx.fillText('P = N(0,1)', legX, legY);
              ctx.fillStyle = viz.colors.orange;
              ctx.fillText('Q = N(' + muQ.toFixed(1) + ', ' + (sigmaQ * sigmaQ).toFixed(2) + ')', legX, legY + 16);
              ctx.fillStyle = viz.colors.teal;
              ctx.fillText('log(dQ/dP) (scaled x' + llrScale + ')', legX, legY + 32);
              ctx.fillStyle = viz.colors.green;
              ctx.fillText('KL integrand (positive)', legX, legY + 48);

              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('x', W / 2, H - 8);
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch08-ex14',
          type: 'calculation',
          difficulty: 3,
          question: 'Let P = Exp(1) and Q = Exp(lambda) on (0, infinity). Compute the likelihood ratio dQ/dP and the KL divergence D_KL(Q||P).',
          hint: 'Both measures are absolutely continuous w.r.t. Lebesgue measure. Use the ratio of densities and integrate.',
          solution: 'P has density p(x) = e^{-x} and Q has density q(x) = lambda * e^{-lambda*x} for x > 0. The likelihood ratio is dQ/dP(x) = q(x)/p(x) = lambda * e^{(1-lambda)x}. KL divergence: D_KL(Q||P) = E_Q[log(dQ/dP)] = E_Q[log(lambda) + (1-lambda)X] = log(lambda) + (1-lambda)/lambda (since E_Q[X] = 1/lambda). So D_KL(Q||P) = log(lambda) + 1/lambda - 1, which is >= 0 with equality iff lambda = 1.'
        },
        {
          id: 'ch08-ex15',
          type: 'proof',
          difficulty: 3,
          question: 'Use the Radon-Nikodym theorem to show that if X is a random variable on (Omega, F, P) and G is a sub-sigma-algebra of F, then there exists a G-measurable random variable Y (unique P-a.s.) such that E[X 1_A] = E[Y 1_A] for all A in G. (This Y is the conditional expectation E[X|G].)',
          hint: 'Define a signed measure nu(A) = E[X 1_A] on (Omega, G) and show nu << P|_G, then apply Radon-Nikodym.',
          solution: 'Define nu(A) = integral_A X dP = E[X 1_A] for A in G. This is a signed measure on (Omega, G) (well-defined since X is integrable). If P(A) = 0, then nu(A) = E[X 1_A] = 0, so nu << P|_G. By the Radon-Nikodym theorem for signed measures, there exists a G-measurable function Y = dnu/d(P|_G) such that nu(A) = integral_A Y dP for all A in G, i.e., E[X 1_A] = E[Y 1_A] for all A in G. Uniqueness follows from uniqueness of the Radon-Nikodym derivative. This Y is precisely E[X|G].'
        },
        {
          id: 'ch08-ex16',
          type: 'proof',
          difficulty: 4,
          question: 'Prove Gibbs\' inequality using the Radon-Nikodym theorem: if P and Q are probability measures with Q << P, then D_KL(Q||P) >= 0, with equality if and only if Q = P.',
          hint: 'Use Jensen\'s inequality with the convex function t -> -log(t) applied to the likelihood ratio dP/dQ under the measure Q.',
          solution: 'Let L = dQ/dP. Then D_KL(Q||P) = E_Q[log L] = -E_Q[log(1/L)] = -E_Q[log(dP/dQ)]. By Jensen\'s inequality applied to the convex function phi(t) = -log(t): -E_Q[log(dP/dQ)] >= -log(E_Q[dP/dQ]). Now E_Q[dP/dQ] = integral (dP/dQ) dQ = integral dP = P(Omega) = 1 (by the change-of-variable formula). So D_KL(Q||P) >= -log(1) = 0. Equality in Jensen requires dP/dQ = constant Q-a.s., and since E_Q[dP/dQ] = 1, that constant must be 1, giving P = Q.'
        },
        {
          id: 'ch08-ex17',
          type: 'calculation',
          difficulty: 3,
          question: 'Let X ~ N(0,1) under P. Define Q by dQ/dP = exp(theta*X - theta^2/2) for theta in R. Show that under Q, X ~ N(theta, 1). (This is an exponential tilting / Esscher transform.)',
          hint: 'Compute E_Q[e^{itX}] using E_P[e^{itX} * dQ/dP] and identify the characteristic function.',
          solution: 'E_Q[e^{itX}] = E_P[e^{itX} * exp(theta*X - theta^2/2)] = exp(-theta^2/2) * E_P[exp((it + theta)X)] = exp(-theta^2/2) * exp((it + theta)^2/2) (using the MGF of N(0,1)). Simplifying: exp(-theta^2/2) * exp(-t^2/2 + it*theta + theta^2/2) = exp(-t^2/2 + it*theta). This is the characteristic function of N(theta, 1). By uniqueness of characteristic functions, X ~ N(theta, 1) under Q.'
        }
      ]
    }
  ]
});
