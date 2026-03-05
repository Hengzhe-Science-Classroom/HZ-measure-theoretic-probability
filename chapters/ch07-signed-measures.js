window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Signed Measures & Hahn-Jordan Decomposition',
    subtitle: 'Extending measure theory beyond non-negativity: decomposing signed measures into positive and negative parts via the Hahn and Jordan theorems.',
    sections: [
        // ===== SECTION 1 =====
        {
            id: 'ch07-sec01',
            title: 'Signed Measures: Definition and Examples',
            content: `

<div class="env-block intuition">
    <div class="env-title">Beyond Non-Negative Measures</div>
    <div class="env-body">
        <p>Until now, measures have always assigned non-negative values to measurable sets. But many natural constructions in analysis produce set functions that take both positive and negative values. For instance, if \\(f\\) is an integrable function that changes sign, the set function \\(\\nu(A) = \\int_A f\\,d\\mu\\) can be positive on some sets and negative on others. To handle such objects systematically, we introduce signed measures.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define signed measures precisely, present the key motivating examples, and establish the basic properties that distinguish signed measures from ordinary (positive) measures.</p>

<h2>7.1 Signed Measures: Definition and Examples</h2>

<h3>The Definition</h3>

<div class="definition">
<strong>Definition 7.1 (Signed Measure).</strong>
Let \\((X, \\mathcal{A})\\) be a measurable space. A <em>signed measure</em> is a function \\(\\nu: \\mathcal{A} \\to [-\\infty, +\\infty]\\) satisfying:
<ol>
<li>\\(\\nu(\\varnothing) = 0\\).</li>
<li>\\(\\nu\\) assumes at most one of the values \\(+\\infty\\) and \\(-\\infty\\).</li>
<li>(Countable additivity) If \\((A_n)_{n \\ge 1}\\) is a sequence of pairwise disjoint sets in \\(\\mathcal{A}\\), then
\\[
\\nu\\!\\left(\\bigcup_{n=1}^{\\infty} A_n\\right) = \\sum_{n=1}^{\\infty} \\nu(A_n),
\\]
where the series on the right converges absolutely when \\(\\nu\\) is finite, and otherwise the sum is well-defined because \\(\\nu\\) omits at least one of \\(\\pm\\infty\\).</li>
</ol>
</div>

<p>The restriction in condition (2) prevents the undefined expression \\(+\\infty + (-\\infty)\\) from appearing in the countable additivity axiom. A signed measure that takes only finite values is called a <em>finite signed measure</em>.</p>

<div class="env-block remark">
    <div class="env-title">Remark (Terminology)</div>
    <div class="env-body">
        <p>A (positive) measure is a special case of a signed measure: one that takes values in \\([0, +\\infty]\\). When we wish to emphasize that a measure is non-negative, we sometimes call it a <em>positive measure</em>.</p>
    </div>
</div>

<h3>Motivating Examples</h3>

<div class="theorem">
<strong>Example 7.2 (Integration against a function).</strong>
Let \\((X, \\mathcal{A}, \\mu)\\) be a measure space and let \\(f: X \\to [-\\infty, +\\infty]\\) be measurable with \\(\\int_X f^+\\,d\\mu < \\infty\\) or \\(\\int_X f^-\\,d\\mu < \\infty\\). Define
\\[
\\nu(A) = \\int_A f\\,d\\mu, \\quad A \\in \\mathcal{A}.
\\]
Then \\(\\nu\\) is a signed measure on \\((X, \\mathcal{A})\\). If \\(f \\in L^1(\\mu)\\), then \\(\\nu\\) is a finite signed measure.
</div>

<p>This is the prototypical example. The function \\(f\\) is sometimes called the <em>density</em> or <em>Radon-Nikodym derivative</em> of \\(\\nu\\) with respect to \\(\\mu\\), a connection we will make precise in Chapter 8.</p>

<div class="theorem">
<strong>Example 7.3 (Difference of measures).</strong>
Let \\(\\mu_1\\) and \\(\\mu_2\\) be two positive measures on \\((X, \\mathcal{A})\\), at least one of which is finite. Then \\(\\nu = \\mu_1 - \\mu_2\\) is a signed measure. Indeed, \\(\\nu(\\varnothing) = 0\\), the countable additivity follows from linearity of convergent series, and the finiteness of at least one measure ensures that \\(\\nu\\) never takes both \\(+\\infty\\) and \\(-\\infty\\).
</div>

<h3>Basic Properties</h3>

<div class="theorem">
<strong>Proposition 7.4 (Properties of signed measures).</strong>
Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{A})\\).
<ol>
<li><strong>Finite additivity:</strong> If \\(A_1, \\ldots, A_n\\) are pairwise disjoint measurable sets, then \\(\\nu(A_1 \\cup \\cdots \\cup A_n) = \\nu(A_1) + \\cdots + \\nu(A_n)\\).</li>
<li><strong>Monotonicity fails:</strong> Unlike positive measures, \\(A \\subseteq B\\) does not imply \\(\\nu(A) \\le \\nu(B)\\).</li>
<li><strong>Continuity from below:</strong> If \\(A_n \\uparrow A\\) (i.e., \\(A_1 \\subseteq A_2 \\subseteq \\cdots\\) and \\(A = \\bigcup A_n\\)), then \\(\\nu(A) = \\lim_{n} \\nu(A_n)\\).</li>
<li><strong>Continuity from above:</strong> If \\(A_n \\downarrow A\\) and \\(\\nu(A_1)\\) is finite, then \\(\\nu(A) = \\lim_{n} \\nu(A_n)\\).</li>
</ol>
</div>

<p><em>Proof sketch.</em> Parts (1), (3), (4) follow from countable additivity by the same telescoping arguments as for positive measures. For (2), consider \\(\\nu(A) = \\int_A f\\,d\\mu\\) where \\(f\\) changes sign: taking \\(A \\subseteq B\\) with \\(f < 0\\) on \\(B \\setminus A\\) gives \\(\\nu(B) < \\nu(A)\\). \\(\\square\\)</p>

<div class="definition">
<strong>Definition 7.5 (Positive, negative, and null sets).</strong>
Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{A})\\). A set \\(A \\in \\mathcal{A}\\) is called:
<ul>
<li><em>positive</em> (for \\(\\nu\\)) if \\(\\nu(B) \\ge 0\\) for every measurable \\(B \\subseteq A\\);</li>
<li><em>negative</em> (for \\(\\nu\\)) if \\(\\nu(B) \\le 0\\) for every measurable \\(B \\subseteq A\\);</li>
<li><em>null</em> (for \\(\\nu\\)) if \\(\\nu(B) = 0\\) for every measurable \\(B \\subseteq A\\).</li>
</ul>
</div>

<p>Note that a positive set is not merely a set with \\(\\nu(A) \\ge 0\\); the condition requires that <em>every measurable subset</em> also has non-negative measure. This stronger requirement is essential for the Hahn decomposition theorem.</p>
`,
            visualizations: [
                {
                    id: 'ch07-viz-signed-measure',
                    title: 'A Signed Measure from a Density Function',
                    description: 'The signed measure \\(\\nu(A) = \\int_A f\\,d\\mu\\). Drag the interval endpoints to see how \\(\\nu\\) is positive where \\(f > 0\\) (blue) and negative where \\(f < 0\\) (red).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 60, originY: 200, scale: 50
                        });
                        let aVal = -2, bVal = 4;
                        const f = (x) => 0.3 * (x - 1) * (x + 2) * (x - 3.5) / 3;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            // grid and axes
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // shade the region under f between a and b
                            const steps = 300;
                            const xMin = Math.min(aVal, bVal);
                            const xMax = Math.max(aVal, bVal);
                            for (let i = 0; i < steps; i++) {
                                const x0 = xMin + (xMax - xMin) * i / steps;
                                const x1 = xMin + (xMax - xMin) * (i + 1) / steps;
                                const y0 = f((x0 + x1) / 2);
                                const [sx0, sy0] = viz.toScreen(x0, y0);
                                const [sx1] = viz.toScreen(x1, 0);
                                const [, syAxis] = viz.toScreen(0, 0);
                                ctx.fillStyle = y0 >= 0 ? viz.colors.blue + '44' : viz.colors.red + '44';
                                ctx.fillRect(sx0, Math.min(sy0, syAxis), sx1 - sx0 + 1, Math.abs(sy0 - syAxis));
                            }

                            // draw f
                            viz.drawFunction(f, -4, 8, viz.colors.white, 2.5);

                            // interval markers
                            const [sxA, syA] = viz.toScreen(aVal, 0);
                            const [sxB, syB] = viz.toScreen(bVal, 0);
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(sxA, syA - 15); ctx.lineTo(sxA, syA + 15); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sxB, syB - 15); ctx.lineTo(sxB, syB + 15); ctx.stroke();
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('a', sxA, syA + 18);
                            ctx.fillText('b', sxB, syB + 18);

                            // compute the integral
                            let posArea = 0, negArea = 0;
                            const dx = (xMax - xMin) / 1000;
                            for (let i = 0; i < 1000; i++) {
                                const x = xMin + (i + 0.5) * dx;
                                const y = f(x);
                                if (y >= 0) posArea += y * dx;
                                else negArea += y * dx;
                            }
                            const total = posArea + negArea;

                            // display
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Interval: [' + aVal.toFixed(1) + ', ' + bVal.toFixed(1) + ']', 360, 20);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Positive part: +' + posArea.toFixed(2), 360, 42);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('Negative part: ' + negArea.toFixed(2), 360, 62);
                            ctx.fillStyle = total >= 0 ? viz.colors.green : viz.colors.orange;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('v([a,b]) = ' + total.toFixed(2), 360, 88);

                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('f(x) = 0.1(x-1)(x+2)(x-3.5)', 60, 20);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'a', -4, 4, aVal, 0.1, v => { aVal = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -2, 7, bVal, 0.1, v => { bVal = v; draw(); });
                        return viz;
                    }
                },
                {
                    id: 'ch07-viz-pos-neg-sets',
                    title: 'Positive, Negative, and Null Sets',
                    description: 'Explore how a signed measure classifies subsets. Green regions are positive sets (every subset has non-negative measure), red regions are negative sets, and the boundary forms null sets.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 340,
                            originX: 280, originY: 170, scale: 1
                        });
                        let splitX = 0.45;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            const W = 560, H = 340;
                            const cx = W / 2, cy = H / 2;
                            const rx = 200, ry = 120;

                            // draw outer ellipse (the whole space X)
                            ctx.save();
                            ctx.beginPath();
                            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
                            ctx.clip();

                            // positive region (left part up to splitX)
                            const splitPx = cx - rx + splitX * 2 * rx;
                            ctx.fillStyle = viz.colors.green + '33';
                            ctx.fillRect(cx - rx, cy - ry, splitPx - (cx - rx), 2 * ry);

                            // negative region (right part)
                            ctx.fillStyle = viz.colors.red + '33';
                            ctx.fillRect(splitPx, cy - ry, cx + rx - splitPx, 2 * ry);

                            // dividing line
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(splitPx, cy - ry - 10); ctx.lineTo(splitPx, cy + ry + 10); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.restore();

                            // redraw ellipse border
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
                            ctx.stroke();

                            // sample subsets in positive region
                            ctx.fillStyle = viz.colors.green + '66';
                            ctx.beginPath();
                            ctx.ellipse(cx - rx * 0.35, cy - ry * 0.15, 35, 25, 0.2, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1;
                            ctx.stroke();

                            // sample subset in negative region
                            ctx.fillStyle = viz.colors.red + '66';
                            ctx.beginPath();
                            ctx.ellipse(cx + rx * 0.35, cy + ry * 0.1, 30, 22, -0.3, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1;
                            ctx.stroke();

                            // labels
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('P (positive set)', cx - rx * 0.4, cy - ry * 0.6);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('N (negative set)', cx + rx * 0.4, cy - ry * 0.6);
                            ctx.fillStyle = viz.colors.yellow; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Boundary', splitPx + 2, cy + ry + 16);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('X = P \\u222A N', cx, cy + ry + 35);

                            ctx.fillStyle = viz.colors.green; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('v(B) >= 0', cx - rx * 0.35, cy + 18);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('v(B) <= 0', cx + rx * 0.35, cy + ry * 0.4 + 10);

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Every measurable B inside P has v(B) >= 0', 20, H - 20);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'Split position', 0.15, 0.85, splitX, 0.01, v => { splitX = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\mu\\) be Lebesgue measure on \\([0,1]\\) and \\(f(x) = 2x - 1\\). Define \\(\\nu(A) = \\int_A f\\,d\\mu\\). Show that \\(\\nu\\) is a finite signed measure and compute \\(\\nu([0,1])\\), \\(\\nu([0, 1/2])\\), and \\(\\nu([1/2, 1])\\).',
                    hint: 'Use direct integration. The integrability of \\(f\\) on \\([0,1]\\) guarantees \\(\\nu\\) is a finite signed measure.',
                    solution: 'Since \\(f \\in L^1([0,1])\\), \\(\\nu\\) is a finite signed measure. We compute: \\(\\nu([0,1]) = \\int_0^1 (2x-1)\\,dx = [x^2 - x]_0^1 = 0\\). Also \\(\\nu([0, 1/2]) = \\int_0^{1/2}(2x-1)\\,dx = [x^2 - x]_0^{1/2} = 1/4 - 1/2 = -1/4\\). And \\(\\nu([1/2, 1]) = \\int_{1/2}^1 (2x-1)\\,dx = [x^2 - x]_{1/2}^1 = 0 - (-1/4) = 1/4\\). Note that \\(\\nu([0,1/2]) + \\nu([1/2,1]) = \\nu([0,1]) = 0\\).'
                },
                {
                    question: 'Show that if \\(A\\) is a positive set for a signed measure \\(\\nu\\) and \\(B \\subseteq A\\) is measurable, then \\(B\\) is also a positive set for \\(\\nu\\).',
                    hint: 'Use the definition: a positive set requires every measurable subset to have non-negative \\(\\nu\\)-measure.',
                    solution: 'Let \\(C \\subseteq B\\) be any measurable set. Since \\(B \\subseteq A\\), we have \\(C \\subseteq A\\). Since \\(A\\) is a positive set, \\(\\nu(C) \\ge 0\\). Since \\(C\\) was an arbitrary measurable subset of \\(B\\), the set \\(B\\) is positive.'
                },
                {
                    question: 'Give an example of a set \\(A\\) with \\(\\nu(A) > 0\\) that is not a positive set. (This shows that the definition of positive set is genuinely stronger than just having positive measure.)',
                    hint: 'Consider \\(\\nu(A) = \\int_A f\\,d\\mu\\) on \\(\\mathbb{R}\\) where \\(f\\) changes sign within \\(A\\).',
                    solution: 'Let \\(\\mu\\) be Lebesgue measure on \\(\\mathbb{R}\\) and \\(f = 2 \\cdot \\mathbf{1}_{[0,1]} - \\mathbf{1}_{(1,2]}\\), and define \\(\\nu(A) = \\int_A f\\,d\\mu\\). Take \\(A = [0, 2]\\). Then \\(\\nu(A) = 2 - 1 = 1 > 0\\). However, \\(\\nu((1,2]) = -1 < 0\\), and \\((1,2] \\subseteq A\\). So \\(A\\) is not a positive set despite \\(\\nu(A) > 0\\).'
                }
            ]
        },

        // ===== SECTION 2 =====
        {
            id: 'ch07-sec02',
            title: 'Hahn Decomposition Theorem',
            content: `

<p class="section-bridge"><em>We have seen that a signed measure can take both positive and negative values. A remarkable structural theorem, due to Hahn, states that we can always partition the whole space into a positive set and a negative set. This is the key step toward understanding the structure of signed measures.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Hahn decomposition theorem, which decomposes any measurable space into a positive and negative set for a given signed measure, and establish essential uniqueness.</p>

<h2>7.2 The Hahn Decomposition Theorem</h2>

<h3>Statement</h3>

<div class="theorem">
<strong>Theorem 7.6 (Hahn Decomposition).</strong>
Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{A})\\). There exist sets \\(P, N \\in \\mathcal{A}\\) such that:
<ol>
<li>\\(P\\) is a positive set and \\(N\\) is a negative set for \\(\\nu\\);</li>
<li>\\(X = P \\cup N\\) and \\(P \\cap N = \\varnothing\\).</li>
</ol>
The pair \\((P, N)\\) is called a <em>Hahn decomposition</em> of \\(X\\) with respect to \\(\\nu\\).
</div>

<h3>Proof of the Hahn Decomposition</h3>

<p>Without loss of generality, assume \\(\\nu\\) does not take the value \\(+\\infty\\) (otherwise, work with \\(-\\nu\\)). The idea is to find \\(N\\) by maximizing the "negativity."</p>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Step 1: Exhaustion of negative measure.</strong> Define
        \\[
        \\lambda = \\inf\\{\\nu(A) : A \\in \\mathcal{A}\\}.
        \\]
        Since \\(\\nu(\\varnothing) = 0\\), we have \\(\\lambda \\le 0\\). We claim \\(\\lambda > -\\infty\\) (since \\(\\nu\\) does not take the value \\(+\\infty\\), this is guaranteed by the no-\\(\\pm\\infty\\) simultaneously condition; more carefully, if \\(\\nu\\) can take the value \\(-\\infty\\), then \\(\\lambda = -\\infty\\) is allowed and the argument adapts). For simplicity, assume \\(\\nu\\) is finite.</p>

        <p>Choose sets \\(A_n \\in \\mathcal{A}\\) with \\(\\nu(A_n) \\to \\lambda\\). We need these to be negative sets, which requires a refinement.</p>

        <p><strong>Step 2: Finding a negative set with prescribed measure.</strong> <em>Key lemma:</em> For any \\(A \\in \\mathcal{A}\\) with \\(\\nu(A) < 0\\), there exists a negative set \\(B \\subseteq A\\) with \\(\\nu(B) \\le \\nu(A)\\).</p>

        <p>If \\(A\\) is already negative, take \\(B = A\\). Otherwise, there exists a measurable \\(C \\subseteq A\\) with \\(\\nu(C) > 0\\). Let \\(n_1\\) be the smallest positive integer with the property that there exists \\(C_1 \\subseteq A\\) with \\(\\nu(C_1) \\ge 1/n_1\\). Remove \\(C_1\\) from \\(A\\). Repeat on \\(A \\setminus C_1\\): find the smallest \\(n_2\\) and extract \\(C_2\\), and so on. Set</p>

        \\[
        B = A \\setminus \\bigcup_{k=1}^{\\infty} C_k.
        \\]

        <p>Then \\(\\nu(B) = \\nu(A) - \\sum_{k=1}^{\\infty} \\nu(C_k) \\le \\nu(A)\\) since each \\(\\nu(C_k) \\ge 1/n_k > 0\\). Moreover, the condition \\(\\sum \\nu(C_k) < \\infty\\) forces \\(1/n_k \\to 0\\), which ensures \\(B\\) is a negative set (any measurable subset of \\(B\\) with positive measure would contradict the minimality of the \\(n_k\\)).</p>

        <p><strong>Step 3: Construction of \\(N\\).</strong> Using Step 2 iteratively, construct pairwise disjoint negative sets \\(N_k\\) with \\(\\nu(N_k) \\le -1/k\\) (or until no more sets with negative measure remain). Define \\(N = \\bigcup_{k=1}^{\\infty} N_k\\). Then \\(N\\) is a negative set (a countable union of negative sets is negative) and \\(\\nu(N) = \\sum \\nu(N_k) = \\lambda\\).</p>

        <p><strong>Step 4: \\(P = X \\setminus N\\) is positive.</strong> If not, there exists \\(A \\subseteq P\\) with \\(\\nu(A) < 0\\). By Step 2, there is a negative set \\(B \\subseteq A\\) with \\(\\nu(B) \\le \\nu(A) < 0\\). But then \\(N \\cup B\\) is a negative set with \\(\\nu(N \\cup B) = \\nu(N) + \\nu(B) < \\nu(N) = \\lambda\\), contradicting the definition of \\(\\lambda\\). \\(\\square\\)</p>
    </div>
</div>

<h3>Essential Uniqueness</h3>

<div class="theorem">
<strong>Proposition 7.7 (Essential uniqueness of Hahn decomposition).</strong>
If \\((P, N)\\) and \\((P', N')\\) are two Hahn decompositions of \\(X\\) with respect to \\(\\nu\\), then for every measurable set \\(A\\),
\\[
\\nu(A \\cap P) = \\nu(A \\cap P') \\quad \\text{and} \\quad \\nu(A \\cap N) = \\nu(A \\cap N').
\\]
In particular, the Hahn decomposition is unique up to \\(\\nu\\)-null sets.
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Consider \\(A \\cap P \\cap N'\\). This set is a subset of \\(P\\) (hence positive) and a subset of \\(N'\\) (hence negative). Therefore \\(\\nu(B) = 0\\) for every measurable \\(B \\subseteq P \\cap N'\\). Similarly, \\(P' \\cap N\\) is \\(\\nu\\)-null. Since \\(A \\cap P = (A \\cap P \\cap P') \\cup (A \\cap P \\cap N')\\) and \\(A \\cap P' = (A \\cap P' \\cap P) \\cup (A \\cap P' \\cap N)\\), we get \\(\\nu(A \\cap P) = \\nu(A \\cap P \\cap P') = \\nu(A \\cap P')\\). The same argument works for \\(N\\) and \\(N'\\). \\(\\square\\)</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'ch07-viz-hahn-decomposition',
                    title: 'Hahn Decomposition: Positive and Negative Sets',
                    description: 'Visualize the Hahn decomposition for \\(\\nu(A) = \\int_A f\\,d\\mu\\). The real line is partitioned into a positive set \\(P\\) (where \\(f \\ge 0\\)) and a negative set \\(N\\) (where \\(f < 0\\)). Drag the function parameter to see how the decomposition changes.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 80, originY: 220, scale: 45
                        });
                        let shift = 0;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;

                            // density function
                            const f = (x) => Math.sin(x + shift) * Math.exp(-x * x / 8);
                            const xMin = -5, xMax = 5;
                            const steps = 400;

                            viz.drawGrid(1);

                            // shade positive and negative regions
                            for (let i = 0; i < steps; i++) {
                                const x0 = xMin + (xMax - xMin) * i / steps;
                                const x1 = xMin + (xMax - xMin) * (i + 1) / steps;
                                const xMid = (x0 + x1) / 2;
                                const y = f(xMid);
                                const [sx0] = viz.toScreen(x0, 0);
                                const [sx1] = viz.toScreen(x1, 0);
                                const [, syVal] = viz.toScreen(0, y);
                                const [, syZero] = viz.toScreen(0, 0);
                                if (y >= 0) {
                                    ctx.fillStyle = viz.colors.green + '55';
                                    ctx.fillRect(sx0, syVal, sx1 - sx0 + 1, syZero - syVal);
                                } else {
                                    ctx.fillStyle = viz.colors.red + '55';
                                    ctx.fillRect(sx0, syZero, sx1 - sx0 + 1, syVal - syZero);
                                }
                            }

                            viz.drawAxes();

                            // draw the function
                            viz.drawFunction(f, xMin, xMax, viz.colors.white, 2.5);

                            // mark zero crossings
                            let prevSign = f(xMin) >= 0 ? 1 : -1;
                            for (let i = 1; i <= steps; i++) {
                                const x = xMin + (xMax - xMin) * i / steps;
                                const curSign = f(x) >= 0 ? 1 : -1;
                                if (curSign !== prevSign) {
                                    const [sx, sy] = viz.toScreen(x, 0);
                                    ctx.fillStyle = viz.colors.yellow;
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 5, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                                prevSign = curSign;
                            }

                            // legend
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('P: Positive set (f >= 0)', 320, 15);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('N: Negative set (f < 0)', 320, 35);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('Zero crossings', 320, 55);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('X = P \\u222A N,  P \\u2229 N = \\u2205', 140, 335);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'Shift', -3, 3, shift, 0.1, v => { shift = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\nu\\) be the signed measure on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) defined by \\(\\nu(A) = \\int_A (x^2 - 1)\\,dx\\). Find an explicit Hahn decomposition \\((P, N)\\).',
                    hint: 'Determine where \\(f(x) = x^2 - 1\\) is non-negative and where it is negative.',
                    solution: 'The function \\(f(x) = x^2 - 1\\) satisfies \\(f(x) \\ge 0\\) iff \\(|x| \\ge 1\\), and \\(f(x) < 0\\) iff \\(|x| < 1\\). Therefore \\(P = (-\\infty, -1] \\cup [1, \\infty)\\) and \\(N = (-1, 1)\\) give a Hahn decomposition. Indeed, for any measurable \\(B \\subseteq P\\), the integrand \\(x^2 - 1 \\ge 0\\) on \\(B\\), so \\(\\nu(B) \\ge 0\\). Similarly, for \\(B \\subseteq N\\), \\(x^2 - 1 < 0\\) on \\(B\\), so \\(\\nu(B) \\le 0\\).'
                },
                {
                    question: 'Prove that a countable union of positive sets is a positive set.',
                    hint: 'Write the union as a disjoint union and use countable additivity.',
                    solution: 'Let \\(P_1, P_2, \\ldots\\) be positive sets for \\(\\nu\\) and let \\(P = \\bigcup_{n=1}^{\\infty} P_n\\). Define \\(Q_1 = P_1\\) and \\(Q_n = P_n \\setminus (P_1 \\cup \\cdots \\cup P_{n-1})\\) for \\(n \\ge 2\\), so the \\(Q_n\\) are pairwise disjoint and \\(P = \\bigcup Q_n\\). Each \\(Q_n \\subseteq P_n\\), and since \\(P_n\\) is positive, every subset of \\(P_n\\) (hence of \\(Q_n\\)) has non-negative measure, so \\(Q_n\\) is positive. Now let \\(B \\subseteq P\\) be measurable. Then \\(B = \\bigcup_n (B \\cap Q_n)\\), so \\(\\nu(B) = \\sum_n \\nu(B \\cap Q_n) \\ge 0\\) since each \\(B \\cap Q_n \\subseteq Q_n\\) and \\(Q_n\\) is positive.'
                },
                {
                    question: 'Give an example showing that the Hahn decomposition is not unique as a set partition, but explain in what sense it is "essentially unique."',
                    hint: 'Consider a signed measure that has a null set. Shifting the null set between \\(P\\) and \\(N\\) gives a different partition but the same measures on every set.',
                    solution: 'Consider Lebesgue measure \\(\\mu\\) on \\([0,2]\\) and \\(\\nu(A) = \\int_A (x - 1)\\,d\\mu\\). One Hahn decomposition is \\(P = [1, 2]\\), \\(N = [0, 1)\\). Another is \\(P\' = (1, 2]\\), \\(N\' = [0, 1]\\). These are different as set partitions (the point \\(\\{1\\}\\) moves between \\(P\\) and \\(N\\)). But the "moved" set \\(\\{1\\}\\) is \\(\\nu\\)-null. Essential uniqueness means: for any measurable \\(A\\), \\(\\nu(A \\cap P) = \\nu(A \\cap P\')\\). The symmetric difference \\(P \\triangle P\' = \\{1\\}\\) is \\(\\nu\\)-null, so the decompositions agree on all measurements.'
                },
                {
                    question: 'Let \\(\\nu\\) be a finite signed measure on \\((X, \\mathcal{A})\\) with Hahn decomposition \\((P, N)\\). Show that \\(\\nu(P) = \\sup\\{\\nu(A) : A \\in \\mathcal{A}\\}\\).',
                    hint: 'For any measurable \\(A\\), write \\(\\nu(A) = \\nu(A \\cap P) + \\nu(A \\cap N)\\) and use the signs of each part.',
                    solution: 'For any \\(A \\in \\mathcal{A}\\): \\(\\nu(A) = \\nu(A \\cap P) + \\nu(A \\cap N) \\le \\nu(A \\cap P) \\le \\nu(P)\\), where the first inequality uses \\(\\nu(A \\cap N) \\le 0\\) (since \\(N\\) is negative) and the second uses \\(\\nu(P \\setminus A) \\ge 0\\) (since \\(P\\) is positive), so \\(\\nu(A \\cap P) = \\nu(P) - \\nu(P \\setminus A) \\le \\nu(P)\\). Taking \\(A = P\\) shows the supremum is attained. Therefore \\(\\nu(P) = \\sup_A \\nu(A)\\).'
                }
            ]
        },

        // ===== SECTION 3 =====
        {
            id: 'ch07-sec03',
            title: 'Jordan Decomposition Theorem',
            content: `

<p class="section-bridge"><em>The Hahn decomposition partitions the space into positive and negative parts. The Jordan decomposition takes a complementary viewpoint: it splits the signed measure itself into two positive measures. This is the signed-measure analogue of writing a real number as the difference of its positive and negative parts.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Jordan decomposition theorem, showing that every signed measure is the difference of two mutually singular positive measures, and that this decomposition is minimal in a natural sense.</p>

<h2>7.3 The Jordan Decomposition Theorem</h2>

<h3>Positive and Negative Variations</h3>

<div class="definition">
<strong>Definition 7.8 (Positive and negative variations).</strong>
Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{A})\\) with Hahn decomposition \\((P, N)\\). The <em>positive variation</em> (or <em>upper variation</em>) of \\(\\nu\\) is the positive measure
\\[
\\nu^+(A) = \\nu(A \\cap P), \\quad A \\in \\mathcal{A},
\\]
and the <em>negative variation</em> (or <em>lower variation</em>) is the positive measure
\\[
\\nu^-(A) = -\\nu(A \\cap N), \\quad A \\in \\mathcal{A}.
\\]
</div>

<p>Note that \\(\\nu^-\\) is defined with a negative sign so that \\(\\nu^-(A) \\ge 0\\) for all \\(A\\). The essential uniqueness of the Hahn decomposition (Proposition 7.7) guarantees that \\(\\nu^+\\) and \\(\\nu^-\\) are well-defined, independent of the particular Hahn decomposition chosen.</p>

<h3>The Decomposition</h3>

<div class="theorem">
<strong>Theorem 7.9 (Jordan Decomposition).</strong>
Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{A})\\). Then:
<ol>
<li>\\(\\nu = \\nu^+ - \\nu^-\\), i.e., \\(\\nu(A) = \\nu^+(A) - \\nu^-(A)\\) for every \\(A \\in \\mathcal{A}\\).</li>
<li>\\(\\nu^+\\) and \\(\\nu^-\\) are mutually singular: \\(\\nu^+ \\perp \\nu^-\\).</li>
<li>The decomposition is minimal: if \\(\\nu = \\mu_1 - \\mu_2\\) for positive measures \\(\\mu_1, \\mu_2\\), then \\(\\mu_1 \\ge \\nu^+\\) and \\(\\mu_2 \\ge \\nu^-\\) (i.e., \\(\\mu_1(A) \\ge \\nu^+(A)\\) and \\(\\mu_2(A) \\ge \\nu^-(A)\\) for all \\(A\\)).</li>
</ol>
The expression \\(\\nu = \\nu^+ - \\nu^-\\) is called the <em>Jordan decomposition</em> of \\(\\nu\\).
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Part (1):</strong> For any \\(A \\in \\mathcal{A}\\),
        \\[
        \\nu^+(A) - \\nu^-(A) = \\nu(A \\cap P) - (-\\nu(A \\cap N)) = \\nu(A \\cap P) + \\nu(A \\cap N) = \\nu(A),
        \\]
        where the last equality uses the additivity of \\(\\nu\\) and the fact that \\(A = (A \\cap P) \\cup (A \\cap N)\\) is a disjoint union.</p>

        <p><strong>Part (2):</strong> We have \\(\\nu^+(N) = \\nu(N \\cap P) = \\nu(\\varnothing) = 0\\) and \\(\\nu^-(P) = -\\nu(P \\cap N) = -\\nu(\\varnothing) = 0\\). So \\(\\nu^+\\) is concentrated on \\(P\\) and \\(\\nu^-\\) is concentrated on \\(N\\), with \\(P \\cap N = \\varnothing\\). Hence \\(\\nu^+ \\perp \\nu^-\\).</p>

        <p><strong>Part (3) (Minimality):</strong> Let \\(\\nu = \\mu_1 - \\mu_2\\) with \\(\\mu_1, \\mu_2 \\ge 0\\). For any \\(A \\in \\mathcal{A}\\),
        \\[
        \\mu_1(A) \\ge \\mu_1(A \\cap P) \\ge \\mu_1(A \\cap P) - \\mu_2(A \\cap P) = \\nu(A \\cap P) = \\nu^+(A).
        \\]
        Similarly, \\(\\mu_2(A) \\ge \\mu_2(A \\cap N) \\ge \\mu_2(A \\cap N) - \\mu_1(A \\cap N) = -\\nu(A \\cap N) = \\nu^-(A)\\). \\(\\square\\)</p>
    </div>
</div>

<h3>Analogy with Real Numbers</h3>

<p>The Jordan decomposition is the exact analogue, for set functions, of the decomposition of a real number \\(x\\) (or a function) into positive and negative parts:</p>

\\[
x = x^+ - x^-, \\quad x^+ = \\max(x, 0), \\quad x^- = \\max(-x, 0).
\\]

<p>For functions: \\(f = f^+ - f^-\\). For signed measures: \\(\\nu = \\nu^+ - \\nu^-\\). In each case, the decomposition is canonical and minimal.</p>

<div class="env-block remark">
    <div class="env-title">Remark (Connection to Radon-Nikodym)</div>
    <div class="env-body">
        <p>If \\(\\nu(A) = \\int_A f\\,d\\mu\\), then \\(\\nu^+(A) = \\int_A f^+\\,d\\mu\\) and \\(\\nu^-(A) = \\int_A f^-\\,d\\mu\\). The Jordan decomposition of the signed measure corresponds precisely to the decomposition of the density into positive and negative parts. We will formalize this connection in Chapter 8 through the Radon-Nikodym theorem.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'ch07-viz-jordan-decomposition',
                    title: 'Jordan Decomposition: \\(\\nu = \\nu^+ - \\nu^-\\)',
                    description: 'A signed measure (white curve) is decomposed into its positive variation \\(\\nu^+\\) (green, above axis) and negative variation \\(\\nu^-\\) (red, below axis). The signed measure equals their difference.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 380,
                            originX: 60, originY: 220, scale: 50
                        });
                        let amp = 1.0;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            const f = (x) => amp * Math.sin(1.2 * x) * Math.exp(-x * x / 12);
                            const fPlus = (x) => Math.max(f(x), 0);
                            const fMinus = (x) => Math.max(-f(x), 0);
                            const xMin = -5, xMax = 5;

                            viz.drawGrid(1);

                            // shade positive variation
                            viz.shadeBetween(fPlus, () => 0, xMin, xMax, viz.colors.green + '44');
                            // shade negative variation (below axis)
                            viz.shadeBetween(() => 0, (x) => -fMinus(x), xMin, xMax, viz.colors.red + '44');

                            viz.drawAxes();

                            // draw f+ in green
                            viz.drawFunction(fPlus, xMin, xMax, viz.colors.green, 2.5);
                            // draw -f^- in red (below axis)
                            viz.drawFunction((x) => -fMinus(x), xMin, xMax, viz.colors.red, 2.5);
                            // draw f itself in white
                            viz.drawFunction(f, xMin, xMax, viz.colors.white, 2, 300);

                            // legend
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('v = v+ - v-', 360, 10);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('v+ (positive variation)', 360, 30);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('v- (negative variation)', 360, 50);

                            // formula area display
                            let areaPlus = 0, areaMinus = 0;
                            const dx = (xMax - xMin) / 1000;
                            for (let i = 0; i < 1000; i++) {
                                const x = xMin + (i + 0.5) * dx;
                                const val = f(x);
                                if (val > 0) areaPlus += val * dx;
                                else areaMinus += (-val) * dx;
                            }
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('v+(X) = ' + areaPlus.toFixed(3), 360, 80);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('v-(X) = ' + areaMinus.toFixed(3), 360, 98);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('v(X) = ' + (areaPlus - areaMinus).toFixed(3), 360, 116);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'Amplitude', 0.2, 2.0, amp, 0.1, v => { amp = v; draw(); });
                        return viz;
                    }
                },
                {
                    id: 'ch07-viz-jordan-bars',
                    title: 'Jordan Decomposition on a Finite Partition',
                    description: 'A signed measure on a finite set, shown as bars. Green bars show \\(\\nu^+\\), red bars show \\(\\nu^-\\), and the net bar is \\(\\nu = \\nu^+ - \\nu^-\\).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 340,
                            originX: 60, originY: 200, scale: 40
                        });
                        let seed = 1;

                        const seededRandom = (s) => {
                            const x = Math.sin(s * 127.1 + 311.7) * 43758.5453;
                            return x - Math.floor(x);
                        };

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            const n = 8;
                            const barW = 45;
                            const gap = 15;
                            const startX = 50;
                            const baseY = 200;
                            const scaleY = 35;

                            // generate signed measure values
                            const vals = [];
                            for (let i = 0; i < n; i++) {
                                vals.push((seededRandom(seed + i) - 0.45) * 5);
                            }

                            // axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(30, baseY); ctx.lineTo(540, baseY); ctx.stroke();

                            // gridlines
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (let y = -3; y <= 3; y++) {
                                if (y === 0) continue;
                                const py = baseY - y * scaleY;
                                ctx.beginPath(); ctx.moveTo(30, py); ctx.lineTo(540, py); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(y.toString(), 26, py);
                            }

                            for (let i = 0; i < n; i++) {
                                const x = startX + i * (barW + gap);
                                const v = vals[i];
                                const h = v * scaleY;

                                // signed measure bar (outline)
                                ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 1.5;
                                ctx.strokeRect(x, baseY - Math.max(h, 0), barW, Math.abs(h));

                                // positive part fill
                                if (v > 0) {
                                    ctx.fillStyle = viz.colors.green + '88';
                                    ctx.fillRect(x, baseY - h, barW, h);
                                }
                                // negative part fill
                                if (v < 0) {
                                    ctx.fillStyle = viz.colors.red + '88';
                                    ctx.fillRect(x, baseY, barW, -h);
                                }

                                // label
                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('A' + (i + 1), x + barW / 2, baseY + Math.max(-h, 0) + 4);
                            }

                            // legend
                            ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('v+ (positive part)', 350, 15);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('v- (negative part)', 350, 35);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('v(Ai) = v+(Ai) - v-(Ai)', 350, 60);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'Random seed', 1, 20, seed, 1, v => { seed = Math.round(v); draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\nu\\) be the signed measure on \\(([0, 2\\pi], \\mathcal{B}([0,2\\pi]))\\) defined by \\(\\nu(A) = \\int_A \\sin(x)\\,dx\\). Find \\(\\nu^+\\) and \\(\\nu^-\\) explicitly.',
                    hint: 'Use the Hahn decomposition: \\(\\sin(x) \\ge 0\\) on \\([0, \\pi]\\) and \\(\\sin(x) < 0\\) on \\((\\pi, 2\\pi]\\).',
                    solution: 'The Hahn decomposition is \\(P = [0, \\pi]\\), \\(N = (\\pi, 2\\pi]\\). Then \\(\\nu^+(A) = \\nu(A \\cap [0,\\pi]) = \\int_{A \\cap [0,\\pi]} \\sin(x)\\,dx = \\int_A \\sin^+(x)\\,dx\\) and \\(\\nu^-(A) = -\\nu(A \\cap (\\pi, 2\\pi]) = -\\int_{A \\cap (\\pi,2\\pi]} \\sin(x)\\,dx = \\int_A \\sin^-(x)\\,dx\\). In particular, \\(\\nu^+(\\,[0,2\\pi]\\,) = \\int_0^{\\pi} \\sin x\\,dx = 2\\) and \\(\\nu^-(\\,[0,2\\pi]\\,) = \\int_{\\pi}^{2\\pi} (-\\sin x)\\,dx = 2\\).'
                },
                {
                    question: 'Prove the minimality claim: if \\(\\nu = \\mu_1 - \\mu_2\\) for positive measures \\(\\mu_1, \\mu_2\\), then \\(\\mu_1(A) \\ge \\nu^+(A)\\) for all measurable \\(A\\).',
                    hint: 'Use the fact that \\(\\mu_1(A) \\ge \\mu_1(A \\cap P)\\) and that \\(\\mu_2(A \\cap P) \\ge 0\\).',
                    solution: 'Let \\((P, N)\\) be a Hahn decomposition. For any \\(A\\): \\(\\mu_1(A) \\ge \\mu_1(A \\cap P)\\) (monotonicity of \\(\\mu_1\\)). Also \\(\\mu_1(A \\cap P) = \\nu(A \\cap P) + \\mu_2(A \\cap P) \\ge \\nu(A \\cap P) + 0 = \\nu^+(A)\\). Combining: \\(\\mu_1(A) \\ge \\nu^+(A)\\).'
                },
                {
                    question: 'Show that if \\(\\nu\\) is actually a positive measure (i.e., \\(\\nu(A) \\ge 0\\) for all \\(A\\)), then \\(\\nu^+ = \\nu\\) and \\(\\nu^- = 0\\).',
                    hint: 'If \\(\\nu \\ge 0\\), what is the Hahn decomposition?',
                    solution: 'If \\(\\nu \\ge 0\\), then \\(X\\) itself is a positive set: for every measurable \\(B \\subseteq X\\), \\(\\nu(B) \\ge 0\\). So we can take \\(P = X\\) and \\(N = \\varnothing\\). Then \\(\\nu^+(A) = \\nu(A \\cap X) = \\nu(A)\\) and \\(\\nu^-(A) = -\\nu(A \\cap \\varnothing) = 0\\) for all \\(A\\). Hence \\(\\nu^+ = \\nu\\) and \\(\\nu^- = 0\\), as expected.'
                }
            ]
        },

        // ===== SECTION 4 =====
        {
            id: 'ch07-sec04',
            title: 'Total Variation Measure',
            content: `

<p class="section-bridge"><em>Having decomposed a signed measure into positive and negative parts, we now define its "size" by adding these parts together. The resulting total variation measure plays a role analogous to the absolute value of a number.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define the total variation measure \\(|\\nu|\\) and the total variation norm, establish their key properties, and connect them to the Jordan decomposition.</p>

<h2>7.4 Total Variation Measure</h2>

<h3>Definition via the Jordan Decomposition</h3>

<div class="definition">
<strong>Definition 7.10 (Total variation measure).</strong>
Let \\(\\nu\\) be a signed measure with Jordan decomposition \\(\\nu = \\nu^+ - \\nu^-\\). The <em>total variation measure</em> of \\(\\nu\\) is the positive measure
\\[
|\\nu|(A) = \\nu^+(A) + \\nu^-(A), \\quad A \\in \\mathcal{A}.
\\]
The <em>total variation</em> of \\(\\nu\\) is the (possibly infinite) number \\(\\|\\nu\\| = |\\nu|(X) = \\nu^+(X) + \\nu^-(X)\\).
</div>

<p>The total variation measure captures the total "mass" that \\(\\nu\\) distributes, ignoring signs. If \\(\\nu(A) = \\int_A f\\,d\\mu\\), then \\(|\\nu|(A) = \\int_A |f|\\,d\\mu\\), which is the integral of the absolute value of the density.</p>

<h3>Equivalent Characterization via Partitions</h3>

<div class="theorem">
<strong>Theorem 7.11 (Partition characterization of total variation).</strong>
For any \\(A \\in \\mathcal{A}\\),
\\[
|\\nu|(A) = \\sup\\left\\{\\sum_{j=1}^{n} |\\nu(A_j)| : A_1, \\ldots, A_n \\text{ is a measurable partition of } A,\\; n \\ge 1\\right\\}.
\\]
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(s(A)\\) denote the supremum on the right. For any partition \\(A_1, \\ldots, A_n\\) of \\(A\\):
        \\[
        \\sum_j |\\nu(A_j)| = \\sum_j |\\nu^+(A_j) - \\nu^-(A_j)| \\le \\sum_j (\\nu^+(A_j) + \\nu^-(A_j)) = \\nu^+(A) + \\nu^-(A) = |\\nu|(A).
        \\]
        So \\(s(A) \\le |\\nu|(A)\\). For the reverse, take the partition \\(\\{A \\cap P, A \\cap N\\}\\) (from the Hahn decomposition):
        \\[
        |\\nu(A \\cap P)| + |\\nu(A \\cap N)| = \\nu^+(A) + \\nu^-(A) = |\\nu|(A).
        \\]
        So \\(s(A) \\ge |\\nu|(A)\\), giving equality. \\(\\square\\)</p>
    </div>
</div>

<h3>Key Properties</h3>

<div class="theorem">
<strong>Proposition 7.12 (Properties of total variation).</strong>
Let \\(\\nu\\) be a signed measure. Then:
<ol>
<li>\\(|\\nu(A)| \\le |\\nu|(A)\\) for every measurable \\(A\\).</li>
<li>\\(\\nu^+ = \\frac{1}{2}(|\\nu| + \\nu)\\) and \\(\\nu^- = \\frac{1}{2}(|\\nu| - \\nu)\\).</li>
<li>\\(\\nu\\) is finite if and only if \\(|\\nu|\\) is finite (i.e., \\(\\|\\nu\\| < \\infty\\)).</li>
<li>The set of finite signed measures on \\((X, \\mathcal{A})\\) forms a real vector space, and \\(\\|\\cdot\\|\\) is a norm on this space.</li>
</ol>
</div>

<p><em>Proof of (2).</em> We verify: \\(\\frac{1}{2}(|\\nu| + \\nu)(A) = \\frac{1}{2}((\\nu^+(A) + \\nu^-(A)) + (\\nu^+(A) - \\nu^-(A))) = \\nu^+(A)\\). Similarly for \\(\\nu^-\\). \\(\\square\\)</p>

<div class="env-block remark">
    <div class="env-title">Remark (The total variation norm in probability)</div>
    <div class="env-body">
        <p>When \\(\\nu = \\mu_1 - \\mu_2\\) is the difference of two probability measures, the total variation distance is \\(\\|\\mu_1 - \\mu_2\\| = |\\nu|(X) = 2 \\sup_{A \\in \\mathcal{A}} |\\mu_1(A) - \\mu_2(A)|\\). The factor of 2 arises because \\(\\nu^+(X) + \\nu^-(X) = 2\\nu^+(X)\\) (since \\(\\nu(X) = 0\\) when both are probability measures). The <em>total variation distance</em> in probability is often defined as \\(\\frac{1}{2}\\|\\nu\\|\\).</p>
    </div>
</div>

<h3>The Banach Space of Finite Signed Measures</h3>

<p>Let \\(\\mathcal{M}(X, \\mathcal{A})\\) denote the set of all finite signed measures on \\((X, \\mathcal{A})\\). Under the total variation norm,</p>

\\[
\\|\\nu\\| = |\\nu|(X) = \\nu^+(X) + \\nu^-(X),
\\]

<p>the space \\(\\mathcal{M}(X, \\mathcal{A})\\) is a Banach space (complete normed vector space). Completeness follows from the monotone convergence theorem applied to the positive and negative parts.</p>
`,
            visualizations: [
                {
                    id: 'ch07-viz-total-variation',
                    title: 'Total Variation: Summing Absolute Contributions',
                    description: 'The total variation \\(|\\nu|(A)\\) sums the positive and negative contributions. Compare the signed measure (white) with its total variation (yellow). Adjust the function to see how the total variation captures the full "mass."',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 380,
                            originX: 60, originY: 230, scale: 50
                        });
                        let freq = 1.2;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            const f = (x) => Math.sin(freq * x) * Math.exp(-x * x / 10);
                            const absF = (x) => Math.abs(f(x));
                            const xMin = -5, xMax = 5;

                            viz.drawGrid(1);

                            // shade |f| region
                            viz.shadeBetween(absF, () => 0, xMin, xMax, viz.colors.yellow + '22');
                            // shade f+ region
                            viz.shadeBetween((x) => Math.max(f(x), 0), () => 0, xMin, xMax, viz.colors.green + '33');
                            // shade f- region below axis
                            viz.shadeBetween(() => 0, (x) => Math.min(f(x), 0), xMin, xMax, viz.colors.red + '33');

                            viz.drawAxes();

                            // draw |f| (total variation density)
                            viz.drawFunction(absF, xMin, xMax, viz.colors.yellow, 2.5);
                            // draw f (signed measure density)
                            viz.drawFunction(f, xMin, xMax, viz.colors.white, 2);

                            // compute areas
                            const dx = (xMax - xMin) / 1000;
                            let aPlus = 0, aMinus = 0;
                            for (let i = 0; i < 1000; i++) {
                                const x = xMin + (i + 0.5) * dx;
                                const v = f(x);
                                if (v > 0) aPlus += v * dx;
                                else aMinus += (-v) * dx;
                            }

                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('f (density of v)', 360, 10);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('|f| (density of |v|)', 360, 30);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('v+(X) = ' + aPlus.toFixed(3), 360, 58);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('v-(X) = ' + aMinus.toFixed(3), 360, 76);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('|v|(X) = ' + (aPlus + aMinus).toFixed(3), 360, 94);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('v(X) = ' + (aPlus - aMinus).toFixed(3), 360, 112);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'Frequency', 0.4, 3.0, freq, 0.1, v => { freq = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that \\(|\\nu(A)| \\le |\\nu|(A)\\) for every measurable set \\(A\\).',
                    hint: 'Write \\(\\nu(A) = \\nu^+(A) - \\nu^-(A)\\) and use the triangle inequality.',
                    solution: 'We have \\(|\\nu(A)| = |\\nu^+(A) - \\nu^-(A)| \\le \\nu^+(A) + \\nu^-(A) = |\\nu|(A)\\), where the inequality is the triangle inequality for real numbers (since \\(\\nu^+(A) \\ge 0\\) and \\(\\nu^-(A) \\ge 0\\)).'
                },
                {
                    question: 'Let \\(\\mu_1, \\mu_2\\) be two probability measures on \\((X, \\mathcal{A})\\) and \\(\\nu = \\mu_1 - \\mu_2\\). Show that \\(|\\nu|(X) = 2 \\sup_{A \\in \\mathcal{A}} (\\mu_1(A) - \\mu_2(A))\\).',
                    hint: 'Note that \\(\\nu(X) = 0\\), so \\(\\nu^+(X) = \\nu^-(X)\\). Use the identity \\(\\nu^+(A) = \\sup_{B \\subseteq A} \\nu(B)\\) restricted to \\(A = X\\).',
                    solution: 'Since \\(\\mu_1(X) = \\mu_2(X) = 1\\), we have \\(\\nu(X) = 0\\), so \\(\\nu^+(X) = \\nu^-(X)\\). Write \\(|\\nu|(X) = 2\\nu^+(X)\\). Now \\(\\nu^+(X) = \\nu(P) = \\sup_{A} \\nu(A) = \\sup_{A}(\\mu_1(A) - \\mu_2(A))\\) (the supremum is achieved by \\(A = P\\), the positive set in the Hahn decomposition). Therefore \\(|\\nu|(X) = 2 \\sup_A (\\mu_1(A) - \\mu_2(A))\\).'
                },
                {
                    question: 'Show that \\(\\|\\nu\\| = 0\\) implies \\(\\nu = 0\\) (the zero signed measure), verifying one of the norm axioms for the total variation.',
                    hint: 'If \\(|\\nu|(X) = 0\\), what can you say about \\(|\\nu|(A)\\) for any measurable \\(A\\)?',
                    solution: 'If \\(\\|\\nu\\| = |\\nu|(X) = \\nu^+(X) + \\nu^-(X) = 0\\), then \\(\\nu^+(X) = 0\\) and \\(\\nu^-(X) = 0\\) (since both are non-negative). For any \\(A \\in \\mathcal{A}\\): \\(0 \\le \\nu^+(A) \\le \\nu^+(X) = 0\\) and \\(0 \\le \\nu^-(A) \\le \\nu^-(X) = 0\\). Hence \\(\\nu(A) = \\nu^+(A) - \\nu^-(A) = 0\\) for all \\(A\\), so \\(\\nu\\) is the zero signed measure.'
                },
                {
                    question: 'Let \\(\\nu\\) be a finite signed measure and \\(c \\in \\mathbb{R}\\). Prove that \\(|c\\nu| = |c| \\cdot |\\nu|\\).',
                    hint: 'Consider the cases \\(c \\ge 0\\) and \\(c < 0\\) separately. How does the Hahn decomposition of \\(c\\nu\\) relate to that of \\(\\nu\\)?',
                    solution: 'If \\(c \\ge 0\\): the Hahn decomposition \\((P, N)\\) for \\(\\nu\\) also works for \\(c\\nu\\). Then \\((c\\nu)^+(A) = c\\nu^+(A)\\) and \\((c\\nu)^-(A) = c\\nu^-(A)\\), so \\(|c\\nu|(A) = c\\nu^+(A) + c\\nu^-(A) = c|\\nu|(A)\\). If \\(c < 0\\): the Hahn decomposition for \\(c\\nu\\) is \\((N, P)\\) (positive and negative sets swap). Then \\((c\\nu)^+(A) = |c|\\nu^-(A)\\) and \\((c\\nu)^-(A) = |c|\\nu^+(A)\\), so \\(|c\\nu|(A) = |c|(\\nu^-(A) + \\nu^+(A)) = |c| \\cdot |\\nu|(A)\\).'
                }
            ]
        },

        // ===== SECTION 5 =====
        {
            id: 'ch07-sec05',
            title: 'Mutual Singularity and the Lebesgue Decomposition',
            content: `

<p class="section-bridge"><em>The Jordan decomposition produces two mutually singular measures. Mutual singularity, where two measures "live on disjoint sets," is a fundamental concept that extends well beyond the Jordan setting. In this final section, we study mutual singularity systematically and prove the Lebesgue decomposition theorem, which decomposes any \\(\\sigma\\)-finite measure into an absolutely continuous part and a singular part.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define mutual singularity, prove the Lebesgue decomposition theorem, and connect it to the Jordan decomposition and the upcoming Radon-Nikodym theorem.</p>

<h2>7.5 Mutual Singularity and the Lebesgue Decomposition</h2>

<h3>Mutual Singularity</h3>

<div class="definition">
<strong>Definition 7.13 (Mutual singularity).</strong>
Two measures \\(\\mu\\) and \\(\\nu\\) on \\((X, \\mathcal{A})\\) (either positive or signed) are called <em>mutually singular</em>, written \\(\\mu \\perp \\nu\\), if there exist disjoint measurable sets \\(A, B\\) with \\(A \\cup B = X\\) such that \\(\\mu\\) is concentrated on \\(A\\) and \\(\\nu\\) is concentrated on \\(B\\). That is,
\\[
|\\mu|(B) = 0 \\quad \\text{and} \\quad |\\nu|(A) = 0.
\\]
</div>

<p>Intuitively, mutually singular measures "live on different parts of the space." The measures cannot simultaneously charge the same sets.</p>

<div class="theorem">
<strong>Example 7.14.</strong>
<ol>
<li>The Dirac measure \\(\\delta_0\\) and Lebesgue measure \\(\\lambda\\) on \\(\\mathbb{R}\\) are mutually singular: \\(\\delta_0\\) is concentrated on \\(\\{0\\}\\) and \\(\\lambda(\\{0\\}) = 0\\).</li>
<li>Any discrete measure and any continuous measure are mutually singular.</li>
<li>The Cantor measure (supported on the Cantor set \\(C\\)) and Lebesgue measure are mutually singular, since \\(\\lambda(C) = 0\\).</li>
</ol>
</div>

<h3>Absolute Continuity</h3>

<div class="definition">
<strong>Definition 7.15 (Absolute continuity).</strong>
A signed measure \\(\\nu\\) is <em>absolutely continuous</em> with respect to a positive measure \\(\\mu\\), written \\(\\nu \\ll \\mu\\), if \\(\\mu(A) = 0\\) implies \\(\\nu(A) = 0\\) for every \\(A \\in \\mathcal{A}\\).
</div>

<p>Absolute continuity says that \\(\\nu\\) cannot charge sets that \\(\\mu\\) considers negligible. The Radon-Nikodym theorem (Chapter 8) will show that \\(\\nu \\ll \\mu\\) if and only if \\(\\nu\\) has a density with respect to \\(\\mu\\).</p>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The concepts of mutual singularity and absolute continuity are, in a sense, opposites. If \\(\\nu \\ll \\mu\\) and \\(\\nu \\perp \\mu\\), then \\(\\nu = 0\\). This is immediate: since \\(\\nu \\perp \\mu\\), there exists \\(A\\) with \\(\\mu(A) = 0\\) and \\(|\\nu|(A^c) = 0\\). Since \\(\\nu \\ll \\mu\\) and \\(\\mu(A) = 0\\), we get \\(|\\nu|(A) = 0\\). Hence \\(|\\nu|(X) = |\\nu|(A) + |\\nu|(A^c) = 0\\).</p>
    </div>
</div>

<h3>The Lebesgue Decomposition Theorem</h3>

<div class="theorem">
<strong>Theorem 7.16 (Lebesgue Decomposition).</strong>
Let \\(\\mu\\) be a \\(\\sigma\\)-finite positive measure and \\(\\nu\\) a \\(\\sigma\\)-finite signed measure on \\((X, \\mathcal{A})\\). Then there exist unique signed measures \\(\\nu_{ac}\\) and \\(\\nu_s\\) such that:
<ol>
<li>\\(\\nu = \\nu_{ac} + \\nu_s\\);</li>
<li>\\(\\nu_{ac} \\ll \\mu\\);</li>
<li>\\(\\nu_s \\perp \\mu\\).</li>
</ol>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p><strong>Existence (for finite positive \\(\\nu\\)):</strong> Consider the family \\(\\mathcal{F} = \\{f \\ge 0 : f \\text{ measurable}, \\int_A f\\,d\\mu \\le \\nu(A) \\text{ for all } A\\}\\). Let \\(s = \\sup_{f \\in \\mathcal{F}} \\int f\\,d\\mu\\). By taking a maximizing sequence \\(f_n\\) and replacing with \\(g_n = \\max(f_1, \\ldots, f_n)\\), one shows that a maximizer \\(f_0\\) exists (via the monotone convergence theorem). Set \\(\\nu_{ac}(A) = \\int_A f_0\\,d\\mu\\) and \\(\\nu_s = \\nu - \\nu_{ac}\\). Then \\(\\nu_{ac} \\ll \\mu\\) by construction, and \\(\\nu_s \\perp \\mu\\) because the maximality of \\(f_0\\) prevents \\(\\nu_s\\) from having any absolutely continuous component.</p>

        <p><strong>Uniqueness:</strong> Suppose \\(\\nu = \\nu_{ac} + \\nu_s = \\nu_{ac}' + \\nu_s'\\). Then \\(\\nu_{ac} - \\nu_{ac}' = \\nu_s' - \\nu_s\\). The left side is absolutely continuous with respect to \\(\\mu\\), and the right side is singular. A measure that is both absolutely continuous and singular must be zero. \\(\\square\\)</p>
    </div>
</div>

<h3>Connection to the Jordan Decomposition</h3>

<p>The Lebesgue decomposition and the Jordan decomposition address different structural questions:</p>

<ul>
<li>The <strong>Jordan decomposition</strong> splits a signed measure by <em>sign</em>: \\(\\nu = \\nu^+ - \\nu^-\\).</li>
<li>The <strong>Lebesgue decomposition</strong> splits a (signed) measure by <em>regularity</em> relative to a reference measure: \\(\\nu = \\nu_{ac} + \\nu_s\\).</li>
</ul>

<p>When combined with the Radon-Nikodym theorem (Chapter 8), the Lebesgue decomposition tells us that \\(\\nu_{ac}\\) has a density \\(f\\) with respect to \\(\\mu\\) (so \\(\\nu_{ac}(A) = \\int_A f\\,d\\mu\\)), while \\(\\nu_s\\) captures the "residual" part of \\(\\nu\\) that cannot be expressed as an integral against \\(\\mu\\).</p>

<div class="env-block remark">
    <div class="env-title">Remark (Probability interpretation)</div>
    <div class="env-body">
        <p>In probability, if \\(\\mu\\) is Lebesgue measure and \\(\\nu\\) is a probability measure, then \\(\\nu_{ac}\\) is the "continuous part" of \\(\\nu\\) (with a probability density function) and \\(\\nu_s\\) is the "singular part" (discrete atoms, Cantor-type measures, etc.). Every probability measure on \\(\\mathbb{R}\\) can be written as \\(\\nu = \\alpha \\nu_d + \\beta \\nu_{ac} + \\gamma \\nu_{sc}\\) where \\(\\nu_d\\) is discrete, \\(\\nu_{ac}\\) is absolutely continuous, and \\(\\nu_{sc}\\) is singular continuous, with \\(\\alpha + \\beta + \\gamma = 1\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'ch07-viz-lebesgue-decomposition',
                    title: 'Lebesgue Decomposition of a Measure',
                    description: 'A probability measure \\(\\nu\\) (white) decomposed into its absolutely continuous part \\(\\nu_{ac}\\) (blue, has density) and singular part \\(\\nu_s\\) (orange, point masses). Adjust the weight between the two components.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 380,
                            originX: 60, originY: 300, scale: 80
                        });
                        let weight = 0.6;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            const xMin = -1, xMax = 5;

                            // continuous density (absolutely continuous part)
                            const density = (x) => {
                                if (x < 0) return 0;
                                return weight * 0.8 * Math.exp(-0.8 * x);
                            };

                            // axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(540, 300); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(60, 20); ctx.stroke();

                            // tick marks
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (let x = 0; x <= 5; x++) {
                                const [sx] = viz.toScreen(x, 0);
                                ctx.fillText(x.toString(), sx, 305);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (let y = 0.2; y <= 1.0; y += 0.2) {
                                const [, sy] = viz.toScreen(0, y);
                                ctx.fillText(y.toFixed(1), 52, sy);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(60, sy); ctx.lineTo(540, sy); ctx.stroke();
                            }

                            // shade density
                            viz.shadeBetween(density, () => 0, 0, xMax, viz.colors.blue + '33');

                            // draw density curve
                            viz.drawFunction(density, xMin, xMax, viz.colors.blue, 2.5);

                            // draw point masses (singular part)
                            const atoms = [
                                { x: 1, m: (1 - weight) * 0.4 },
                                { x: 2.5, m: (1 - weight) * 0.35 },
                                { x: 4, m: (1 - weight) * 0.25 }
                            ];
                            for (const atom of atoms) {
                                const [sx, sy] = viz.toScreen(atom.x, 0);
                                const [, syTop] = viz.toScreen(0, atom.m);
                                // vertical line
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 3;
                                ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, syTop); ctx.stroke();
                                // arrow head
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.moveTo(sx, syTop);
                                ctx.lineTo(sx - 6, syTop + 10);
                                ctx.lineTo(sx + 6, syTop + 10);
                                ctx.closePath(); ctx.fill();
                                // label
                                ctx.fillStyle = viz.colors.orange; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                ctx.fillText(atom.m.toFixed(2), sx, syTop - 4);
                            }

                            // legend
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('v = v_ac + v_s', 350, 15);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('v_ac (density, weight ' + weight.toFixed(2) + ')', 350, 35);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('v_s (atoms, weight ' + (1 - weight).toFixed(2) + ')', 350, 55);

                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('v_ac << Lebesgue', 350, 82);
                            ctx.fillText('v_s _|_ Lebesgue', 350, 100);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'AC weight', 0.0, 1.0, weight, 0.05, v => { weight = v; draw(); });
                        return viz;
                    }
                },
                {
                    id: 'ch07-viz-singular-vs-ac',
                    title: 'Mutual Singularity: Measures on Disjoint Supports',
                    description: 'Two mutually singular measures live on disjoint sets. The blue measure charges only the left region; the red measure charges only the right region. Their supports are separated.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 340,
                            originX: 280, originY: 170, scale: 1
                        });
                        let separation = 0.5;

                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            const W = 560, H = 340;
                            const cx = W / 2, cy = H / 2 - 10;

                            // whole space ellipse
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.ellipse(cx, cy, 220, 130, 0, 0, Math.PI * 2);
                            ctx.stroke();

                            // set A (support of mu)
                            const offsetA = -80 * separation;
                            const offsetB = 80 * separation;

                            ctx.save();
                            ctx.beginPath();
                            ctx.ellipse(cx, cy, 220, 130, 0, 0, Math.PI * 2);
                            ctx.clip();

                            // A region
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.beginPath();
                            ctx.ellipse(cx + offsetA - 30, cy, 110 * (1 - separation * 0.3), 100, 0, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.stroke();

                            // B region
                            ctx.fillStyle = viz.colors.red + '33';
                            ctx.beginPath();
                            ctx.ellipse(cx + offsetB + 30, cy, 110 * (1 - separation * 0.3), 100, 0, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.stroke();

                            ctx.restore();

                            // labels
                            ctx.font = 'bold 16px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('A', cx + offsetA - 30, cy - 40);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('|mu|(B) = 0', cx + offsetA - 30, cy - 15);
                            ctx.fillText('mu lives here', cx + offsetA - 30, cy + 10);

                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('B', cx + offsetB + 30, cy - 40);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('|v|(A) = 0', cx + offsetB + 30, cy - 15);
                            ctx.fillText('v lives here', cx + offsetB + 30, cy + 10);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('X', cx + 210, cy - 120);

                            ctx.fillStyle = viz.colors.yellow; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('mu _|_ v : mutually singular', cx, cy + 150);
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('A \\u222A B = X,  A \\u2229 B = \\u2205', cx, cy + 170);
                        };

                        draw();
                        VizEngine.createSlider(controls, 'Separation', 0.0, 1.0, separation, 0.05, v => { separation = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that if \\(\\nu \\ll \\mu\\) and \\(\\nu \\perp \\mu\\), then \\(\\nu = 0\\).',
                    hint: 'Use the definitions directly: \\(\\nu \\perp \\mu\\) gives a decomposition \\(X = A \\cup B\\) with \\(\\mu(A) = 0\\) and \\(|\\nu|(B) = 0\\). Then use \\(\\nu \\ll \\mu\\).',
                    solution: 'Since \\(\\nu \\perp \\mu\\), there exist disjoint measurable sets \\(A, B\\) with \\(X = A \\cup B\\), \\(\\mu(A) = 0\\), and \\(|\\nu|(B) = 0\\). Since \\(\\nu \\ll \\mu\\) and \\(\\mu(A) = 0\\), we get \\(|\\nu|(A) = 0\\) (absolute continuity extends to the total variation). Therefore \\(|\\nu|(X) = |\\nu|(A) + |\\nu|(B) = 0\\), which implies \\(\\nu = 0\\).'
                },
                {
                    question: 'Show that the Lebesgue decomposition is unique.',
                    hint: 'Suppose \\(\\nu = \\nu_{ac} + \\nu_s = \\nu_{ac}\' + \\nu_s\'\\). Show that \\(\\nu_{ac} - \\nu_{ac}\'\\) is simultaneously absolutely continuous and singular with respect to \\(\\mu\\).',
                    solution: 'Suppose \\(\\nu_{ac} + \\nu_s = \\nu_{ac}\' + \\nu_s\'\\). Then \\(\\sigma := \\nu_{ac} - \\nu_{ac}\' = \\nu_s\' - \\nu_s\\). Since \\(\\nu_{ac} \\ll \\mu\\) and \\(\\nu_{ac}\' \\ll \\mu\\), their difference \\(\\sigma \\ll \\mu\\). Since \\(\\nu_s \\perp \\mu\\) and \\(\\nu_s\' \\perp \\mu\\), their difference \\(\\sigma \\perp \\mu\\). By the previous exercise, \\(\\sigma = 0\\). Hence \\(\\nu_{ac} = \\nu_{ac}\'\\) and \\(\\nu_s = \\nu_s\'\\).'
                },
                {
                    question: 'Let \\(\\nu\\) be a probability measure on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) with CDF \\(F(x) = \\frac{1}{2}(1 - e^{-x})\\mathbf{1}_{[0,\\infty)}(x) + \\frac{1}{2}\\mathbf{1}_{\\{0\\}}\\). Find the Lebesgue decomposition of \\(\\nu\\) with respect to Lebesgue measure.',
                    hint: 'Identify the atom at 0 and the continuous part separately.',
                    solution: 'The CDF has a jump of size \\(1/2\\) at \\(x = 0\\), indicating an atom: \\(\\nu(\\{0\\}) = 1/2\\). On \\((0, \\infty)\\), the CDF is \\(F(x) = \\frac{1}{2}(1 - e^{-x}) + \\frac{1}{2} = 1 - \\frac{1}{2}e^{-x}\\), which has density \\(f(x) = \\frac{1}{2}e^{-x}\\). So \\(\\nu_{ac}(A) = \\int_A \\frac{1}{2}e^{-x}\\mathbf{1}_{(0,\\infty)}(x)\\,dx\\) (absolutely continuous with respect to Lebesgue measure, with total mass \\(1/2\\)) and \\(\\nu_s = \\frac{1}{2}\\delta_0\\) (singular, concentrated on \\(\\{0\\}\\) which has Lebesgue measure zero). Then \\(\\nu = \\nu_{ac} + \\nu_s\\), \\(\\nu_{ac} \\ll \\lambda\\), and \\(\\nu_s \\perp \\lambda\\).'
                },
                {
                    question: 'Let \\(\\mu\\) and \\(\\nu\\) be finite positive measures with \\(\\nu \\ll \\mu\\). Show that for every \\(\\varepsilon > 0\\) there exists \\(\\delta > 0\\) such that \\(\\mu(A) < \\delta\\) implies \\(\\nu(A) < \\varepsilon\\).',
                    hint: 'Argue by contradiction. If no such \\(\\delta\\) exists, find sets \\(A_n\\) with \\(\\mu(A_n) < 2^{-n}\\) but \\(\\nu(A_n) \\ge \\varepsilon\\). Use the Borel-Cantelli-type argument: consider \\(\\limsup A_n\\).',
                    solution: 'Suppose not: there exists \\(\\varepsilon > 0\\) such that for all \\(n\\), there exists \\(A_n\\) with \\(\\mu(A_n) < 2^{-n}\\) and \\(\\nu(A_n) \\ge \\varepsilon\\). Let \\(B = \\limsup_n A_n = \\bigcap_{N=1}^{\\infty} \\bigcup_{n \\ge N} A_n\\). Then \\(\\mu(\\bigcup_{n \\ge N} A_n) \\le \\sum_{n \\ge N} 2^{-n} = 2^{1-N} \\to 0\\), so \\(\\mu(B) = 0\\). But \\(\\nu(\\bigcup_{n \\ge N} A_n) \\ge \\nu(A_N) \\ge \\varepsilon\\) for all \\(N\\), so \\(\\nu(B) = \\lim_N \\nu(\\bigcup_{n \\ge N} A_n) \\ge \\varepsilon > 0\\). This contradicts \\(\\nu \\ll \\mu\\) since \\(\\mu(B) = 0\\) but \\(\\nu(B) > 0\\).'
                }
            ]
        }
    ]
});
