window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Measurable Functions & Approximation',
    subtitle: 'From preimage characterizations through simple-function approximation to Lusin\'s theorem',
    sections: [
        // ===== SECTION 1 =====
        {
            id: 'ch03-sec01',
            title: 'Measurable Functions: Definition and Characterizations',
            content: '<p class="section-roadmap"><em>In this section we define measurability of functions between measurable spaces, establish the fundamental preimage characterization, and examine Borel and Lebesgue measurability on the real line.</em></p>' +

'<div class="env-block definition"><div class="env-title">Definition (Measurable Function)</div><div class="env-body">' +
'<p>Let \\((\\Omega, \\mathcal{F})\\) and \\((E, \\mathcal{E})\\) be measurable spaces. A function \\(f : \\Omega \\to E\\) is called <strong>\\(\\mathcal{F}/\\mathcal{E}\\)-measurable</strong> if</p>' +
'<p>$$f^{-1}(B) := \\{\\omega \\in \\Omega : f(\\omega) \\in B\\} \\in \\mathcal{F} \\quad \\text{for every } B \\in \\mathcal{E}.$$</p>' +
'<p>When \\(E = \\mathbb{R}\\) (or \\(\\overline{\\mathbb{R}}\\)) and \\(\\mathcal{E} = \\mathcal{B}(\\mathbb{R})\\), we simply say \\(f\\) is <strong>\\(\\mathcal{F}\\)-measurable</strong>.</p>' +
'</div></div>' +

'<div class="env-block intuition"><div class="env-title">Geometric Intuition</div><div class="env-body">' +
'<p>Measurability means that the preimage of every "nice" set in the codomain lands in the collection of sets we can measure in the domain. The visualization below lets you see this: pick any Borel set \\(B \\subseteq \\mathbb{R}\\), and the preimage \\(f^{-1}(B)\\) is highlighted in the domain. Measurability requires that this preimage always belongs to \\(\\mathcal{F}\\).</p>' +
'</div></div>' +

'<div class="viz-placeholder" data-viz="ch03-viz01"></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Generator Characterization)</div><div class="env-body">' +
'<p>Let \\(\\mathcal{E} = \\sigma(\\mathcal{G})\\) for some collection \\(\\mathcal{G} \\subseteq 2^E\\). Then \\(f\\) is \\(\\mathcal{F}/\\mathcal{E}\\)-measurable if and only if \\(f^{-1}(G) \\in \\mathcal{F}\\) for every \\(G \\in \\mathcal{G}\\).</p>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">' +
'<p>Define \\(\\mathcal{D} = \\{B \\subseteq E : f^{-1}(B) \\in \\mathcal{F}\\}\\). We verify that \\(\\mathcal{D}\\) is a \\(\\sigma\\)-algebra:</p>' +
'<ul>' +
'<li>\\(f^{-1}(E) = \\Omega \\in \\mathcal{F}\\), so \\(E \\in \\mathcal{D}\\).</li>' +
'<li>If \\(B \\in \\mathcal{D}\\), then \\(f^{-1}(B^c) = (f^{-1}(B))^c \\in \\mathcal{F}\\), so \\(B^c \\in \\mathcal{D}\\).</li>' +
'<li>If \\(B_1, B_2, \\ldots \\in \\mathcal{D}\\), then \\(f^{-1}(\\bigcup_n B_n) = \\bigcup_n f^{-1}(B_n) \\in \\mathcal{F}\\), so \\(\\bigcup_n B_n \\in \\mathcal{D}\\).</li>' +
'</ul>' +
'<p>By hypothesis \\(\\mathcal{G} \\subseteq \\mathcal{D}\\). Since \\(\\mathcal{D}\\) is a \\(\\sigma\\)-algebra containing \\(\\mathcal{G}\\), we have \\(\\mathcal{E} = \\sigma(\\mathcal{G}) \\subseteq \\mathcal{D}\\). Thus \\(f^{-1}(B) \\in \\mathcal{F}\\) for every \\(B \\in \\mathcal{E}\\). \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block corollary"><div class="env-title">Corollary (Practical Test for Real-Valued Functions)</div><div class="env-body">' +
'<p>A function \\(f : (\\Omega, \\mathcal{F}) \\to (\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) is measurable if and only if any one of the following equivalent conditions holds:</p>' +
'<ol>' +
'<li>\\(\\{f \\le a\\} := f^{-1}((-\\infty, a]) \\in \\mathcal{F}\\) for every \\(a \\in \\mathbb{R}\\).</li>' +
'<li>\\(\\{f < a\\} \\in \\mathcal{F}\\) for every \\(a \\in \\mathbb{R}\\).</li>' +
'<li>\\(\\{f \\ge a\\} \\in \\mathcal{F}\\) for every \\(a \\in \\mathbb{R}\\).</li>' +
'<li>\\(\\{f > a\\} \\in \\mathcal{F}\\) for every \\(a \\in \\mathbb{R}\\).</li>' +
'</ol>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">' +
'<p>Each of the four families generates \\(\\mathcal{B}(\\mathbb{R})\\). For instance, \\((-\\infty, a] = \\bigcap_{n=1}^{\\infty}(-\\infty, a + 1/n)\\) and \\((-\\infty, a) = \\bigcup_{n=1}^{\\infty}(-\\infty, a - 1/n]\\), so the families \\(\\{(-\\infty, a] : a \\in \\mathbb{R}\\}\\) and \\(\\{(-\\infty, a) : a \\in \\mathbb{R}\\}\\) generate each other, and both generate \\(\\mathcal{B}(\\mathbb{R})\\). The result follows from the Generator Characterization. \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block definition"><div class="env-title">Definition (Borel Function, Lebesgue-Measurable Function)</div><div class="env-body">' +
'<p>A function \\(f : \\mathbb{R} \\to \\mathbb{R}\\) is called <strong>Borel measurable</strong> if it is \\(\\mathcal{B}(\\mathbb{R})/\\mathcal{B}(\\mathbb{R})\\)-measurable, and <strong>Lebesgue measurable</strong> if it is \\(\\mathcal{L}/\\mathcal{B}(\\mathbb{R})\\)-measurable, where \\(\\mathcal{L}\\) denotes the Lebesgue \\(\\sigma\\)-algebra.</p>' +
'</div></div>' +

'<div class="env-block remark"><div class="env-title">Remark</div><div class="env-body">' +
'<p>Every Borel-measurable function is Lebesgue-measurable (since \\(\\mathcal{B}(\\mathbb{R}) \\subseteq \\mathcal{L}\\)), but the converse fails. Continuous functions are Borel measurable because \\(f^{-1}(U)\\) is open (hence Borel) for every open \\(U\\).</p>' +
'</div></div>',

            visualizations: [
                {
                    id: 'ch03-viz01',
                    title: 'Preimage Visualization for Measurability',
                    description: 'Drag the interval endpoints on the y-axis to select a Borel set B. The preimage is highlighted on the x-axis. A measurable function always maps Borel sets back to measurable sets.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 100, originY: 320});
                        var ctx = viz.ctx;
                        var bLow = 0.5;
                        var bHigh = 2.0;

                        function f(x) {
                            return Math.sin(1.5 * x) + 1.2;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw the Borel set B on y-axis as a band
                            var syLow = viz.toScreen(0, bLow)[1];
                            var syHigh = viz.toScreen(0, bHigh)[1];
                            ctx.fillStyle = viz.colors.purple + '25';
                            ctx.fillRect(0, syHigh, viz.width, syLow - syHigh);
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(0, syLow); ctx.lineTo(viz.width, syLow); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(0, syHigh); ctx.lineTo(viz.width, syHigh); ctx.stroke();
                            ctx.setLineDash([]);

                            // Label B
                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('B = [' + bLow.toFixed(1) + ', ' + bHigh.toFixed(1) + ']', viz.width - 180, (syLow + syHigh) / 2);

                            // Find preimage intervals by sampling
                            var xMin = -0.5;
                            var xMax = 10.5;
                            var steps = 500;
                            var inPreimage = [];
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var y = f(x);
                                if (y >= bLow && y <= bHigh) {
                                    inPreimage.push(x);
                                }
                            }

                            // Highlight preimage on x-axis
                            if (inPreimage.length > 0) {
                                var sxAxis = viz.toScreen(0, 0)[1];
                                for (var j = 0; j < inPreimage.length; j++) {
                                    var sx = viz.toScreen(inPreimage[j], 0)[0];
                                    ctx.fillStyle = viz.colors.teal + '55';
                                    ctx.fillRect(sx - 1, sxAxis - 8, 2.5, 16);
                                }
                            }

                            // Label preimage
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var axisY = viz.toScreen(0, 0)[1];
                            ctx.fillText('preimage on x-axis', viz.width / 2, axisY + 28);

                            // Draw the function
                            viz.drawFunction(f, xMin, xMax, viz.colors.blue, 2.5);

                            // Axis labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            viz.screenText('x', viz.width - 15, axisY - 12, viz.colors.white, 13);
                            viz.screenText('f(x) = sin(1.5x) + 1.2', viz.width / 2, 18, viz.colors.blue, 13);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'B lower', 0, 2.5, bLow, 0.1, function(v) {
                            bLow = v;
                            if (bLow > bHigh) { bLow = bHigh; }
                            draw();
                        });
                        VizEngine.createSlider(controls, 'B upper', 0, 3.0, bHigh, 0.1, function(v) {
                            bHigh = v;
                            if (bHigh < bLow) { bHigh = bLow; }
                            draw();
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex01',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let f, g be measurable functions from a measurable space into the reals. Prove that the set {f < g} is measurable.',
                    hint: 'Write {f < g} as a countable union involving the rationals.',
                    solution: 'We have {f < g} = the union over all rational q of ({f < q} intersect {g > q}). Each set {f < q} and {g > q} is in the sigma-algebra by measurability of f and g. A countable union of measurable sets is measurable.'
                },
                {
                    id: 'ch03-ex02',
                    type: 'concept',
                    difficulty: 1,
                    question: 'Let f be continuous from R to R. Explain why f is automatically Borel measurable.',
                    hint: 'What can you say about the preimage of an open set under a continuous function?',
                    solution: 'By definition of continuity, the preimage of every open set is open. Since open sets are Borel, and the open sets generate the Borel sigma-algebra, the Generator Characterization gives Borel measurability.'
                },
                {
                    id: 'ch03-ex03',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Construct a Lebesgue-measurable function f : R -> R that is not Borel measurable.',
                    hint: 'Use the Cantor function to map a non-Borel subset of the Cantor set to a Borel set.',
                    solution: 'The Cantor function phi maps [0,1] onto [0,1] and is continuous and nondecreasing. Define g(x) = x + phi(x), which is a homeomorphism from [0,1] to [0,2]. Let V be a Vitali-type non-Borel subset of the Cantor set C. Then g(V) is Lebesgue measurable with measure zero (since g(C) has measure 1 and g maps C into a set of measure 1, while the complement of C maps to a set that covers all the "stretch"). The indicator function of g(V) is Lebesgue measurable (as g(V) has measure zero) but the composition with the Borel-measurable g inverse yields a non-Borel preimage.'
                }
            ]
        },

        // ===== SECTION 2 =====
        {
            id: 'ch03-sec02',
            title: 'Operations Preserving Measurability',
            content: '<p class="section-roadmap"><em>We show that the class of measurable functions is closed under the standard algebraic and limit operations, making it a robust function space for integration theory.</em></p>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Algebraic Closure)</div><div class="env-body">' +
'<p>Let \\(f, g : (\\Omega, \\mathcal{F}) \\to (\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\) be measurable and let \\(c \\in \\mathbb{R}\\). Then the following are all \\(\\mathcal{F}\\)-measurable:</p>' +
'<ol>' +
'<li>\\(cf\\), \\(f + g\\), \\(f - g\\), \\(fg\\)</li>' +
'<li>\\(f/g\\) on \\(\\{g \\neq 0\\}\\)</li>' +
'<li>\\(|f|\\), \\(f^+= \\max(f, 0)\\), \\(f^- = \\max(-f, 0)\\)</li>' +
'</ol>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof (sketch for f + g)</div><div class="env-body">' +
'<p>For any \\(a \\in \\mathbb{R}\\),</p>' +
'<p>$$\\{f + g < a\\} = \\bigcup_{q \\in \\mathbb{Q}} \\bigl(\\{f < q\\} \\cap \\{g < a - q\\}\\bigr).$$</p>' +
'<p>Each set \\(\\{f < q\\}\\) and \\(\\{g < a - q\\}\\) is in \\(\\mathcal{F}\\), and the union is countable (over the rationals). Hence \\(\\{f + g < a\\} \\in \\mathcal{F}\\). \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Closure Under Limits)</div><div class="env-body">' +
'<p>Let \\((f_n)_{n \\ge 1}\\) be a sequence of \\(\\mathcal{F}\\)-measurable functions \\(\\Omega \\to \\overline{\\mathbb{R}}\\). Then the following are all \\(\\mathcal{F}\\)-measurable:</p>' +
'<ol>' +
'<li>\\(\\sup_n f_n\\), \\(\\inf_n f_n\\)</li>' +
'<li>\\(\\limsup_{n} f_n\\), \\(\\liminf_{n} f_n\\)</li>' +
'<li>If \\(\\lim_n f_n(\\omega)\\) exists for all \\(\\omega\\), then \\(\\lim_n f_n\\) is measurable.</li>' +
'</ol>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">' +
'<p>(1) For \\(g = \\sup_n f_n\\):</p>' +
'<p>$$\\{g > a\\} = \\bigcup_{n=1}^{\\infty} \\{f_n > a\\} \\in \\mathcal{F}$$</p>' +
'<p>since each \\(\\{f_n > a\\} \\in \\mathcal{F}\\) and \\(\\mathcal{F}\\) is closed under countable unions. Similarly \\(\\{\\inf_n f_n < a\\} = \\bigcup_n \\{f_n < a\\}\\).</p>' +
'<p>(2) \\(\\limsup_n f_n = \\inf_k \\sup_{n \\ge k} f_n\\). Since \\(\\sup_{n \\ge k} f_n\\) is measurable by (1), the infimum of these is measurable by (1) again.</p>' +
'<p>(3) If the pointwise limit exists, it equals \\(\\limsup_n f_n = \\liminf_n f_n\\). \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block intuition"><div class="env-title">Why This Matters</div><div class="env-body">' +
'<p>The closure under limits is what makes measurable functions vastly more tractable than, say, continuous functions. The pointwise limit of continuous functions need not be continuous (e.g., the limit of \\(x^n\\) on \\([0,1]\\) is discontinuous). But the pointwise limit of measurable functions is always measurable. This stability is essential for Lebesgue integration.</p>' +
'</div></div>' +

'<div class="viz-placeholder" data-viz="ch03-viz02"></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Composition)</div><div class="env-body">' +
'<p>If \\(f : (\\Omega, \\mathcal{F}) \\to (E, \\mathcal{E})\\) is \\(\\mathcal{F}/\\mathcal{E}\\)-measurable and \\(g : (E, \\mathcal{E}) \\to (E\', \\mathcal{E}\')\\) is \\(\\mathcal{E}/\\mathcal{E}\'\\)-measurable, then \\(g \\circ f\\) is \\(\\mathcal{F}/\\mathcal{E}\'\\)-measurable.</p>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">' +
'<p>For \\(B \\in \\mathcal{E}\'\\), we have \\(g^{-1}(B) \\in \\mathcal{E}\\) by measurability of \\(g\\), and then \\(f^{-1}(g^{-1}(B)) \\in \\mathcal{F}\\) by measurability of \\(f\\). Since \\((g \\circ f)^{-1}(B) = f^{-1}(g^{-1}(B))\\), the result follows. \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block corollary"><div class="env-title">Corollary</div><div class="env-body">' +
'<p>If \\(f\\) is \\(\\mathcal{F}\\)-measurable and \\(\\varphi : \\mathbb{R} \\to \\mathbb{R}\\) is Borel measurable (in particular, continuous), then \\(\\varphi \\circ f\\) is \\(\\mathcal{F}\\)-measurable. Hence \\(f^2\\), \\(e^f\\), \\(\\sin(f)\\), etc. are all measurable when \\(f\\) is.</p>' +
'</div></div>',

            visualizations: [
                {
                    id: 'ch03-viz02',
                    title: 'Pointwise Supremum and Limit of Measurable Functions',
                    description: 'Watch the pointwise supremum and limit evolve as the number of functions increases. Each function x^n on [0,1] is measurable, and so is their pointwise limit.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 200, originX: 80, originY: 340});
                        var ctx = viz.ctx;
                        var N = 3;

                        var funcColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.pink,
                            viz.colors.yellow, viz.colors.red
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw each f_n(x) = x^n
                            for (var n = 1; n <= N; n++) {
                                var col = funcColors[(n - 1) % funcColors.length];
                                var power = n;
                                viz.drawFunction(function(x) { return Math.pow(x, power); }, 0, 1.05, col + '88', 1.5);
                            }

                            // Draw pointwise sup
                            viz.drawFunction(function(x) {
                                if (x < 0 || x > 1) return NaN;
                                var mx = 0;
                                for (var n = 1; n <= N; n++) {
                                    mx = Math.max(mx, Math.pow(x, n));
                                }
                                return mx;
                            }, 0, 1.05, viz.colors.white, 2.5);

                            // Draw the limit function (indicator of {1})
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            var s0 = viz.toScreen(0, 0);
                            var s1 = viz.toScreen(1, 0);
                            ctx.beginPath();
                            ctx.moveTo(s0[0], s0[1]);
                            ctx.lineTo(s1[0], s1[1]);
                            ctx.stroke();
                            // Jump to 1 at x=1
                            var s1top = viz.toScreen(1, 1);
                            ctx.beginPath();
                            ctx.arc(s1top[0], s1top[1], 4, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fill();
                            ctx.setLineDash([]);

                            // Legend
                            viz.screenText('White: sup of f_1,...,f_N', 500, 30, viz.colors.white, 12, 'left');
                            viz.screenText('Red dashed: pointwise limit', 500, 50, viz.colors.red, 12, 'left');
                            viz.screenText('N = ' + N, 500, 75, viz.colors.yellow, 14, 'left');
                            viz.screenText('f_n(x) = x^n on [0,1]', 250, 18, viz.colors.blue, 13, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'N (functions)', 1, 8, N, 1, function(v) {
                            N = Math.round(v);
                            draw();
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex04',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let f and g be measurable functions into the extended reals. Prove that {f = g} is measurable.',
                    hint: 'Express {f = g} using {f < g} and {f > g}, or use {f <= g} intersect {g <= f}.',
                    solution: '{f = g} = {f <= g} intersect {g <= f}. Now {f <= g} = {f - g <= 0} when f, g are finite. More generally, {f <= g} = intersection over rational q of ({f < q} union {g >= q}), which is measurable. Similarly for {g <= f}. The intersection of two measurable sets is measurable.'
                },
                {
                    id: 'ch03-ex05',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let (f_n) be a sequence of measurable functions. Prove that the set on which the limit exists is measurable.',
                    hint: 'The limit exists if and only if limsup equals liminf.',
                    solution: 'The set where the limit exists is {limsup f_n = liminf f_n}. Since limsup f_n and liminf f_n are both measurable (as shown in the Closure Under Limits theorem), the set where they are equal is measurable by the previous exercise.'
                },
                {
                    id: 'ch03-ex06',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let f_n(x) = n * x * (1 - x)^n on [0, 1]. Find the pointwise limit and verify it is measurable.',
                    hint: 'Fix x in (0,1) and analyze the limit as n -> infinity. At x = 0 and x = 1, the value is 0 for all n.',
                    solution: 'For x = 0 or x = 1, f_n(x) = 0 for all n. For x in (0,1), we have (1-x)^n -> 0 exponentially, and n grows polynomially, so n(1-x)^n -> 0. Hence the pointwise limit is f(x) = 0 for all x in [0,1]. The zero function is trivially (Borel) measurable. As the pointwise limit of measurable functions, it must be measurable by the Closure Under Limits theorem.'
                },
                {
                    id: 'ch03-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let f : (R, Borel) -> (R, Borel) be measurable and let g : (R, Lebesgue) -> (R, Borel) be measurable. Is g composed with f necessarily Lebesgue measurable? What about f composed with g?',
                    hint: 'The composition theorem requires matching sigma-algebras. Think about what the codomain sigma-algebra of f and the domain sigma-algebra of g are.',
                    solution: 'f composed with g: g is Lebesgue/Borel measurable and f is Borel/Borel measurable, so f(g(x)) is Lebesgue/Borel measurable by the composition theorem. This works. g composed with f: f is Borel/Borel measurable, but g requires Lebesgue measurability on its domain. The output of f lands in (R, Borel), and we need preimages under g of Borel sets to be Lebesgue measurable, not Borel. The composition g(f(x)): for B Borel, g^{-1}(B) is Lebesgue measurable but possibly not Borel. Then f^{-1}(g^{-1}(B)) may fail to be Borel since f^{-1} of a Lebesgue set need not be Borel. So g composed with f need not be Borel measurable. However, if we equip the domain with the Lebesgue sigma-algebra, we need f to be Lebesgue/Lebesgue measurable, which is not guaranteed for a Borel/Borel function.'
                }
            ]
        },

        // ===== SECTION 3 =====
        {
            id: 'ch03-sec03',
            title: 'Simple Functions and Canonical Representation',
            content: '<p class="section-roadmap"><em>Simple functions are the building blocks of the Lebesgue integral. We define them precisely, establish the canonical (standard) representation, and show that every measurable function is the pointwise limit of simple functions.</em></p>' +

'<div class="env-block definition"><div class="env-title">Definition (Simple Function)</div><div class="env-body">' +
'<p>A function \\(\\varphi : \\Omega \\to \\mathbb{R}\\) is called <strong>simple</strong> if it takes only finitely many values. That is, there exist distinct values \\(a_1, \\ldots, a_k \\in \\mathbb{R}\\) and sets \\(A_1, \\ldots, A_k \\subseteq \\Omega\\) with \\(\\Omega = \\bigsqcup_{i=1}^k A_i\\) such that</p>' +
'<p>$$\\varphi = \\sum_{i=1}^{k} a_i \\, \\mathbf{1}_{A_i}.$$</p>' +
'<p>The function \\(\\varphi\\) is a <strong>measurable simple function</strong> if, additionally, each \\(A_i \\in \\mathcal{F}\\).</p>' +
'</div></div>' +

'<div class="env-block definition"><div class="env-title">Definition (Canonical Representation)</div><div class="env-body">' +
'<p>The representation \\(\\varphi = \\sum_{i=1}^k a_i \\mathbf{1}_{A_i}\\) is called the <strong>canonical</strong> (or <strong>standard</strong>) representation if:</p>' +
'<ol>' +
'<li>The values \\(a_1, \\ldots, a_k\\) are <em>distinct</em>.</li>' +
'<li>The sets \\(A_i = \\varphi^{-1}(\\{a_i\\})\\) form a partition of \\(\\Omega\\).</li>' +
'</ol>' +
'<p>This representation is unique (up to reordering). Note that \\(\\varphi\\) is \\(\\mathcal{F}\\)-measurable if and only if \\(A_i \\in \\mathcal{F}\\) for all \\(i\\).</p>' +
'</div></div>' +

'<div class="env-block example"><div class="env-title">Example</div><div class="env-body">' +
'<p>Consider \\(\\varphi = 2 \\cdot \\mathbf{1}_{[0,1)} + 5 \\cdot \\mathbf{1}_{[1,3)} + 2 \\cdot \\mathbf{1}_{[3,4]}\\). This is <em>not</em> in canonical form because the value 2 appears twice. The canonical form is \\(\\varphi = 2 \\cdot \\mathbf{1}_{[0,1) \\cup [3,4]} + 5 \\cdot \\mathbf{1}_{[1,3)}\\), with the implicit third piece: \\(0 \\cdot \\mathbf{1}_{\\mathbb{R} \\setminus [0,4]}\\).</p>' +
'</div></div>' +

'<div class="env-block remark"><div class="env-title">Remark (Algebra of Simple Functions)</div><div class="env-body">' +
'<p>If \\(\\varphi\\) and \\(\\psi\\) are simple, then \\(\\alpha \\varphi + \\beta \\psi\\), \\(\\varphi \\cdot \\psi\\), \\(\\max(\\varphi, \\psi)\\), and \\(\\min(\\varphi, \\psi)\\) are all simple. The measurable simple functions form a vector space and an algebra.</p>' +
'</div></div>' +

'<div class="viz-placeholder" data-viz="ch03-viz03"></div>' +

'<div class="env-block intuition"><div class="env-title">Building Intuition: Staircase Approximation</div><div class="env-body">' +
'<p>The visualization above shows how we can approximate any bounded measurable function by simple functions. We partition the range of \\(f\\) into \\(2^n\\) equal strips and define \\(\\varphi_n\\) to take the value of the lower boundary of each strip on the corresponding preimage set. As \\(n \\to \\infty\\), the strips get finer and the staircase approximation converges uniformly to \\(f\\).</p>' +
'</div></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Measurability via Simple Functions)</div><div class="env-body">' +
'<p>A function \\(f : \\Omega \\to \\mathbb{R}\\) is \\(\\mathcal{F}\\)-measurable if and only if there exists a sequence \\((\\varphi_n)\\) of measurable simple functions with \\(\\varphi_n \\to f\\) pointwise.</p>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof (sketch)</div><div class="env-body">' +
'<p><em>If direction:</em> If \\(\\varphi_n \\to f\\) pointwise with each \\(\\varphi_n\\) measurable, then \\(f\\) is measurable by the Closure Under Limits theorem.</p>' +
'<p><em>Only if direction:</em> This is the content of the approximation theorem below (Theorem in Section 4). \\(\\blacksquare\\)</p>' +
'</div></div>',

            visualizations: [
                {
                    id: 'ch03-viz03',
                    title: 'Simple Function Staircase Approximation',
                    description: 'A continuous function is approximated from below by simple functions. Use the slider to increase n, refining the partition of the range into 2^n strips. The staircase converges uniformly.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 60, originX: 80, originY: 340});
                        var ctx = viz.ctx;
                        var nPower = 2;

                        function targetFn(x) {
                            return 2.5 * Math.exp(-0.3 * (x - 3) * (x - 3)) + 0.5 * Math.sin(x) + 0.5;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -0.5;
                            var xMax = 8.5;
                            var numStrips = Math.pow(2, nPower);

                            // Find range of function
                            var fMin = Infinity;
                            var fMax = -Infinity;
                            var steps = 400;
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var y = targetFn(x);
                                if (y < fMin) fMin = y;
                                if (y > fMax) fMax = y;
                            }
                            fMax = Math.ceil(fMax) + 0.5;
                            fMin = Math.max(0, Math.floor(fMin) - 0.5);
                            var stripHeight = (fMax - fMin) / numStrips;

                            // Draw the simple function approximation (staircase from below)
                            var prevLevel = null;
                            for (var j = 0; j <= steps; j++) {
                                var xj = xMin + (xMax - xMin) * j / steps;
                                var yj = targetFn(xj);
                                var level = Math.floor((yj - fMin) / stripHeight) * stripHeight + fMin;
                                if (level < fMin) level = fMin;

                                if (prevLevel !== null && j > 0) {
                                    var xPrev = xMin + (xMax - xMin) * (j - 1) / steps;
                                    // Draw filled rectangle for this piece
                                    var sxL = viz.toScreen(xPrev, 0)[0];
                                    var sxR = viz.toScreen(xj, 0)[0];
                                    var syBot = viz.toScreen(0, 0)[1];
                                    var syTop = viz.toScreen(0, level)[1];
                                    ctx.fillStyle = viz.colors.teal + '30';
                                    ctx.fillRect(sxL, syTop, sxR - sxL, syBot - syTop);
                                }
                                prevLevel = level;
                            }

                            // Draw the simple function as a step curve
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var k = 0; k <= steps; k++) {
                                var xk = xMin + (xMax - xMin) * k / steps;
                                var yk = targetFn(xk);
                                var lv = Math.floor((yk - fMin) / stripHeight) * stripHeight + fMin;
                                if (lv < fMin) lv = fMin;
                                var sk = viz.toScreen(xk, lv);
                                if (!started) { ctx.moveTo(sk[0], sk[1]); started = true; }
                                else { ctx.lineTo(sk[0], sk[1]); }
                            }
                            ctx.stroke();

                            // Draw the target function on top
                            viz.drawFunction(targetFn, xMin, xMax, viz.colors.blue, 2.5);

                            // Draw strip lines (horizontal)
                            ctx.strokeStyle = viz.colors.purple + '40';
                            ctx.lineWidth = 0.5;
                            for (var s = 0; s <= numStrips; s++) {
                                var yLevel = fMin + s * stripHeight;
                                var syLine = viz.toScreen(0, yLevel)[1];
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(xMin, 0)[0], syLine);
                                ctx.lineTo(viz.toScreen(xMax, 0)[0], syLine);
                                ctx.stroke();
                            }

                            // Compute max error
                            var maxErr = stripHeight;

                            // Legend
                            viz.screenText('Blue: target f(x)', 500, 24, viz.colors.blue, 12, 'left');
                            viz.screenText('Teal: simple approx', 500, 44, viz.colors.teal, 12, 'left');
                            viz.screenText('n = ' + nPower + '  (2^n = ' + numStrips + ' strips)', 500, 68, viz.colors.yellow, 13, 'left');
                            viz.screenText('Max error < ' + maxErr.toFixed(3), 500, 88, viz.colors.orange, 12, 'left');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'n (2^n strips)', 1, 7, nPower, 1, function(v) {
                            nPower = Math.round(v);
                            draw();
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex08',
                    type: 'computation',
                    difficulty: 1,
                    question: 'Write the canonical representation of the simple function phi that equals 3 on [0,2), equals 3 on [5,7], and equals -1 on [2,5).',
                    hint: 'Merge all sets where phi takes the same value.',
                    solution: 'phi takes three distinct values if we include 0 for the rest of R. The canonical representation is phi = 3 * 1_{[0,2) union [5,7]} + (-1) * 1_{[2,5)} + 0 * 1_{R \\ [0,7]}. This has three distinct values: 3, -1, and 0, with the corresponding level sets forming a partition of R.'
                },
                {
                    id: 'ch03-ex09',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Let phi and psi be simple functions with canonical representations phi = sum a_i 1_{A_i} and psi = sum b_j 1_{B_j}. Show that phi + psi is simple and express it in terms of the sets A_i intersect B_j.',
                    hint: 'On A_i intersect B_j, the function phi + psi takes the constant value a_i + b_j.',
                    solution: 'The sets {A_i intersect B_j} for all pairs (i,j) form a partition of Omega (some may be empty). On A_i intersect B_j, phi + psi = a_i + b_j, which is a constant. Hence phi + psi = sum_{i,j} (a_i + b_j) * 1_{A_i intersect B_j}. This is a finite sum of indicator functions of measurable sets with constant coefficients, so phi + psi is simple. To get canonical form, merge all pairs with the same sum value.'
                },
                {
                    id: 'ch03-ex10',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that the indicator function 1_A is measurable if and only if A is in the sigma-algebra F.',
                    hint: 'Check the preimage of every Borel set under 1_A. The function takes only two values.',
                    solution: 'The function 1_A takes values in {0, 1}. For any Borel set B: if 0 in B and 1 in B, then 1_A^{-1}(B) = Omega; if 0 in B but 1 not in B, then 1_A^{-1}(B) = A^c; if 1 in B but 0 not in B, then 1_A^{-1}(B) = A; if neither in B, then 1_A^{-1}(B) = empty set. So 1_A is measurable iff both A and A^c are in F, which holds iff A in F (since sigma-algebras are closed under complements).'
                }
            ]
        },

        // ===== SECTION 4 =====
        {
            id: 'ch03-sec04',
            title: 'Approximation Theorems',
            content: '<p class="section-roadmap"><em>This section presents the two cornerstones of approximation theory for measurable functions: the simple function approximation theorem (the workhorse of Lebesgue integration) and Lusin\'s theorem (connecting measurability to continuity).</em></p>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Simple Function Approximation)</div><div class="env-body">' +
'<p>Let \\(f : (\\Omega, \\mathcal{F}) \\to [0, \\infty]\\) be measurable. There exists a sequence \\((\\varphi_n)_{n \\ge 1}\\) of measurable simple functions such that:</p>' +
'<ol>' +
'<li>\\(0 \\le \\varphi_1 \\le \\varphi_2 \\le \\cdots \\le f\\) (monotone increasing).</li>' +
'<li>\\(\\varphi_n(\\omega) \\to f(\\omega)\\) for every \\(\\omega \\in \\Omega\\).</li>' +
'<li>If \\(f\\) is bounded, the convergence is uniform.</li>' +
'</ol>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof (Explicit Construction)</div><div class="env-body">' +
'<p>For each \\(n \\ge 1\\), partition \\([0, \\infty)\\) into \\(n \\cdot 2^n\\) intervals of length \\(2^{-n}\\) from \\(0\\) to \\(n\\), plus one interval \\([n, \\infty]\\). Define:</p>' +
'<p>$$\\varphi_n(\\omega) = \\begin{cases} \\dfrac{k-1}{2^n} & \\text{if } \\dfrac{k-1}{2^n} \\le f(\\omega) < \\dfrac{k}{2^n}, \\quad k = 1, 2, \\ldots, n \\cdot 2^n, \\\\[6pt] n & \\text{if } f(\\omega) \\ge n. \\end{cases}$$</p>' +
'<p><strong>Monotonicity:</strong> Each dyadic subinterval \\([(k-1)/2^n, k/2^n)\\) at level \\(n\\) is the union of two subintervals at level \\(n+1\\), and on each sub-subinterval \\(\\varphi_{n+1}\\) takes a value at least as large as \\(\\varphi_n\\). Also, the cap increases from \\(n\\) to \\(n+1\\).</p>' +
'<p><strong>Pointwise convergence:</strong> If \\(f(\\omega) < \\infty\\), then for \\(n > f(\\omega)\\), we have \\(0 \\le f(\\omega) - \\varphi_n(\\omega) < 2^{-n} \\to 0\\). If \\(f(\\omega) = \\infty\\), then \\(\\varphi_n(\\omega) = n \\to \\infty\\).</p>' +
'<p><strong>Uniform convergence when bounded:</strong> If \\(f \\le M\\), then for \\(n > M\\), \\(\\sup_\\omega |f(\\omega) - \\varphi_n(\\omega)| < 2^{-n}\\).</p>' +
'<p><strong>Measurability:</strong> Each level set \\(\\{\\varphi_n = (k-1)/2^n\\} = \\{(k-1)/2^n \\le f < k/2^n\\} = f^{-1}([(k-1)/2^n, k/2^n)) \\in \\mathcal{F}\\). \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block corollary"><div class="env-title">Corollary (General Real-Valued Case)</div><div class="env-body">' +
'<p>If \\(f : \\Omega \\to \\overline{\\mathbb{R}}\\) is measurable, there exist simple functions \\(\\varphi_n\\) with \\(|\\varphi_n| \\le |f|\\) and \\(\\varphi_n \\to f\\) pointwise. If \\(f\\) is bounded, the convergence is uniform.</p>' +
'<p><em>Proof:</em> Write \\(f = f^+ - f^-\\) and approximate each nonneg part separately.</p>' +
'</div></div>' +

'<div class="viz-placeholder" data-viz="ch03-viz04"></div>' +

'<h2>Lusin\'s Theorem</h2>' +

'<div class="env-block intuition"><div class="env-title">Motivation</div><div class="env-body">' +
'<p>Lusin\'s theorem provides a striking connection between measurability and continuity: every measurable function is "nearly continuous." Precisely, outside a set of arbitrarily small measure, a measurable function agrees with a continuous function. This is often summarized as: "every measurable function is continuous except on a set of small measure."</p>' +
'</div></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Lusin, 1912)</div><div class="env-body">' +
'<p>Let \\(f : \\mathbb{R} \\to \\mathbb{R}\\) be Lebesgue measurable and let \\(A \\subseteq \\mathbb{R}\\) have finite Lebesgue measure. For every \\(\\varepsilon > 0\\), there exists a closed set \\(F \\subseteq A\\) with \\(\\lambda(A \\setminus F) < \\varepsilon\\) such that \\(f|_F\\) (the restriction of \\(f\\) to \\(F\\)) is continuous.</p>' +
'<p>Moreover, there exists a continuous function \\(g : \\mathbb{R} \\to \\mathbb{R}\\) with \\(g = f\\) on \\(F\\).</p>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof Sketch</div><div class="env-body">' +
'<p><strong>Step 1 (Simple functions):</strong> If \\(\\varphi = \\sum_{i=1}^k a_i \\mathbf{1}_{A_i}\\) is a measurable simple function, use inner regularity of Lebesgue measure to approximate each \\(A_i \\cap A\\) from inside by a compact set \\(K_i\\), with total error \\(< \\varepsilon\\). On \\(K = \\bigsqcup K_i\\), \\(\\varphi\\) is locally constant, hence continuous.</p>' +
'<p><strong>Step 2 (General case):</strong> Approximate \\(f\\) uniformly on a large closed subset by simple functions (using the simple function approximation theorem), choose the closed sets carefully via Step 1, and use a diagonal argument. On the resulting closed set \\(F\\), the simple functions converge uniformly to \\(f\\), so \\(f|_F\\) is continuous as a uniform limit of continuous functions.</p>' +
'<p><strong>Step 3 (Extension):</strong> Apply the Tietze Extension Theorem to extend \\(f|_F\\) to a continuous function \\(g\\) on all of \\(\\mathbb{R}\\). \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="viz-placeholder" data-viz="ch03-viz05"></div>' +

'<div class="env-block remark"><div class="env-title">Remark (Converse Direction)</div><div class="env-body">' +
'<p>The converse of Lusin\'s theorem also holds in a sense: if for every \\(\\varepsilon > 0\\) there is a closed set \\(F\\) with \\(\\lambda(A \\setminus F) < \\varepsilon\\) on which \\(f\\) is continuous, then \\(f\\) is measurable. This gives a characterization of Lebesgue measurability.</p>' +
'</div></div>',

            visualizations: [
                {
                    id: 'ch03-viz04',
                    title: 'Monotone Simple Function Approximation (Detailed)',
                    description: 'The explicit dyadic construction from the proof. Increase n to see finer partitions of the range and better staircase approximation from below.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 70, originX: 70, originY: 360});
                        var ctx = viz.ctx;
                        var nVal = 2;

                        function targetFn(x) {
                            if (x < 0 || x > 6) return 0;
                            return 2 * Math.sin(0.8 * x) * Math.exp(-0.1 * x) + 2.2;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -0.3;
                            var xMax = 7.5;
                            var numStrips = nVal * Math.pow(2, nVal);
                            var stripH = 1.0 / Math.pow(2, nVal);
                            var cap = nVal;

                            // Draw horizontal strip boundaries
                            ctx.strokeStyle = viz.colors.purple + '30';
                            ctx.lineWidth = 0.5;
                            for (var s = 0; s <= numStrips; s++) {
                                var yLev = s * stripH;
                                if (yLev > cap + 0.1) break;
                                var syL = viz.toScreen(0, yLev)[1];
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(xMin, 0)[0], syL);
                                ctx.lineTo(viz.toScreen(xMax, 0)[0], syL);
                                ctx.stroke();
                            }

                            // Draw simple function approximation
                            var resolution = 500;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= resolution; i++) {
                                var x = xMin + (xMax - xMin) * i / resolution;
                                var fval = targetFn(x);
                                var approxVal;
                                if (fval >= cap) {
                                    approxVal = cap;
                                } else if (fval < 0) {
                                    approxVal = 0;
                                } else {
                                    approxVal = Math.floor(fval / stripH) * stripH;
                                }
                                var pt = viz.toScreen(x, approxVal);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else { ctx.lineTo(pt[0], pt[1]); }
                            }
                            ctx.stroke();

                            // Shade area under approximation
                            ctx.fillStyle = viz.colors.teal + '18';
                            ctx.beginPath();
                            var sx0 = viz.toScreen(xMin, 0);
                            ctx.moveTo(sx0[0], sx0[1]);
                            for (var j = 0; j <= resolution; j++) {
                                var xj = xMin + (xMax - xMin) * j / resolution;
                                var fj = targetFn(xj);
                                var aj;
                                if (fj >= cap) aj = cap;
                                else if (fj < 0) aj = 0;
                                else aj = Math.floor(fj / stripH) * stripH;
                                var pj = viz.toScreen(xj, aj);
                                ctx.lineTo(pj[0], pj[1]);
                            }
                            var sxEnd = viz.toScreen(xMax, 0);
                            ctx.lineTo(sxEnd[0], sxEnd[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Draw target function
                            viz.drawFunction(targetFn, xMin, xMax, viz.colors.blue, 2);

                            // Info
                            viz.screenText('Blue: f(x)', 530, 24, viz.colors.blue, 12, 'left');
                            viz.screenText('Teal: phi_n(x)', 530, 44, viz.colors.teal, 12, 'left');
                            viz.screenText('n = ' + nVal, 530, 68, viz.colors.yellow, 14, 'left');
                            viz.screenText('Strips: ' + numStrips + ' (width 2^{-' + nVal + '} = ' + stripH.toFixed(4) + ')', 530, 88, viz.colors.orange, 11, 'left');
                            viz.screenText('Cap at ' + cap, 530, 108, viz.colors.red, 11, 'left');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'n', 1, 6, nVal, 1, function(v) {
                            nVal = Math.round(v);
                            draw();
                        });
                    }
                },
                {
                    id: 'ch03-viz05',
                    title: 'Lusin\'s Theorem Illustration',
                    description: 'A measurable function (with discontinuities) is shown. Decrease epsilon to see how the "bad set" (where f is not continuous) shrinks, and the continuous approximation g agrees with f on a larger closed set.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 60, originX: 80, originY: 320});
                        var ctx = viz.ctx;
                        var epsilon = 0.8;

                        // A measurable function with a few jump discontinuities
                        function fMeas(x) {
                            if (x < 1) return 0.8 * x + 0.3;
                            if (x < 1.5) return 2.5;
                            if (x < 3) return Math.sin(2 * x) + 2;
                            if (x < 3.3) return 0.5;
                            if (x < 5) return 1.5 * Math.exp(-0.5 * (x - 4) * (x - 4)) + 1;
                            return 1.2;
                        }

                        // Continuous approximation: smooth out the jumps
                        function fSmooth(x, eps) {
                            // Use a wider smoothing for larger epsilon
                            var delta = eps * 0.25;
                            if (delta < 0.02) delta = 0.02;
                            // Simple smoothing by averaging over a window
                            var sum = 0;
                            var samples = 20;
                            for (var i = 0; i < samples; i++) {
                                var t = x - delta + 2 * delta * i / (samples - 1);
                                sum += fMeas(t);
                            }
                            return sum / samples;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -0.5;
                            var xMax = 6.5;

                            // Highlight "bad set" where f != g
                            var resolution = 400;
                            var threshold = 0.05;
                            var badCount = 0;
                            for (var i = 0; i <= resolution; i++) {
                                var x = xMin + (xMax - xMin) * i / resolution;
                                if (x < 0 || x > 6) continue;
                                var diff = Math.abs(fMeas(x) - fSmooth(x, epsilon));
                                if (diff > threshold) {
                                    badCount++;
                                    var sx = viz.toScreen(x, 0)[0];
                                    ctx.fillStyle = viz.colors.red + '35';
                                    ctx.fillRect(sx - 1, 0, 3, viz.height);
                                }
                            }

                            // Draw continuous approximation g
                            viz.drawFunction(function(x) { return fSmooth(x, epsilon); }, xMin, xMax, viz.colors.green, 2);

                            // Draw the original measurable function
                            viz.drawFunction(fMeas, xMin, xMax, viz.colors.blue, 2.5);

                            // Legend
                            var badMeasure = (badCount / resolution * (xMax - xMin)).toFixed(2);
                            viz.screenText('Blue: f (measurable, discontinuous)', 400, 20, viz.colors.blue, 12, 'left');
                            viz.screenText('Green: g (continuous approximation)', 400, 40, viz.colors.green, 12, 'left');
                            viz.screenText('Red: "bad set" A \\ F', 400, 60, viz.colors.red, 12, 'left');
                            viz.screenText('Approx measure of bad set: ' + badMeasure, 400, 80, viz.colors.orange, 12, 'left');
                            viz.screenText('As epsilon -> 0, the bad set shrinks', 400, 100, viz.colors.text, 11, 'left');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'epsilon', 0.05, 1.5, epsilon, 0.05, function(v) {
                            epsilon = v;
                            draw();
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex11',
                    type: 'proof',
                    difficulty: 2,
                    question: 'In the explicit dyadic construction of simple function approximations, verify that phi_{n+1} >= phi_n pointwise.',
                    hint: 'Each dyadic interval at level n splits into two at level n+1. On which sub-interval does the approximation increase?',
                    solution: 'Fix omega and suppose (k-1)/2^n <= f(omega) < k/2^n. Then either (2k-2)/2^{n+1} <= f(omega) < (2k-1)/2^{n+1} or (2k-1)/2^{n+1} <= f(omega) < 2k/2^{n+1}. In the first case, phi_{n+1}(omega) = (2k-2)/2^{n+1} = (k-1)/2^n = phi_n(omega). In the second case, phi_{n+1}(omega) = (2k-1)/2^{n+1} > (k-1)/2^n = phi_n(omega). So phi_{n+1} >= phi_n. Also, if f(omega) >= n, then phi_n(omega) = n <= n+1 = phi_{n+1}(omega) when f(omega) >= n+1, and phi_{n+1}(omega) >= n when n <= f(omega) < n+1.'
                },
                {
                    id: 'ch03-ex12',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove Lusin\'s theorem for simple functions: if phi is a measurable simple function on a set A of finite measure, then for every epsilon > 0 there exists a closed set F with lambda(A \\ F) < epsilon on which phi is continuous.',
                    hint: 'Use inner regularity to approximate each level set by a compact subset.',
                    solution: 'Write phi = sum_{i=1}^k a_i 1_{A_i} in canonical form, with A_i = phi^{-1}({a_i}) intersect A. By inner regularity of Lebesgue measure, for each i choose a compact K_i subset of A_i with lambda(A_i \\ K_i) < epsilon/k. Set F = union of K_i. Then lambda(A \\ F) = lambda(union of (A_i \\ K_i)) <= sum lambda(A_i \\ K_i) < epsilon. The K_i are pairwise disjoint compact sets (since the A_i are disjoint), so they are separated (minimum distance > 0 between distinct compact sets). On F, phi is locally constant (it equals a_i on K_i), hence continuous.'
                },
                {
                    id: 'ch03-ex13',
                    type: 'concept',
                    difficulty: 2,
                    question: 'Does Lusin\'s theorem imply that a measurable function is continuous almost everywhere? Explain carefully.',
                    hint: 'Think about the indicator function of the rationals.',
                    solution: 'No. Lusin\'s theorem says that for each epsilon there exists a closed set F with lambda(A \\ F) < epsilon on which the RESTRICTION f|_F is continuous. This does not mean f itself is continuous at points of F. For example, 1_Q (the Dirichlet function) is nowhere continuous, yet for any epsilon > 0 we can find a closed set F of measure > (1 - epsilon) on which 1_Q is identically 0 (since Q has measure zero), hence continuous when restricted to F. The restriction to a subset can be continuous even when the original function is not.'
                }
            ]
        },

        // ===== SECTION 5 =====
        {
            id: 'ch03-sec05',
            title: 'Convergence of Measurable Functions',
            content: '<p class="section-roadmap"><em>We introduce the principal modes of convergence for sequences of measurable functions: pointwise, almost everywhere, in measure, and almost uniform. We map out their logical relationships and prove Egorov\'s theorem, the bridge between a.e. convergence and almost uniform convergence.</em></p>' +

'<div class="env-block definition"><div class="env-title">Definitions (Modes of Convergence)</div><div class="env-body">' +
'<p>Let \\((\\Omega, \\mathcal{F}, \\mu)\\) be a measure space and \\(f_n, f : \\Omega \\to \\overline{\\mathbb{R}}\\) be measurable. We say:</p>' +
'<ol>' +
'<li><strong>Pointwise convergence:</strong> \\(f_n \\to f\\) pointwise if \\(f_n(\\omega) \\to f(\\omega)\\) for every \\(\\omega \\in \\Omega\\).</li>' +
'<li><strong>Almost everywhere (a.e.) convergence:</strong> \\(f_n \\to f\\) a.e. if there exists \\(N \\in \\mathcal{F}\\) with \\(\\mu(N) = 0\\) and \\(f_n(\\omega) \\to f(\\omega)\\) for all \\(\\omega \\notin N\\).</li>' +
'<li><strong>Convergence in measure:</strong> \\(f_n \\xrightarrow{\\mu} f\\) if for every \\(\\varepsilon > 0\\), \\(\\mu(\\{|f_n - f| > \\varepsilon\\}) \\to 0\\) as \\(n \\to \\infty\\).</li>' +
'<li><strong>Almost uniform convergence:</strong> \\(f_n \\to f\\) almost uniformly if for every \\(\\delta > 0\\), there exists \\(E \\in \\mathcal{F}\\) with \\(\\mu(E) < \\delta\\) such that \\(f_n \\to f\\) uniformly on \\(\\Omega \\setminus E\\).</li>' +
'</ol>' +
'</div></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Egorov, 1911)</div><div class="env-body">' +
'<p>Let \\(\\mu(\\Omega) < \\infty\\). If \\(f_n \\to f\\) a.e., then \\(f_n \\to f\\) almost uniformly. That is, for every \\(\\delta > 0\\) there is a measurable set \\(E\\) with \\(\\mu(E) < \\delta\\) such that \\(f_n \\to f\\) uniformly on \\(\\Omega \\setminus E\\).</p>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">' +
'<p>Without loss of generality assume \\(f_n \\to f\\) everywhere (replace \\(\\Omega\\) by the set of convergence, which has the same measure). For \\(k, n \\ge 1\\), define</p>' +
'<p>$$E_n^k = \\bigcup_{m=n}^{\\infty} \\left\\{|f_m - f| > \\frac{1}{k}\\right\\}.$$</p>' +
'<p>For fixed \\(k\\), \\(E_1^k \\supseteq E_2^k \\supseteq \\cdots\\) and \\(\\bigcap_n E_n^k = \\emptyset\\) (since \\(f_n \\to f\\) everywhere). By continuity of measure from above (using \\(\\mu(\\Omega) < \\infty\\)), \\(\\mu(E_n^k) \\to 0\\) as \\(n \\to \\infty\\).</p>' +
'<p>Given \\(\\delta > 0\\), for each \\(k\\) choose \\(n_k\\) with \\(\\mu(E_{n_k}^k) < \\delta / 2^k\\). Set \\(E = \\bigcup_{k=1}^{\\infty} E_{n_k}^k\\). Then:</p>' +
'<p>$$\\mu(E) \\le \\sum_{k=1}^{\\infty} \\mu(E_{n_k}^k) < \\sum_{k=1}^{\\infty} \\frac{\\delta}{2^k} = \\delta.$$</p>' +
'<p>On \\(\\Omega \\setminus E\\): for any \\(\\varepsilon > 0\\), choose \\(k\\) with \\(1/k < \\varepsilon\\). For all \\(m \\ge n_k\\) and \\(\\omega \\notin E\\), we have \\(\\omega \\notin E_{n_k}^k\\), so \\(|f_m(\\omega) - f(\\omega)| \\le 1/k < \\varepsilon\\). This is uniform convergence on \\(\\Omega \\setminus E\\). \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Implications Between Modes)</div><div class="env-body">' +
'<p>On a finite measure space \\((\\Omega, \\mathcal{F}, \\mu)\\):</p>' +
'<p>$$\\text{Uniform} \\Rightarrow \\text{Almost uniform} \\Rightarrow \\text{a.e.} \\Rightarrow \\text{in measure}$$</p>' +
'<p>and: Almost uniform \\(\\Rightarrow\\) in measure.</p>' +
'<p>None of the reverse implications hold in general, but:</p>' +
'<ul>' +
'<li>a.e. \\(\\Rightarrow\\) almost uniform (Egorov, when \\(\\mu(\\Omega) < \\infty\\)).</li>' +
'<li>Convergence in measure implies there exists a subsequence converging a.e.</li>' +
'</ul>' +
'</div></div>' +

'<div class="viz-placeholder" data-viz="ch03-viz06"></div>' +

'<div class="env-block theorem"><div class="env-title">Theorem (Subsequence Extraction)</div><div class="env-body">' +
'<p>If \\(f_n \\xrightarrow{\\mu} f\\), then there exists a subsequence \\((f_{n_k})\\) with \\(f_{n_k} \\to f\\) a.e.</p>' +
'</div></div>' +

'<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">' +
'<p>For each \\(k\\), choose \\(n_k\\) (with \\(n_1 < n_2 < \\cdots\\)) such that \\(\\mu(\\{|f_{n_k} - f| > 1/k\\}) < 2^{-k}\\). Let \\(A_k = \\{|f_{n_k} - f| > 1/k\\}\\). Then \\(\\sum_k \\mu(A_k) < \\infty\\), so by the Borel-Cantelli lemma, \\(\\mu(\\limsup A_k) = 0\\). For \\(\\omega \\notin \\limsup A_k\\), there exists \\(K\\) with \\(\\omega \\notin A_k\\) for all \\(k \\ge K\\), meaning \\(|f_{n_k}(\\omega) - f(\\omega)| \\le 1/k\\) for \\(k \\ge K\\). Hence \\(f_{n_k} \\to f\\) a.e. \\(\\blacksquare\\)</p>' +
'</div></div>' +

'<div class="env-block remark"><div class="env-title">Remark (Finite Measure is Essential in Egorov)</div><div class="env-body">' +
'<p>Egorov\'s theorem fails without \\(\\mu(\\Omega) < \\infty\\). Consider \\(f_n = \\mathbf{1}_{[n, n+1]}\\) on \\((\\mathbb{R}, \\mathcal{B}, \\lambda)\\). Then \\(f_n \\to 0\\) pointwise, but for any set \\(E\\) with \\(\\lambda(E) < 1\\), \\(f_n\\) does not converge uniformly on \\(\\mathbb{R} \\setminus E\\) (there always exist points of \\([n, n+1] \\setminus E\\) where \\(f_n = 1\\)).</p>' +
'</div></div>',

            visualizations: [
                {
                    id: 'ch03-viz06',
                    title: 'Modes of Convergence: a.e. vs. in Measure',
                    description: 'Compare convergence a.e. and convergence in measure. The "typewriter" sequence converges in measure but not a.e. Watch how the bump travels across [0,1].',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 250, originX: 60, originY: 350});
                        var ctx = viz.ctx;
                        var nIdx = 1;

                        // Typewriter sequence: f_n is the indicator of a sub-interval
                        // that cycles through [0,1] with decreasing width
                        function getTypewriterParams(n) {
                            // n = 1: [0,1], n = 2: [0,0.5], n = 3: [0.5,1],
                            // n = 4: [0,1/3], n = 5: [1/3,2/3], n = 6: [2/3,1], etc.
                            var m = 1;
                            var total = 0;
                            while (total + m < n) {
                                total += m;
                                m++;
                            }
                            var idx = n - total - 1;
                            var width = 1.0 / m;
                            var start = idx * width;
                            return {start: start, end: start + width, m: m};
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var params = getTypewriterParams(nIdx);

                            // Draw the indicator function
                            var sxStart = viz.toScreen(params.start, 0)[0];
                            var sxEnd = viz.toScreen(params.end, 0)[0];
                            var sy0 = viz.toScreen(0, 0)[1];
                            var sy1 = viz.toScreen(0, 1)[1];

                            // Filled rectangle
                            ctx.fillStyle = viz.colors.blue + '40';
                            ctx.fillRect(sxStart, sy1, sxEnd - sxStart, sy0 - sy1);

                            // Outline
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var sx0 = viz.toScreen(0, 0)[0];
                            var sx1 = viz.toScreen(1, 0)[0];
                            ctx.moveTo(sx0, sy0);
                            ctx.lineTo(sxStart, sy0);
                            ctx.lineTo(sxStart, sy1);
                            ctx.lineTo(sxEnd, sy1);
                            ctx.lineTo(sxEnd, sy0);
                            ctx.lineTo(sx1, sy0);
                            ctx.stroke();

                            // Draw x-axis reference [0,1]
                            viz.drawPoint(0, 0, viz.colors.white, '0', 3);
                            viz.drawPoint(1, 0, viz.colors.white, '1', 3);

                            // Info
                            var width = (params.end - params.start);
                            viz.screenText('Typewriter sequence on [0, 1]', 350, 18, viz.colors.white, 14, 'center');
                            viz.screenText('n = ' + nIdx, 500, 50, viz.colors.yellow, 14, 'left');
                            viz.screenText('Support: [' + params.start.toFixed(3) + ', ' + params.end.toFixed(3) + ']', 500, 75, viz.colors.teal, 12, 'left');
                            viz.screenText('Width = 1/' + params.m + ' = ' + width.toFixed(4), 500, 95, viz.colors.orange, 12, 'left');
                            viz.screenText('mu({f_n > 0}) = ' + width.toFixed(4) + ' -> 0', 500, 120, viz.colors.green, 12, 'left');
                            viz.screenText('Converges in measure to 0', 500, 145, viz.colors.green, 11, 'left');
                            viz.screenText('Does NOT converge a.e.', 500, 165, viz.colors.red, 11, 'left');
                            viz.screenText('(every point is visited infinitely often)', 500, 185, viz.colors.red, 10, 'left');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'n (term index)', 1, 55, nIdx, 1, function(v) {
                            nIdx = Math.round(v);
                            draw();
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex14',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove that almost uniform convergence implies convergence in measure.',
                    hint: 'Given epsilon > 0 and delta > 0, use the definition of almost uniform convergence with that delta.',
                    solution: 'Given epsilon > 0 and delta > 0, by almost uniform convergence choose E with mu(E) < delta such that f_n -> f uniformly on Omega \\ E. So there exists N with |f_n - f| < epsilon on Omega \\ E for all n >= N. Then {|f_n - f| > epsilon} is a subset of E, so mu({|f_n - f| > epsilon}) <= mu(E) < delta for n >= N. Since delta > 0 was arbitrary, mu({|f_n - f| > epsilon}) -> 0.'
                },
                {
                    id: 'ch03-ex15',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Give an explicit example showing that convergence a.e. does not imply convergence in measure when the measure space has infinite measure.',
                    hint: 'Consider f_n = 1_{[n, infinity)} on (R, Borel, Lebesgue).',
                    solution: 'Let f_n = 1_{[n, infinity)} on (R, Borel, lambda). Then f_n(x) -> 0 for every x in R (for fixed x, eventually n > x so f_n(x) = 0). However, for epsilon = 1/2, {|f_n| > 1/2} = [n, infinity), and lambda([n, infinity)) = infinity for all n. So mu({|f_n| > epsilon}) does not converge to 0. Thus f_n -> 0 a.e. (in fact pointwise) but f_n does not converge to 0 in measure.'
                },
                {
                    id: 'ch03-ex16',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that the typewriter sequence converges in measure to 0 but does not converge at any point. Conclude that convergence in measure does not imply a.e. convergence.',
                    hint: 'For convergence in measure, compute mu({f_n > epsilon}). For failure of a.e. convergence, show that for every x in [0,1], f_n(x) = 1 for infinitely many n.',
                    solution: 'The typewriter sequence has f_n = 1_{[a_n, b_n]} where b_n - a_n = 1/m for the m-th "sweep," and there are m terms in each sweep. For the m-th sweep, each f_n has support of measure 1/m. So mu({f_n > epsilon}) = 1/m -> 0 as n -> infinity (since m grows). This is convergence in measure. For any x in [0,1], during each sweep of level m, exactly one of the m terms has f_n(x) = 1. So for infinitely many n, f_n(x) = 1, while f_n(x) = 0 for other n. Thus lim f_n(x) does not exist for any x in [0,1], so f_n does not converge a.e.'
                }
            ]
        }
    ]
});
