window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'Outer Measures & Carath\u00e9odory\'s Extension',
    subtitle: 'From pre-measures on algebras to complete sigma-additive measures via outer measures and the Carath\u00e9odory criterion',
    sections: [

        // ============================================================
        // SECTION 1: Pre-measures on Algebras and Semirings
        // ============================================================
        {
            id: 'ch01-sec01',
            title: '1. Pre-measures on Algebras and Semirings',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>We want to assign "sizes" to sets in a way that respects disjoint additivity. But we cannot always start with a full \\(\\sigma\\)-algebra; in practice, measures are first defined on simpler collections (algebras or semirings) and then extended. A <strong>pre-measure</strong> is the starting point: a finitely or countably additive set function on a small collection. The central question of this chapter is: when can a pre-measure be extended to a genuine measure on the generated \\(\\sigma\\)-algebra?</p>
</div></div>

<h2>Semirings</h2>
<div class="env-block definition"><div class="env-title">Definition 1.1 (Semiring)</div><div class="env-body">
<p>A collection \\(\\mathcal{S} \\subseteq \\mathcal{P}(\\Omega)\\) is a <strong>semiring</strong> if:</p>
<ol>
<li>\\(\\emptyset \\in \\mathcal{S}\\);</li>
<li>\\(A, B \\in \\mathcal{S} \\implies A \\cap B \\in \\mathcal{S}\\);</li>
<li>For \\(A, B \\in \\mathcal{S}\\), the difference \\(A \\setminus B\\) can be written as a <em>finite disjoint</em> union of members of \\(\\mathcal{S}\\): \\(A \\setminus B = \\bigsqcup_{i=1}^{n} C_i\\) with \\(C_i \\in \\mathcal{S}\\).</li>
</ol>
</div></div>

<div class="env-block example"><div class="env-title">Example 1.2</div><div class="env-body">
<p>The collection \\(\\mathcal{S} = \\{(a,b] : -\\infty \\le a \\le b \\le \\infty\\} \\cup \\{\\emptyset\\}\\) of half-open intervals is a semiring on \\(\\mathbb{R}\\). Indeed, \\((a,b] \\cap (c,d] = (\\max(a,c), \\min(b,d)]\\) and \\((a,b] \\setminus (c,d]\\) decomposes into at most two half-open intervals.</p>
</div></div>

<h2>Pre-measures</h2>
<div class="env-block definition"><div class="env-title">Definition 1.3 (Pre-measure)</div><div class="env-body">
<p>Let \\(\\mathcal{A}\\) be an algebra on \\(\\Omega\\). A function \\(\\mu_0 : \\mathcal{A} \\to [0, \\infty]\\) is a <strong>pre-measure</strong> if:</p>
<ol>
<li>\\(\\mu_0(\\emptyset) = 0\\);</li>
<li><strong>Countable additivity on \\(\\mathcal{A}\\):</strong> whenever \\((A_n)_{n \\ge 1}\\) are pairwise disjoint sets in \\(\\mathcal{A}\\) with \\(\\bigsqcup_{n=1}^{\\infty} A_n \\in \\mathcal{A}\\), we have \\(\\mu_0\\!\\left(\\bigsqcup_{n=1}^{\\infty} A_n\\right) = \\sum_{n=1}^{\\infty} \\mu_0(A_n)\\).</li>
</ol>
</div></div>

<div class="env-block remark"><div class="env-title">Remark</div><div class="env-body">
<p>If \\(\\mathcal{A}\\) is only a semiring, the same definition applies but condition (2) is restricted to disjoint unions that happen to land back in \\(\\mathcal{S}\\). One can always extend a pre-measure on a semiring to the algebra it generates (by finite additivity), so there is no loss of generality in working with algebras.</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Proposition 1.4 (Monotonicity and Sub-additivity)</div><div class="env-body">
<p>Let \\(\\mu_0\\) be a pre-measure on an algebra \\(\\mathcal{A}\\). Then:</p>
<ol>
<li><strong>Monotonicity:</strong> \\(A \\subseteq B \\implies \\mu_0(A) \\le \\mu_0(B)\\).</li>
<li><strong>Finite sub-additivity:</strong> \\(\\mu_0(A \\cup B) \\le \\mu_0(A) + \\mu_0(B)\\).</li>
<li><strong>Continuity from below:</strong> If \\(A_n \\uparrow A\\) with all \\(A_n, A \\in \\mathcal{A}\\), then \\(\\mu_0(A_n) \\uparrow \\mu_0(A)\\).</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof sketch</div><div class="env-body">
<p>(1) Write \\(B = A \\sqcup (B \\setminus A)\\), so \\(\\mu_0(B) = \\mu_0(A) + \\mu_0(B \\setminus A) \\ge \\mu_0(A)\\). (2) \\(A \\cup B = A \\sqcup (B \\setminus A)\\), so \\(\\mu_0(A \\cup B) = \\mu_0(A) + \\mu_0(B \\setminus A) \\le \\mu_0(A) + \\mu_0(B)\\). (3) Define \\(B_1 = A_1\\), \\(B_n = A_n \\setminus A_{n-1}\\). Then \\(A = \\bigsqcup B_n\\) and \\(\\mu_0(A) = \\sum \\mu_0(B_n) = \\lim \\mu_0(A_n)\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="viz-placeholder" data-viz="ch01-viz01"></div>
`,
            visualizations: [
                {
                    id: 'ch01-viz01',
                    title: 'Pre-measure on Half-Open Intervals',
                    description: 'Visualize the Lebesgue pre-measure on half-open intervals. Drag endpoints to see how length changes, and observe finite additivity when intervals are split.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 300,
                            scale: 1, originX: 50, originY: 150
                        });
                        var c = viz.colors;
                        var a = 1, b = 4;
                        var splitPt = 2.5;
                        var showSplit = false;

                        var btnSplit = document.createElement('button');
                        btnSplit.textContent = 'Toggle Split';
                        btnSplit.onclick = function() { showSplit = !showSplit; draw(); };
                        controls.appendChild(btnSplit);

                        var sliderA = document.createElement('input');
                        sliderA.type = 'range'; sliderA.min = '0'; sliderA.max = '40';
                        sliderA.value = '10'; sliderA.style.width = '120px';
                        var labelA = document.createElement('span');
                        labelA.textContent = ' a=' + a.toFixed(1) + ' ';
                        controls.appendChild(labelA);
                        controls.appendChild(sliderA);

                        var sliderB = document.createElement('input');
                        sliderB.type = 'range'; sliderB.min = '0'; sliderB.max = '60';
                        sliderB.value = '40'; sliderB.style.width = '120px';
                        var labelB = document.createElement('span');
                        labelB.textContent = ' b=' + b.toFixed(1) + ' ';
                        controls.appendChild(labelB);
                        controls.appendChild(sliderB);

                        sliderA.oninput = function() {
                            a = parseInt(sliderA.value) / 10;
                            if (a >= b) a = b - 0.1;
                            splitPt = (a + b) / 2;
                            labelA.textContent = ' a=' + a.toFixed(1) + ' ';
                            draw();
                        };
                        sliderB.oninput = function() {
                            b = parseInt(sliderB.value) / 10;
                            if (b <= a) b = a + 0.1;
                            splitPt = (a + b) / 2;
                            labelB.textContent = ' b=' + b.toFixed(1) + ' ';
                            draw();
                        };

                        var scaleX = 90;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            // Number line
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(ox + 600, oy);
                            ctx.stroke();

                            // Ticks
                            ctx.fillStyle = c.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = 0; t <= 6; t++) {
                                var tx = ox + t * scaleX;
                                ctx.beginPath();
                                ctx.moveTo(tx, oy - 4);
                                ctx.lineTo(tx, oy + 4);
                                ctx.stroke();
                                ctx.fillText(t.toString(), tx, oy + 18);
                            }

                            if (!showSplit) {
                                // Single interval (a, b]
                                var x1 = ox + a * scaleX;
                                var x2 = ox + b * scaleX;
                                ctx.fillStyle = c.blue + '60';
                                ctx.fillRect(x1, oy - 30, x2 - x1, 25);
                                ctx.strokeStyle = c.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(x1, oy - 30, x2 - x1, 25);

                                // Open circle at a, closed at b
                                ctx.beginPath();
                                ctx.arc(x1, oy - 17, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = c.bg || '#1a1a2e';
                                ctx.fill();
                                ctx.strokeStyle = c.blue;
                                ctx.stroke();

                                ctx.beginPath();
                                ctx.arc(x2, oy - 17, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = c.blue;
                                ctx.fill();

                                ctx.fillStyle = c.text;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                var len = b - a;
                                ctx.fillText('(a, b] : length = ' + len.toFixed(2), ox + 300, oy - 50);
                            } else {
                                // Split into (a, s] and (s, b]
                                var x1 = ox + a * scaleX;
                                var xs = ox + splitPt * scaleX;
                                var x2 = ox + b * scaleX;

                                // First piece
                                ctx.fillStyle = c.blue + '50';
                                ctx.fillRect(x1, oy - 30, xs - x1, 25);
                                ctx.strokeStyle = c.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(x1, oy - 30, xs - x1, 25);

                                // Second piece
                                ctx.fillStyle = c.teal + '50';
                                ctx.fillRect(xs, oy - 30, x2 - xs, 25);
                                ctx.strokeStyle = c.teal;
                                ctx.strokeRect(xs, oy - 30, x2 - xs, 25);

                                // Endpoints
                                ctx.beginPath();
                                ctx.arc(x1, oy - 17, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = c.bg || '#1a1a2e';
                                ctx.fill();
                                ctx.strokeStyle = c.blue;
                                ctx.stroke();

                                ctx.beginPath();
                                ctx.arc(xs, oy - 17, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = c.blue;
                                ctx.fill();

                                ctx.beginPath();
                                ctx.arc(xs, oy - 17, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = c.bg || '#1a1a2e';
                                ctx.fill();
                                ctx.strokeStyle = c.teal;
                                ctx.stroke();

                                ctx.beginPath();
                                ctx.arc(x2, oy - 17, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = c.teal;
                                ctx.fill();

                                var l1 = (splitPt - a).toFixed(2);
                                var l2 = (b - splitPt).toFixed(2);
                                var total = (b - a).toFixed(2);
                                ctx.fillStyle = c.text;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(l1 + ' + ' + l2 + ' = ' + total + '  (finite additivity)', ox + 300, oy - 50);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that every algebra is a semiring.',
                    hint: 'In an algebra, \\(A \\setminus B = A \\cap B^c\\) is a single set in the algebra, which is a trivial disjoint union of one piece.',
                    solution: '<p>Let \\(\\mathcal{A}\\) be an algebra. (i) \\(\\emptyset \\in \\mathcal{A}\\) since \\(\\Omega \\in \\mathcal{A}\\) and \\(\\emptyset = \\Omega^c\\). (ii) \\(A \\cap B \\in \\mathcal{A}\\) by closure under finite intersections. (iii) \\(A \\setminus B = A \\cap B^c \\in \\mathcal{A}\\), which is a disjoint union of a single set in \\(\\mathcal{A}\\). Hence \\(\\mathcal{A}\\) satisfies all semiring axioms.</p>'
                },
                {
                    question: 'Let \\(\\mu_0\\) be a pre-measure on an algebra \\(\\mathcal{A}\\). Prove that \\(\\mu_0\\) is countably sub-additive: if \\(A \\subseteq \\bigcup_{n=1}^{\\infty} A_n\\) with \\(A, A_n \\in \\mathcal{A}\\), then \\(\\mu_0(A) \\le \\sum_{n=1}^{\\infty} \\mu_0(A_n)\\).',
                    hint: 'Disjointify using \\(B_n = A_n \\setminus \\bigcup_{k<n} A_k\\), then use monotonicity and countable additivity.',
                    solution: '<p>Define \\(B_1 = A_1 \\cap A\\) and \\(B_n = (A_n \\cap A) \\setminus \\bigcup_{k=1}^{n-1}(A_k \\cap A)\\). The \\(B_n\\) are pairwise disjoint, \\(B_n \\in \\mathcal{A}\\), and \\(A = \\bigsqcup B_n\\). By countable additivity \\(\\mu_0(A) = \\sum \\mu_0(B_n)\\). Since \\(B_n \\subseteq A_n\\), monotonicity gives \\(\\mu_0(B_n) \\le \\mu_0(A_n)\\), so \\(\\mu_0(A) \\le \\sum \\mu_0(A_n)\\).</p>'
                },
                {
                    question: 'Define \\(\\mu_0\\) on the algebra of finite disjoint unions of intervals \\((a_i, b_i] \\subseteq (0,1]\\) by \\(\\mu_0\\!\\left(\\bigsqcup (a_i,b_i]\\right) = \\sum (b_i - a_i)\\). Verify directly that \\(\\mu_0\\) is a pre-measure (in particular, check countable additivity).',
                    hint: 'For countable additivity, use the compactness argument: approximate open covers of closed sub-intervals by finite sub-covers, then invoke Heine-Borel.',
                    solution: '<p>Finite additivity is immediate from the definition. For countable additivity, suppose \\((a,b] = \\bigsqcup_{n=1}^{\\infty}(a_n, b_n]\\). We must show \\(b - a = \\sum(b_n - a_n)\\). The inequality \\(\\ge\\) follows from finite additivity (every finite partial union has measure \\(\\le b - a\\)). For \\(\\le\\), fix \\(\\varepsilon > 0\\). Shrink the left side to \\([a + \\varepsilon, b]\\) and expand each piece to \\((a_n, b_n + \\varepsilon/2^n)\\). By Heine-Borel, finitely many open intervals cover \\([a + \\varepsilon, b]\\), giving \\(b - a - \\varepsilon \\le \\sum(b_n - a_n) + \\varepsilon\\). Letting \\(\\varepsilon \\to 0\\) yields equality.</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Outer Measures: Definition and Construction
        // ============================================================
        {
            id: 'ch01-sec02',
            title: '2. Outer Measures: Definition and Construction',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>An outer measure is a "rough draft" of a measure: it assigns a size to <em>every</em> subset of \\(\\Omega\\), not just those in a \\(\\sigma\\)-algebra. The price of this generality is that we only get <strong>sub-additivity</strong> instead of additivity. The idea is to cover any set from outside using sets whose measure we already know, and take the infimum over all such covers.</p>
</div></div>

<h2>Definition of Outer Measure</h2>
<div class="env-block definition"><div class="env-title">Definition 2.1 (Outer Measure)</div><div class="env-body">
<p>A function \\(\\mu^* : \\mathcal{P}(\\Omega) \\to [0, \\infty]\\) is an <strong>outer measure</strong> if:</p>
<ol>
<li>\\(\\mu^*(\\emptyset) = 0\\);</li>
<li><strong>Monotonicity:</strong> \\(A \\subseteq B \\implies \\mu^*(A) \\le \\mu^*(B)\\);</li>
<li><strong>Countable sub-additivity:</strong> \\(\\mu^*\\!\\left(\\bigcup_{n=1}^{\\infty} A_n\\right) \\le \\sum_{n=1}^{\\infty} \\mu^*(A_n)\\).</li>
</ol>
<p>Note: additivity is <em>not</em> required. An outer measure is defined on <em>all</em> subsets.</p>
</div></div>

<h2>Construction from a Pre-measure</h2>
<div class="env-block theorem"><div class="env-title">Theorem 2.2 (Outer Measure from a Pre-measure)</div><div class="env-body">
<p>Let \\(\\mu_0\\) be a pre-measure on an algebra \\(\\mathcal{A}\\). For any \\(E \\subseteq \\Omega\\), define</p>
\\[ \\mu^*(E) = \\inf\\!\\left\\{ \\sum_{n=1}^{\\infty} \\mu_0(A_n) : E \\subseteq \\bigcup_{n=1}^{\\infty} A_n,\\; A_n \\in \\mathcal{A} \\right\\}. \\]
<p>Then \\(\\mu^*\\) is an outer measure on \\(\\Omega\\), and \\(\\mu^*\\big|_{\\mathcal{A}} = \\mu_0\\) (i.e., \\(\\mu^*\\) agrees with \\(\\mu_0\\) on \\(\\mathcal{A}\\)).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p><strong>(i)</strong> \\(\\mu^*(\\emptyset) = 0\\): cover \\(\\emptyset\\) by \\(A_n = \\emptyset\\) for all \\(n\\).</p>
<p><strong>(ii)</strong> Monotonicity: if \\(A \\subseteq B\\), every cover of \\(B\\) is a cover of \\(A\\), so the infimum over covers of \\(A\\) is at most that for \\(B\\).</p>
<p><strong>(iii)</strong> Countable sub-additivity: let \\(E = \\bigcup_n E_n\\). For each \\(n\\) and \\(\\varepsilon > 0\\), choose a cover \\((A_{n,k})_k\\) of \\(E_n\\) with \\(\\sum_k \\mu_0(A_{n,k}) \\le \\mu^*(E_n) + \\varepsilon/2^n\\). Then \\((A_{n,k})_{n,k}\\) covers \\(E\\), and \\(\\mu^*(E) \\le \\sum_{n,k} \\mu_0(A_{n,k}) \\le \\sum_n \\mu^*(E_n) + \\varepsilon\\). Let \\(\\varepsilon \\to 0\\).</p>
<p><strong>Agreement with \\(\\mu_0\\):</strong> For \\(A \\in \\mathcal{A}\\), we have \\(\\mu^*(A) \\le \\mu_0(A)\\) (take the cover \\(A_1 = A\\), \\(A_n = \\emptyset\\)). The reverse inequality \\(\\mu^*(A) \\ge \\mu_0(A)\\) follows from countable sub-additivity of \\(\\mu_0\\) on \\(\\mathcal{A}\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 2.3 (Lebesgue Outer Measure)</div><div class="env-body">
<p>Take \\(\\Omega = \\mathbb{R}\\), \\(\\mathcal{A}\\) the algebra of finite disjoint unions of half-open intervals, and \\(\\mu_0\\) the length function. The resulting outer measure \\(\\lambda^*\\) is the <strong>Lebesgue outer measure</strong>:</p>
\\[ \\lambda^*(E) = \\inf\\!\\left\\{ \\sum_{n=1}^{\\infty}(b_n - a_n) : E \\subseteq \\bigcup_{n=1}^{\\infty}(a_n, b_n] \\right\\}. \\]
<p>This is defined for every \\(E \\subseteq \\mathbb{R}\\), but it is additive only on the Lebesgue-measurable sets (identified by Carath\\(\\acute{\\text{e}}\\)odory's criterion below).</p>
</div></div>

<div class="viz-placeholder" data-viz="ch01-viz02"></div>
`,
            visualizations: [
                {
                    id: 'ch01-viz02',
                    title: 'Outer Measure via Interval Covers',
                    description: 'See how the outer measure of a set is computed by covering it with intervals and taking the infimum of total lengths. Add or remove covering intervals to approach the infimum.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 320,
                            scale: 1, originX: 50, originY: 200
                        });
                        var c = viz.colors;
                        var scaleX = 100;

                        // Target set: union of two small intervals
                        var targetPieces = [[0.5, 1.2], [2.0, 2.8]];
                        var trueLength = (1.2 - 0.5) + (2.8 - 2.0); // 1.5

                        // Covering intervals (user can cycle through refinements)
                        var coverSets = [
                            [[0.0, 3.5]],
                            [[0.2, 1.5], [1.8, 3.2]],
                            [[0.4, 1.3], [1.9, 2.9]],
                            [[0.5, 1.2], [2.0, 2.8]]
                        ];
                        var coverIdx = 0;

                        var btnRefine = document.createElement('button');
                        btnRefine.textContent = 'Refine Cover';
                        btnRefine.onclick = function() {
                            coverIdx = Math.min(coverIdx + 1, coverSets.length - 1);
                            draw();
                        };
                        controls.appendChild(btnRefine);

                        var btnReset = document.createElement('button');
                        btnReset.textContent = 'Reset';
                        btnReset.onclick = function() { coverIdx = 0; draw(); };
                        controls.appendChild(btnReset);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            // Number line
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(ox + 600, oy);
                            ctx.stroke();

                            ctx.fillStyle = c.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = 0; t <= 5; t++) {
                                var tx = ox + t * scaleX;
                                ctx.beginPath();
                                ctx.moveTo(tx, oy - 4);
                                ctx.lineTo(tx, oy + 4);
                                ctx.stroke();
                                ctx.fillText(t.toString(), tx, oy + 18);
                            }

                            // Draw target set
                            ctx.fillStyle = c.yellow + '70';
                            for (var i = 0; i < targetPieces.length; i++) {
                                var p = targetPieces[i];
                                ctx.fillRect(ox + p[0] * scaleX, oy - 25, (p[1] - p[0]) * scaleX, 20);
                            }
                            ctx.fillStyle = c.yellow;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Target set E (true measure = ' + trueLength.toFixed(2) + ')', ox, oy - 30);

                            // Draw covering intervals
                            var cover = coverSets[coverIdx];
                            var totalLen = 0;
                            ctx.fillStyle = c.blue + '40';
                            ctx.strokeStyle = c.blue;
                            ctx.lineWidth = 2;
                            for (var i = 0; i < cover.length; i++) {
                                var iv = cover[i];
                                var x1 = ox + iv[0] * scaleX;
                                var w = (iv[1] - iv[0]) * scaleX;
                                ctx.fillRect(x1, oy - 70, w, 25);
                                ctx.strokeRect(x1, oy - 70, w, 25);
                                totalLen += iv[1] - iv[0];
                            }

                            ctx.fillStyle = c.blue;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Cover #' + (coverIdx + 1) + ': total length = ' + totalLen.toFixed(2), ox, oy - 80);

                            // Excess
                            var excess = totalLen - trueLength;
                            ctx.fillStyle = excess < 0.01 ? c.green : c.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('Excess = ' + excess.toFixed(2) + (excess < 0.01 ? '  (infimum reached!)' : ''), ox, oy - 100);

                            // Title
                            ctx.fillStyle = c.text;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Outer Measure: inf over all covers', ox + 300, oy - 130);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show directly from the definition that if \\(\\mu^*\\) is an outer measure and \\(A \\subseteq B\\), then \\(\\mu^*(A) \\le \\mu^*(B)\\). Why is this not redundant with axiom (2)?',
                    hint: 'This is axiom (2) itself. The question asks: is it independent of axioms (1) and (3)?',
                    solution: '<p>Write \\(B = A \\cup (B \\setminus A)\\). By sub-additivity, \\(\\mu^*(B) \\le \\mu^*(A) + \\mu^*(B \\setminus A)\\). But this gives a bound on \\(\\mu^*(B)\\), not on \\(\\mu^*(A)\\). In fact, monotonicity does <em>not</em> follow from (1) and (3) alone (consider the function that assigns \\(0\\) to \\(\\emptyset\\) and \\(1\\) to all non-empty sets; it satisfies (1) and (3) but also monotonicity). However, monotonicity is logically independent in general: one can construct pathological set functions satisfying (1), (3) but not (2). It is explicitly included as an axiom for clarity.</p>'
                },
                {
                    question: 'Prove that the Lebesgue outer measure of a countable set \\(S \\subseteq \\mathbb{R}\\) is zero.',
                    hint: 'Cover the \\(n\\)-th point with an interval of length \\(\\varepsilon / 2^n\\).',
                    solution: '<p>Enumerate \\(S = \\{s_1, s_2, \\ldots\\}\\). For any \\(\\varepsilon > 0\\), cover \\(s_n\\) by \\((s_n - \\varepsilon/2^{n+1}, s_n + \\varepsilon/2^{n+1}]\\), which has length \\(\\varepsilon/2^n\\). Total covering length: \\(\\sum_{n=1}^{\\infty} \\varepsilon/2^n = \\varepsilon\\). Since \\(\\varepsilon\\) was arbitrary, \\(\\lambda^*(S) = 0\\).</p>'
                },
                {
                    question: 'Let \\(\\mu^*\\) be the outer measure constructed from a pre-measure \\(\\mu_0\\) on \\(\\mathcal{A}\\). Show that for any \\(A \\in \\mathcal{A}\\), \\(\\mu^*(A) = \\mu_0(A)\\). (This is the "agreement" part of Theorem 2.2.)',
                    hint: 'The inequality \\(\\mu^*(A) \\le \\mu_0(A)\\) is trivial. For the reverse, use countable sub-additivity of \\(\\mu_0\\).',
                    solution: '<p>\\(\\mu^*(A) \\le \\mu_0(A)\\): cover \\(A\\) by \\(A_1 = A, A_n = \\emptyset\\) for \\(n \\ge 2\\); the covering sum is \\(\\mu_0(A)\\). For the reverse: let \\((A_n) \\subseteq \\mathcal{A}\\) be any countable cover of \\(A\\). Then \\(A \\subseteq \\bigcup A_n\\), so by countable sub-additivity of \\(\\mu_0\\) on \\(\\mathcal{A}\\) (Proposition 1.4 applied to the disjointification within \\(\\mathcal{A}\\)), \\(\\mu_0(A) \\le \\sum \\mu_0(A_n)\\). Taking the infimum over all covers gives \\(\\mu_0(A) \\le \\mu^*(A)\\).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Caratheodory's Criterion and Measurable Sets
        // ============================================================
        {
            id: 'ch01-sec03',
            title: '3. Carath\u00e9odory\'s Criterion and Measurable Sets',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>An outer measure is defined on all subsets but is only sub-additive. Carath\\(\\acute{\\text{e}}\\)odory's brilliant idea is to <em>select</em> the sets for which \\(\\mu^*\\) is actually additive. These "well-behaved" sets form a \\(\\sigma\\)-algebra, and \\(\\mu^*\\) restricted to them is a genuine measure. The criterion is an internal splitting condition: a set \\(E\\) is measurable if it "splits" every test set cleanly.</p>
</div></div>

<h2>The Carath\\(\\acute{\\text{e}}\\)odory Criterion</h2>
<div class="env-block definition"><div class="env-title">Definition 3.1 (\\(\\mu^*\\)-Measurable Set)</div><div class="env-body">
<p>Let \\(\\mu^*\\) be an outer measure on \\(\\Omega\\). A set \\(E \\subseteq \\Omega\\) is <strong>\\(\\mu^*\\)-measurable</strong> (or Carath\\(\\acute{\\text{e}}\\)odory-measurable) if for every \\(T \\subseteq \\Omega\\):</p>
\\[ \\mu^*(T) = \\mu^*(T \\cap E) + \\mu^*(T \\cap E^c). \\]
<p>The collection of all \\(\\mu^*\\)-measurable sets is denoted \\(\\mathcal{M}(\\mu^*)\\).</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 3.2</div><div class="env-body">
<p>By sub-additivity, the inequality \\(\\mu^*(T) \\le \\mu^*(T \\cap E) + \\mu^*(T \\cap E^c)\\) always holds. So to check measurability, it suffices to verify \\(\\mu^*(T) \\ge \\mu^*(T \\cap E) + \\mu^*(T \\cap E^c)\\) for all \\(T\\) with \\(\\mu^*(T) < \\infty\\).</p>
</div></div>

<h2>The Main Theorem</h2>
<div class="env-block theorem"><div class="env-title">Theorem 3.3 (Carath\\(\\acute{\\text{e}}\\)odory)</div><div class="env-body">
<p>Let \\(\\mu^*\\) be an outer measure on \\(\\Omega\\). Then:</p>
<ol>
<li>\\(\\mathcal{M}(\\mu^*)\\) is a \\(\\sigma\\)-algebra;</li>
<li>\\(\\mu^*\\) restricted to \\(\\mathcal{M}(\\mu^*)\\) is a complete measure.</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof (sketch of key steps)</div><div class="env-body">
<p><strong>Step 1:</strong> \\(\\emptyset\\) and \\(\\Omega\\) are measurable (trivial). Complements: \\(E \\in \\mathcal{M} \\iff E^c \\in \\mathcal{M}\\) by symmetry of the criterion.</p>
<p><strong>Step 2 (closure under finite union):</strong> Let \\(E_1, E_2 \\in \\mathcal{M}\\). For any test set \\(T\\):</p>
\\[ \\mu^*(T) = \\mu^*(T \\cap E_1) + \\mu^*(T \\cap E_1^c). \\]
<p>Apply the criterion for \\(E_2\\) to the test set \\(T \\cap E_1^c\\):</p>
\\[ \\mu^*(T \\cap E_1^c) = \\mu^*(T \\cap E_1^c \\cap E_2) + \\mu^*(T \\cap E_1^c \\cap E_2^c). \\]
<p>So \\(\\mu^*(T) = \\mu^*(T \\cap E_1) + \\mu^*(T \\cap E_1^c \\cap E_2) + \\mu^*(T \\cap (E_1 \\cup E_2)^c)\\). The first two terms sum to at least \\(\\mu^*(T \\cap (E_1 \\cup E_2))\\) by sub-additivity, giving \\(\\mu^*(T) \\ge \\mu^*(T \\cap (E_1 \\cup E_2)) + \\mu^*(T \\cap (E_1 \\cup E_2)^c)\\).</p>
<p><strong>Step 3 (closure under countable union):</strong> For disjoint \\((E_n)\\) in \\(\\mathcal{M}\\), inductively show that for any \\(T\\):</p>
\\[ \\mu^*(T \\cap \\bigcup_{i=1}^{n} E_i) = \\sum_{i=1}^{n} \\mu^*(T \\cap E_i). \\]
<p>Pass \\(n \\to \\infty\\) and use sub-additivity to conclude \\(\\bigsqcup_{n=1}^{\\infty} E_n \\in \\mathcal{M}\\) and the restriction is countably additive.</p>
<p><strong>Completeness:</strong> If \\(\\mu^*(N) = 0\\) and \\(A \\subseteq N\\), then for any \\(T\\), \\(\\mu^*(T \\cap A) \\le \\mu^*(A) \\le \\mu^*(N) = 0\\), so \\(\\mu^*(T) \\le \\mu^*(T) + 0 = \\mu^*(T \\cap A^c) + \\mu^*(T \\cap A)\\). Hence \\(A \\in \\mathcal{M}\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="viz-placeholder" data-viz="ch01-viz03"></div>
`,
            visualizations: [
                {
                    id: 'ch01-viz03',
                    title: 'Carath\u00e9odory Splitting Condition',
                    description: 'Visualize how a measurable set E splits a test set T into two parts whose outer measures sum to the outer measure of T. Drag to move the splitting set.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 350, originY: 190
                        });
                        var c = viz.colors;

                        var splitX = 20; // vertical split line position
                        var dragging = false;

                        var info = document.createElement('span');
                        info.style.marginLeft = '10px';
                        controls.appendChild(info);

                        // T is a circle centered at origin
                        var tR = 120;
                        // E is everything to the left of splitX

                        function areaLeftOfLine(cx, cy, r, lineX) {
                            // approximate area of circle to the left of vertical line
                            var d = lineX - cx;
                            if (d >= r) return Math.PI * r * r;
                            if (d <= -r) return 0;
                            var theta = Math.acos(-d / r);
                            return r * r * (theta - Math.sin(theta) * Math.cos(theta));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            var totalArea = Math.PI * tR * tR;
                            var leftArea = areaLeftOfLine(0, 0, tR, splitX);
                            var rightArea = totalArea - leftArea;

                            // T circle
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(ox, oy, tR, 0, 2 * Math.PI);
                            ctx.stroke();

                            // Fill left part (T intersect E)
                            ctx.save();
                            ctx.beginPath();
                            ctx.arc(ox, oy, tR, 0, 2 * Math.PI);
                            ctx.clip();
                            ctx.fillStyle = c.blue + '50';
                            ctx.fillRect(0, 0, ox + splitX, viz.height);
                            ctx.fillStyle = c.teal + '50';
                            ctx.fillRect(ox + splitX, 0, viz.width, viz.height);
                            ctx.restore();

                            // Split line
                            ctx.strokeStyle = c.yellow;
                            ctx.lineWidth = 3;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(ox + splitX, oy - 160);
                            ctx.lineTo(ox + splitX, oy + 160);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = c.text;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('T', ox, oy - tR - 15);

                            ctx.fillStyle = c.yellow;
                            ctx.fillText('E boundary', ox + splitX, oy - 155);

                            ctx.fillStyle = c.blue;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillText('T \u2229 E', ox + splitX - 60, oy + 5);
                            ctx.fillStyle = c.teal;
                            ctx.fillText('T \u2229 E\u1d9c', ox + splitX + 60, oy + 5);

                            var lf = (leftArea / totalArea * 100).toFixed(1);
                            var rf = (rightArea / totalArea * 100).toFixed(1);
                            info.textContent = 'Left: ' + lf + '%  +  Right: ' + rf + '% = 100%  (splits perfectly)';

                            ctx.fillStyle = c.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Drag the yellow line to move the splitting set E', ox, oy + tR + 40);
                        }

                        container.addEventListener('mousedown', function(e) { dragging = true; });
                        container.addEventListener('mouseup', function(e) { dragging = false; });
                        container.addEventListener('mousemove', function(e) {
                            if (!dragging) return;
                            var rect = container.getBoundingClientRect();
                            splitX = (e.clientX - rect.left) - viz.originX;
                            splitX = Math.max(-150, Math.min(150, splitX));
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that every set of outer measure zero is \\(\\mu^*\\)-measurable.',
                    hint: 'If \\(\\mu^*(E) = 0\\), then \\(\\mu^*(T \\cap E) = 0\\) for any \\(T\\).',
                    solution: '<p>Let \\(\\mu^*(E) = 0\\). For any test set \\(T\\): \\(\\mu^*(T \\cap E) \\le \\mu^*(E) = 0\\), so \\(\\mu^*(T \\cap E) = 0\\). Also \\(T \\cap E^c \\subseteq T\\), so \\(\\mu^*(T \\cap E^c) \\le \\mu^*(T)\\). Combining: \\(\\mu^*(T \\cap E) + \\mu^*(T \\cap E^c) = 0 + \\mu^*(T \\cap E^c) \\le \\mu^*(T)\\). The reverse inequality holds by sub-additivity, so equality holds and \\(E \\in \\mathcal{M}(\\mu^*)\\).</p>'
                },
                {
                    question: 'Verify directly from the Carath\\(\\acute{\\text{e}}\\)odory criterion that \\(\\mathcal{M}(\\mu^*)\\) is closed under complements.',
                    hint: 'The criterion is symmetric in \\(E\\) and \\(E^c\\).',
                    solution: '<p>The Carath\\(\\acute{\\text{e}}\\)odory criterion states: \\(\\mu^*(T) = \\mu^*(T \\cap E) + \\mu^*(T \\cap E^c)\\) for all \\(T\\). Replacing \\(E\\) by \\(E^c\\), the condition becomes \\(\\mu^*(T) = \\mu^*(T \\cap E^c) + \\mu^*(T \\cap (E^c)^c) = \\mu^*(T \\cap E^c) + \\mu^*(T \\cap E)\\), which is identical. Hence \\(E \\in \\mathcal{M} \\iff E^c \\in \\mathcal{M}\\).</p>'
                },
                {
                    question: 'Let \\(\\mu^*\\) be an outer measure and \\(E_1, E_2 \\in \\mathcal{M}(\\mu^*)\\) with \\(E_1 \\cap E_2 = \\emptyset\\). Prove that \\(\\mu^*(T \\cap (E_1 \\cup E_2)) = \\mu^*(T \\cap E_1) + \\mu^*(T \\cap E_2)\\) for all \\(T\\).',
                    hint: 'Apply the Carath\\(\\acute{\\text{e}}\\)odory criterion for \\(E_1\\) with test set \\(T \\cap (E_1 \\cup E_2)\\).',
                    solution: '<p>Let \\(S = T \\cap (E_1 \\cup E_2)\\). Since \\(E_1 \\in \\mathcal{M}\\), we have \\(\\mu^*(S) = \\mu^*(S \\cap E_1) + \\mu^*(S \\cap E_1^c)\\). Now \\(S \\cap E_1 = T \\cap E_1\\) (since \\(E_1 \\subseteq E_1 \\cup E_2\\)) and \\(S \\cap E_1^c = T \\cap (E_1 \\cup E_2) \\cap E_1^c = T \\cap E_2\\) (since \\(E_1 \\cap E_2 = \\emptyset\\)). Therefore \\(\\mu^*(T \\cap (E_1 \\cup E_2)) = \\mu^*(T \\cap E_1) + \\mu^*(T \\cap E_2)\\).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 4: The Extension Theorem (Uniqueness via Pi-Lambda)
        // ============================================================
        {
            id: 'ch01-sec04',
            title: '4. The Extension Theorem (Uniqueness via \u03c0-\u03bb)',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>Sections 1-3 showed that a pre-measure on an algebra extends to a measure on a \\(\\sigma\\)-algebra (via the outer measure construction and Carath\\(\\acute{\\text{e}}\\)odory's theorem). But is the extension unique? If two measures agree on an algebra, must they agree on the generated \\(\\sigma\\)-algebra? The answer is yes (under a \\(\\sigma\\)-finiteness condition), and the elegant proof uses the \\(\\pi\\)-\\(\\lambda\\) theorem (Dynkin's theorem) from Chapter 0.</p>
</div></div>

<h2>The Carath\\(\\acute{\\text{e}}\\)odory Extension Theorem</h2>
<div class="env-block theorem"><div class="env-title">Theorem 4.1 (Carath\\(\\acute{\\text{e}}\\)odory Extension)</div><div class="env-body">
<p>Let \\(\\mu_0\\) be a pre-measure on an algebra \\(\\mathcal{A} \\subseteq \\mathcal{P}(\\Omega)\\). Then there exists a measure \\(\\mu\\) on \\(\\sigma(\\mathcal{A})\\) that extends \\(\\mu_0\\).</p>
<p>Moreover, if \\(\\mu_0\\) is <strong>\\(\\sigma\\)-finite</strong> (i.e., \\(\\Omega = \\bigcup_{n=1}^{\\infty} A_n\\) with \\(A_n \\in \\mathcal{A}\\) and \\(\\mu_0(A_n) < \\infty\\)), then the extension is <strong>unique</strong>.</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof (existence)</div><div class="env-body">
<p>Construct the outer measure \\(\\mu^*\\) from \\(\\mu_0\\) as in Theorem 2.2. By Carath\\(\\acute{\\text{e}}\\)odory's theorem (3.3), \\(\\mu^*|_{\\mathcal{M}(\\mu^*)}\\) is a complete measure. We claim \\(\\mathcal{A} \\subseteq \\mathcal{M}(\\mu^*)\\), so \\(\\sigma(\\mathcal{A}) \\subseteq \\mathcal{M}(\\mu^*)\\). Take \\(A \\in \\mathcal{A}\\) and any test set \\(T\\). By definition of \\(\\mu^*\\), for any \\(\\varepsilon > 0\\) choose \\((A_n) \\subseteq \\mathcal{A}\\) covering \\(T\\) with \\(\\sum \\mu_0(A_n) \\le \\mu^*(T) + \\varepsilon\\). Then \\(\\mu^*(T \\cap A) + \\mu^*(T \\cap A^c) \\le \\sum \\mu_0(A_n \\cap A) + \\sum \\mu_0(A_n \\cap A^c) = \\sum \\mu_0(A_n) \\le \\mu^*(T) + \\varepsilon\\). Let \\(\\varepsilon \\to 0\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<h2>Uniqueness via the \\(\\pi\\)-\\(\\lambda\\) Theorem</h2>
<div class="env-block theorem"><div class="env-title">Theorem 4.2 (Uniqueness)</div><div class="env-body">
<p>Let \\(\\mu, \\nu\\) be measures on \\(\\sigma(\\mathcal{P})\\) where \\(\\mathcal{P}\\) is a \\(\\pi\\)-system (closed under finite intersections). If \\(\\mu = \\nu\\) on \\(\\mathcal{P}\\) and there exists a sequence \\((P_n) \\subseteq \\mathcal{P}\\) with \\(P_n \\uparrow \\Omega\\) and \\(\\mu(P_n) < \\infty\\), then \\(\\mu = \\nu\\) on \\(\\sigma(\\mathcal{P})\\).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>Fix \\(n\\) and consider the collection \\(\\mathcal{L}_n = \\{A \\in \\sigma(\\mathcal{P}) : \\mu(A \\cap P_n) = \\nu(A \\cap P_n)\\}\\). We verify that \\(\\mathcal{L}_n\\) is a \\(\\lambda\\)-system (Dynkin class):</p>
<ul>
<li>\\(\\Omega \\in \\mathcal{L}_n\\) since \\(\\mu(P_n) = \\nu(P_n)\\) (as \\(P_n \\in \\mathcal{P}\\)).</li>
<li>Closure under proper differences: if \\(A \\subseteq B\\) and \\(A, B \\in \\mathcal{L}_n\\), then \\(\\mu((B \\setminus A) \\cap P_n) = \\mu(B \\cap P_n) - \\mu(A \\cap P_n) = \\nu(B \\cap P_n) - \\nu(A \\cap P_n) = \\nu((B \\setminus A) \\cap P_n)\\).</li>
<li>Closure under countable increasing unions: continuity from below.</li>
</ul>
<p>Since \\(\\mathcal{P} \\subseteq \\mathcal{L}_n\\) (\\(\\mathcal{P}\\) is a \\(\\pi\\)-system), Dynkin's \\(\\pi\\)-\\(\\lambda\\) theorem gives \\(\\sigma(\\mathcal{P}) \\subseteq \\mathcal{L}_n\\). So \\(\\mu(A \\cap P_n) = \\nu(A \\cap P_n)\\) for all \\(A \\in \\sigma(\\mathcal{P})\\). Letting \\(n \\to \\infty\\) and using continuity from below: \\(\\mu(A) = \\nu(A)\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 4.3</div><div class="env-body">
<p>The Lebesgue measure on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) is the unique measure satisfying \\(\\lambda((a,b]) = b - a\\). Uniqueness follows from Theorem 4.2 with the \\(\\pi\\)-system \\(\\{(a,b] : a < b\\}\\) and the exhaustion \\((-n, n] \\uparrow \\mathbb{R}\\).</p>
</div></div>

<div class="viz-placeholder" data-viz="ch01-viz04"></div>
`,
            visualizations: [
                {
                    id: 'ch01-viz04',
                    title: 'Extension Uniqueness: Pi-Lambda Argument',
                    description: 'Visualize how agreement on a pi-system (closed under intersections) forces agreement on the generated sigma-algebra via the lambda-system machinery.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 350, originY: 190
                        });
                        var c = viz.colors;

                        var step = 0;
                        var maxStep = 3;
                        var labels = [
                            'Start: two measures agree on a pi-system P',
                            'Build lambda-system L = {A : mu(A) = nu(A)}',
                            'P is subset of L, and L is a lambda-system',
                            'By pi-lambda theorem: sigma(P) is subset of L. Uniqueness!'
                        ];

                        var btnNext = document.createElement('button');
                        btnNext.textContent = 'Next Step';
                        btnNext.onclick = function() { step = Math.min(step + 1, maxStep); draw(); };
                        controls.appendChild(btnNext);

                        var btnReset = document.createElement('button');
                        btnReset.textContent = 'Reset';
                        btnReset.onclick = function() { step = 0; draw(); };
                        controls.appendChild(btnReset);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            // Draw nested sets as concentric regions
                            // sigma(P) - largest
                            if (step >= 3) {
                                ctx.fillStyle = c.green + '20';
                                ctx.beginPath();
                                ctx.ellipse(ox, oy, 250, 150, 0, 0, 2 * Math.PI);
                                ctx.fill();
                                ctx.strokeStyle = c.green;
                                ctx.lineWidth = 3;
                                ctx.stroke();
                                ctx.fillStyle = c.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('\u03c3(P) \u2286 L : uniqueness!', ox + 140, oy - 130);
                            }

                            // Lambda system
                            if (step >= 1) {
                                ctx.fillStyle = c.teal + '25';
                                ctx.beginPath();
                                ctx.ellipse(ox, oy, 200, 120, 0, 0, 2 * Math.PI);
                                ctx.fill();
                                ctx.strokeStyle = c.teal;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 4]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = c.teal;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.fillText('L = {A : \u03bc(A) = \u03bd(A)}', ox + 190, oy + 105);
                            }

                            // Pi system
                            ctx.fillStyle = c.blue + '35';
                            ctx.beginPath();
                            ctx.ellipse(ox, oy, 100, 65, 0, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.strokeStyle = c.blue;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            ctx.fillStyle = c.blue;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('P (\u03c0-system)', ox, oy - 5);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('\u03bc = \u03bd here', ox, oy + 15);

                            // Arrow showing P subset L
                            if (step >= 2) {
                                ctx.strokeStyle = c.yellow;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(ox + 105, oy - 30);
                                ctx.lineTo(ox + 150, oy - 60);
                                ctx.stroke();
                                ctx.fillStyle = c.yellow;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('P \u2286 L', ox + 155, oy - 55);
                            }

                            // Step label
                            ctx.fillStyle = c.text;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Step ' + (step + 1) + ': ' + labels[step], ox, oy + 165);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Why does the uniqueness proof require \\(\\sigma\\)-finiteness? Give an example of two distinct measures that agree on an algebra but not on the generated \\(\\sigma\\)-algebra.',
                    hint: 'Consider counting measure and a multiple of counting measure on an uncountable set, restricted to the co-countable algebra.',
                    solution: '<p>On \\(\\Omega = \\mathbb{R}\\), let \\(\\mathcal{A}\\) be the co-countable algebra. Define \\(\\mu(A) = 0\\) if \\(A\\) is countable, \\(\\mu(A) = \\infty\\) otherwise. Define \\(\\nu\\) identically. Both are pre-measures agreeing on \\(\\mathcal{A}\\), but \\(\\sigma(\\mathcal{A}) = \\mathcal{P}(\\mathbb{R})\\), and many distinct extensions exist (e.g., Lebesgue measure vs. twice Lebesgue measure both assign \\(\\infty\\) to all uncountable sets in \\(\\mathcal{A}\\)). The \\(\\pi\\)-\\(\\lambda\\) proof breaks down because we cannot find \\(P_n \\in \\mathcal{A}\\) with \\(P_n \\uparrow \\Omega\\) and \\(\\mu(P_n) < \\infty\\), so the subtraction \\(\\mu(B \\cap P_n) - \\mu(A \\cap P_n)\\) used to show closure under differences involves \\(\\infty - \\infty\\).</p>'
                },
                {
                    question: 'Let \\(\\mathcal{P} = \\{(-\\infty, x] : x \\in \\mathbb{R}\\}\\). Verify that \\(\\mathcal{P}\\) is a \\(\\pi\\)-system and that \\(\\sigma(\\mathcal{P}) = \\mathcal{B}(\\mathbb{R})\\). Conclude that a probability measure on \\(\\mathbb{R}\\) is determined by its CDF.',
                    hint: 'Check closure under intersections, and show that open intervals can be written using countable operations on half-lines.',
                    solution: '<p>\\((-\\infty, x] \\cap (-\\infty, y] = (-\\infty, \\min(x,y)]\\), so \\(\\mathcal{P}\\) is a \\(\\pi\\)-system. For the Borel \\(\\sigma\\)-algebra: \\((a, b] = (-\\infty, b] \\setminus (-\\infty, a] \\in \\sigma(\\mathcal{P})\\), so all half-open intervals are in \\(\\sigma(\\mathcal{P})\\). Open sets are countable unions of such intervals, giving \\(\\mathcal{B}(\\mathbb{R}) \\subseteq \\sigma(\\mathcal{P})\\). The reverse inclusion is clear since each \\((-\\infty, x]\\) is closed, hence Borel. By Theorem 4.2 with \\(P_n = (-\\infty, n]\\), a probability measure \\(P\\) on \\((\\mathbb{R}, \\mathcal{B})\\) is determined by \\(F(x) = P((-\\infty, x])\\).</p>'
                },
                {
                    question: 'State and prove the "monotone class" version of the uniqueness theorem (Halmos). How does it relate to the \\(\\pi\\)-\\(\\lambda\\) version?',
                    hint: 'A monotone class containing an algebra contains the generated \\(\\sigma\\)-algebra. Show that the two formulations are equivalent.',
                    solution: '<p><strong>Monotone class theorem:</strong> If \\(\\mathcal{A}\\) is an algebra and \\(\\mathcal{M}\\) is a monotone class (closed under increasing unions and decreasing intersections) with \\(\\mathcal{A} \\subseteq \\mathcal{M}\\), then \\(\\sigma(\\mathcal{A}) \\subseteq \\mathcal{M}\\). <em>Proof:</em> The smallest monotone class containing \\(\\mathcal{A}\\) is a \\(\\sigma\\)-algebra. One shows it is closed under complements and countable unions by using the algebra structure of \\(\\mathcal{A}\\) to bootstrap. <em>Relation to \\(\\pi\\)-\\(\\lambda\\):</em> An algebra is a \\(\\pi\\)-system. A \\(\\lambda\\)-system that is also a \\(\\pi\\)-system is a \\(\\sigma\\)-algebra, and a monotone class containing an algebra is a \\(\\lambda\\)-system. So the two theorems are essentially equivalent; the \\(\\pi\\)-\\(\\lambda\\) formulation is slightly more general since it starts with a \\(\\pi\\)-system rather than an algebra.</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Completions and Null Sets
        // ============================================================
        {
            id: 'ch01-sec05',
            title: '5. Completions and Null Sets',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>The Carath\\(\\acute{\\text{e}}\\)odory construction automatically produces a <strong>complete</strong> measure: every subset of a null set is measurable. However, the extension to \\(\\sigma(\\mathcal{A})\\) (rather than the full Carath\\(\\acute{\\text{e}}\\)odory \\(\\sigma\\)-algebra) may fail to be complete. The <strong>completion</strong> of a measure space formally adjoins all subsets of null sets, giving the largest \\(\\sigma\\)-algebra on which the measure extends in a natural way.</p>
</div></div>

<h2>Null Sets and Complete Measures</h2>
<div class="env-block definition"><div class="env-title">Definition 5.1</div><div class="env-body">
<p>Let \\((\\Omega, \\mathcal{F}, \\mu)\\) be a measure space.</p>
<ul>
<li>A set \\(N \\in \\mathcal{F}\\) is a <strong>\\(\\mu\\)-null set</strong> if \\(\\mu(N) = 0\\).</li>
<li>The measure is <strong>complete</strong> if for every null set \\(N\\) and every \\(A \\subseteq N\\), we have \\(A \\in \\mathcal{F}\\) (and consequently \\(\\mu(A) = 0\\)).</li>
</ul>
</div></div>

<div class="env-block example"><div class="env-title">Example 5.2</div><div class="env-body">
<p>The Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\) with Lebesgue measure is <em>not</em> complete. The Cantor set \\(C\\) has \\(\\lambda(C) = 0\\), but \\(C\\) has cardinality \\(2^{\\aleph_0}\\) and thus has subsets that are not Borel. The Lebesgue \\(\\sigma\\)-algebra \\(\\mathcal{L}\\) (the Carath\\(\\acute{\\text{e}}\\)odory \\(\\sigma\\)-algebra from the outer measure construction) <em>is</em> complete and strictly larger than \\(\\mathcal{B}(\\mathbb{R})\\).</p>
</div></div>

<h2>The Completion Construction</h2>
<div class="env-block definition"><div class="env-title">Definition 5.3 (Completion)</div><div class="env-body">
<p>Let \\((\\Omega, \\mathcal{F}, \\mu)\\) be a measure space. The <strong>completion</strong> is \\((\\Omega, \\overline{\\mathcal{F}}, \\bar{\\mu})\\) where:</p>
\\[ \\overline{\\mathcal{F}} = \\{A \\cup B : A \\in \\mathcal{F},\\; B \\subseteq N \\text{ for some } N \\in \\mathcal{F} \\text{ with } \\mu(N) = 0\\}, \\]
<p>and \\(\\bar{\\mu}(A \\cup B) = \\mu(A)\\).</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Theorem 5.4</div><div class="env-body">
<p>The completion \\((\\Omega, \\overline{\\mathcal{F}}, \\bar{\\mu})\\) is a well-defined complete measure space. Moreover:</p>
<ol>
<li>\\(\\overline{\\mathcal{F}}\\) is a \\(\\sigma\\)-algebra containing \\(\\mathcal{F}\\);</li>
<li>\\(\\bar{\\mu}\\) extends \\(\\mu\\);</li>
<li>\\(\\bar{\\mu}\\) is the unique complete measure on \\(\\overline{\\mathcal{F}}\\) that extends \\(\\mu\\).</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof (well-definedness)</div><div class="env-body">
<p>Suppose \\(A_1 \\cup B_1 = A_2 \\cup B_2\\) with \\(A_i \\in \\mathcal{F}\\) and \\(B_i \\subseteq N_i\\), \\(\\mu(N_i) = 0\\). Then \\(A_1 \\subseteq A_2 \\cup N_2\\), so \\(\\mu(A_1) \\le \\mu(A_2) + \\mu(N_2) = \\mu(A_2)\\). By symmetry, \\(\\mu(A_1) = \\mu(A_2)\\), so \\(\\bar{\\mu}\\) is well-defined.</p>
<p>For completeness: if \\(\\bar{\\mu}(E) = 0\\), then \\(E = A \\cup B\\) with \\(\\mu(A) = 0\\) and \\(B \\subseteq N\\), \\(\\mu(N) = 0\\). Any \\(S \\subseteq E\\) satisfies \\(S \\subseteq A \\cup N\\), and \\(\\mu(A \\cup N) = 0\\), so \\(S = \\emptyset \\cup S\\) with \\(S \\subseteq A \\cup N\\). Hence \\(S \\in \\overline{\\mathcal{F}}\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<h2>Relation to Carath\\(\\acute{\\text{e}}\\)odory</h2>
<div class="env-block theorem"><div class="env-title">Proposition 5.5</div><div class="env-body">
<p>Let \\(\\mu_0\\) be a \\(\\sigma\\)-finite pre-measure on \\(\\mathcal{A}\\), \\(\\mu^*\\) the outer measure, \\(\\mu = \\mu^*|_{\\sigma(\\mathcal{A})}\\), and \\(\\bar{\\mu}\\) its completion. Then:</p>
\\[ \\overline{\\sigma(\\mathcal{A})} = \\mathcal{M}(\\mu^*), \\qquad \\bar{\\mu} = \\mu^*|_{\\mathcal{M}(\\mu^*)}. \\]
<p>That is, the Carath\\(\\acute{\\text{e}}\\)odory measurable sets are exactly the completion of the Borel sets with respect to the measure.</p>
</div></div>

<div class="viz-placeholder" data-viz="ch01-viz05"></div>
`,
            visualizations: [
                {
                    id: 'ch01-viz05',
                    title: 'Completion of a Measure Space',
                    description: 'Visualize the relationship between the original sigma-algebra, its null sets, and the completed sigma-algebra. See how subsets of null sets are adjoined.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 350, originY: 200
                        });
                        var c = viz.colors;

                        var showCompletion = false;

                        var btnToggle = document.createElement('button');
                        btnToggle.textContent = 'Toggle Completion';
                        btnToggle.onclick = function() { showCompletion = !showCompletion; draw(); };
                        controls.appendChild(btnToggle);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            // Draw the sigma-algebra as a large rectangle
                            var sx = ox - 280, sy = oy - 160, sw = 560, sh = 300;
                            ctx.strokeStyle = c.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(sx, sy, sw, sh);
                            ctx.fillStyle = c.blue;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('F (sigma-algebra)', sx + 5, sy - 5);

                            // Draw some measurable sets
                            ctx.fillStyle = c.blue + '30';
                            ctx.fillRect(sx + 20, sy + 30, 150, 80);
                            ctx.strokeStyle = c.blue + '80';
                            ctx.strokeRect(sx + 20, sy + 30, 150, 80);
                            ctx.fillStyle = c.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('A (measurable)', sx + 95, sy + 75);

                            // Null set
                            ctx.fillStyle = c.yellow + '40';
                            ctx.beginPath();
                            ctx.ellipse(sx + 380, sy + 100, 60, 40, 0, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.strokeStyle = c.yellow;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            ctx.fillStyle = c.yellow;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('N (null, \u03bc=0)', sx + 380, sy + 100);

                            // Subset of null set
                            ctx.fillStyle = c.red + '40';
                            ctx.beginPath();
                            ctx.ellipse(sx + 395, sy + 110, 25, 15, 0.3, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.strokeStyle = c.red;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = c.red;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('B \u2286 N', sx + 395, sy + 115);

                            if (!showCompletion) {
                                ctx.fillStyle = c.red;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('B may NOT be in F (incomplete!)', ox, sy + 200);
                            } else {
                                // Show completed sigma-algebra
                                ctx.strokeStyle = c.green;
                                ctx.lineWidth = 3;
                                ctx.setLineDash([8, 4]);
                                ctx.strokeRect(sx - 15, sy - 15, sw + 30, sh + 30);
                                ctx.setLineDash([]);
                                ctx.fillStyle = c.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('F-bar (completion): F + all subsets of null sets', sx - 10, sy - 20);

                                ctx.fillStyle = c.green;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('Now B is in F-bar, with measure 0. Complete!', ox, sy + 200);

                                // Mark B as now included
                                ctx.strokeStyle = c.green;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.ellipse(sx + 395, sy + 110, 25, 15, 0.3, 0, 2 * Math.PI);
                                ctx.stroke();
                            }

                            // Title
                            ctx.fillStyle = c.text;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(showCompletion ? 'Completed Measure Space' : 'Incomplete Measure Space', ox, sy - 40);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the completion \\(\\overline{\\mathcal{F}}\\) is indeed a \\(\\sigma\\)-algebra.',
                    hint: 'Check closure under complements (write the complement using the decomposition \\(A \\cup B\\)) and closure under countable unions.',
                    solution: '<p>\\(\\Omega = \\Omega \\cup \\emptyset \\in \\overline{\\mathcal{F}}\\). <strong>Complements:</strong> If \\(E = A \\cup B\\) with \\(A \\in \\mathcal{F}\\), \\(B \\subseteq N\\), \\(\\mu(N) = 0\\), write \\(E^c = (A \\cup B)^c = A^c \\cap B^c\\). Now \\(A^c \\cap N^c \\subseteq E^c \\subseteq A^c\\), so \\(E^c = (A^c \\cap N^c) \\cup (E^c \\setminus (A^c \\cap N^c))\\). The remainder is a subset of \\(N\\), so \\(E^c \\in \\overline{\\mathcal{F}}\\). <strong>Countable unions:</strong> If \\(E_n = A_n \\cup B_n\\), then \\(\\bigcup E_n = (\\bigcup A_n) \\cup (\\bigcup B_n)\\), and \\(\\bigcup B_n \\subseteq \\bigcup N_n\\). Since \\(\\mu(\\bigcup N_n) \\le \\sum \\mu(N_n) = 0\\), this is in \\(\\overline{\\mathcal{F}}\\).</p>'
                },
                {
                    question: 'Let \\(\\lambda\\) be Lebesgue measure on \\(\\mathcal{B}(\\mathbb{R})\\). Show that the Lebesgue \\(\\sigma\\)-algebra \\(\\mathcal{L}\\) (the Carath\\(\\acute{\\text{e}}\\)odory \\(\\sigma\\)-algebra) satisfies \\(\\mathcal{L} = \\overline{\\mathcal{B}(\\mathbb{R})}\\). In particular, \\(\\mathcal{L} \\supsetneq \\mathcal{B}(\\mathbb{R})\\).',
                    hint: 'Use Proposition 5.5 and the fact that the Cantor set provides non-Borel subsets of a Borel null set.',
                    solution: '<p>By Proposition 5.5, \\(\\mathcal{M}(\\lambda^*) = \\overline{\\mathcal{B}(\\mathbb{R})}\\) (since \\(\\lambda\\) is \\(\\sigma\\)-finite on the algebra of half-open intervals). The Cantor set \\(C\\) satisfies \\(\\lambda(C) = 0\\) and \\(|C| = 2^{\\aleph_0}\\), so \\(C\\) has \\(2^{2^{\\aleph_0}}\\) subsets. Since \\(|\\mathcal{B}(\\mathbb{R})| = 2^{\\aleph_0}\\), there must exist subsets of \\(C\\) that are not Borel. These are in \\(\\mathcal{L}\\) (by completeness) but not in \\(\\mathcal{B}(\\mathbb{R})\\). Hence \\(\\mathcal{L} \\supsetneq \\mathcal{B}(\\mathbb{R})\\).</p>'
                },
                {
                    question: 'Prove: if \\((\\Omega, \\mathcal{F}, \\mu)\\) is complete and \\(f = g\\) \\(\\mu\\)-a.e. with \\(f\\) measurable, then \\(g\\) is measurable.',
                    hint: 'The set \\(\\{f \\neq g\\}\\) is null. Write \\(\\{g \\le t\\}\\) in terms of \\(\\{f \\le t\\}\\) and a subset of \\(\\{f \\neq g\\}\\).',
                    solution: '<p>Let \\(N = \\{\\omega : f(\\omega) \\neq g(\\omega)\\}\\), so \\(\\mu(N) = 0\\). For any \\(t \\in \\mathbb{R}\\): \\(\\{g \\le t\\} = (\\{g \\le t\\} \\cap N^c) \\cup (\\{g \\le t\\} \\cap N)\\). On \\(N^c\\), \\(g = f\\), so \\(\\{g \\le t\\} \\cap N^c = \\{f \\le t\\} \\cap N^c \\in \\mathcal{F}\\). The set \\(\\{g \\le t\\} \\cap N \\subseteq N\\) is a subset of a null set, hence in \\(\\mathcal{F}\\) by completeness. Therefore \\(\\{g \\le t\\} \\in \\mathcal{F}\\) for all \\(t\\), so \\(g\\) is measurable.</p>'
                }
            ]
        }

    ]
});
