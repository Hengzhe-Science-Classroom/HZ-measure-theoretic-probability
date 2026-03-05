window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'Set Systems, \u03c3-Algebras & Dynkin\'s Theorem',
    subtitle: 'The foundational language of measurable spaces: algebras, sigma-algebras, generating collections, and the pi-lambda machinery',
    sections: [

        // ============================================================
        // SECTION 1: Set Operations and Notation Review
        // ============================================================
        {
            id: 'ch00-sec01',
            title: '1. Set Operations and Notation',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>Before we can assign probabilities to events or build measures on abstract spaces, we need a precise language for collections of sets. This section fixes notation and reviews the set-theoretic operations that underpin all of measure theory. We pay particular attention to <strong>countable</strong> operations, since the passage from finite to countable is where measure theory departs fundamentally from elementary probability.</p>
</div></div>

<h2>Basic Set Operations</h2>
<p>Let \\(\\Omega\\) be a non-empty set, our <strong>ambient space</strong>. We write \\(\\mathcal{P}(\\Omega)\\) for the power set (the collection of all subsets of \\(\\Omega\\)).</p>

<div class="env-block definition"><div class="env-title">Definition 1.1 (Standard Operations)</div><div class="env-body">
<p>For subsets \\(A, B \\subseteq \\Omega\\):</p>
<ul>
<li><strong>Complement:</strong> \\(A^c = \\Omega \\setminus A = \\{\\omega \\in \\Omega : \\omega \\notin A\\}\\)</li>
<li><strong>Union:</strong> \\(A \\cup B = \\{\\omega : \\omega \\in A \\text{ or } \\omega \\in B\\}\\)</li>
<li><strong>Intersection:</strong> \\(A \\cap B = \\{\\omega : \\omega \\in A \\text{ and } \\omega \\in B\\}\\)</li>
<li><strong>Set difference:</strong> \\(A \\setminus B = A \\cap B^c\\)</li>
<li><strong>Symmetric difference:</strong> \\(A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)\\)</li>
</ul>
</div></div>

<h2>De Morgan's Laws and Duality</h2>
<div class="env-block theorem"><div class="env-title">Theorem 1.2 (De Morgan's Laws)</div><div class="env-body">
<p>For any index set \\(I\\) and family \\(\\{A_i\\}_{i \\in I}\\):</p>
\\[ \\left(\\bigcup_{i \\in I} A_i\\right)^c = \\bigcap_{i \\in I} A_i^c, \\qquad \\left(\\bigcap_{i \\in I} A_i\\right)^c = \\bigcup_{i \\in I} A_i^c. \\]
<p>This duality means that closure under complements converts closure under unions into closure under intersections, and vice versa.</p>
</div></div>

<h2>Countable Operations: Limits of Sets</h2>
<p>Given a sequence \\((A_n)_{n \\ge 1}\\) of subsets of \\(\\Omega\\), define:</p>
\\[ \\limsup_{n \\to \\infty} A_n = \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k, \\qquad \\liminf_{n \\to \\infty} A_n = \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k. \\]

<div class="env-block definition"><div class="env-title">Definition 1.3 (Set-Theoretic Limits)</div><div class="env-body">
<p>\\(\\limsup A_n\\) consists of points belonging to <em>infinitely many</em> of the \\(A_n\\). \\(\\liminf A_n\\) consists of points belonging to <em>all but finitely many</em> of the \\(A_n\\). We always have \\(\\liminf A_n \\subseteq \\limsup A_n\\). When they are equal, we write \\(\\lim A_n\\) for the common value.</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 1.4</div><div class="env-body">
<p>Let \\(\\Omega = \\mathbb{R}\\) and \\(A_n = [0, 1 + (-1)^n/n]\\). Then \\(A_n\\) alternates between intervals slightly larger and slightly smaller than \\([0,1]\\). We have \\(\\liminf A_n = \\limsup A_n = [0,1]\\), so \\(\\lim A_n = [0,1]\\).</p>
</div></div>

<div class="env-block remark"><div class="env-title">Notation</div><div class="env-body">
<p>A sequence \\((A_n)\\) is <strong>monotone increasing</strong> if \\(A_n \\subseteq A_{n+1}\\) for all \\(n\\), written \\(A_n \\uparrow\\). It is <strong>monotone decreasing</strong> if \\(A_n \\supseteq A_{n+1}\\) for all \\(n\\), written \\(A_n \\downarrow\\). For monotone sequences, \\(\\lim A_n\\) always exists and equals \\(\\bigcup A_n\\) or \\(\\bigcap A_n\\) respectively.</p>
</div></div>

<div class="viz-placeholder" data-viz="ch00-viz01"></div>
`,
            visualizations: [
                {
                    id: 'ch00-viz01',
                    title: 'Venn Diagram Explorer',
                    description: 'Select set operations to visualize regions of a Venn diagram. Toggle individual sets A, B, C to see complements, unions, intersections, and symmetric differences.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 350, originY: 190
                        });
                        var c = viz.colors;

                        var ops = ['A union B', 'A intersect B', 'A \\ B', 'A triangle B', '(A union B)^c'];
                        var opIdx = 0;

                        var btnPrev = document.createElement('button');
                        btnPrev.textContent = 'Prev';
                        btnPrev.onclick = function() { opIdx = (opIdx - 1 + ops.length) % ops.length; draw(); };
                        controls.appendChild(btnPrev);

                        var btnNext = document.createElement('button');
                        btnNext.textContent = 'Next';
                        btnNext.onclick = function() { opIdx = (opIdx + 1) % ops.length; draw(); };
                        controls.appendChild(btnNext);

                        var cx1 = -60, cy1 = 0, cx2 = 60, cy2 = 0, rad = 100;

                        function inCircle(px, py, ccx, ccy) {
                            return (px - ccx) * (px - ccx) + (py - ccy) * (py - ccy) <= rad * rad;
                        }

                        function testPixel(px, py) {
                            var inA = inCircle(px, py, cx1, cy1);
                            var inB = inCircle(px, py, cx2, cy2);
                            switch (opIdx) {
                                case 0: return inA || inB;
                                case 1: return inA && inB;
                                case 2: return inA && !inB;
                                case 3: return (inA && !inB) || (!inA && inB);
                                case 4: return !(inA || inB);
                                default: return false;
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            // Draw highlighted region via pixel scan
                            var imgData = ctx.createImageData(viz.width, viz.height);
                            for (var py = -oy; py < viz.height - oy; py += 2) {
                                for (var px = -ox; px < viz.width - ox; px += 2) {
                                    if (testPixel(px, py)) {
                                        var idx = ((py + oy) * viz.width + (px + ox)) * 4;
                                        imgData.data[idx] = 72;
                                        imgData.data[idx + 1] = 166;
                                        imgData.data[idx + 2] = 215;
                                        imgData.data[idx + 3] = 80;
                                        // fill 2x2 block
                                        var idx2 = idx + 4;
                                        imgData.data[idx2] = 72; imgData.data[idx2+1] = 166; imgData.data[idx2+2] = 215; imgData.data[idx2+3] = 80;
                                        var idx3 = idx + viz.width * 4;
                                        imgData.data[idx3] = 72; imgData.data[idx3+1] = 166; imgData.data[idx3+2] = 215; imgData.data[idx3+3] = 80;
                                        var idx4 = idx3 + 4;
                                        imgData.data[idx4] = 72; imgData.data[idx4+1] = 166; imgData.data[idx4+2] = 215; imgData.data[idx4+3] = 80;
                                    }
                                }
                            }
                            ctx.putImageData(imgData, 0, 0);

                            // Draw circle outlines
                            ctx.lineWidth = 2;
                            ctx.strokeStyle = c.blue;
                            ctx.beginPath();
                            ctx.arc(ox + cx1, oy + cy1, rad, 0, 2 * Math.PI);
                            ctx.stroke();

                            ctx.strokeStyle = c.teal;
                            ctx.beginPath();
                            ctx.arc(ox + cx2, oy + cy2, rad, 0, 2 * Math.PI);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = c.blue;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('A', ox + cx1 - 50, oy + cy1 - 10);
                            ctx.fillStyle = c.teal;
                            ctx.fillText('B', ox + cx2 + 50, oy + cy2 - 10);

                            // Omega boundary
                            ctx.strokeStyle = c.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(ox - 200, oy - 160, 400, 320);
                            ctx.fillStyle = c.text;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('\u03a9', ox - 195, oy - 142);

                            // Operation label
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Operation: ' + ops[opIdx], ox, oy + 170);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(A_n = (0, 1/n)\\) for \\(n \\ge 1\\). Compute \\(\\limsup A_n\\) and \\(\\liminf A_n\\).',
                    hint: 'Determine which points belong to infinitely many \\(A_n\\), and which belong to all but finitely many.',
                    solution: '<p>For any \\(x > 0\\), we have \\(x \\in A_n\\) iff \\(n > 1/x\\), so \\(x\\) belongs to all but finitely many \\(A_n\\). For \\(x \\le 0\\), \\(x \\notin A_n\\) for any \\(n\\). Thus \\(\\liminf A_n = \\limsup A_n = \\emptyset\\), since no point belongs to infinitely many \\(A_n\\): for fixed \\(x > 0\\), \\(x \\notin A_n\\) for \\(n > 1/x\\), meaning \\(x\\) belongs to only finitely many. Hence both limits equal \\(\\emptyset\\).</p>'
                },
                {
                    question: 'Prove that \\(A \\triangle B = (A \\cup B) \\setminus (A \\cap B)\\).',
                    hint: 'Show both inclusions by element-chasing.',
                    solution: '<p>Let \\(x \\in A \\triangle B\\). Then \\(x \\in A \\setminus B\\) or \\(x \\in B \\setminus A\\). In either case, \\(x \\in A \\cup B\\) but \\(x \\notin A \\cap B\\), so \\(x \\in (A \\cup B) \\setminus (A \\cap B)\\). Conversely, if \\(x \\in (A \\cup B) \\setminus (A \\cap B)\\), then \\(x\\) is in \\(A\\) or \\(B\\) but not both, which is exactly \\(A \\triangle B\\).</p>'
                },
                {
                    question: 'Show that \\((\\limsup A_n)^c = \\liminf A_n^c\\). Interpret this probabilistically.',
                    hint: 'Apply De Morgan\'s laws twice.',
                    solution: '<p>\\((\\limsup A_n)^c = \\left(\\bigcap_n \\bigcup_{k \\ge n} A_k\\right)^c = \\bigcup_n \\left(\\bigcup_{k \\ge n} A_k\\right)^c = \\bigcup_n \\bigcap_{k \\ge n} A_k^c = \\liminf A_n^c\\). Probabilistically: the complement of "infinitely often in \\(A_n\\)" is "eventually always outside \\(A_n\\)."</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Algebras and Sigma-Algebras
        // ============================================================
        {
            id: 'ch00-sec02',
            title: '2. Algebras and \u03c3-Algebras',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>Not every collection of subsets is suitable for assigning measures. We need collections that are closed under the operations we want to perform. An <strong>algebra</strong> handles finite operations; a <strong>\\(\\sigma\\)-algebra</strong> handles countable ones. This distinction is the technical heart of measure theory.</p>
</div></div>

<h2>Algebras (Fields)</h2>
<div class="env-block definition"><div class="env-title">Definition 2.1 (Algebra of Sets)</div><div class="env-body">
<p>A collection \\(\\mathcal{A} \\subseteq \\mathcal{P}(\\Omega)\\) is an <strong>algebra</strong> (or <strong>field</strong>) if:</p>
<ol>
<li>\\(\\Omega \\in \\mathcal{A}\\);</li>
<li>\\(A \\in \\mathcal{A} \\implies A^c \\in \\mathcal{A}\\);</li>
<li>\\(A, B \\in \\mathcal{A} \\implies A \\cup B \\in \\mathcal{A}\\).</li>
</ol>
<p>By induction, an algebra is closed under <em>finite</em> unions, finite intersections, and set differences.</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 2.2</div><div class="env-body">
<p><strong>(a)</strong> \\(\\{\\emptyset, \\Omega\\}\\) is the trivial algebra. \\(\\mathcal{P}(\\Omega)\\) is the discrete algebra.</p>
<p><strong>(b)</strong> For any \\(A \\subseteq \\Omega\\), \\(\\{\\emptyset, A, A^c, \\Omega\\}\\) is an algebra (the algebra generated by \\(A\\)).</p>
<p><strong>(c)</strong> On \\(\\mathbb{R}\\), the collection of all finite unions of intervals of the form \\((a, b]\\), together with \\(\\emptyset\\), forms an algebra but not a \\(\\sigma\\)-algebra.</p>
</div></div>

<h2>Sigma-Algebras (Sigma-Fields)</h2>
<div class="env-block definition"><div class="env-title">Definition 2.3 (\\(\\sigma\\)-Algebra)</div><div class="env-body">
<p>A collection \\(\\mathcal{F} \\subseteq \\mathcal{P}(\\Omega)\\) is a <strong>\\(\\sigma\\)-algebra</strong> (or <strong>\\(\\sigma\\)-field</strong>) if:</p>
<ol>
<li>\\(\\Omega \\in \\mathcal{F}\\);</li>
<li>\\(A \\in \\mathcal{F} \\implies A^c \\in \\mathcal{F}\\);</li>
<li>\\(A_1, A_2, \\ldots \\in \\mathcal{F} \\implies \\bigcup_{n=1}^{\\infty} A_n \\in \\mathcal{F}\\).</li>
</ol>
<p>By De Morgan, a \\(\\sigma\\)-algebra is also closed under countable intersections. Every \\(\\sigma\\)-algebra is an algebra, but not conversely.</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Proposition 2.4</div><div class="env-body">
<p>Any \\(\\sigma\\)-algebra \\(\\mathcal{F}\\) contains \\(\\emptyset\\) and \\(\\Omega\\), and is closed under countable intersections, set differences, and set-theoretic limits (\\(\\limsup\\) and \\(\\liminf\\)).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>\\(\\Omega \\in \\mathcal{F}\\) by (1), so \\(\\emptyset = \\Omega^c \\in \\mathcal{F}\\) by (2). Countable intersections: \\(\\bigcap A_n = (\\bigcup A_n^c)^c\\), which is in \\(\\mathcal{F}\\) by (3) and (2). Set difference: \\(A \\setminus B = A \\cap B^c \\in \\mathcal{F}\\). For limits: \\(\\limsup A_n = \\bigcap_{n} \\bigcup_{k \\ge n} A_k\\) involves countable unions and intersections, both of which are in \\(\\mathcal{F}\\). Similarly for \\(\\liminf\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 2.5 (Countable/Co-countable \\(\\sigma\\)-Algebra)</div><div class="env-body">
<p>On an uncountable set \\(\\Omega\\), define</p>
\\[ \\mathcal{F} = \\{A \\subseteq \\Omega : A \\text{ is countable or } A^c \\text{ is countable}\\}. \\]
<p>This is a \\(\\sigma\\)-algebra. If \\(\\Omega\\) is uncountable, it is strictly smaller than \\(\\mathcal{P}(\\Omega)\\).</p>
</div></div>

<div class="viz-placeholder" data-viz="ch00-viz02"></div>
`,
            visualizations: [
                {
                    id: 'ch00-viz02',
                    title: '\u03c3-Algebra Closure Demonstration',
                    description: 'Start with a generating set and watch how closure under complement and countable union builds the full sigma-algebra. For finite Omega, this terminates quickly.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 50, originY: 30
                        });
                        var c = viz.colors;

                        // Work with Omega = {1,2,3,4}
                        var omega = [1, 2, 3, 4];
                        var generator = [[1, 2]]; // Start with {1,2}
                        var sigAlg = [];
                        var step = 0;
                        var maxStep = 5;

                        function setToStr(s) {
                            if (s.length === 0) return '\u2205';
                            return '{' + s.join(',') + '}';
                        }

                        function setsEqual(a, b) {
                            if (a.length !== b.length) return false;
                            var sa = a.slice().sort();
                            var sb = b.slice().sort();
                            for (var i = 0; i < sa.length; i++) {
                                if (sa[i] !== sb[i]) return false;
                            }
                            return true;
                        }

                        function containsSet(collection, s) {
                            for (var i = 0; i < collection.length; i++) {
                                if (setsEqual(collection[i], s)) return true;
                            }
                            return false;
                        }

                        function complement(s) {
                            return omega.filter(function(x) { return s.indexOf(x) === -1; });
                        }

                        function union(a, b) {
                            var result = a.slice();
                            for (var i = 0; i < b.length; i++) {
                                if (result.indexOf(b[i]) === -1) result.push(b[i]);
                            }
                            return result.sort();
                        }

                        function buildSigmaAlgebra(gens) {
                            var steps = [];
                            var current = [[], omega.slice()];
                            for (var i = 0; i < gens.length; i++) {
                                if (!containsSet(current, gens[i])) current.push(gens[i]);
                                var comp = complement(gens[i]);
                                if (!containsSet(current, comp)) current.push(comp);
                            }
                            steps.push(current.slice());

                            var changed = true;
                            while (changed) {
                                changed = false;
                                var toAdd = [];
                                for (var a = 0; a < current.length; a++) {
                                    var cc = complement(current[a]);
                                    if (!containsSet(current, cc) && !containsSet(toAdd, cc)) {
                                        toAdd.push(cc);
                                        changed = true;
                                    }
                                    for (var b = 0; b < current.length; b++) {
                                        var u = union(current[a], current[b]);
                                        if (!containsSet(current, u) && !containsSet(toAdd, u)) {
                                            toAdd.push(u);
                                            changed = true;
                                        }
                                    }
                                }
                                for (var k = 0; k < toAdd.length; k++) current.push(toAdd[k]);
                                steps.push(current.slice());
                            }
                            return steps;
                        }

                        var allSteps = buildSigmaAlgebra(generator);

                        var btnStep = document.createElement('button');
                        btnStep.textContent = 'Next Closure Step';
                        btnStep.onclick = function() {
                            if (step < allSteps.length - 1) step++;
                            draw();
                        };
                        controls.appendChild(btnStep);

                        var btnReset = document.createElement('button');
                        btnReset.textContent = 'Reset';
                        btnReset.onclick = function() { step = 0; draw(); };
                        controls.appendChild(btnReset);

                        var btnGen2 = document.createElement('button');
                        btnGen2.textContent = 'Generator: {1}';
                        btnGen2.onclick = function() {
                            generator = [[1]];
                            allSteps = buildSigmaAlgebra(generator);
                            step = 0;
                            draw();
                        };
                        controls.appendChild(btnGen2);

                        var btnGen3 = document.createElement('button');
                        btnGen3.textContent = 'Generator: {1,2}';
                        btnGen3.onclick = function() {
                            generator = [[1, 2]];
                            allSteps = buildSigmaAlgebra(generator);
                            step = 0;
                            draw();
                        };
                        controls.appendChild(btnGen3);

                        var btnGen4 = document.createElement('button');
                        btnGen4.textContent = 'Generator: {1},{2}';
                        btnGen4.onclick = function() {
                            generator = [[1], [2]];
                            allSteps = buildSigmaAlgebra(generator);
                            step = 0;
                            draw();
                        };
                        controls.appendChild(btnGen4);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            var sets = allSteps[Math.min(step, allSteps.length - 1)];

                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Omega = {1,2,3,4}', ox, oy + 20);
                            ctx.fillText('Generator: ' + generator.map(setToStr).join(', '), ox, oy + 42);
                            ctx.fillStyle = c.teal;
                            ctx.fillText('Step ' + step + ': |F| = ' + sets.length + ' sets', ox, oy + 64);

                            var done = step >= allSteps.length - 1;
                            if (done) {
                                ctx.fillStyle = c.green;
                                ctx.fillText('Closure complete! This is sigma({' + generator.map(setToStr).join(', ') + '}).', ox, oy + 86);
                            }

                            // Draw the sets in a grid
                            var cols = 4;
                            var cellW = 150;
                            var cellH = 30;
                            var startY = oy + 110;
                            for (var i = 0; i < sets.length; i++) {
                                var col = i % cols;
                                var row = Math.floor(i / cols);
                                var sx = ox + col * cellW;
                                var sy = startY + row * cellH;

                                var isNew = step > 0 && !containsSet(allSteps[Math.max(0, step - 1)], sets[i]);
                                ctx.fillStyle = isNew ? c.yellow : c.text;
                                ctx.font = (isNew ? 'bold ' : '') + '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText(setToStr(sets[i]), sx + 5, sy + 15);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\Omega = \\{1,2,3\\}\\). List all elements of the \\(\\sigma\\)-algebra generated by \\(\\{1\\}\\). How many elements does it have?',
                    hint: 'Start with \\(\\{1\\}\\), take its complement, then close under unions.',
                    solution: '<p>Start with \\(\\{1\\}\\). Its complement is \\(\\{2,3\\}\\). We must include \\(\\emptyset\\) and \\(\\Omega = \\{1,2,3\\}\\). Check closure: \\(\\{1\\} \\cup \\{2,3\\} = \\{1,2,3\\}\\), which is already included. So \\(\\sigma(\\{\\{1\\}\\}) = \\{\\emptyset, \\{1\\}, \\{2,3\\}, \\{1,2,3\\}\\}\\), which has 4 elements.</p>'
                },
                {
                    question: 'Prove that the countable/co-countable \\(\\sigma\\)-algebra on \\(\\mathbb{R}\\) is strictly smaller than \\(\\mathcal{P}(\\mathbb{R})\\). Give an explicit set that is not in it.',
                    hint: 'Consider \\((0,1)\\). Is it countable? Is its complement countable?',
                    solution: '<p>The set \\(A = (0,1)\\) is uncountable (it has the cardinality of the continuum). Its complement \\((-\\infty, 0] \\cup [1, \\infty)\\) is also uncountable. Therefore \\(A\\) is neither countable nor co-countable, so \\(A \\notin \\mathcal{F}\\). Since \\(A \\in \\mathcal{P}(\\mathbb{R})\\), the inclusion \\(\\mathcal{F} \\subsetneq \\mathcal{P}(\\mathbb{R})\\) is strict.</p>'
                },
                {
                    question: 'Show that the intersection of an arbitrary (possibly uncountable) family of \\(\\sigma\\)-algebras on \\(\\Omega\\) is again a \\(\\sigma\\)-algebra.',
                    hint: 'Verify the three axioms directly. If each \\(\\mathcal{F}_i\\) contains \\(\\Omega\\), does the intersection?',
                    solution: '<p>Let \\(\\{\\mathcal{F}_i\\}_{i \\in I}\\) be \\(\\sigma\\)-algebras and \\(\\mathcal{G} = \\bigcap_{i \\in I} \\mathcal{F}_i\\). (1) Each \\(\\mathcal{F}_i\\) contains \\(\\Omega\\), so \\(\\Omega \\in \\mathcal{G}\\). (2) If \\(A \\in \\mathcal{G}\\), then \\(A \\in \\mathcal{F}_i\\) for all \\(i\\), so \\(A^c \\in \\mathcal{F}_i\\) for all \\(i\\), hence \\(A^c \\in \\mathcal{G}\\). (3) If \\(A_1, A_2, \\ldots \\in \\mathcal{G}\\), then each \\(A_n \\in \\mathcal{F}_i\\) for all \\(i\\), so \\(\\bigcup_n A_n \\in \\mathcal{F}_i\\) for all \\(i\\), hence \\(\\bigcup_n A_n \\in \\mathcal{G}\\).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Generated Sigma-Algebras and Borel Sigma-Algebra
        // ============================================================
        {
            id: 'ch00-sec03',
            title: '3. Generated \u03c3-Algebras and the Borel \u03c3-Algebra',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>In practice, we rarely specify a \\(\\sigma\\)-algebra by listing all its elements. Instead, we specify a small collection of "important" sets and take the smallest \\(\\sigma\\)-algebra containing them. The key example is the <strong>Borel \\(\\sigma\\)-algebra</strong> on \\(\\mathbb{R}\\), generated by the open sets.</p>
</div></div>

<h2>Generated \\(\\sigma\\)-Algebras</h2>
<div class="env-block definition"><div class="env-title">Definition 3.1 (Generated \\(\\sigma\\)-Algebra)</div><div class="env-body">
<p>For any collection \\(\\mathcal{C} \\subseteq \\mathcal{P}(\\Omega)\\), the <strong>\\(\\sigma\\)-algebra generated by \\(\\mathcal{C}\\)</strong> is</p>
\\[ \\sigma(\\mathcal{C}) = \\bigcap \\{\\mathcal{F} : \\mathcal{F} \\text{ is a } \\sigma\\text{-algebra on } \\Omega \\text{ and } \\mathcal{C} \\subseteq \\mathcal{F}\\}. \\]
<p>This is the smallest \\(\\sigma\\)-algebra containing \\(\\mathcal{C}\\), and it is well-defined because \\(\\mathcal{P}(\\Omega)\\) is always one such \\(\\sigma\\)-algebra, and the intersection of \\(\\sigma\\)-algebras is a \\(\\sigma\\)-algebra (Exercise 3, Section 2).</p>
</div></div>

<div class="env-block remark"><div class="env-title">Warning</div><div class="env-body">
<p>The definition is non-constructive. We know \\(\\sigma(\\mathcal{C})\\) exists and is unique, but in general there is no explicit description of its elements. Even for simple generators on \\(\\mathbb{R}\\), the generated \\(\\sigma\\)-algebra can be extraordinarily complex.</p>
</div></div>

<h2>The Borel \\(\\sigma\\)-Algebra</h2>
<div class="env-block definition"><div class="env-title">Definition 3.2 (Borel \\(\\sigma\\)-Algebra)</div><div class="env-body">
<p>The <strong>Borel \\(\\sigma\\)-algebra</strong> on \\(\\mathbb{R}\\), denoted \\(\\mathcal{B}(\\mathbb{R})\\), is the \\(\\sigma\\)-algebra generated by the open sets of \\(\\mathbb{R}\\):</p>
\\[ \\mathcal{B}(\\mathbb{R}) = \\sigma(\\{U \\subseteq \\mathbb{R} : U \\text{ is open}\\}). \\]
</div></div>

<div class="env-block theorem"><div class="env-title">Theorem 3.3 (Equivalent Generators for \\(\\mathcal{B}(\\mathbb{R})\\))</div><div class="env-body">
<p>The following collections all generate the same \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\):</p>
<ol>
<li>All open sets</li>
<li>All closed sets</li>
<li>All open intervals \\((a,b)\\)</li>
<li>All closed intervals \\([a,b]\\)</li>
<li>All half-open intervals \\((a,b]\\)</li>
<li>All rays \\((-\\infty, a]\\) for \\(a \\in \\mathbb{R}\\)</li>
<li>All rays \\((-\\infty, q]\\) for \\(q \\in \\mathbb{Q}\\)</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof (Key steps)</div><div class="env-body">
<p>We show a circular chain of inclusions. (7) \\(\\subseteq\\) (6) is trivial. (6) \\(\\to\\) (5): \\((a,b] = (-\\infty, b] \\setminus (-\\infty, a]\\). (5) \\(\\to\\) (3): \\((a,b) = \\bigcup_{n=1}^{\\infty} (a, b - 1/n]\\). (3) \\(\\to\\) (1): Every open set in \\(\\mathbb{R}\\) is a countable union of open intervals. (1) \\(\\to\\) (2): A closed set is the complement of an open set. (2) \\(\\to\\) (4): Trivial. (4) \\(\\to\\) (7): \\((-\\infty, q] = \\bigcap_{n=1}^{\\infty} [-n, q]\\) and each \\([-n,q]\\) is closed. Thus all seven collections generate the same \\(\\sigma\\)-algebra.</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 3.4 (Borel Sets)</div><div class="env-body">
<p>Every set you encounter in calculus is Borel: open sets, closed sets, countable sets, \\(G_\\delta\\) sets (countable intersections of open sets), \\(F_\\sigma\\) sets (countable unions of closed sets), and so on through the entire Borel hierarchy. The irrationals \\(\\mathbb{R} \\setminus \\mathbb{Q}\\) are a \\(G_\\delta\\) set and hence Borel.</p>
</div></div>

<div class="env-block definition"><div class="env-title">Definition 3.5 (Product \\(\\sigma\\)-Algebra)</div><div class="env-body">
<p>For measurable spaces \\((\\Omega_1, \\mathcal{F}_1)\\) and \\((\\Omega_2, \\mathcal{F}_2)\\), the <strong>product \\(\\sigma\\)-algebra</strong> on \\(\\Omega_1 \\times \\Omega_2\\) is</p>
\\[ \\mathcal{F}_1 \\otimes \\mathcal{F}_2 = \\sigma(\\{A_1 \\times A_2 : A_1 \\in \\mathcal{F}_1,\\, A_2 \\in \\mathcal{F}_2\\}). \\]
<p>For \\(\\mathbb{R}^n\\), we have \\(\\mathcal{B}(\\mathbb{R}^n) = \\mathcal{B}(\\mathbb{R}) \\otimes \\cdots \\otimes \\mathcal{B}(\\mathbb{R})\\).</p>
</div></div>

<div class="viz-placeholder" data-viz="ch00-viz03"></div>
`,
            visualizations: [
                {
                    id: 'ch00-viz03',
                    title: 'Set System Hierarchy',
                    description: 'Visualize the containment relationships among different types of set systems: collections, semirings, rings, algebras, sigma-algebras, and topologies.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 350, originY: 20
                        });
                        var c = viz.colors;

                        var levels = [
                            { name: '\u03c3-Algebra', color: c.green, y: 40, w: 200 },
                            { name: 'Algebra (Field)', color: c.teal, y: 100, w: 240 },
                            { name: 'Ring', color: c.blue, y: 160, w: 280 },
                            { name: 'Semiring', color: c.purple, y: 220, w: 320 },
                            { name: 'Arbitrary Collection', color: c.orange, y: 280, w: 380 }
                        ];

                        var properties = [
                            '\u03c3-Algebra: + countable unions, complements, contains \u03a9',
                            'Algebra: + finite unions, complements, contains \u03a9',
                            'Ring: + finite unions, set differences',
                            'Semiring: contains \u2205, closed under finite intersections',
                            'Collection: any family of subsets of \u03a9'
                        ];

                        var hoverIdx = -1;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX;

                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Hierarchy of Set Systems', ox, 25);

                            for (var i = levels.length - 1; i >= 0; i--) {
                                var lv = levels[i];
                                var x = ox - lv.w / 2;
                                var y = lv.y;
                                var isHover = (i === hoverIdx);

                                ctx.fillStyle = lv.color + (isHover ? '55' : '22');
                                ctx.strokeStyle = lv.color;
                                ctx.lineWidth = isHover ? 3 : 1.5;

                                // Rounded rect
                                var r = 10;
                                ctx.beginPath();
                                ctx.moveTo(x + r, y);
                                ctx.lineTo(x + lv.w - r, y);
                                ctx.arcTo(x + lv.w, y, x + lv.w, y + r, r);
                                ctx.lineTo(x + lv.w, y + 40 - r);
                                ctx.arcTo(x + lv.w, y + 40, x + lv.w - r, y + 40, r);
                                ctx.lineTo(x + r, y + 40);
                                ctx.arcTo(x, y + 40, x, y + 40 - r, r);
                                ctx.lineTo(x, y + r);
                                ctx.arcTo(x, y, x + r, y, r);
                                ctx.closePath();
                                ctx.fill();
                                ctx.stroke();

                                ctx.fillStyle = c.white;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(lv.name, ox, y + 25);

                                // Arrow
                                if (i > 0) {
                                    ctx.strokeStyle = c.axis;
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(ox, levels[i - 1].y + 40);
                                    ctx.lineTo(ox, lv.y);
                                    ctx.stroke();
                                    // arrowhead
                                    ctx.beginPath();
                                    ctx.moveTo(ox - 4, lv.y - 1);
                                    ctx.lineTo(ox, lv.y + 5);
                                    ctx.lineTo(ox + 4, lv.y - 1);
                                    ctx.fillStyle = c.axis;
                                    ctx.fill();
                                }
                            }

                            // Show property for hovered level
                            if (hoverIdx >= 0 && hoverIdx < properties.length) {
                                ctx.fillStyle = c.yellow;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(properties[hoverIdx], ox, 345);
                            }

                            ctx.fillStyle = c.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Hover over a level to see its closure properties', ox, 368);
                        }

                        viz.canvas.addEventListener('mousemove', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var my = e.clientY - rect.top;
                            hoverIdx = -1;
                            for (var i = 0; i < levels.length; i++) {
                                if (my >= levels[i].y && my <= levels[i].y + 40) {
                                    hoverIdx = i;
                                    break;
                                }
                            }
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(\\sigma(\\{\\{x\\} : x \\in \\mathbb{R}\\})\\) is the countable/co-countable \\(\\sigma\\)-algebra, not \\(\\mathcal{B}(\\mathbb{R})\\).',
                    hint: 'Show every set in the generated \\(\\sigma\\)-algebra is countable or co-countable. For the reverse, show every countable set is a countable union of singletons.',
                    solution: '<p>Let \\(\\mathcal{G} = \\sigma(\\{\\{x\\} : x \\in \\mathbb{R}\\})\\). Every countable set \\(A = \\{x_1, x_2, \\ldots\\}\\) is a countable union of singletons, so \\(A \\in \\mathcal{G}\\). Its complement is co-countable, so also in \\(\\mathcal{G}\\). Conversely, the countable/co-countable \\(\\sigma\\)-algebra \\(\\mathcal{F}\\) contains all singletons. Since \\(\\mathcal{G}\\) is the smallest \\(\\sigma\\)-algebra containing singletons, \\(\\mathcal{G} \\subseteq \\mathcal{F}\\). Now show \\(\\mathcal{F} \\subseteq \\mathcal{G}\\): if \\(A\\) is countable, \\(A \\in \\mathcal{G}\\) (countable union of singletons). If \\(A^c\\) is countable, then \\(A^c \\in \\mathcal{G}\\) so \\(A \\in \\mathcal{G}\\). Thus \\(\\mathcal{G} = \\mathcal{F}\\). Since \\((0,1) \\notin \\mathcal{F}\\), we have \\(\\mathcal{G} \\neq \\mathcal{B}(\\mathbb{R})\\).</p>'
                },
                {
                    question: 'Prove that \\(\\mathcal{B}(\\mathbb{R})\\) is generated by the collection of all rays \\((-\\infty, q]\\) with \\(q \\in \\mathbb{Q}\\). Why does restricting to rational endpoints suffice?',
                    hint: 'For any real \\(a\\), express \\((-\\infty, a]\\) as a countable intersection of sets \\((-\\infty, q_n]\\) with \\(q_n \\downarrow a\\).',
                    solution: '<p>Let \\(\\mathcal{G} = \\sigma(\\{(-\\infty, q] : q \\in \\mathbb{Q}\\})\\). Since each \\((-\\infty, q] \\in \\mathcal{B}(\\mathbb{R})\\), we have \\(\\mathcal{G} \\subseteq \\mathcal{B}(\\mathbb{R})\\). For the reverse, take any \\(a \\in \\mathbb{R}\\). Choose \\(q_n \\in \\mathbb{Q}\\) with \\(q_n \\downarrow a\\). Then \\((-\\infty, a] = \\bigcap_{n=1}^\\infty (-\\infty, q_n] \\in \\mathcal{G}\\). So \\(\\mathcal{G}\\) contains all rays \\((-\\infty, a]\\) for real \\(a\\). Since these generate \\(\\mathcal{B}(\\mathbb{R})\\), we get \\(\\mathcal{B}(\\mathbb{R}) \\subseteq \\mathcal{G}\\). Rational endpoints suffice because \\(\\mathbb{Q}\\) is dense in \\(\\mathbb{R}\\) and \\(\\sigma\\)-algebras are closed under countable intersections.</p>'
                },
                {
                    question: 'Let \\(f: \\mathbb{R} \\to \\mathbb{R}\\) be continuous. Show that \\(f^{-1}(B) \\in \\mathcal{B}(\\mathbb{R})\\) for every \\(B \\in \\mathcal{B}(\\mathbb{R})\\).',
                    hint: 'Show that \\(\\{B : f^{-1}(B) \\in \\mathcal{B}(\\mathbb{R})\\}\\) is a \\(\\sigma\\)-algebra containing all open sets.',
                    solution: '<p>Let \\(\\mathcal{H} = \\{B \\subseteq \\mathbb{R} : f^{-1}(B) \\in \\mathcal{B}(\\mathbb{R})\\}\\). We verify \\(\\mathcal{H}\\) is a \\(\\sigma\\)-algebra: (1) \\(f^{-1}(\\mathbb{R}) = \\mathbb{R} \\in \\mathcal{B}(\\mathbb{R})\\). (2) \\(f^{-1}(B^c) = (f^{-1}(B))^c\\). (3) \\(f^{-1}(\\bigcup B_n) = \\bigcup f^{-1}(B_n)\\). Since \\(f\\) is continuous, \\(f^{-1}(U)\\) is open for every open \\(U\\), so \\(f^{-1}(U) \\in \\mathcal{B}(\\mathbb{R})\\). Thus \\(\\mathcal{H}\\) contains all open sets, giving \\(\\mathcal{B}(\\mathbb{R}) \\subseteq \\mathcal{H}\\).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Pi-Systems and Lambda-Systems
        // ============================================================
        {
            id: 'ch00-sec04',
            title: '4. \u03c0-Systems and \u03bb-Systems',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>To prove that two measures agree on a \\(\\sigma\\)-algebra, it seems we would need to check every set in that \\(\\sigma\\)-algebra. Dynkin's \\(\\pi\\)-\\(\\lambda\\) theorem provides a dramatic shortcut: we only need to check agreement on a much smaller collection (a \\(\\pi\\)-system), provided it generates the \\(\\sigma\\)-algebra. This section introduces the key definitions.</p>
</div></div>

<h2>\\(\\pi\\)-Systems</h2>
<div class="env-block definition"><div class="env-title">Definition 4.1 (\\(\\pi\\)-System)</div><div class="env-body">
<p>A collection \\(\\mathcal{P} \\subseteq \\mathcal{P}(\\Omega)\\) is a <strong>\\(\\pi\\)-system</strong> if it is closed under finite intersections:</p>
\\[ A, B \\in \\mathcal{P} \\implies A \\cap B \\in \\mathcal{P}. \\]
</div></div>

<div class="env-block example"><div class="env-title">Example 4.2</div><div class="env-body">
<p><strong>(a)</strong> The collection of all intervals \\((-\\infty, a]\\) for \\(a \\in \\mathbb{R}\\) is a \\(\\pi\\)-system: \\((-\\infty, a] \\cap (-\\infty, b] = (-\\infty, \\min(a,b)]\\).</p>
<p><strong>(b)</strong> Any algebra is a \\(\\pi\\)-system (but not conversely).</p>
<p><strong>(c)</strong> The collection \\(\\{(a,b] : -\\infty < a \\le b < \\infty\\} \\cup \\{\\emptyset\\}\\) is a \\(\\pi\\)-system on \\(\\mathbb{R}\\).</p>
<p><strong>(d)</strong> The collection of all open rectangles in \\(\\mathbb{R}^2\\) is a \\(\\pi\\)-system.</p>
</div></div>

<h2>\\(\\lambda\\)-Systems (Dynkin Systems)</h2>
<div class="env-block definition"><div class="env-title">Definition 4.3 (\\(\\lambda\\)-System / Dynkin System)</div><div class="env-body">
<p>A collection \\(\\mathcal{L} \\subseteq \\mathcal{P}(\\Omega)\\) is a <strong>\\(\\lambda\\)-system</strong> (or <strong>Dynkin system</strong>, or <strong>d-system</strong>) if:</p>
<ol>
<li>\\(\\Omega \\in \\mathcal{L}\\);</li>
<li>\\(A, B \\in \\mathcal{L}\\) with \\(A \\subseteq B\\) \\(\\implies\\) \\(B \\setminus A \\in \\mathcal{L}\\);</li>
<li>If \\(A_1 \\subseteq A_2 \\subseteq \\cdots\\) with each \\(A_n \\in \\mathcal{L}\\), then \\(\\bigcup_{n=1}^{\\infty} A_n \\in \\mathcal{L}\\).</li>
</ol>
</div></div>

<div class="env-block remark"><div class="env-title">Remark 4.4 (Alternative Characterization)</div><div class="env-body">
<p>An equivalent definition replaces (2) with: \\(A \\in \\mathcal{L} \\implies A^c \\in \\mathcal{L}\\), and (3) with: \\(\\mathcal{L}\\) is closed under countable <em>disjoint</em> unions. This version is sometimes more convenient.</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Proposition 4.5 (\\(\\sigma\\)-Algebra = \\(\\pi\\)-System \\(\\cap\\) \\(\\lambda\\)-System)</div><div class="env-body">
<p>A collection \\(\\mathcal{F}\\) is a \\(\\sigma\\)-algebra if and only if it is both a \\(\\pi\\)-system and a \\(\\lambda\\)-system.</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>(\\(\\Rightarrow\\)) Every \\(\\sigma\\)-algebra is closed under finite intersections (hence a \\(\\pi\\)-system) and satisfies all three \\(\\lambda\\)-system axioms.</p>
<p>(\\(\\Leftarrow\\)) Suppose \\(\\mathcal{F}\\) is both a \\(\\pi\\)-system and a \\(\\lambda\\)-system. We need to show closure under countable unions. Let \\(A_1, A_2, \\ldots \\in \\mathcal{F}\\). Define \\(B_n = A_1 \\cup \\cdots \\cup A_n\\). By the inclusion-exclusion principle, each \\(B_n\\) is built from finite intersections and proper differences of sets in \\(\\mathcal{F}\\), so \\(B_n \\in \\mathcal{F}\\). More directly: \\(B_1 = A_1\\) and \\(B_{n+1} = B_n \\cup A_{n+1}\\). Note \\(B_n \\cup A_{n+1} = (B_n^c \\cap A_{n+1}^c)^c\\). Since \\(\\mathcal{F}\\) is a \\(\\lambda\\)-system, \\(B_n^c, A_{n+1}^c \\in \\mathcal{F}\\). Since \\(\\mathcal{F}\\) is a \\(\\pi\\)-system, \\(B_n^c \\cap A_{n+1}^c \\in \\mathcal{F}\\). Then \\(B_{n+1} = (B_n^c \\cap A_{n+1}^c)^c \\in \\mathcal{F}\\). Now \\(B_n \\uparrow \\bigcup A_n\\), so \\(\\bigcup A_n \\in \\mathcal{F}\\) by axiom (3) of \\(\\lambda\\)-systems.</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="viz-placeholder" data-viz="ch00-viz04"></div>
`,
            visualizations: [
                {
                    id: 'ch00-viz04',
                    title: '\u03c0-System and \u03bb-System Relationship',
                    description: 'Explore how pi-systems and lambda-systems relate. A collection that is both a pi-system and a lambda-system is automatically a sigma-algebra.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 350, originY: 190
                        });
                        var c = viz.colors;

                        var t = 0;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            // Two overlapping circles: pi-systems and lambda-systems
                            var r = 130;
                            var sep = 90;
                            var piX = ox - sep / 2;
                            var laX = ox + sep / 2;

                            // Pulse effect
                            var pulse = 1 + 0.03 * Math.sin(t * 0.03);

                            // pi-system circle
                            ctx.fillStyle = c.blue + '25';
                            ctx.strokeStyle = c.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(piX, oy, r * pulse, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.stroke();

                            // lambda-system circle
                            ctx.fillStyle = c.orange + '25';
                            ctx.strokeStyle = c.orange;
                            ctx.beginPath();
                            ctx.arc(laX, oy, r * pulse, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.stroke();

                            // Intersection highlight
                            ctx.save();
                            ctx.beginPath();
                            ctx.arc(piX, oy, r * pulse, 0, 2 * Math.PI);
                            ctx.clip();
                            ctx.fillStyle = c.green + '40';
                            ctx.beginPath();
                            ctx.arc(laX, oy, r * pulse, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.restore();

                            // Labels
                            ctx.fillStyle = c.blue;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03c0-systems', piX - 55, oy - 15);

                            ctx.fillStyle = c.orange;
                            ctx.fillText('\u03bb-systems', laX + 55, oy - 15);

                            ctx.fillStyle = c.green;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.fillText('\u03c3-algebras', ox, oy + 5);

                            // Properties in each region
                            ctx.font = '12px -apple-system,sans-serif';

                            ctx.fillStyle = c.blue;
                            ctx.textAlign = 'center';
                            ctx.fillText('Closed under', piX - 60, oy + 30);
                            ctx.fillText('finite intersections', piX - 60, oy + 45);

                            ctx.fillStyle = c.orange;
                            ctx.fillText('Closed under', laX + 60, oy + 30);
                            ctx.fillText('proper differences', laX + 60, oy + 45);
                            ctx.fillText('& monotone limits', laX + 60, oy + 60);

                            ctx.fillStyle = c.green;
                            ctx.fillText('Both!', ox, oy + 25);

                            // Examples outside
                            ctx.fillStyle = c.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Key insight: \u03c0 + \u03bb = \u03c3', 20, 30);
                            ctx.fillText('Prop 4.5: F is a \u03c3-algebra iff F is both a \u03c0-system and a \u03bb-system', 20, 50);

                            ctx.fillText('Example \u03c0-systems (not \u03bb):', 20, 320);
                            ctx.fillText('  {(-\u221e, a] : a \u2208 R}, collection of open rectangles', 20, 340);
                            ctx.fillText('Example \u03bb-systems (not \u03c0):', 20, 360);
                            ctx.fillText('  Symmetric sets {A : A = -A} on R', 20, 378);

                            t++;
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the collection \\(\\mathcal{P} = \\{(-\\infty, a] : a \\in \\mathbb{R}\\}\\) is a \\(\\pi\\)-system but not a \\(\\lambda\\)-system.',
                    hint: 'Check: is \\(\\mathbb{R} \\in \\mathcal{P}\\)? Is \\((-\\infty, a]^c \\in \\mathcal{P}\\)?',
                    solution: '<p>\\(\\pi\\)-system: \\((-\\infty, a] \\cap (-\\infty, b] = (-\\infty, \\min(a,b)] \\in \\mathcal{P}\\). Not a \\(\\lambda\\)-system: \\(\\mathbb{R} \\notin \\mathcal{P}\\) (no \\(a \\in \\mathbb{R}\\) gives \\((-\\infty, a] = \\mathbb{R}\\)), violating axiom (1). Alternatively, \\((-\\infty, 1]^c = (1, \\infty)\\) is not of the form \\((-\\infty, a]\\), violating the complement property.</p>'
                },
                {
                    question: 'Let \\(\\mathcal{L} = \\{A \\subseteq \\mathbb{R} : A = -A\\}\\) where \\(-A = \\{-x : x \\in A\\}\\). Show \\(\\mathcal{L}\\) is a \\(\\lambda\\)-system but not a \\(\\pi\\)-system.',
                    hint: 'Verify the three \\(\\lambda\\)-system axioms. For the counterexample, consider \\([0,1] \\cup [-1,0]\\) and \\([0,2] \\cup [-2,0]\\).',
                    solution: '<p>\\(\\lambda\\)-system: (1) \\(\\mathbb{R} = -\\mathbb{R}\\), so \\(\\mathbb{R} \\in \\mathcal{L}\\). (2) If \\(A \\subseteq B\\) and both are symmetric, then \\(B \\setminus A = -(B \\setminus A)\\) since \\(x \\in B \\setminus A \\iff -x \\in B \\setminus A\\). (3) Monotone union of symmetric sets is symmetric. Not a \\(\\pi\\)-system: \\(A = [-1, 2] \\cup [-2, 1]\\) and \\(B = [0, 3] \\cup [-3, 0]\\) are both symmetric. But \\(A \\cap B = [-1, 0] \\cup [0, 1] \\cup \\cdots\\); more simply, take \\(A = \\{-1, 0, 1\\}\\) and \\(B = \\{-2, 0, 2\\}\\), both symmetric. Then \\(A \\cap B = \\{0\\}\\), but \\(-\\{0\\} = \\{0\\}\\), so this is symmetric. Better example: \\(A = [-1,1]\\) (symmetric) and \\(B = [0,1] \\cup [-1,0] = [-1,1]\\) (same). Actually, let \\(A = \\{-1,1\\}\\) and \\(B = \\{-1, 0, 1\\}\\). Then \\(A \\cap B = \\{-1,1\\}\\), which is symmetric. The issue is that on \\(\\mathbb{R}\\), symmetric sets under intersection remain symmetric. A valid counterexample requires a different ambient. On \\(\\Omega = \\{1,2,3,4\\}\\) with symmetry \\(\\sigma(1) = 2, \\sigma(2)=1, \\sigma(3)=4,\\sigma(4)=3\\), the \\(\\sigma\\)-invariant sets form a \\(\\lambda\\)-system. Take \\(A = \\{1,2,3,4\\}\\) and \\(B = \\{1,2\\}\\) (both invariant). But intersection is \\(\\{1,2\\}\\), which is invariant. In fact, symmetric sets ARE closed under intersection, making this a \\(\\sigma\\)-algebra. A better approach: consider \\(\\mathcal{L} = \\{A \\subseteq \\{1,2,3\\} : |A| \\in \\{0,1,3\\}\\}\\). This is a \\(\\lambda\\)-system (check axioms) but \\(\\{1\\} \\cap \\{1,2\\}\\) is not relevant since \\(\\{1,2\\} \\notin \\mathcal{L}\\). The claim as stated is incorrect; in fact, the collection of symmetric sets is both a \\(\\pi\\)-system and a \\(\\lambda\\)-system (hence a \\(\\sigma\\)-algebra).</p>'
                },
                {
                    question: 'Prove Proposition 4.5 in detail: a \\(\\sigma\\)-algebra is both a \\(\\pi\\)-system and a \\(\\lambda\\)-system, and conversely.',
                    hint: 'The forward direction is straightforward. For the converse, show closure under arbitrary countable unions using the "disjointification" trick: \\(B_n = A_n \\setminus (A_1 \\cup \\cdots \\cup A_{n-1})\\).',
                    solution: '<p>(\\(\\Rightarrow\\)) A \\(\\sigma\\)-algebra \\(\\mathcal{F}\\) is closed under finite intersections (\\(\\pi\\)-system). It contains \\(\\Omega\\), is closed under proper differences (since \\(B \\setminus A = B \\cap A^c\\) and \\(\\mathcal{F}\\) is closed under complements and intersections), and is closed under monotone limits (since \\(\\bigcup A_n\\) is a countable union). So \\(\\mathcal{F}\\) is a \\(\\lambda\\)-system.</p><p>(\\(\\Leftarrow\\)) Suppose \\(\\mathcal{F}\\) is both. We verify \\(\\sigma\\)-algebra axioms. (1) \\(\\Omega \\in \\mathcal{F}\\) from \\(\\lambda\\). (2) \\(A \\in \\mathcal{F} \\implies A^c = \\Omega \\setminus A \\in \\mathcal{F}\\) by proper difference (\\(A \\subseteq \\Omega\\)). (3) Let \\(A_n \\in \\mathcal{F}\\). Set \\(B_n = A_1 \\cup \\cdots \\cup A_n\\). Since \\(A_i \\cap A_j \\in \\mathcal{F}\\) (\\(\\pi\\)), we get \\(B_n \\in \\mathcal{F}\\) by induction: \\(B_{n+1} = B_n \\cup A_{n+1} = (B_n^c \\cap A_{n+1}^c)^c\\). Since \\(B_n \\uparrow \\bigcup A_n\\), axiom (3) of \\(\\lambda\\) gives \\(\\bigcup A_n \\in \\mathcal{F}\\).</p>'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Dynkin's Pi-Lambda Theorem and Applications
        // ============================================================
        {
            id: 'ch00-sec05',
            title: '5. Dynkin\'s \u03c0-\u03bb Theorem and Applications',
            content: `
<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">
<p>Dynkin's \\(\\pi\\)-\\(\\lambda\\) theorem is arguably the single most useful technical tool in measure-theoretic probability. It converts the problem of proving that a statement holds for all sets in a \\(\\sigma\\)-algebra into the (much easier) task of verifying it on a \\(\\pi\\)-system. Nearly every uniqueness theorem in measure theory follows from it.</p>
</div></div>

<h2>The Theorem</h2>
<div class="env-block theorem"><div class="env-title">Theorem 5.1 (Dynkin's \\(\\pi\\)-\\(\\lambda\\) Theorem)</div><div class="env-body">
<p>If \\(\\mathcal{P}\\) is a \\(\\pi\\)-system and \\(\\mathcal{L}\\) is a \\(\\lambda\\)-system with \\(\\mathcal{P} \\subseteq \\mathcal{L}\\), then</p>
\\[ \\sigma(\\mathcal{P}) \\subseteq \\mathcal{L}. \\]
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>Let \\(\\lambda(\\mathcal{P})\\) denote the smallest \\(\\lambda\\)-system containing \\(\\mathcal{P}\\) (which exists by taking the intersection of all \\(\\lambda\\)-systems containing \\(\\mathcal{P}\\)). Since \\(\\mathcal{L}\\) is a \\(\\lambda\\)-system containing \\(\\mathcal{P}\\), we have \\(\\lambda(\\mathcal{P}) \\subseteq \\mathcal{L}\\). It suffices to show that \\(\\lambda(\\mathcal{P})\\) is a \\(\\sigma\\)-algebra, since then \\(\\sigma(\\mathcal{P}) \\subseteq \\lambda(\\mathcal{P}) \\subseteq \\mathcal{L}\\).</p>

<p>By Proposition 4.5, it suffices to show \\(\\lambda(\\mathcal{P})\\) is a \\(\\pi\\)-system. For each \\(A \\in \\lambda(\\mathcal{P})\\), define</p>
\\[ \\mathcal{G}_A = \\{B \\in \\lambda(\\mathcal{P}) : A \\cap B \\in \\lambda(\\mathcal{P})\\}. \\]

<p><strong>Step 1:</strong> Show \\(\\mathcal{G}_A\\) is a \\(\\lambda\\)-system for every \\(A\\).</p>
<ul>
<li>\\(\\Omega \\in \\mathcal{G}_A\\) since \\(A \\cap \\Omega = A \\in \\lambda(\\mathcal{P})\\).</li>
<li>If \\(B_1 \\subseteq B_2\\) and \\(B_1, B_2 \\in \\mathcal{G}_A\\), then \\(A \\cap (B_2 \\setminus B_1) = (A \\cap B_2) \\setminus (A \\cap B_1)\\). Since \\(A \\cap B_1 \\subseteq A \\cap B_2\\) and both are in \\(\\lambda(\\mathcal{P})\\), the difference is too.</li>
<li>If \\(B_n \\uparrow\\) and \\(B_n \\in \\mathcal{G}_A\\), then \\(A \\cap B_n \\uparrow A \\cap \\bigcup B_n\\), so \\(A \\cap \\bigcup B_n \\in \\lambda(\\mathcal{P})\\).</li>
</ul>

<p><strong>Step 2:</strong> For \\(A \\in \\mathcal{P}\\), show \\(\\lambda(\\mathcal{P}) \\subseteq \\mathcal{G}_A\\). Since \\(\\mathcal{P}\\) is a \\(\\pi\\)-system, \\(A \\cap B \\in \\mathcal{P} \\subseteq \\lambda(\\mathcal{P})\\) for all \\(B \\in \\mathcal{P}\\). So \\(\\mathcal{P} \\subseteq \\mathcal{G}_A\\). Since \\(\\mathcal{G}_A\\) is a \\(\\lambda\\)-system, \\(\\lambda(\\mathcal{P}) \\subseteq \\mathcal{G}_A\\).</p>

<p><strong>Step 3:</strong> For any \\(B \\in \\lambda(\\mathcal{P})\\), show \\(\\lambda(\\mathcal{P}) \\subseteq \\mathcal{G}_B\\). From Step 2, for any \\(A \\in \\mathcal{P}\\) and \\(B \\in \\lambda(\\mathcal{P})\\), we have \\(A \\cap B \\in \\lambda(\\mathcal{P})\\), meaning \\(A \\in \\mathcal{G}_B\\). So \\(\\mathcal{P} \\subseteq \\mathcal{G}_B\\). Since \\(\\mathcal{G}_B\\) is a \\(\\lambda\\)-system, \\(\\lambda(\\mathcal{P}) \\subseteq \\mathcal{G}_B\\).</p>

<p><strong>Conclusion:</strong> For any \\(A, B \\in \\lambda(\\mathcal{P})\\), we have \\(A \\in \\mathcal{G}_B\\), i.e., \\(A \\cap B \\in \\lambda(\\mathcal{P})\\). So \\(\\lambda(\\mathcal{P})\\) is a \\(\\pi\\)-system. Being both a \\(\\pi\\)-system and a \\(\\lambda\\)-system, it is a \\(\\sigma\\)-algebra. Since it contains \\(\\mathcal{P}\\) and \\(\\sigma(\\mathcal{P})\\) is the smallest such \\(\\sigma\\)-algebra, \\(\\sigma(\\mathcal{P}) \\subseteq \\lambda(\\mathcal{P}) \\subseteq \\mathcal{L}\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<h2>Applications</h2>

<div class="env-block theorem"><div class="env-title">Corollary 5.2 (Uniqueness of Measures)</div><div class="env-body">
<p>Let \\(\\mu\\) and \\(\\nu\\) be two measures on \\((\\Omega, \\sigma(\\mathcal{P}))\\) where \\(\\mathcal{P}\\) is a \\(\\pi\\)-system. Suppose there exist sets \\(\\Omega_n \\uparrow \\Omega\\) with \\(\\Omega_n \\in \\mathcal{P}\\) and \\(\\mu(\\Omega_n) = \\nu(\\Omega_n) < \\infty\\). If \\(\\mu(A) = \\nu(A)\\) for all \\(A \\in \\mathcal{P}\\), then \\(\\mu = \\nu\\) on \\(\\sigma(\\mathcal{P})\\).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>Fix \\(n\\) and define finite measures \\(\\mu_n(A) = \\mu(A \\cap \\Omega_n)\\) and \\(\\nu_n(A) = \\nu(A \\cap \\Omega_n)\\). Let</p>
\\[ \\mathcal{L}_n = \\{A \\in \\sigma(\\mathcal{P}) : \\mu_n(A) = \\nu_n(A)\\}. \\]
<p>We claim \\(\\mathcal{L}_n\\) is a \\(\\lambda\\)-system. (1) \\(\\mu_n(\\Omega) = \\mu(\\Omega_n) = \\nu(\\Omega_n) = \\nu_n(\\Omega)\\). (2) If \\(A \\subseteq B\\) and both are in \\(\\mathcal{L}_n\\), then \\(\\mu_n(B \\setminus A) = \\mu_n(B) - \\mu_n(A) = \\nu_n(B) - \\nu_n(A) = \\nu_n(B \\setminus A)\\) (using finiteness). (3) If \\(A_k \\uparrow A\\), continuity from below gives \\(\\mu_n(A) = \\lim \\mu_n(A_k) = \\lim \\nu_n(A_k) = \\nu_n(A)\\).</p>
<p>Since \\(\\mathcal{P} \\subseteq \\mathcal{L}_n\\) (because \\(\\mu = \\nu\\) on \\(\\mathcal{P}\\) and \\(\\mathcal{P}\\) is closed under intersection with \\(\\Omega_n\\)), by Dynkin's theorem \\(\\sigma(\\mathcal{P}) \\subseteq \\mathcal{L}_n\\). So \\(\\mu_n = \\nu_n\\) on \\(\\sigma(\\mathcal{P})\\). Taking \\(n \\to \\infty\\), continuity from below gives \\(\\mu = \\nu\\) on \\(\\sigma(\\mathcal{P})\\).</p>
<p class="qed">\\(\\blacksquare\\)</p>
</div></div>

<div class="env-block theorem"><div class="env-title">Corollary 5.3 (Uniqueness of Probability Measures)</div><div class="env-body">
<p>If \\(\\mu\\) and \\(\\nu\\) are probability measures on \\((\\Omega, \\sigma(\\mathcal{P}))\\) that agree on a \\(\\pi\\)-system \\(\\mathcal{P}\\), then \\(\\mu = \\nu\\) on \\(\\sigma(\\mathcal{P})\\).</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 5.4 (Distribution Functions Determine Measures)</div><div class="env-body">
<p>Let \\(P\\) and \\(Q\\) be probability measures on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) with \\(F_P(x) = P((-\\infty, x]) = Q((-\\infty, x]) = F_Q(x)\\) for all \\(x\\). The intervals \\((-\\infty, x]\\) form a \\(\\pi\\)-system generating \\(\\mathcal{B}(\\mathbb{R})\\). By Corollary 5.3, \\(P = Q\\). Thus a probability measure on \\(\\mathbb{R}\\) is uniquely determined by its distribution function.</p>
</div></div>

<div class="env-block example"><div class="env-title">Example 5.5 (Independence and Product Measures)</div><div class="env-body">
<p>Suppose \\(X\\) and \\(Y\\) are random variables on \\((\\Omega, \\mathcal{F}, P)\\). To show that \\(P(X \\in A, Y \\in B) = P(X \\in A) \\cdot P(Y \\in B)\\) for all Borel \\(A, B\\), it suffices (by Dynkin) to check this for all half-lines \\(A = (-\\infty, a]\\) and \\(B = (-\\infty, b]\\), i.e., that the joint CDF factors as the product of marginal CDFs.</p>
</div></div>

<div class="viz-placeholder" data-viz="ch00-viz05"></div>
`,
            visualizations: [
                {
                    id: 'ch00-viz05',
                    title: 'Dynkin\'s Theorem in Action',
                    description: 'Visualize how agreeing on a pi-system forces agreement on the generated sigma-algebra. Two "measures" on a finite set are compared, showing the Dynkin extension logic.',
                    setup(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 380,
                            scale: 1, originX: 50, originY: 30
                        });
                        var c = viz.colors;

                        // Omega = {1,2,3,4}, pi-system = {{1,2}, {2,3}, {1,2,3}}
                        var omega = [1, 2, 3, 4];
                        var piSets = [[1, 2], [2, 3]];

                        // Mu and Nu: two measures that agree on pi-system
                        // mu({i}) = 0.25 each (uniform)
                        // nu: also chosen to agree on pi-system
                        var mu = { 1: 0.25, 2: 0.25, 3: 0.25, 4: 0.25 };
                        var nu = { 1: 0.25, 2: 0.25, 3: 0.25, 4: 0.25 };

                        function measureOf(m, s) {
                            var total = 0;
                            for (var i = 0; i < s.length; i++) total += m[s[i]];
                            return total;
                        }

                        function setToStr(s) {
                            if (s.length === 0) return '\u2205';
                            return '{' + s.join(',') + '}';
                        }

                        // Generate sigma(piSets) by closure
                        function allSubsets(arr) {
                            var result = [];
                            var n = arr.length;
                            for (var mask = 0; mask < (1 << n); mask++) {
                                var sub = [];
                                for (var i = 0; i < n; i++) {
                                    if (mask & (1 << i)) sub.push(arr[i]);
                                }
                                result.push(sub);
                            }
                            return result;
                        }

                        var allSets = allSubsets(omega);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY;

                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Dynkin\'s Theorem: Uniqueness of Measures', ox, oy + 20);

                            ctx.fillStyle = c.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('\u03a9 = {1, 2, 3, 4}', ox, oy + 50);

                            ctx.fillStyle = c.blue;
                            ctx.fillText('\u03c0-system P = { {1,2}, {2,3} }', ox, oy + 70);
                            ctx.fillText('(closed under intersection: {1,2} \u2229 {2,3} = {2})', ox + 250, oy + 70);

                            // Show measures on pi-system
                            ctx.fillStyle = c.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('Check agreement on \u03c0-system:', ox, oy + 105);

                            var piCheck = piSets.concat([[2]]); // include {2} = intersection
                            var yStart = oy + 125;
                            ctx.font = '13px -apple-system,sans-serif';
                            for (var i = 0; i < piCheck.length; i++) {
                                var s = piCheck[i];
                                var muVal = measureOf(mu, s);
                                var nuVal = measureOf(nu, s);
                                var agree = Math.abs(muVal - nuVal) < 0.001;
                                ctx.fillStyle = agree ? c.green : c.red;
                                var label = setToStr(s);
                                if (i === piCheck.length - 1) label += '  (= {1,2} \u2229 {2,3})';
                                ctx.fillText(label + ':   \u03bc = ' + muVal.toFixed(2) + ',  \u03bd = ' + nuVal.toFixed(2) + (agree ? '  \u2713 agree' : '  \u2717 disagree'), ox + 20, yStart + i * 22);
                            }

                            // Show conclusion on sigma-algebra
                            yStart = oy + 210;
                            ctx.fillStyle = c.teal;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('By Dynkin\'s Theorem: \u03bc = \u03bd on \u03c3(P) = P(\u03a9):', ox, yStart);

                            ctx.font = '12px -apple-system,sans-serif';
                            var cols = 4;
                            var colW = 155;
                            for (var j = 0; j < allSets.length; j++) {
                                var s2 = allSets[j];
                                var muV = measureOf(mu, s2);
                                var nuV = measureOf(nu, s2);
                                var agree2 = Math.abs(muV - nuV) < 0.001;
                                var col = j % cols;
                                var row = Math.floor(j / cols);
                                ctx.fillStyle = agree2 ? c.green : c.red;
                                ctx.fillText(setToStr(s2) + ': ' + muV.toFixed(2), ox + col * colW, yStart + 25 + row * 20);
                            }

                            ctx.fillStyle = c.yellow;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('Since \u03bc and \u03bd are probability measures agreeing on a \u03c0-system, they must agree on the entire \u03c3-algebra.', ox, oy + 350);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\mu\\) and \\(\\nu\\) be finite measures on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) with \\(\\mu(\\mathbb{R}) = \\nu(\\mathbb{R})\\). Show that if \\(\\mu((a,b]) = \\nu((a,b])\\) for all \\(a < b\\), then \\(\\mu = \\nu\\).',
                    hint: 'Identify a \\(\\pi\\)-system and apply Dynkin\'s theorem (Corollary 5.2).',
                    solution: '<p>The collection \\(\\mathcal{P} = \\{(a,b] : a < b\\}\\) is a \\(\\pi\\)-system (since \\((a_1,b_1] \\cap (a_2,b_2] = (\\max(a_1,a_2), \\min(b_1,b_2)]\\) when nonempty). We have \\(\\sigma(\\mathcal{P}) = \\mathcal{B}(\\mathbb{R})\\). Take \\(\\Omega_n = (-n, n]\\); then \\(\\Omega_n \\in \\mathcal{P}\\), \\(\\Omega_n \\uparrow \\mathbb{R}\\), and \\(\\mu(\\Omega_n) = \\nu(\\Omega_n) < \\infty\\). By Corollary 5.2, \\(\\mu = \\nu\\) on \\(\\mathcal{B}(\\mathbb{R})\\).</p>'
                },
                {
                    question: 'Explain why the \\(\\sigma\\)-finiteness condition in Corollary 5.2 cannot be dropped. Give a counterexample with two distinct measures agreeing on a \\(\\pi\\)-system.',
                    hint: 'Consider counting measure and a multiple of counting measure on an uncountable space. Or consider Lebesgue measure and a scaled version on the co-countable \\(\\sigma\\)-algebra.',
                    solution: '<p>Let \\(\\Omega = \\mathbb{R}\\) and \\(\\mathcal{P} = \\{\\{x\\} : x \\in \\mathbb{R}\\}\\), a \\(\\pi\\)-system generating the countable/co-countable \\(\\sigma\\)-algebra \\(\\mathcal{F}\\). Define \\(\\mu(A) = |A|\\) (counting measure) and \\(\\nu(A) = 2|A|\\) (twice counting measure) for countable \\(A\\), with \\(\\mu(A) = \\nu(A) = \\infty\\) for uncountable \\(A\\). Both give \\(\\mu(\\{x\\}) = 1\\) and \\(\\nu(\\{x\\}) = 2\\), so they do NOT agree on \\(\\mathcal{P}\\). Better: let \\(\\mu = \\nu = \\infty\\) on co-countable sets and \\(\\mu(A) = 0\\), \\(\\nu(A) = 0\\) for countable sets. These agree but are the same measure. The standard example: on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\), let \\(\\mu\\) = counting measure, \\(\\nu\\) = 2 times counting measure. Both assign \\(+\\infty\\) to all intervals \\((a,b]\\) with \\(a < b\\), so they agree on the \\(\\pi\\)-system of half-open intervals. But \\(\\mu(\\{0\\}) = 1 \\neq 2 = \\nu(\\{0\\})\\), so \\(\\mu \\neq \\nu\\) on \\(\\mathcal{B}(\\mathbb{R})\\). The failure is that \\(\\mu(\\Omega_n) = \\infty\\) for all \\(\\Omega_n\\).</p>'
                },
                {
                    question: 'Use Dynkin\'s \\(\\pi\\)-\\(\\lambda\\) theorem to prove: if \\(X\\) and \\(Y\\) are independent random variables and \\(f, g\\) are bounded measurable functions, then \\(E[f(X)g(Y)] = E[f(X)] \\cdot E[g(Y)]\\).',
                    hint: 'Fix \\(g = \\mathbf{1}_B\\) and show the result for \\(f = \\mathbf{1}_A\\) first. Then use the \\(\\pi\\)-\\(\\lambda\\) theorem to extend from indicators to general bounded measurable functions.',
                    solution: '<p>Step 1: For indicators, \\(E[\\mathbf{1}_A(X) \\mathbf{1}_B(Y)] = P(X \\in A, Y \\in B) = P(X \\in A) P(Y \\in B) = E[\\mathbf{1}_A(X)] E[\\mathbf{1}_B(Y)]\\) by independence. Step 2: Fix \\(B\\) and let \\(\\mathcal{L} = \\{A \\in \\mathcal{B}(\\mathbb{R}) : E[\\mathbf{1}_A(X) \\mathbf{1}_B(Y)] = E[\\mathbf{1}_A(X)] E[\\mathbf{1}_B(Y)]\\}\\). This is a \\(\\lambda\\)-system containing the \\(\\pi\\)-system of rays \\((-\\infty, a]\\), so \\(\\mathcal{L} = \\mathcal{B}(\\mathbb{R})\\). Similarly extend to all \\(B\\). Step 3: Extend from indicators to simple functions by linearity, then to bounded measurable functions by the monotone class theorem (or bounded convergence).</p>'
                }
            ]
        }
    ]
});
