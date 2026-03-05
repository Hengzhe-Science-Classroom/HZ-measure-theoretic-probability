window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Lebesgue & Lebesgue-Stieltjes Measures',
    subtitle: 'From outer measures to the canonical measure on the real line, distribution-induced measures, and pathological sets',
    sections: [

        // ============================================================
        // SECTION 1: Construction of Lebesgue Measure on R
        // ============================================================
        {
            id: 'ch02-sec01',
            title: '1. Construction of Lebesgue Measure',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>In Chapter 1 we built outer measures and established Caratheodory's extension theorem, which tells us that a pre-measure on an algebra extends uniquely to a measure on the generated sigma-algebra. In this section we apply that machinery to the most fundamental setting: assigning lengths to subsets of \\(\\mathbb{R}\\). The resulting object, <strong>Lebesgue measure</strong>, is the cornerstone of modern integration theory and the canonical example of a complete, translation-invariant measure.</p>
</div></div>

<h2>The Starting Point: Length of Intervals</h2>
<p>We begin with the most natural notion of size on \\(\\mathbb{R}\\): the length of an interval. For any interval \\(I\\) with endpoints \\(a \\le b\\) (whether open, closed, or half-open), define</p>
\\[ \\ell(I) = b - a. \\]
<p>Our goal is to extend this notion to as large a collection of subsets of \\(\\mathbb{R}\\) as possible.</p>

<h3>Step 1: Lebesgue Outer Measure</h3>
<div class="env-block definition"><div class="env-title">Definition 1.1 (Lebesgue Outer Measure)</div><div class="env-body">
<p>For any subset \\(A \\subseteq \\mathbb{R}\\), the <strong>Lebesgue outer measure</strong> of \\(A\\) is</p>
\\[ \\lambda^*(A) = \\inf \\left\\{ \\sum_{n=1}^{\\infty} (b_n - a_n) \\;:\\; A \\subseteq \\bigcup_{n=1}^{\\infty} (a_n, b_n) \\right\\}. \\]
<p>That is, we take the infimum over all countable covers of \\(A\\) by open intervals of the total length of the cover.</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark</div><div class="env-body">
<p>Using open intervals, closed intervals, or half-open intervals in the covering definition all yield the same outer measure. The choice of open intervals is conventional and technically convenient.</p>
</div></div>

<h3>Step 2: Caratheodory Measurability</h3>
<p>Recall from Chapter 1 that a set \\(E \\subseteq \\mathbb{R}\\) is <strong>Caratheodory measurable</strong> (or <strong>Lebesgue measurable</strong>) if for every \\(A \\subseteq \\mathbb{R}\\),</p>
\\[ \\lambda^*(A) = \\lambda^*(A \\cap E) + \\lambda^*(A \\cap E^c). \\]

<div class="env-block definition"><div class="env-title">Definition 1.2 (Lebesgue Sigma-Algebra and Lebesgue Measure)</div><div class="env-body">
<p>The collection \\(\\mathcal{L}\\) of all Lebesgue measurable subsets of \\(\\mathbb{R}\\) forms a sigma-algebra. The restriction \\(\\lambda = \\lambda^*|_{\\mathcal{L}}\\) is a complete measure called <strong>Lebesgue measure</strong>.</p>
</div></div>

<h3>Step 3: The Extension Route</h3>
<p>The construction can equivalently be viewed through the lens of Caratheodory extension:</p>
<ol>
<li>Start with the algebra \\(\\mathcal{A}\\) of finite disjoint unions of half-open intervals \\((a, b]\\).</li>
<li>Define the pre-measure \\(\\mu_0((a,b]) = b - a\\).</li>
<li>Verify \\(\\mu_0\\) is sigma-finite and sigma-additive on \\(\\mathcal{A}\\) (the key step uses the Heine-Borel theorem).</li>
<li>Apply Caratheodory's extension to obtain a measure on \\(\\sigma(\\mathcal{A}) = \\mathcal{B}(\\mathbb{R})\\), the Borel sigma-algebra.</li>
<li>Complete the measure to get \\((\\mathbb{R}, \\mathcal{L}, \\lambda)\\).</li>
</ol>

<div class="env-block theorem"><div class="env-title">Theorem 1.3 (Existence and Uniqueness of Lebesgue Measure)</div><div class="env-body">
<p>There exists a unique complete measure \\(\\lambda\\) on \\((\\mathbb{R}, \\mathcal{L})\\) such that \\(\\lambda((a,b]) = b - a\\) for all \\(-\\infty < a \\le b < \\infty\\). This measure is sigma-finite.</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof (Sketch)</div><div class="env-body">
<p><em>Sigma-additivity on \\(\\mathcal{A}\\):</em> Let \\((a,b] = \\bigsqcup_{n=1}^{\\infty} (a_n, b_n]\\). By monotone convergence of partial sums it suffices to show \\(b - a \\le \\sum (b_n - a_n)\\). Fix \\(\\varepsilon > 0\\). Replace \\((a,b]\\) by \\([a + \\varepsilon, b]\\) (compact) and each \\((a_n, b_n]\\) by \\((a_n, b_n + \\varepsilon/2^n)\\) (open). By Heine-Borel, finitely many of these open intervals cover \\([a + \\varepsilon, b]\\), giving \\(b - a - \\varepsilon \\le \\sum (b_n - a_n + \\varepsilon/2^n)\\). Sending \\(\\varepsilon \\to 0\\) yields the result.</p>
<p><em>Uniqueness:</em> Since \\(\\mathcal{A}\\) is an algebra generating \\(\\mathcal{B}(\\mathbb{R})\\) and \\(\\mu_0\\) is sigma-finite, uniqueness follows from the Hahn extension theorem (or Dynkin's pi-lambda theorem from Chapter 0).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<h3>Basic Computations</h3>
<div class="env-block example"><div class="env-title">Example 1.4</div><div class="env-body">
<p><strong>Lebesgue measure of countable sets.</strong> If \\(A = \\{q_1, q_2, \\ldots\\}\\) is countable, then \\(\\lambda(A) = 0\\). Indeed, for any \\(\\varepsilon > 0\\), cover \\(q_n\\) by an interval of length \\(\\varepsilon / 2^n\\). The total length is \\(\\varepsilon\\), so \\(\\lambda^*(A) \\le \\varepsilon\\). In particular, \\(\\lambda(\\mathbb{Q}) = 0\\).</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 1.5</div><div class="env-body">
<p><strong>Lebesgue measure of open sets.</strong> Every open set \\(U \\subseteq \\mathbb{R}\\) can be written as a countable disjoint union of open intervals: \\(U = \\bigsqcup_n (a_n, b_n)\\). Hence \\(\\lambda(U) = \\sum_n (b_n - a_n)\\).</p>
</div></div>

<div class="viz-placeholder" data-viz="ch02-viz01"></div>
`,
            visualizations: [
                {
                    id: 'ch02-viz01',
                    title: 'Lebesgue Measure of Intervals and Unions',
                    description: 'Drag the endpoints to change intervals. The visualization shows how Lebesgue measure computes the total length of a union of intervals, handling overlaps correctly.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 340,
                            scale: 60, originX: 80, originY: 170
                        });
                        var c = viz.colors;

                        var intervals = [
                            { a: 0.5, b: 2.5 },
                            { a: 1.8, b: 4.0 },
                            { a: 5.0, b: 7.0 }
                        ];

                        var dragA1 = viz.addDraggable('a1', intervals[0].a, 0, c.blue, 7, function(x) { intervals[0].a = Math.min(x, intervals[0].b - 0.1); draw(); });
                        var dragB1 = viz.addDraggable('b1', intervals[0].b, 0, c.blue, 7, function(x) { intervals[0].b = Math.max(x, intervals[0].a + 0.1); draw(); });
                        var dragA2 = viz.addDraggable('a2', intervals[1].a, 0, c.teal, 7, function(x) { intervals[1].a = Math.min(x, intervals[1].b - 0.1); draw(); });
                        var dragB2 = viz.addDraggable('b2', intervals[1].b, 0, c.teal, 7, function(x) { intervals[1].b = Math.max(x, intervals[1].a + 0.1); draw(); });
                        var dragA3 = viz.addDraggable('a3', intervals[2].a, 0, c.orange, 7, function(x) { intervals[2].a = Math.min(x, intervals[2].b - 0.1); draw(); });
                        var dragB3 = viz.addDraggable('b3', intervals[2].b, 0, c.orange, 7, function(x) { intervals[2].b = Math.max(x, intervals[2].a + 0.1); draw(); });

                        function computeUnionMeasure(intrvls) {
                            var sorted = intrvls.slice().sort(function(u, v) { return u.a - v.a; });
                            var merged = [];
                            for (var i = 0; i < sorted.length; i++) {
                                var cur = { a: sorted[i].a, b: sorted[i].b };
                                while (i + 1 < sorted.length && sorted[i + 1].a <= cur.b) {
                                    cur.b = Math.max(cur.b, sorted[i + 1].b);
                                    i++;
                                }
                                merged.push(cur);
                            }
                            var total = 0;
                            for (var j = 0; j < merged.length; j++) {
                                total += merged[j].b - merged[j].a;
                            }
                            return { merged: merged, total: total };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Number line
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 1.5;
                            var yLine = viz.originY;
                            ctx.beginPath();
                            ctx.moveTo(20, yLine);
                            ctx.lineTo(viz.width - 20, yLine);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = c.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = -1; t <= 10; t++) {
                                var sx = viz.originX + t * viz.scale;
                                if (sx < 15 || sx > viz.width - 15) continue;
                                ctx.beginPath();
                                ctx.moveTo(sx, yLine - 3);
                                ctx.lineTo(sx, yLine + 3);
                                ctx.strokeStyle = c.axis;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(String(t), sx, yLine + 8);
                            }

                            // Draw individual intervals
                            var colors = [c.blue, c.teal, c.orange];
                            var labels = ['I1', 'I2', 'I3'];
                            for (var k = 0; k < intervals.length; k++) {
                                var iv = intervals[k];
                                var sx1 = viz.originX + iv.a * viz.scale;
                                var sx2 = viz.originX + iv.b * viz.scale;
                                var yOff = -30 - k * 25;
                                ctx.fillStyle = colors[k] + '44';
                                ctx.fillRect(sx1, yLine + yOff - 8, sx2 - sx1, 16);
                                ctx.strokeStyle = colors[k];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(sx1, yLine + yOff);
                                ctx.lineTo(sx2, yLine + yOff);
                                ctx.stroke();
                                ctx.fillStyle = colors[k];
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(labels[k] + ' = (' + iv.a.toFixed(1) + ', ' + iv.b.toFixed(1) + ')', (sx1 + sx2) / 2, yLine + yOff - 18);
                                ctx.fillText('len = ' + (iv.b - iv.a).toFixed(2), (sx1 + sx2) / 2, yLine + yOff + 18);
                            }

                            // Draw merged union
                            var result = computeUnionMeasure(intervals);
                            var yUnion = yLine + 40;
                            for (var m = 0; m < result.merged.length; m++) {
                                var seg = result.merged[m];
                                var ux1 = viz.originX + seg.a * viz.scale;
                                var ux2 = viz.originX + seg.b * viz.scale;
                                ctx.fillStyle = c.green + '55';
                                ctx.fillRect(ux1, yUnion - 8, ux2 - ux1, 16);
                                ctx.strokeStyle = c.green;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(ux1, yUnion);
                                ctx.lineTo(ux2, yUnion);
                                ctx.stroke();
                            }

                            // Summary
                            var sumNaive = 0;
                            for (var n = 0; n < intervals.length; n++) {
                                sumNaive += intervals[n].b - intervals[n].a;
                            }
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Sum of individual lengths: ' + sumNaive.toFixed(2), 30, yUnion + 25);
                            ctx.fillStyle = c.green;
                            ctx.fillText('Lebesgue measure of union: ' + result.total.toFixed(2), 30, yUnion + 48);

                            if (Math.abs(sumNaive - result.total) > 0.01) {
                                ctx.fillStyle = c.yellow;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('Overlap detected: measure is subadditive!', 30, yUnion + 72);
                            }

                            // Update draggable positions
                            dragA1.x = intervals[0].a; dragA1.y = 0;
                            dragB1.x = intervals[0].b; dragB1.y = 0;
                            dragA2.x = intervals[1].a; dragA2.y = 0;
                            dragB2.x = intervals[1].b; dragB2.y = 0;
                            dragA3.x = intervals[2].a; dragA3.y = 0;
                            dragB3.x = intervals[2].b; dragB3.y = 0;
                            viz.drawDraggables();
                        }

                        draw();
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that for any \\(\\varepsilon > 0\\), there exists an open set \\(U \\supseteq \\mathbb{Q} \\cap [0,1]\\) with \\(\\lambda(U) < \\varepsilon\\). Conclude that \\(\\lambda(\\mathbb{Q} \\cap [0,1]) = 0\\).',
                    hint: 'Enumerate the rationals in \\([0,1]\\) as \\(\\{q_1, q_2, \\ldots\\}\\) and cover \\(q_n\\) with an interval of carefully chosen length.',
                    solution: '<p>Let \\(\\{q_1, q_2, \\ldots\\}\\) be an enumeration of \\(\\mathbb{Q} \\cap [0,1]\\). For each \\(n\\), let \\(I_n = (q_n - \\varepsilon/2^{n+1}, q_n + \\varepsilon/2^{n+1})\\). Then \\(U = \\bigcup_{n=1}^\\infty I_n\\) is open and contains \\(\\mathbb{Q} \\cap [0,1]\\). By subadditivity, \\(\\lambda(U) \\le \\sum_{n=1}^\\infty \\lambda(I_n) = \\sum_{n=1}^\\infty \\varepsilon/2^n = \\varepsilon\\). Since \\(\\varepsilon > 0\\) was arbitrary, \\(\\lambda(\\mathbb{Q} \\cap [0,1]) = 0\\).</p>'
                },
                {
                    question: 'Prove that if \\(A \\subseteq \\mathbb{R}\\) satisfies \\(\\lambda^*(A) = 0\\), then \\(A\\) is Lebesgue measurable.',
                    hint: 'Use the Caratheodory criterion. Show that for any test set \\(T\\), \\(\\lambda^*(T \\cap A) \\le \\lambda^*(A) = 0\\).',
                    solution: '<p>For any \\(T \\subseteq \\mathbb{R}\\), we need \\(\\lambda^*(T) \\ge \\lambda^*(T \\cap A) + \\lambda^*(T \\cap A^c)\\). Since \\(T \\cap A \\subseteq A\\) and outer measure is monotone, \\(\\lambda^*(T \\cap A) \\le \\lambda^*(A) = 0\\). Also \\(T \\cap A^c \\subseteq T\\), so \\(\\lambda^*(T \\cap A^c) \\le \\lambda^*(T)\\). Combining: \\(\\lambda^*(T \\cap A) + \\lambda^*(T \\cap A^c) = 0 + \\lambda^*(T \\cap A^c) \\le \\lambda^*(T)\\). The reverse inequality is automatic from subadditivity, so equality holds. Thus \\(A\\) is Caratheodory measurable.</p>'
                },
                {
                    question: 'Let \\(C \\subseteq [0,1]\\) be a Lebesgue measurable set with \\(\\lambda(C) = 1\\). Show that \\(C\\) is dense in \\([0,1]\\).',
                    hint: 'If \\(C\\) is not dense, there exists an interval \\((a,b) \\subseteq [0,1]\\) with \\((a,b) \\cap C = \\emptyset\\). Use this to derive a contradiction with \\(\\lambda(C) = 1\\).',
                    solution: '<p>Suppose \\(C\\) is not dense in \\([0,1]\\). Then there exists \\((a,b) \\subseteq [0,1]\\) with \\(C \\cap (a,b) = \\emptyset\\). So \\(C \\subseteq [0,1] \\setminus (a,b)\\). Then \\(\\lambda(C) \\le \\lambda([0,1] \\setminus (a,b)) = 1 - (b-a) < 1\\), contradicting \\(\\lambda(C) = 1\\).</p>'
                },
                {
                    question: 'Show that the Lebesgue sigma-algebra \\(\\mathcal{L}\\) strictly contains the Borel sigma-algebra \\(\\mathcal{B}(\\mathbb{R})\\). (Hint: use cardinality arguments.)',
                    hint: 'The Cantor set has measure zero, so all its subsets are Lebesgue measurable. How many subsets does the Cantor set have? How does this compare with \\(|\\mathcal{B}(\\mathbb{R})|\\)?',
                    solution: '<p>The Cantor set \\(\\mathcal{C}\\) is uncountable (it has cardinality \\(\\mathfrak{c} = 2^{\\aleph_0}\\)) and \\(\\lambda(\\mathcal{C}) = 0\\). Since Lebesgue measure is complete, every subset of \\(\\mathcal{C}\\) is Lebesgue measurable. Thus \\(|\\mathcal{L}| \\ge 2^{\\mathfrak{c}} = 2^{2^{\\aleph_0}}\\). However, \\(|\\mathcal{B}(\\mathbb{R})| = \\mathfrak{c} = 2^{\\aleph_0}\\). Since \\(2^{\\mathfrak{c}} > \\mathfrak{c}\\), we have \\(\\mathcal{L} \\supsetneq \\mathcal{B}(\\mathbb{R})\\).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Properties: Translation Invariance, Regularity
        // ============================================================
        {
            id: 'ch02-sec02',
            title: '2. Translation Invariance and Regularity',
            content: `
<h2>Translation Invariance</h2>
<p>One of the most distinctive properties of Lebesgue measure is its invariance under translations. Geometrically, shifting a set does not change its size.</p>

<div class="env-block theorem"><div class="env-title">Theorem 2.1 (Translation Invariance)</div><div class="env-body">
<p>For any Lebesgue measurable set \\(E\\) and any \\(t \\in \\mathbb{R}\\), the translated set \\(E + t = \\{x + t : x \\in E\\}\\) is Lebesgue measurable and</p>
\\[ \\lambda(E + t) = \\lambda(E). \\]
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>It suffices to show \\(\\lambda^*(A + t) = \\lambda^*(A)\\) for all \\(A \\subseteq \\mathbb{R}\\). If \\(A \\subseteq \\bigcup_n (a_n, b_n)\\), then \\(A + t \\subseteq \\bigcup_n (a_n + t, b_n + t)\\) and the total length is the same: \\(\\sum (b_n - a_n)\\). Taking infima gives \\(\\lambda^*(A + t) \\le \\lambda^*(A)\\). Replacing \\(A\\) by \\(A + t\\) and \\(t\\) by \\(-t\\) gives the reverse inequality. For measurability, if \\(E\\) satisfies the Caratheodory condition for test set \\(T\\), then \\(E + t\\) satisfies it for \\(T + t\\), and we have shown outer measure is translation-invariant.</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark (Uniqueness via Translation Invariance)</div><div class="env-body">
<p>Lebesgue measure is (up to a positive multiplicative constant) the <em>unique</em> translation-invariant Borel measure on \\(\\mathbb{R}\\) that assigns finite measure to bounded sets. This deep fact is a special case of the Haar measure theorem on locally compact groups.</p>
</div></div>

<h2>Scaling Behavior</h2>
<div class="env-block theorem"><div class="env-title">Theorem 2.2 (Dilation Property)</div><div class="env-body">
<p>For any Lebesgue measurable set \\(E\\) and any \\(c \\in \\mathbb{R} \\setminus \\{0\\}\\),</p>
\\[ \\lambda(cE) = |c| \\, \\lambda(E), \\]
<p>where \\(cE = \\{cx : x \\in E\\}\\).</p>
</div></div>

<h2>Regularity Properties</h2>
<p>Lebesgue measure enjoys powerful approximation properties that connect it to the topology of \\(\\mathbb{R}\\). These are known as <strong>regularity</strong> properties.</p>

<div class="env-block theorem"><div class="env-title">Theorem 2.3 (Regularity of Lebesgue Measure)</div><div class="env-body">
<p>For any Lebesgue measurable set \\(E\\) with \\(\\lambda(E) < \\infty\\):</p>
<ol>
<li><strong>Outer regularity:</strong> \\(\\lambda(E) = \\inf\\{\\lambda(U) : U \\supseteq E, \\; U \\text{ open}\\}\\).</li>
<li><strong>Inner regularity:</strong> \\(\\lambda(E) = \\sup\\{\\lambda(K) : K \\subseteq E, \\; K \\text{ compact}\\}\\).</li>
<li><strong>Approximation by finite unions of intervals:</strong> For every \\(\\varepsilon > 0\\), there exists a finite union \\(F\\) of open intervals such that \\(\\lambda(E \\triangle F) < \\varepsilon\\).</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof of (1)</div><div class="env-body">
<p>Given \\(\\varepsilon > 0\\), by definition of outer measure there exist open intervals \\((a_n, b_n)\\) with \\(E \\subseteq U := \\bigcup_n (a_n, b_n)\\) and \\(\\sum (b_n - a_n) < \\lambda^*(E) + \\varepsilon = \\lambda(E) + \\varepsilon\\). Since \\(U\\) is open and \\(\\lambda(U) \\le \\sum(b_n - a_n) < \\lambda(E) + \\varepsilon\\), we have the outer regularity.</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 2.4 (Approximation in Action)</div><div class="env-body">
<p>Consider the irrational numbers in \\([0,1]\\): \\(E = [0,1] \\setminus \\mathbb{Q}\\). Then \\(\\lambda(E) = 1\\). For inner approximation, take \\(K_n = [0,1] \\setminus \\bigcup_{k=1}^n (q_k - 1/2^{k+n}, q_k + 1/2^{k+n})\\) where \\(\\{q_k\\}\\) enumerates \\(\\mathbb{Q} \\cap [0,1]\\). Each \\(K_n\\) is compact and \\(\\lambda(K_n) \\ge 1 - 2/2^n \\to 1\\).</p>
</div></div>

<h2>Continuity Properties</h2>
<div class="env-block theorem"><div class="env-title">Theorem 2.5 (Continuity from Below and Above)</div><div class="env-body">
<p>Let \\(\\{E_n\\}\\) be Lebesgue measurable sets.</p>
<ol>
<li>If \\(E_1 \\subseteq E_2 \\subseteq \\cdots\\), then \\(\\lambda\\bigl(\\bigcup_n E_n\\bigr) = \\lim_n \\lambda(E_n)\\).</li>
<li>If \\(E_1 \\supseteq E_2 \\supseteq \\cdots\\) and \\(\\lambda(E_1) < \\infty\\), then \\(\\lambda\\bigl(\\bigcap_n E_n\\bigr) = \\lim_n \\lambda(E_n)\\).</li>
</ol>
</div></div>

<div class="viz-placeholder" data-viz="ch02-viz02"></div>
`,
            visualizations: [
                {
                    id: 'ch02-viz02',
                    title: 'Translation Invariance and Dilation',
                    description: 'Use the sliders to translate and dilate a set. Observe that translation preserves measure while dilation scales it by |c|.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 320,
                            scale: 50, originX: 350, originY: 200
                        });
                        var c = viz.colors;
                        var translation = 0;
                        var dilation = 1;

                        VizEngine.createSlider(controls, 'Translate t', -4, 4, 0, 0.1, function(val) {
                            translation = val;
                        });
                        VizEngine.createSlider(controls, 'Dilate c', -3, 3, 1, 0.1, function(val) {
                            dilation = val;
                        });

                        // Original set: union of two intervals
                        var origIntervals = [
                            { a: -1.5, b: -0.5 },
                            { a: 0.5, b: 2.0 }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw axes
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(10, viz.originY);
                            ctx.lineTo(viz.width - 10, viz.originY);
                            ctx.stroke();

                            // Ticks
                            ctx.fillStyle = c.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = -6; t <= 6; t++) {
                                var sx = viz.originX + t * viz.scale;
                                if (sx < 10 || sx > viz.width - 10) continue;
                                ctx.beginPath();
                                ctx.moveTo(sx, viz.originY - 2);
                                ctx.lineTo(sx, viz.originY + 2);
                                ctx.strokeStyle = c.axis;
                                ctx.stroke();
                                ctx.fillText(String(t), sx, viz.originY + 5);
                            }

                            var origMeasure = 0;
                            for (var i = 0; i < origIntervals.length; i++) {
                                origMeasure += origIntervals[i].b - origIntervals[i].a;
                            }

                            // Draw original set E (upper)
                            var yOrig = viz.originY - 50;
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('E (original)', 10, yOrig - 20);
                            ctx.fillStyle = c.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('measure = ' + origMeasure.toFixed(2), 10, yOrig + 20);

                            for (var j = 0; j < origIntervals.length; j++) {
                                var iv = origIntervals[j];
                                var sx1 = viz.originX + iv.a * viz.scale;
                                var sx2 = viz.originX + iv.b * viz.scale;
                                ctx.fillStyle = c.blue + '55';
                                ctx.fillRect(sx1, yOrig - 8, sx2 - sx1, 16);
                                ctx.strokeStyle = c.blue;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(sx1, yOrig);
                                ctx.lineTo(sx2, yOrig);
                                ctx.stroke();
                            }

                            // Draw translated/dilated set
                            var yTrans = viz.originY + 50;
                            var newMeasure = 0;
                            var absDil = Math.abs(dilation);
                            var label = '';

                            if (Math.abs(dilation) < 0.001) {
                                label = 'cE + t (c=0, collapsed to point)';
                                ctx.fillStyle = c.orange;
                                ctx.beginPath();
                                ctx.arc(viz.originX + translation * viz.scale, yTrans, 4, 0, Math.PI * 2);
                                ctx.fill();
                                newMeasure = 0;
                            } else {
                                label = 'cE + t';
                                for (var k = 0; k < origIntervals.length; k++) {
                                    var oiv = origIntervals[k];
                                    var na = dilation * oiv.a + translation;
                                    var nb = dilation * oiv.b + translation;
                                    if (na > nb) { var tmp = na; na = nb; nb = tmp; }
                                    newMeasure += nb - na;
                                    var nsx1 = viz.originX + na * viz.scale;
                                    var nsx2 = viz.originX + nb * viz.scale;
                                    ctx.fillStyle = c.orange + '55';
                                    ctx.fillRect(nsx1, yTrans - 8, nsx2 - nsx1, 16);
                                    ctx.strokeStyle = c.orange;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.moveTo(nsx1, yTrans);
                                    ctx.lineTo(nsx2, yTrans);
                                    ctx.stroke();
                                }
                            }

                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(label, 10, yTrans - 20);
                            ctx.fillStyle = c.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('measure = ' + newMeasure.toFixed(2), 10, yTrans + 20);

                            // Ratio info
                            if (origMeasure > 0 && newMeasure > 0) {
                                ctx.fillStyle = c.green;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('ratio = |c| = ' + absDil.toFixed(2) + ',   new/orig = ' + (newMeasure / origMeasure).toFixed(2), viz.width / 2, viz.originY + 100);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove the dilation property: for measurable \\(E\\) and \\(c \\neq 0\\), \\(\\lambda(cE) = |c| \\lambda(E)\\).',
                    hint: 'First show \\(\\lambda^*(cA) = |c|\\lambda^*(A)\\) for all \\(A \\subseteq \\mathbb{R}\\). If \\(A \\subseteq \\bigcup(a_n, b_n)\\), what covers \\(cA\\)?',
                    solution: '<p>If \\(A \\subseteq \\bigcup_n (a_n, b_n)\\), then \\(cA \\subseteq \\bigcup_n (ca_n, cb_n)\\) (with endpoints swapped if \\(c < 0\\)). Each dilated interval has length \\(|c|(b_n - a_n)\\). So \\(\\lambda^*(cA) \\le |c| \\sum(b_n - a_n)\\). Taking infimum: \\(\\lambda^*(cA) \\le |c|\\lambda^*(A)\\). Replacing \\(A\\) by \\(cA\\) and \\(c\\) by \\(1/c\\): \\(\\lambda^*(A) \\le |1/c| \\lambda^*(cA)\\), giving \\(\\lambda^*(cA) \\ge |c|\\lambda^*(A)\\). For measurability, use that the Caratheodory condition is preserved under dilation since outer measure scales homogeneously.</p>'
                },
                {
                    question: 'Use outer regularity to prove: for any Lebesgue measurable \\(E\\) with \\(\\lambda(E) < \\infty\\) and \\(\\varepsilon > 0\\), there exists a closed set \\(F \\subseteq E\\) with \\(\\lambda(E \\setminus F) < \\varepsilon\\).',
                    hint: 'Apply outer regularity to \\(E^c \\cap [n, n+1)\\) for each \\(n\\), then take complements.',
                    solution: '<p>Apply outer regularity to \\(E^c\\): there exists an open \\(U \\supseteq E^c\\) with \\(\\lambda(U) < \\lambda(E^c) + \\varepsilon\\) (working within a large interval if needed). Let \\(F = U^c\\). Then \\(F\\) is closed and \\(F \\subseteq E\\). Moreover, \\(E \\setminus F = E \\cap U\\), and \\(\\lambda(E \\cap U) = \\lambda(E) - \\lambda(E \\cap U^c) = \\lambda(E) - \\lambda(F)\\). Since \\(\\lambda(U) \\ge \\lambda(U \\cap E^c) + \\lambda(U \\cap E)\\) and \\(\\lambda(U \\cap E^c) = \\lambda(E^c)\\), we get \\(\\lambda(U \\cap E) < \\varepsilon\\). Hence \\(\\lambda(E \\setminus F) < \\varepsilon\\).</p>'
                },
                {
                    question: 'Show that Lebesgue measure is not preserved under arbitrary homeomorphisms of \\(\\mathbb{R}\\). Give an explicit example.',
                    hint: 'Consider a strictly increasing continuous function that maps a set of measure zero to a set of positive measure, or vice versa.',
                    solution: '<p>Let \\(\\varphi: [0,1] \\to [0,2]\\) be defined by \\(\\varphi(x) = x + f(x)\\), where \\(f\\) is the Cantor function (the "devil staircase"). Then \\(\\varphi\\) is a homeomorphism. The Cantor set \\(C\\) has \\(\\lambda(C) = 0\\), but \\(f\\) increases by 1 across \\(C\\), so \\(\\varphi(C)\\) has \\(\\lambda(\\varphi(C)) = 1\\). This shows Lebesgue measure is not preserved under homeomorphisms.</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Lebesgue-Stieltjes Measures
        // ============================================================
        {
            id: 'ch02-sec03',
            title: '3. Lebesgue-Stieltjes Measures',
            content: `
<h2>From Distribution Functions to Measures</h2>
<div class="env-block intuition"><div class="env-title">Key Idea</div><div class="env-body">
<p>Lebesgue measure assigns length to intervals. But in probability, we often want to assign <em>non-uniform</em> weights to different parts of \\(\\mathbb{R}\\). A distribution function encodes such a weighting, and the Lebesgue-Stieltjes construction converts it into a genuine measure. This is the bridge between CDFs and probability measures on \\(\\mathbb{R}\\).</p>
</div></div>

<div class="env-block definition"><div class="env-title">Definition 3.1 (Distribution Function)</div><div class="env-body">
<p>A function \\(F: \\mathbb{R} \\to \\mathbb{R}\\) is a <strong>distribution function</strong> if:</p>
<ol>
<li>\\(F\\) is non-decreasing: \\(x \\le y \\Rightarrow F(x) \\le F(y)\\).</li>
<li>\\(F\\) is right-continuous: \\(F(x) = \\lim_{y \\downarrow x} F(y)\\) for all \\(x\\).</li>
</ol>
</div></div>

<div class="env-block remark"><div class="env-title">Remark</div><div class="env-body">
<p>We do <em>not</em> require \\(F(-\\infty) = 0\\) or \\(F(+\\infty) = 1\\). If these hold, then \\(F\\) is the CDF of a probability measure. The Lebesgue-Stieltjes construction works for any distribution function.</p>
</div></div>

<h3>The Construction</h3>
<p>Given a distribution function \\(F\\), define on half-open intervals:</p>
\\[ \\mu_F((a, b]) = F(b) - F(a). \\]
<p>Since \\(F\\) is non-decreasing, \\(\\mu_F((a,b]) \\ge 0\\). Extend \\(\\mu_F\\) to the algebra \\(\\mathcal{A}\\) of finite disjoint unions of half-open intervals by additivity.</p>

<div class="env-block theorem"><div class="env-title">Theorem 3.2 (Lebesgue-Stieltjes Measure)</div><div class="env-body">
<p>Let \\(F\\) be a distribution function. The set function \\(\\mu_F\\) defined above extends uniquely to a Borel measure on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) satisfying \\(\\mu_F((a,b]) = F(b) - F(a)\\). This measure is called the <strong>Lebesgue-Stieltjes measure</strong> associated with \\(F\\).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof (Sketch)</div><div class="env-body">
<p>The key step is verifying sigma-additivity of \\(\\mu_F\\) on \\(\\mathcal{A}\\). The argument parallels the Lebesgue measure case, using right-continuity of \\(F\\) in place of the epsilon-adjustment trick and the Heine-Borel theorem for compactness. Once sigma-additivity is established, Caratheodory extension (Chapter 1) gives the unique extension to \\(\\mathcal{B}(\\mathbb{R})\\). Uniqueness follows from sigma-finiteness and the pi-lambda theorem.</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<h3>The Correspondence</h3>
<div class="env-block theorem"><div class="env-title">Theorem 3.3 (Bijection Between Distribution Functions and Measures)</div><div class="env-body">
<p>There is a bijective correspondence between:</p>
<ul>
<li>Distribution functions \\(F\\) (up to additive constants), and</li>
<li>Borel measures \\(\\mu\\) on \\(\\mathbb{R}\\) that are finite on bounded intervals.</li>
</ul>
<p>Given \\(\\mu\\), define \\(F(x) = \\mu((0, x])\\) for \\(x \\ge 0\\), \\(F(x) = -\\mu((x, 0])\\) for \\(x < 0\\). Then \\(\\mu_F = \\mu\\).</p>
</div></div>

<h3>Important Special Cases</h3>
<div class="env-block example"><div class="env-title">Example 3.4 (Recovering Lebesgue Measure)</div><div class="env-body">
<p>If \\(F(x) = x\\), then \\(\\mu_F((a,b]) = b - a = \\lambda((a,b])\\). So the Lebesgue-Stieltjes measure associated with the identity function is precisely Lebesgue measure.</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 3.5 (Point Mass / Dirac Measure)</div><div class="env-body">
<p>Let \\(F(x) = \\mathbf{1}_{[c, \\infty)}(x)\\) (the Heaviside step function at \\(c\\)). Then \\(\\mu_F = \\delta_c\\), the Dirac measure at \\(c\\): \\(\\mu_F(A) = \\mathbf{1}_A(c)\\).</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 3.6 (Discrete Distribution)</div><div class="env-body">
<p>Let \\(F(x) = \\sum_{k: x_k \\le x} p_k\\), a step function with jumps \\(p_k > 0\\) at points \\(x_k\\). Then \\(\\mu_F = \\sum_k p_k \\delta_{x_k}\\), a purely atomic measure.</p>
</div></div>

<h3>Atoms and Continuity</h3>
<div class="env-block theorem"><div class="env-title">Proposition 3.7</div><div class="env-body">
<p>A point \\(x\\) is an atom of \\(\\mu_F\\) (i.e., \\(\\mu_F(\\{x\\}) > 0\\)) if and only if \\(F\\) has a jump discontinuity at \\(x\\). Moreover,</p>
\\[ \\mu_F(\\{x\\}) = F(x) - F(x^-), \\]
<p>where \\(F(x^-) = \\lim_{y \\uparrow x} F(y)\\). In particular, \\(\\mu_F\\) has no atoms if and only if \\(F\\) is continuous.</p>
</div></div>

<div class="viz-placeholder" data-viz="ch02-viz03"></div>
`,
            visualizations: [
                {
                    id: 'ch02-viz03',
                    title: 'CDF to Lebesgue-Stieltjes Measure Correspondence',
                    description: 'Select different distribution functions and observe the corresponding measure. Drag the interval endpoints to see how the measure of (a, b] equals F(b) - F(a).',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 50, originX: 100, originY: 280
                        });
                        var c = viz.colors;

                        var mode = 0; // 0: uniform, 1: normal CDF approx, 2: step function, 3: exponential
                        var intervalA = 1.0;
                        var intervalB = 3.0;

                        var modeBtn = VizEngine.createButton(controls, 'F(x) = x', function() {
                            mode = (mode + 1) % 4;
                            var labels = ['F(x) = x', 'Normal CDF', 'Step (Discrete)', 'Exponential CDF'];
                            modeBtn.textContent = labels[mode];
                        });

                        VizEngine.createSlider(controls, 'a', -2, 5, 1, 0.1, function(val) {
                            intervalA = val;
                        });
                        VizEngine.createSlider(controls, 'b', -2, 6, 3, 0.1, function(val) {
                            intervalB = val;
                        });

                        // Approximate normal CDF via erf approximation
                        function normCDF(x) {
                            var t = 1.0 / (1.0 + 0.2316419 * Math.abs(x));
                            var d = 0.3989422804014327;
                            var p = d * Math.exp(-x * x / 2.0) * (t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))));
                            return x >= 0 ? 1.0 - p : p;
                        }

                        function getF(x) {
                            if (mode === 0) return x; // identity
                            if (mode === 1) return normCDF(x); // normal CDF
                            if (mode === 2) { // step function with jumps at 0, 1, 2, 3
                                var val = 0;
                                if (x >= 0) val += 0.2;
                                if (x >= 1) val += 0.3;
                                if (x >= 2) val += 0.15;
                                if (x >= 3) val += 0.35;
                                return val;
                            }
                            // mode 3: exponential CDF
                            return x < 0 ? 0 : 1 - Math.exp(-x);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width;
                            var H = viz.height;

                            // Axes
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 1;
                            // x-axis
                            ctx.beginPath();
                            ctx.moveTo(50, viz.originY);
                            ctx.lineTo(W - 20, viz.originY);
                            ctx.stroke();
                            // y-axis
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, 20);
                            ctx.lineTo(viz.originX, viz.originY + 10);
                            ctx.stroke();

                            // Tick marks on x-axis
                            ctx.fillStyle = c.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = -1; t <= 8; t++) {
                                var sx = viz.originX + t * viz.scale;
                                if (sx < 50 || sx > W - 20) continue;
                                ctx.beginPath();
                                ctx.moveTo(sx, viz.originY - 2);
                                ctx.lineTo(sx, viz.originY + 2);
                                ctx.strokeStyle = c.axis;
                                ctx.stroke();
                                ctx.fillText(String(t), sx, viz.originY + 5);
                            }

                            // Y-axis ticks
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            var yScale = 200; // pixels per unit on y-axis
                            for (var yt = 0; yt <= 1; yt += 0.25) {
                                var syy = viz.originY - yt * yScale;
                                ctx.beginPath();
                                ctx.moveTo(viz.originX - 2, syy);
                                ctx.lineTo(viz.originX + 2, syy);
                                ctx.strokeStyle = c.axis;
                                ctx.stroke();
                                ctx.fillText(yt.toFixed(2), viz.originX - 6, syy);
                            }

                            // Draw F(x)
                            ctx.strokeStyle = c.blue;
                            ctx.lineWidth = 2;
                            if (mode === 2) {
                                // Step function: draw with explicit steps
                                var jumpPts = [
                                    { x: -2, fBefore: 0 },
                                    { x: 0, fBefore: 0, fAfter: 0.2 },
                                    { x: 1, fBefore: 0.2, fAfter: 0.5 },
                                    { x: 2, fBefore: 0.5, fAfter: 0.65 },
                                    { x: 3, fBefore: 0.65, fAfter: 1.0 },
                                    { x: 8, fBefore: 1.0 }
                                ];
                                ctx.beginPath();
                                for (var ji = 0; ji < jumpPts.length - 1; ji++) {
                                    var jp = jumpPts[ji];
                                    var jpn = jumpPts[ji + 1];
                                    var fVal = jp.fAfter !== undefined ? jp.fAfter : jp.fBefore;
                                    var sxs = viz.originX + jp.x * viz.scale;
                                    var sxe = viz.originX + jpn.x * viz.scale;
                                    var sy = viz.originY - fVal * yScale;
                                    if (ji === 0) ctx.moveTo(sxs, sy);
                                    ctx.lineTo(sxe, sy);
                                    // Vertical jump
                                    if (jpn.fAfter !== undefined) {
                                        var synext = viz.originY - jpn.fAfter * yScale;
                                        ctx.moveTo(sxe, synext);
                                    }
                                }
                                ctx.stroke();
                                // Draw open/closed circles at jumps
                                for (var jk = 1; jk < jumpPts.length - 1; jk++) {
                                    var pt = jumpPts[jk];
                                    if (pt.fAfter !== undefined) {
                                        var ptx = viz.originX + pt.x * viz.scale;
                                        // Open circle at left limit
                                        ctx.beginPath();
                                        ctx.arc(ptx, viz.originY - pt.fBefore * yScale, 4, 0, Math.PI * 2);
                                        ctx.strokeStyle = c.blue;
                                        ctx.lineWidth = 2;
                                        ctx.stroke();
                                        // Closed circle at right-continuous value
                                        ctx.beginPath();
                                        ctx.arc(ptx, viz.originY - pt.fAfter * yScale, 4, 0, Math.PI * 2);
                                        ctx.fillStyle = c.blue;
                                        ctx.fill();
                                    }
                                }
                            } else {
                                // Continuous F: draw curve
                                ctx.beginPath();
                                var started = false;
                                for (var xi = -2; xi <= 8; xi += 0.02) {
                                    var fv = getF(xi);
                                    var sxx = viz.originX + xi * viz.scale;
                                    var syy2 = viz.originY - fv * yScale;
                                    if (sxx < 50 || sxx > W - 20) continue;
                                    if (!started) { ctx.moveTo(sxx, syy2); started = true; }
                                    else ctx.lineTo(sxx, syy2);
                                }
                                ctx.stroke();
                            }

                            // Highlight interval and measure
                            var aEff = Math.min(intervalA, intervalB);
                            var bEff = Math.max(intervalA, intervalB);
                            var Fa = getF(aEff);
                            var Fb = getF(bEff);
                            var measure = Fb - Fa;

                            // Shade interval on x-axis
                            var sxa = viz.originX + aEff * viz.scale;
                            var sxb = viz.originX + bEff * viz.scale;
                            ctx.fillStyle = c.teal + '33';
                            ctx.fillRect(sxa, viz.originY - 15, sxb - sxa, 15);

                            // Shade F(b) - F(a) on y-axis
                            var syFa = viz.originY - Fa * yScale;
                            var syFb = viz.originY - Fb * yScale;
                            ctx.fillStyle = c.orange + '33';
                            ctx.fillRect(viz.originX - 30, syFb, 30, syFa - syFb);

                            // Dashed lines from a,b to F
                            ctx.setLineDash([4, 4]);
                            ctx.strokeStyle = c.teal;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(sxa, viz.originY);
                            ctx.lineTo(sxa, viz.originY - Fa * yScale);
                            ctx.lineTo(viz.originX, viz.originY - Fa * yScale);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sxb, viz.originY);
                            ctx.lineTo(sxb, viz.originY - Fb * yScale);
                            ctx.lineTo(viz.originX, viz.originY - Fb * yScale);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = c.teal;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('a=' + aEff.toFixed(1), sxa, viz.originY + 18);
                            ctx.fillText('b=' + bEff.toFixed(1), sxb, viz.originY + 18);

                            // Measure display
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('F(b) - F(a) = ' + Fb.toFixed(3) + ' - ' + Fa.toFixed(3) + ' = ' + measure.toFixed(3), W / 2, 15);

                            ctx.fillStyle = c.orange;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('This is the Lebesgue-Stieltjes measure of (a, b]', W / 2, 38);

                            // Function label
                            ctx.fillStyle = c.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var labels = ['F(x) = x (Lebesgue)', 'F(x) = normal CDF', 'F(x) = step function', 'F(x) = 1 - exp(-x)'];
                            ctx.fillText(labels[mode], W - 200, 15);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(F(x) = x^2\\) for \\(x \\ge 0\\) and \\(F(x) = 0\\) for \\(x < 0\\). Compute \\(\\mu_F((1, 3])\\) and \\(\\mu_F(\\{2\\})\\).',
                    hint: 'Use \\(\\mu_F((a,b]) = F(b) - F(a)\\) and \\(\\mu_F(\\{x\\}) = F(x) - F(x^-)\\).',
                    solution: '<p>\\(\\mu_F((1,3]) = F(3) - F(1) = 9 - 1 = 8\\). Since \\(F\\) is continuous (no jumps), \\(\\mu_F(\\{2\\}) = F(2) - F(2^-) = 4 - 4 = 0\\). In fact \\(\\mu_F\\) has no atoms.</p>'
                },
                {
                    question: 'Let \\(F(x) = \\sum_{n=1}^{\\infty} 2^{-n} \\mathbf{1}_{[n, \\infty)}(x)\\). Describe \\(\\mu_F\\) and compute \\(\\mu_F(\\mathbb{R})\\).',
                    hint: 'Identify the jumps of \\(F\\) and their sizes.',
                    solution: '<p>\\(F\\) is a right-continuous step function with jumps of size \\(2^{-n}\\) at each positive integer \\(n\\). So \\(\\mu_F = \\sum_{n=1}^\\infty 2^{-n} \\delta_n\\), a countable sum of weighted Dirac masses. The total measure is \\(\\mu_F(\\mathbb{R}) = \\sum_{n=1}^\\infty 2^{-n} = 1\\). Hence \\(\\mu_F\\) is a probability measure (discrete, supported on \\(\\mathbb{N}\\)).</p>'
                },
                {
                    question: 'Show that every Borel probability measure \\(\\mu\\) on \\(\\mathbb{R}\\) is the Lebesgue-Stieltjes measure of a unique right-continuous CDF \\(F\\) with \\(\\lim_{x \\to -\\infty} F(x) = 0\\) and \\(\\lim_{x \\to +\\infty} F(x) = 1\\).',
                    hint: 'Define \\(F(x) = \\mu((-\\infty, x])\\) and verify the properties.',
                    solution: '<p>Define \\(F(x) = \\mu((-\\infty, x])\\). <em>Non-decreasing:</em> If \\(x \\le y\\), then \\((-\\infty, x] \\subseteq (-\\infty, y]\\), so \\(F(x) \\le F(y)\\). <em>Right-continuous:</em> If \\(x_n \\downarrow x\\), then \\((-\\infty, x_n] \\downarrow (-\\infty, x]\\), so \\(F(x_n) \\to F(x)\\) by continuity from above. <em>Limits:</em> \\(F(x) \\to \\mu(\\emptyset) = 0\\) as \\(x \\to -\\infty\\) and \\(F(x) \\to \\mu(\\mathbb{R}) = 1\\) as \\(x \\to +\\infty\\). By construction, \\(\\mu_F((a,b]) = F(b) - F(a) = \\mu((a,b])\\), so \\(\\mu_F = \\mu\\) on the generating pi-system of half-open intervals, hence on all of \\(\\mathcal{B}(\\mathbb{R})\\). Uniqueness follows from the pi-lambda theorem.</p>'
                },
                {
                    question: 'Decompose the Lebesgue-Stieltjes measure associated with \\(F(x) = \\frac{1}{2}(1 - e^{-x})\\mathbf{1}_{[0,\\infty)}(x) + \\frac{1}{4}\\mathbf{1}_{[0,\\infty)}(x) + \\frac{1}{4}\\mathbf{1}_{[1,\\infty)}(x)\\) into its absolutely continuous and discrete parts.',
                    hint: 'Separate the continuous part from the jump part of \\(F\\).',
                    solution: '<p>Rewrite \\(F(x) = \\frac{1}{2}(1 - e^{-x})\\mathbf{1}_{[0,\\infty)}(x) + \\frac{1}{4}\\mathbf{1}_{[0,\\infty)}(x) + \\frac{1}{4}\\mathbf{1}_{[1,\\infty)}(x)\\). The continuous part is \\(F_c(x) = \\frac{1}{2}(1 - e^{-x})\\mathbf{1}_{[0,\\infty)}(x)\\), which gives an absolutely continuous measure with density \\(f(x) = \\frac{1}{2}e^{-x}\\mathbf{1}_{[0,\\infty)}(x)\\) (total mass \\(1/2\\)). The discrete part has jumps: \\(1/4\\) at \\(x = 0\\) and \\(1/4\\) at \\(x = 1\\). So \\(\\mu_F = \\frac{1}{2}e^{-x}\\mathbf{1}_{[0,\\infty)}\\,d\\lambda + \\frac{1}{4}\\delta_0 + \\frac{1}{4}\\delta_1\\). Total: \\(1/2 + 1/4 + 1/4 = 1\\).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Non-Measurable Sets (Vitali)
        // ============================================================
        {
            id: 'ch02-sec04',
            title: '4. Non-Measurable Sets (Vitali)',
            content: `
<h2>The Necessity of Restricting to a Sigma-Algebra</h2>
<div class="env-block intuition"><div class="env-title">Why Not Measure Everything?</div><div class="env-body">
<p>After the successful construction of Lebesgue measure, one might hope to assign a consistent notion of length to <em>every</em> subset of \\(\\mathbb{R}\\). Vitali's construction (1905) shatters this hope: there exist sets that cannot be assigned any Lebesgue measure without destroying countable additivity or translation invariance. The existence of such non-measurable sets is why we must work with sigma-algebras rather than the full power set.</p>
</div></div>

<h3>Vitali's Construction</h3>
<p>Define an equivalence relation on \\([0, 1)\\): say \\(x \\sim y\\) if \\(x - y \\in \\mathbb{Q}\\). This partitions \\([0, 1)\\) into uncountably many equivalence classes (cosets of \\(\\mathbb{Q}\\)).</p>

<div class="env-block definition"><div class="env-title">Definition 4.1 (Vitali Set)</div><div class="env-body">
<p>A <strong>Vitali set</strong> \\(V \\subseteq [0, 1)\\) is a set that contains exactly one representative from each equivalence class of \\(\\sim\\). (Such a set exists by the Axiom of Choice.)</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Theorem 4.2 (Non-Measurability of the Vitali Set)</div><div class="env-body">
<p>No Vitali set \\(V\\) is Lebesgue measurable.</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>Let \\(\\{r_n\\}_{n=1}^{\\infty}\\) be an enumeration of \\(\\mathbb{Q} \\cap [-1, 1)\\). Define \\(V_n = V + r_n \\pmod{1}\\) (i.e., shift \\(V\\) by \\(r_n\\) and wrap around \\([0,1)\\) using addition modulo 1).</p>

<p><strong>Claim 1:</strong> The \\(V_n\\) are pairwise disjoint. If \\(x \\in V_m \\cap V_n\\), then \\(x = v_1 + r_m = v_2 + r_n \\pmod{1}\\) for \\(v_1, v_2 \\in V\\). This gives \\(v_1 - v_2 \\in \\mathbb{Q}\\), so \\(v_1 \\sim v_2\\). Since \\(V\\) contains one element per class, \\(v_1 = v_2\\) and \\(r_m = r_n\\), so \\(m = n\\).</p>

<p><strong>Claim 2:</strong> \\(\\bigcup_n V_n = [0, 1)\\). For any \\(x \\in [0,1)\\), there exists \\(v \\in V\\) with \\(x \\sim v\\), so \\(x - v = r \\in \\mathbb{Q} \\cap [-1,1)\\). Then \\(x \\in V + r\\).</p>

<p><strong>Contradiction:</strong> Suppose \\(V\\) is measurable with \\(\\lambda(V) = \\alpha\\). By translation invariance (modulo 1 preserves measure on \\([0,1)\\)), each \\(V_n\\) has measure \\(\\alpha\\). By countable additivity:</p>
\\[ 1 = \\lambda([0,1)) = \\sum_{n=1}^{\\infty} \\lambda(V_n) = \\sum_{n=1}^{\\infty} \\alpha. \\]
<p>If \\(\\alpha = 0\\), the sum is 0, not 1. If \\(\\alpha > 0\\), the sum is \\(\\infty\\), not 1. Either case is a contradiction.</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark (Role of the Axiom of Choice)</div><div class="env-body">
<p>The Vitali construction uses the Axiom of Choice to select one representative from each equivalence class. It is consistent with ZF (without Choice) that all subsets of \\(\\mathbb{R}\\) are Lebesgue measurable (Solovay's model, 1970). Thus the existence of non-measurable sets is inextricably tied to the Axiom of Choice.</p>
</div></div>

<h3>Consequences</h3>
<div class="env-block theorem"><div class="env-title">Theorem 4.3</div><div class="env-body">
<p>There is no translation-invariant, countably additive measure defined on all subsets of \\(\\mathbb{R}\\) that assigns finite positive measure to \\([0,1]\\).</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark (Banach-Tarski in Higher Dimensions)</div><div class="env-body">
<p>In \\(\\mathbb{R}^n\\) for \\(n \\ge 3\\), the situation is even more dramatic. The Banach-Tarski paradox shows that a solid ball can be decomposed into finitely many pieces and reassembled (via rotations and translations) into two balls of the same size. This is impossible for \\(n \\le 2\\) with finitely additive measures, but the Vitali-type argument shows problems already in one dimension for countably additive measures.</p>
</div></div>

<div class="viz-placeholder" data-viz="ch02-viz04"></div>
`,
            visualizations: [
                {
                    id: 'ch02-viz04',
                    title: 'Vitali Set Argument: Partition and Translation',
                    description: 'This visualization illustrates the key idea of the Vitali proof. Points in [0,1) are colored by their equivalence class (modulo Q). Selecting one representative per class and translating yields disjoint copies that cover [0,1).',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 0, originY: 0
                        });
                        var c = viz.colors;
                        var ctx = viz.ctx;

                        var numClasses = 12;
                        var showTranslations = 0; // how many translations to show

                        VizEngine.createSlider(controls, 'Translations', 0, 10, 0, 1, function(val) {
                            showTranslations = Math.round(val);
                        });

                        // Generate representative points and assign classes
                        // We simulate equivalence classes mod Q by grouping points
                        var classColors = [
                            c.blue, c.teal, c.orange, c.green, c.purple, c.red,
                            c.yellow, c.pink, '#88ccff', '#ff88cc', '#88ff88', '#ffaa44'
                        ];

                        // Generate points in [0,1) assigned to pseudo-classes
                        var points = [];
                        var rng = 42;
                        function pseudoRand() {
                            rng = (rng * 1103515245 + 12345) & 0x7fffffff;
                            return rng / 0x7fffffff;
                        }
                        for (var i = 0; i < 200; i++) {
                            points.push({
                                x: pseudoRand(),
                                cls: i % numClasses
                            });
                        }

                        // Representatives: one per class
                        var reps = [];
                        var usedCls = {};
                        for (var j = 0; j < points.length; j++) {
                            if (!usedCls[points[j].cls]) {
                                reps.push(points[j]);
                                usedCls[points[j].cls] = true;
                            }
                        }

                        // Some rational translations
                        var rationals = [0, 0.1, -0.1, 0.2, -0.2, 0.3, -0.3, 0.4, -0.4, 0.5, -0.5];

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;
                            var margin = 40;
                            var barH = 20;

                            // Title
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Vitali Argument: Equivalence Classes and Translations', W / 2, 10);

                            // Draw [0,1) interval with all points colored by class
                            var y0 = 50;
                            ctx.fillStyle = c.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('[0, 1) with equivalence classes (colored)', margin, y0 - 5);

                            // Background bar
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(margin, y0, W - 2 * margin, barH);

                            // Points
                            var barW = W - 2 * margin;
                            for (var p = 0; p < points.length; p++) {
                                var pt = points[p];
                                var px = margin + pt.x * barW;
                                ctx.fillStyle = classColors[pt.cls % classColors.length];
                                ctx.beginPath();
                                ctx.arc(px, y0 + barH / 2, 2.5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Draw V (representatives) - one per class
                            var yV = y0 + 50;
                            ctx.fillStyle = c.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('V (Vitali set): one representative per class', margin, yV - 5);

                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(margin, yV, barW, barH);

                            for (var r = 0; r < reps.length; r++) {
                                var rep = reps[r];
                                var rpx = margin + rep.x * barW;
                                ctx.fillStyle = classColors[rep.cls % classColors.length];
                                ctx.beginPath();
                                ctx.arc(rpx, yV + barH / 2, 4, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.strokeStyle = c.white;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                            }

                            // Draw translated copies V + r_n
                            var yStart = yV + 50;
                            var spacing = 28;
                            var maxShown = Math.min(showTranslations, rationals.length);

                            for (var ti = 0; ti < maxShown; ti++) {
                                var rat = rationals[ti];
                                var yT = yStart + ti * spacing;
                                ctx.fillStyle = c.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                var ratLabel = rat >= 0 ? '+' + rat.toFixed(1) : rat.toFixed(1);
                                ctx.fillText('V ' + ratLabel + ' mod 1', margin, yT - 3);

                                ctx.fillStyle = '#12122a';
                                ctx.fillRect(margin, yT, barW, barH - 6);

                                for (var rr = 0; rr < reps.length; rr++) {
                                    var rep2 = reps[rr];
                                    var shifted = ((rep2.x + rat) % 1 + 1) % 1;
                                    var spx = margin + shifted * barW;
                                    ctx.fillStyle = classColors[rep2.cls % classColors.length] + 'bb';
                                    ctx.beginPath();
                                    ctx.arc(spx, yT + (barH - 6) / 2, 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            // Info text
                            var infoY = H - 40;
                            ctx.fillStyle = c.yellow;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            if (showTranslations === 0) {
                                ctx.fillText('Increase "Translations" to see disjoint copies V + r covering [0,1)', W / 2, infoY);
                            } else {
                                ctx.fillText('Each translated copy has the same measure (translation invariance).', W / 2, infoY - 15);
                                ctx.fillText('Countably many disjoint copies fill [0,1), so the measure must be 0 or infinity, not 1.', W / 2, infoY + 5);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that every set \\(E \\subseteq \\mathbb{R}\\) with \\(\\lambda^*(E) > 0\\) contains a non-measurable subset.',
                    hint: 'Adapt the Vitali construction: partition \\(E\\) using equivalence classes mod \\(\\mathbb{Q}\\) and use a selection argument.',
                    solution: '<p>Suppose for contradiction that every subset of \\(E\\) is measurable. Consider the equivalence classes of \\(E\\) under \\(x \\sim y \\iff x - y \\in \\mathbb{Q}\\). By the Axiom of Choice, select one representative from each class to form \\(V \\subseteq E\\). The same Vitali argument shows: the translates \\(V + r\\) for \\(r \\in \\mathbb{Q}\\) are disjoint, and \\(E \\subseteq \\bigcup_{r \\in \\mathbb{Q} \\cap [-M, M]} (V + r)\\) for some \\(M\\). If \\(\\lambda(V) = 0\\), then \\(\\lambda(E) = 0\\), contradicting \\(\\lambda^*(E) > 0\\). If \\(\\lambda(V) > 0\\), the countable union has infinite measure, but \\(E\\) can be bounded. Either way, \\(V\\) cannot be measurable.</p>'
                },
                {
                    question: 'Prove that the Lebesgue sigma-algebra \\(\\mathcal{L}\\) is not equal to \\(\\mathcal{P}(\\mathbb{R})\\) (the power set).',
                    hint: 'Use the Vitali set.',
                    solution: '<p>The Vitali set \\(V\\) exists (by Axiom of Choice) and is an element of \\(\\mathcal{P}(\\mathbb{R})\\). But \\(V \\notin \\mathcal{L}\\) by Theorem 4.2. Therefore \\(\\mathcal{L} \\subsetneq \\mathcal{P}(\\mathbb{R})\\).</p>'
                },
                {
                    question: 'Does there exist a finitely additive (but not countably additive), translation-invariant extension of Lebesgue measure to all subsets of \\(\\mathbb{R}\\)?',
                    hint: 'Think about Banach limits and the amenability of \\((\\mathbb{R}, +)\\).',
                    solution: '<p>Yes. The group \\((\\mathbb{R}, +)\\) is abelian, hence amenable. By a theorem of Banach (1923), there exists a finitely additive, translation-invariant extension of Lebesgue measure to \\(\\mathcal{P}(\\mathbb{R})\\). The catch is that this extension is only finitely additive, not countably additive. The Vitali argument breaks down because it requires countable additivity. This result uses the Hahn-Banach theorem (a weaker form of Choice).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Cantor Set and Singular Measures
        // ============================================================
        {
            id: 'ch02-sec05',
            title: '5. Cantor Set and Singular Measures',
            content: `
<h2>The Cantor Set</h2>
<div class="env-block intuition"><div class="env-title">A Set That Is Paradoxically Large and Small</div><div class="env-body">
<p>The Cantor set is the quintessential example in measure theory: an uncountable set with Lebesgue measure zero. It demonstrates that our intuitions about "size" can be wildly misleading. Beyond its role as a curiosity, the Cantor set provides the foundation for understanding singular measures and the Lebesgue decomposition theorem.</p>
</div></div>

<h3>Construction</h3>
<div class="env-block definition"><div class="env-title">Definition 5.1 (Middle-Thirds Cantor Set)</div><div class="env-body">
<p>Define a sequence of closed sets inductively:</p>
<ul>
<li>\\(C_0 = [0, 1]\\)</li>
<li>\\(C_{n+1}\\) is obtained from \\(C_n\\) by removing the open middle third of each component interval.</li>
</ul>
<p>Explicitly, \\(C_1 = [0, 1/3] \\cup [2/3, 1]\\), \\(C_2 = [0, 1/9] \\cup [2/9, 1/3] \\cup [2/3, 7/9] \\cup [8/9, 1]\\), etc. The <strong>Cantor set</strong> is</p>
\\[ \\mathcal{C} = \\bigcap_{n=0}^{\\infty} C_n. \\]
</div></div>

<h3>Key Properties</h3>
<div class="env-block theorem"><div class="env-title">Theorem 5.2 (Properties of the Cantor Set)</div><div class="env-body">
<ol>
<li><strong>Closed:</strong> \\(\\mathcal{C}\\) is a closed subset of \\([0,1]\\) (intersection of closed sets).</li>
<li><strong>Measure zero:</strong> \\(\\lambda(\\mathcal{C}) = 0\\).</li>
<li><strong>Uncountable:</strong> \\(|\\mathcal{C}| = \\mathfrak{c} = 2^{\\aleph_0}\\).</li>
<li><strong>Nowhere dense:</strong> \\(\\mathcal{C}\\) contains no interval (its interior is empty).</li>
<li><strong>Perfect:</strong> \\(\\mathcal{C}\\) has no isolated points (every point is a limit point).</li>
<li><strong>Totally disconnected:</strong> The only connected subsets of \\(\\mathcal{C}\\) are singletons.</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof of (2): Measure Zero</div><div class="env-body">
<p>At stage \\(n\\), \\(C_n\\) consists of \\(2^n\\) closed intervals, each of length \\(3^{-n}\\). Thus \\(\\lambda(C_n) = (2/3)^n\\). Since \\(\\mathcal{C} \\subseteq C_n\\) for all \\(n\\):</p>
\\[ \\lambda(\\mathcal{C}) \\le \\lambda(C_n) = \\left(\\frac{2}{3}\\right)^n \\to 0 \\text{ as } n \\to \\infty. \\]
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof of (3): Uncountability</div><div class="env-body">
<p>A point \\(x \\in [0,1]\\) belongs to \\(\\mathcal{C}\\) if and only if it has a ternary (base-3) expansion using only digits 0 and 2: \\(x = \\sum_{k=1}^{\\infty} a_k / 3^k\\) with \\(a_k \\in \\{0, 2\\}\\). The map \\(x \\mapsto (a_1, a_2, \\ldots)\\) is a bijection between \\(\\mathcal{C}\\) and \\(\\{0, 2\\}^{\\mathbb{N}}\\), which has cardinality \\(2^{\\aleph_0} = \\mathfrak{c}\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<h2>The Cantor Function (Devil's Staircase)</h2>
<div class="env-block definition"><div class="env-title">Definition 5.3 (Cantor Function)</div><div class="env-body">
<p>The <strong>Cantor function</strong> \\(f_C: [0,1] \\to [0,1]\\) is defined as follows. For \\(x \\in \\mathcal{C}\\) with ternary expansion \\(x = 0.a_1 a_2 a_3 \\cdots\\) (digits in \\(\\{0, 2\\}\\)), set</p>
\\[ f_C(x) = \\sum_{k=1}^{\\infty} \\frac{a_k / 2}{2^k}. \\]
<p>On removed intervals, \\(f_C\\) is constant: if \\((a, b)\\) is a removed middle third, \\(f_C\\) takes the common value \\(f_C(a) = f_C(b)\\) on \\((a, b)\\).</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Theorem 5.4 (Properties of the Cantor Function)</div><div class="env-body">
<ol>
<li>\\(f_C\\) is continuous and non-decreasing.</li>
<li>\\(f_C(0) = 0\\) and \\(f_C(1) = 1\\) (so \\(f_C\\) is a CDF).</li>
<li>\\(f_C'(x) = 0\\) for \\(\\lambda\\)-a.e. \\(x \\in [0,1]\\) (since \\(f_C\\) is constant on the removed intervals, which have total measure 1).</li>
<li>\\(f_C\\) is surjective onto \\([0,1]\\) despite being constant on a set of full measure.</li>
</ol>
</div></div>

<h2>Singular Measures</h2>
<div class="env-block definition"><div class="env-title">Definition 5.5 (Singular Measures)</div><div class="env-body">
<p>Two measures \\(\\mu\\) and \\(\\nu\\) on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) are <strong>mutually singular</strong> (written \\(\\mu \\perp \\nu\\)) if there exists a Borel set \\(A\\) such that \\(\\mu(A^c) = 0\\) and \\(\\nu(A) = 0\\).</p>
<p>A measure \\(\\mu\\) is <strong>singular continuous</strong> (with respect to Lebesgue measure) if \\(\\mu \\perp \\lambda\\) and \\(\\mu\\) has no atoms.</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 5.6 (Cantor Measure)</div><div class="env-body">
<p>The Lebesgue-Stieltjes measure \\(\\mu_C\\) associated with the Cantor function \\(f_C\\) is the <strong>Cantor measure</strong>. It satisfies:</p>
<ul>
<li>\\(\\mu_C(\\mathcal{C}) = 1\\) and \\(\\mu_C(\\mathcal{C}^c \\cap [0,1]) = 0\\), so \\(\\mu_C\\) is supported on \\(\\mathcal{C}\\).</li>
<li>Since \\(\\lambda(\\mathcal{C}) = 0\\), we have \\(\\mu_C \\perp \\lambda\\).</li>
<li>Since \\(f_C\\) is continuous, \\(\\mu_C\\) has no atoms.</li>
</ul>
<p>Thus \\(\\mu_C\\) is a singular continuous probability measure. It concentrates all its mass on a set of Lebesgue measure zero, yet assigns zero mass to every individual point.</p>
</div></div>

<h3>The Lebesgue Decomposition (Preview)</h3>
<div class="env-block theorem"><div class="env-title">Theorem 5.7 (Lebesgue Decomposition)</div><div class="env-body">
<p>Every Borel measure \\(\\mu\\) on \\(\\mathbb{R}\\) that is finite on bounded sets decomposes uniquely as</p>
\\[ \\mu = \\mu_{\\text{ac}} + \\mu_{\\text{sc}} + \\mu_{\\text{d}}, \\]
<p>where \\(\\mu_{\\text{ac}} \\ll \\lambda\\) (absolutely continuous), \\(\\mu_{\\text{sc}} \\perp \\lambda\\) with no atoms (singular continuous), and \\(\\mu_{\\text{d}}\\) is purely atomic (discrete). The Cantor measure is the prototypical example of the \\(\\mu_{\\text{sc}}\\) component.</p>
</div></div>

<div class="env-block remark"><div class="env-title">Remark (Generalizations of the Cantor Set)</div><div class="env-body">
<p><strong>Fat Cantor sets:</strong> One can construct "Cantor-like" sets of positive measure. At stage \\(n\\), remove a middle interval of length \\(\\alpha \\cdot 3^{-n}\\) (for some \\(0 < \\alpha < 1\\)) instead of length \\(3^{-n}\\). The resulting set is closed, nowhere dense, and uncountable, but has measure \\(1 - \\alpha > 0\\). This shows that having no interior (being "thin" topologically) does not imply having measure zero.</p>
</div></div>

<div class="viz-placeholder" data-viz="ch02-viz05"></div>
<div class="viz-placeholder" data-viz="ch02-viz06"></div>
`,
            visualizations: [
                {
                    id: 'ch02-viz05',
                    title: 'Cantor Set Construction: Iterative Removal',
                    description: 'Watch the Cantor set emerge level by level. Use the slider to advance through iterations. At each stage, the middle third of every remaining interval is removed.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 350,
                            scale: 1, originX: 0, originY: 0
                        });
                        var c = viz.colors;
                        var ctx = viz.ctx;
                        var level = 0;

                        VizEngine.createSlider(controls, 'Level n', 0, 8, 0, 1, function(val) {
                            level = Math.round(val);
                        });

                        function getCantorIntervals(n) {
                            var intervals = [{ a: 0, b: 1 }];
                            for (var step = 0; step < n; step++) {
                                var next = [];
                                for (var i = 0; i < intervals.length; i++) {
                                    var iv = intervals[i];
                                    var third = (iv.b - iv.a) / 3;
                                    next.push({ a: iv.a, b: iv.a + third });
                                    next.push({ a: iv.b - third, b: iv.b });
                                }
                                intervals = next;
                            }
                            return intervals;
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;
                            var margin = 50;
                            var barW = W - 2 * margin;

                            // Title
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Cantor Set Construction (Level ' + level + ')', W / 2, 20);

                            // Draw each level up to current
                            var maxLevelsShown = Math.min(level + 1, 9);
                            var spacing = Math.min(32, (H - 80) / maxLevelsShown);

                            for (var lv = 0; lv < maxLevelsShown; lv++) {
                                var y = 50 + lv * spacing;
                                var intervals = getCantorIntervals(lv);
                                var barH = Math.min(16, spacing - 6);

                                // Label
                                ctx.fillStyle = c.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('n=' + lv, margin - 8, y + barH / 2);

                                // Background (shows removed parts)
                                ctx.fillStyle = '#1a1a40';
                                ctx.fillRect(margin, y, barW, barH);

                                // Draw remaining intervals
                                var alpha = lv === level ? 'ff' : '88';
                                var col = lv === level ? c.teal : c.blue;
                                for (var j = 0; j < intervals.length; j++) {
                                    var iv = intervals[j];
                                    var sx1 = margin + iv.a * barW;
                                    var sx2 = margin + iv.b * barW;
                                    ctx.fillStyle = col + alpha;
                                    ctx.fillRect(sx1, y, Math.max(sx2 - sx1, 0.5), barH);
                                }
                            }

                            // Stats
                            var numIntervals = Math.pow(2, level);
                            var intervalLength = Math.pow(3, -level);
                            var totalMeasure = Math.pow(2 / 3, level);

                            var infoY = H - 60;
                            ctx.fillStyle = c.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Number of intervals: 2^' + level + ' = ' + numIntervals, W / 2, infoY);
                            ctx.fillText('Each of length: 3^(-' + level + ') = ' + intervalLength.toExponential(3), W / 2, infoY + 20);
                            ctx.fillStyle = c.green;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('Total measure: (2/3)^' + level + ' = ' + totalMeasure.toFixed(6), W / 2, infoY + 45);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'ch02-viz06',
                    title: 'The Cantor Function (Devil\'s Staircase)',
                    description: 'The Cantor function is continuous, non-decreasing, maps [0,1] onto [0,1], yet has derivative zero almost everywhere. It is constant on each removed interval (shown in blue) and increases only on the Cantor set (measure zero).',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 280, originX: 60, originY: 340
                        });
                        var c = viz.colors;
                        var ctx = viz.ctx;
                        var resolution = 7; // level of approximation

                        VizEngine.createSlider(controls, 'Approx Level', 1, 12, 7, 1, function(val) {
                            resolution = Math.round(val);
                        });

                        function cantorFunction(x, maxLevel) {
                            // Compute via ternary expansion
                            var result = 0;
                            var power2 = 0.5;
                            var lo = 0;
                            var hi = 1;
                            for (var i = 0; i < maxLevel; i++) {
                                var third = (hi - lo) / 3;
                                if (x < lo + third) {
                                    hi = lo + third;
                                    // digit 0, contribute 0
                                } else if (x > hi - third) {
                                    lo = hi - third;
                                    result += power2;
                                    // digit 2, contribute power2
                                } else {
                                    // In removed interval, return midpoint value
                                    result += power2;
                                    return result;
                                }
                                power2 *= 0.5;
                            }
                            return result;
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width;
                            var H = viz.height;
                            var plotW = 280;
                            var plotH = 280;
                            var ox = 60;
                            var oy = 340;

                            // Axes
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(ox + plotW + 10, oy);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(ox, oy - plotH - 10);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = c.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 1; t += 0.25) {
                                var tx = ox + t * plotW;
                                ctx.beginPath();
                                ctx.moveTo(tx, oy);
                                ctx.lineTo(tx, oy + 3);
                                ctx.strokeStyle = c.axis;
                                ctx.stroke();
                                ctx.fillText(t.toFixed(2), tx, oy + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var yt = 0; yt <= 1; yt += 0.25) {
                                var ty = oy - yt * plotH;
                                ctx.beginPath();
                                ctx.moveTo(ox - 3, ty);
                                ctx.lineTo(ox, ty);
                                ctx.strokeStyle = c.axis;
                                ctx.stroke();
                                ctx.fillText(yt.toFixed(2), ox - 6, ty);
                            }

                            // Highlight flat regions (removed intervals) at the current resolution
                            function getRemoved(n) {
                                var intervals = [{ a: 0, b: 1 }];
                                var removed = [];
                                for (var step = 0; step < n; step++) {
                                    var next = [];
                                    for (var i = 0; i < intervals.length; i++) {
                                        var iv = intervals[i];
                                        var third = (iv.b - iv.a) / 3;
                                        removed.push({ a: iv.a + third, b: iv.b - third });
                                        next.push({ a: iv.a, b: iv.a + third });
                                        next.push({ a: iv.b - third, b: iv.b });
                                    }
                                    intervals = next;
                                }
                                return removed;
                            }

                            var removed = getRemoved(Math.min(resolution, 8));
                            for (var ri = 0; ri < removed.length; ri++) {
                                var rem = removed[ri];
                                var rx1 = ox + rem.a * plotW;
                                var rx2 = ox + rem.b * plotW;
                                if (rx2 - rx1 > 0.5) {
                                    ctx.fillStyle = c.blue + '22';
                                    ctx.fillRect(rx1, oy - plotH, rx2 - rx1, plotH);
                                }
                            }

                            // Draw the Cantor function
                            var steps = 2000;
                            ctx.strokeStyle = c.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var si = 0; si <= steps; si++) {
                                var x = si / steps;
                                var y = cantorFunction(x, resolution);
                                var px = ox + x * plotW;
                                var py = oy - y * plotH;
                                if (si === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend and info on the right
                            var infoX = ox + plotW + 40;
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Cantor Function', infoX, 30);
                            ctx.fillText('(Devil\'s Staircase)', infoX, 48);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = c.text;
                            var infoLines = [
                                'Approx level: ' + resolution,
                                '',
                                'Properties:',
                                '  Continuous',
                                '  Non-decreasing',
                                '  f(0)=0, f(1)=1',
                                '  f\'(x)=0 a.e.',
                                '',
                                'Blue shading:',
                                '  removed intervals',
                                '  (f is constant here)',
                                '',
                                'Total removed measure:',
                                '  ' + (1 - Math.pow(2/3, resolution)).toFixed(6)
                            ];
                            for (var li = 0; li < infoLines.length; li++) {
                                ctx.fillText(infoLines[li], infoX, 80 + li * 18);
                            }

                            // Singular measure note
                            ctx.fillStyle = c.yellow;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('The Lebesgue-Stieltjes measure', infoX, 340);
                            ctx.fillText('of this CDF is the Cantor measure:', infoX, 356);
                            ctx.fillText('singular continuous, supported', infoX, 372);
                            ctx.fillText('on measure-zero Cantor set.', infoX, 388);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that the Cantor set \\(\\mathcal{C}\\) is perfect (has no isolated points).',
                    hint: 'Show that every point \\(x \\in \\mathcal{C}\\) is the limit of a sequence of distinct points in \\(\\mathcal{C}\\). Use the ternary expansion characterization.',
                    solution: '<p>Let \\(x \\in \\mathcal{C}\\) with ternary expansion \\(x = 0.a_1 a_2 a_3 \\cdots\\) where each \\(a_k \\in \\{0, 2\\}\\). For each \\(n\\), define \\(x_n\\) by changing the \\(n\\)-th digit: if \\(a_n = 0\\), set the \\(n\\)-th digit to 2 and all subsequent digits to 0; if \\(a_n = 2\\), set the \\(n\\)-th digit to 0 and all subsequent digits to 2. Then \\(x_n \\in \\mathcal{C}\\), \\(x_n \\neq x\\), and \\(|x_n - x| \\le 2/3^n \\to 0\\). So \\(x\\) is a limit point of \\(\\mathcal{C}\\).</p>'
                },
                {
                    question: 'Show that the Cantor function \\(f_C\\) is not absolutely continuous on \\([0,1]\\), even though it is continuous and of bounded variation.',
                    hint: 'Recall: \\(f\\) is absolutely continuous if and only if \\(f(b) - f(a) = \\int_a^b f\'(x)\\,dx\\) for all \\([a,b]\\).',
                    solution: '<p>The Cantor function satisfies \\(f_C\'(x) = 0\\) a.e. (on the complement of \\(\\mathcal{C}\\), which has full measure). If \\(f_C\\) were absolutely continuous, we would have \\(f_C(1) - f_C(0) = \\int_0^1 f_C\'(x)\\,dx = \\int_0^1 0\\,dx = 0\\). But \\(f_C(1) - f_C(0) = 1 \\neq 0\\). Contradiction. Hence \\(f_C\\) is continuous and of bounded variation but not absolutely continuous.</p>'
                },
                {
                    question: 'Construct a "fat" Cantor set \\(\\mathcal{C}_\\alpha\\) of Lebesgue measure \\(\\alpha\\) for any \\(0 < \\alpha < 1\\). Verify that it is closed, nowhere dense, and uncountable.',
                    hint: 'At step \\(n\\), remove a central interval of length \\(\\beta_n\\) from each remaining component, choosing \\(\\beta_n\\) so that the total removed measure sums to \\(1 - \\alpha\\).',
                    solution: '<p>At stage \\(n\\), we have \\(2^n\\) intervals, each of length \\(\\ell_n\\). Remove from each a central open interval of length \\(\\beta_n = (1-\\alpha) \\cdot 2^{-n} \\cdot (some fraction)\\). Concretely: at step \\(n\\), remove central intervals of total length \\(r_n\\), where \\(\\sum_{n=1}^\\infty r_n = 1 - \\alpha\\). For instance, set \\(r_n = (1-\\alpha)/2^n\\), removing \\(2^{n-1}\\) intervals each of length \\((1-\\alpha)/2^{2n-1}\\). Then \\(\\lambda(\\mathcal{C}_\\alpha) = 1 - \\sum r_n = \\alpha\\). It is closed (intersection of closed sets), nowhere dense (we remove a central interval from every component, so no component interval remains), and uncountable (same ternary-expansion-type argument as the standard Cantor set).</p>'
                },
                {
                    question: 'Let \\(\\mu_C\\) be the Cantor measure. Show that \\(\\mu_C\\) is self-similar: \\(\\mu_C = \\frac{1}{2} \\mu_C \\circ T_0^{-1} + \\frac{1}{2} \\mu_C \\circ T_1^{-1}\\), where \\(T_0(x) = x/3\\) and \\(T_1(x) = (x+2)/3\\).',
                    hint: 'Verify the identity on intervals of the form \\((a/3^n, (a+1)/3^n]\\) and extend by the pi-lambda theorem.',
                    solution: '<p>Let \\(\\nu = \\frac{1}{2}\\mu_C \\circ T_0^{-1} + \\frac{1}{2}\\mu_C \\circ T_1^{-1}\\). For any Borel set \\(B\\), \\(\\nu(B) = \\frac{1}{2}\\mu_C(3B) + \\frac{1}{2}\\mu_C(3B - 2)\\). We verify this on the generating pi-system of ternary intervals. For a ternary interval \\(I = (a/3^n, (a+1)/3^n]\\): if \\(I \\subseteq [0, 1/3]\\), then \\(T_0^{-1}(I) = 3I \\subseteq [0,1]\\) and \\(\\nu(I) = \\frac{1}{2}\\mu_C(3I)\\). By the self-similar structure of the Cantor function, \\(f_C(x) = \\frac{1}{2}f_C(3x)\\) on \\([0, 1/3]\\) and \\(f_C(x) = \\frac{1}{2} + \\frac{1}{2}f_C(3x - 2)\\) on \\([2/3, 1]\\). This gives \\(\\mu_C = \\nu\\) on the pi-system, hence on all Borel sets by uniqueness.</p>'
                }
            ]
        }
    ]
});
