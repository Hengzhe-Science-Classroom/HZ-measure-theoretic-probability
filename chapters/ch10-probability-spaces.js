window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Probability Spaces & Kolmogorov Extension',
    subtitle: 'From measure theory to the rigorous foundations of probability',
    sections: [
        // ============================================================
        // SECTION 1: Probability Spaces as Measure Spaces
        // ============================================================
        {
            id: 'ch10-sec01',
            title: 'Probability Spaces as Measure Spaces',
            content: `
<div class="bridge-block chapter-opening">
<p><strong>From General Measure Theory to Probability.</strong> The preceding chapters developed the abstract theory of measure and integration. We now specialize to the single most important application: probability. A probability space is simply a measure space whose total mass is one, but this normalization unlocks a rich vocabulary (events, likelihood, expectation) and powerful structural theorems (independence, product constructions) that go far beyond the general theory.</p>
</div>

<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We define probability spaces \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\), connect the measure-theoretic vocabulary to probabilistic language, and establish the basic properties inherited from general measure theory.</p>
</div>

<h2>1 &mdash; Probability Spaces</h2>

<h3>1.1 The Definition</h3>

<div class="definition">
<strong>Definition 1.1 (Probability Space).</strong> A <em>probability space</em> is a triple \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) where:
<ol>
<li>\\(\\Omega\\) is a nonempty set called the <em>sample space</em>,</li>
<li>\\(\\mathcal{F}\\) is a \\(\\sigma\\)-algebra on \\(\\Omega\\), whose elements are called <em>events</em>,</li>
<li>\\(\\mathbb{P} : \\mathcal{F} \\to [0,1]\\) is a measure with \\(\\mathbb{P}(\\Omega) = 1\\), called a <em>probability measure</em>.</li>
</ol>
</div>

<p>Every probability space is a finite measure space, so all results from Chapters 1-9 apply. In particular, \\(\\mathbb{P}\\) is countably additive, continuous from above and below, and satisfies the inclusion-exclusion formula.</p>

<h3>1.2 Translation of Vocabulary</h3>

<p>The passage from measure theory to probability is largely a change of language:</p>

<table>
<tr><th>Measure Theory</th><th>Probability</th></tr>
<tr><td>Measurable set \\(A \\in \\mathcal{F}\\)</td><td>Event</td></tr>
<tr><td>\\(\\mu(A)\\)</td><td>\\(\\mathbb{P}(A)\\), probability of \\(A\\)</td></tr>
<tr><td>\\(\\mu\\)-a.e.</td><td>Almost surely (a.s.)</td></tr>
<tr><td>Integrable function</td><td>Random variable with finite expectation</td></tr>
<tr><td>\\(\\int f \\, d\\mu\\)</td><td>\\(\\mathbb{E}[X]\\), expectation</td></tr>
<tr><td>\\(L^2\\) inner product</td><td>Covariance structure</td></tr>
</table>

<h3>1.3 Continuity Properties</h3>

<div class="theorem">
<strong>Proposition 1.2.</strong> Let \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) be a probability space.
<ol>
<li><em>Complement rule:</em> \\(\\mathbb{P}(A^c) = 1 - \\mathbb{P}(A)\\).</li>
<li><em>Monotonicity:</em> \\(A \\subseteq B \\Rightarrow \\mathbb{P}(A) \\leq \\mathbb{P}(B)\\).</li>
<li><em>Subadditivity:</em> \\(\\mathbb{P}\\bigl(\\bigcup_{n=1}^\\infty A_n\\bigr) \\leq \\sum_{n=1}^\\infty \\mathbb{P}(A_n)\\).</li>
<li><em>Continuity from below:</em> If \\(A_n \\uparrow A\\), then \\(\\mathbb{P}(A_n) \\to \\mathbb{P}(A)\\).</li>
<li><em>Continuity from above:</em> If \\(A_n \\downarrow A\\), then \\(\\mathbb{P}(A_n) \\to \\mathbb{P}(A)\\).</li>
</ol>
</div>

<div class="remark">
<strong>Remark 1.3.</strong> Property (5) uses finiteness of \\(\\mathbb{P}\\) essentially: continuity from above fails for general \\(\\sigma\\)-finite measures when the first set has infinite measure. Since \\(\\mathbb{P}(\\Omega) = 1 < \\infty\\), this is never an issue in probability.
</div>

<h3>1.4 The Borel-Cantelli Lemma (First Half)</h3>

<div class="theorem">
<strong>Lemma 1.4 (First Borel-Cantelli).</strong> If \\(\\sum_{n=1}^\\infty \\mathbb{P}(A_n) < \\infty\\), then \\(\\mathbb{P}(\\limsup_n A_n) = 0\\).
</div>

<div class="proof">
<strong>Proof.</strong> Write \\(\\limsup_n A_n = \\bigcap_{n=1}^\\infty \\bigcup_{k=n}^\\infty A_k\\). For each \\(n\\), \\(\\mathbb{P}\\bigl(\\bigcup_{k=n}^\\infty A_k\\bigr) \\leq \\sum_{k=n}^\\infty \\mathbb{P}(A_k)\\). Since the total sum converges, the tail \\(\\sum_{k=n}^\\infty \\mathbb{P}(A_k) \\to 0\\) as \\(n \\to \\infty\\). By continuity from above, \\(\\mathbb{P}(\\limsup_n A_n) = \\lim_n \\mathbb{P}\\bigl(\\bigcup_{k=n}^\\infty A_k\\bigr) = 0\\). \\(\\square\\)
</div>
`,
            visualizations: [
                {
                    id: 'ch10-viz01',
                    title: 'Probability Measure on a Finite Sample Space',
                    description: 'A probability measure assigns weights to events that sum to 1. Adjust the number of atoms and observe how P must redistribute mass.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 40, originX: 80, originY: container.clientHeight ? container.clientHeight - 60 : 340 });
                        var nAtoms = { value: 5 };
                        var slider = VizEngine.createSlider(container, 'atoms', 2, 12, 1, 5, function(v) { nAtoms.value = Math.round(v); draw(); });
                        var weights = [];

                        function generateWeights(n) {
                            var w = [];
                            var sum = 0;
                            for (var i = 0; i < n; i++) {
                                w[i] = 0.5 + Math.random() * 2;
                                sum += w[i];
                            }
                            for (var i = 0; i < n; i++) w[i] = w[i] / sum;
                            return w;
                        }
                        weights = generateWeights(5);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = container.clientWidth || 600;
                            var H = container.clientHeight || 400;
                            var n = nAtoms.value;
                            if (weights.length !== n) weights = generateWeights(n);
                            var barW = Math.min(40, (W - 160) / n - 8);
                            var maxH = H - 120;
                            var startX = 80;

                            // Title
                            ctx.fillStyle = '#e0e0e0';
                            ctx.font = '14px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('P(omega_i) for i = 1,...,' + n + '   (sum = 1)', W / 2, 25);

                            // Draw bars
                            for (var i = 0; i < n; i++) {
                                var x = startX + i * (barW + 8);
                                var bh = weights[i] * maxH;
                                var hue = (i / n) * 220 + 180;
                                ctx.fillStyle = 'hsl(' + hue + ', 65%, 55%)';
                                ctx.fillRect(x, H - 60 - bh, barW, bh);
                                ctx.fillStyle = '#ccc';
                                ctx.font = '11px monospace';
                                ctx.textAlign = 'center';
                                ctx.fillText(weights[i].toFixed(3), x + barW / 2, H - 60 - bh - 8);
                                ctx.fillText('w' + (i + 1), x + barW / 2, H - 42);
                            }

                            // Baseline
                            ctx.strokeStyle = '#666';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, H - 60);
                            ctx.lineTo(W - 20, H - 60);
                            ctx.stroke();

                            // Sum annotation
                            ctx.fillStyle = '#4fc3f7';
                            ctx.font = '13px "Source Sans Pro", sans-serif';
                            var s = 0;
                            for (var i = 0; i < n; i++) s += weights[i];
                            ctx.fillText('Sum = ' + s.toFixed(6), W / 2, H - 15);
                        }
                        draw();
                        return { draw: draw };
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex01',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let (Omega, F, P) be a probability space. Prove the inclusion-exclusion formula: for events A_1, ..., A_n in F, P(A_1 union ... union A_n) = sum_i P(A_i) - sum_{i<j} P(A_i intersect A_j) + ... + (-1)^{n+1} P(A_1 intersect ... intersect A_n).',
                    hint: 'Use induction on n, applying P(A union B) = P(A) + P(B) - P(A intersect B) at each step.',
                    solution: 'The base case n=1 is trivial and n=2 follows from additivity. For the inductive step, write the union of n+1 sets as (union of n) union A_{n+1}, apply the two-set formula, then expand P((union of n) intersect A_{n+1}) = P(union_i (A_i intersect A_{n+1})) using the inductive hypothesis.'
                },
                {
                    id: 'ch10-ex02',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let Omega = N, F = 2^N, and P({n}) = C / n^2 for n >= 1. Find the constant C that makes P a probability measure, and compute P({n : n is even}).',
                    hint: 'Use the identity sum_{n=1}^infty 1/n^2 = pi^2/6.',
                    solution: 'We need sum P({n}) = 1, so C * pi^2/6 = 1, giving C = 6/pi^2. Then P(evens) = C * sum_{k=1}^infty 1/(2k)^2 = (6/pi^2)(1/4)(pi^2/6) = 1/4.'
                },
                {
                    id: 'ch10-ex03',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let A_n be events with P(A_n) = 1 for all n >= 1. Prove that P(intersection_{n=1}^infty A_n) = 1.',
                    hint: 'Use the complement and subadditivity (Borel-Cantelli is overkill here).',
                    solution: 'P((intersection A_n)^c) = P(union A_n^c) <= sum P(A_n^c) = sum 0 = 0. So P(intersection A_n) = 1. This shows that a countable intersection of almost sure events is almost sure.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Random Variables as Measurable Functions
        // ============================================================
        {
            id: 'ch10-sec02',
            title: 'Random Variables and Distributions',
            content: `
<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> Random variables are measurable functions from the probability space to a measurable space. We formalize this, define the distribution (law) of a random variable, and study the push-forward construction that connects abstract probability to concrete distributions on \\(\\mathbb{R}\\).</p>
</div>

<h2>2 &mdash; Random Variables</h2>

<h3>2.1 Definition</h3>

<div class="definition">
<strong>Definition 2.1 (Random Variable).</strong> Let \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) be a probability space and \\((S, \\mathcal{S})\\) a measurable space. A <em>random variable</em> (or <em>random element</em>) is a measurable function \\(X : (\\Omega, \\mathcal{F}) \\to (S, \\mathcal{S})\\), meaning \\(X^{-1}(B) \\in \\mathcal{F}\\) for every \\(B \\in \\mathcal{S}\\).
</div>

<p>When \\(S = \\mathbb{R}\\) and \\(\\mathcal{S} = \\mathcal{B}(\\mathbb{R})\\), we speak simply of a <em>real-valued random variable</em>. When \\(S = \\mathbb{R}^d\\), we call \\(X\\) a <em>random vector</em>.</p>

<h3>2.2 The Distribution (Law) of a Random Variable</h3>

<div class="definition">
<strong>Definition 2.2 (Distribution / Law).</strong> The <em>distribution</em> (or <em>law</em>) of \\(X\\) is the probability measure \\(\\mu_X = \\mathbb{P} \\circ X^{-1}\\) on \\((S, \\mathcal{S})\\) defined by
\\[\\mu_X(B) = \\mathbb{P}(X \\in B) = \\mathbb{P}(\\{\\omega \\in \\Omega : X(\\omega) \\in B\\}), \\quad B \\in \\mathcal{S}.\\]
We write \\(X \\sim \\mu_X\\) or \\(\\text{Law}(X) = \\mu_X\\).
</div>

<div class="theorem">
<strong>Proposition 2.3.</strong> \\(\\mu_X\\) is a well-defined probability measure on \\((S, \\mathcal{S})\\).
</div>

<div class="proof">
<strong>Proof.</strong> Since \\(X\\) is measurable, \\(X^{-1}(B) \\in \\mathcal{F}\\) for each \\(B \\in \\mathcal{S}\\), so \\(\\mu_X(B) = \\mathbb{P}(X^{-1}(B))\\) is well-defined. Clearly \\(\\mu_X(S) = \\mathbb{P}(\\Omega) = 1\\) and \\(\\mu_X(\\emptyset) = 0\\). Countable additivity of \\(\\mu_X\\) follows from that of \\(\\mathbb{P}\\), since preimages preserve disjointness and countable unions. \\(\\square\\)
</div>

<h3>2.3 The Change-of-Variable Formula</h3>

<div class="theorem">
<strong>Theorem 2.4 (Transfer / Change of Variables).</strong> Let \\(X : \\Omega \\to S\\) be a random variable and \\(g : S \\to \\mathbb{R}\\) measurable. Then
\\[\\mathbb{E}[g(X)] = \\int_\\Omega g(X(\\omega)) \\, d\\mathbb{P}(\\omega) = \\int_S g(s) \\, d\\mu_X(s),\\]
in the sense that if either integral exists, so does the other, and they are equal.
</div>

<p>This theorem is fundamental: it says we can compute expectations either on the abstract space \\(\\Omega\\) or on the concrete space \\(S\\) via the law of \\(X\\). In practice, the right-hand side is far more useful since we rarely know \\(\\Omega\\) explicitly.</p>

<h3>2.4 Distribution Functions</h3>

<div class="definition">
<strong>Definition 2.5.</strong> For a real-valued random variable \\(X\\), the <em>cumulative distribution function</em> (CDF) is \\(F_X(t) = \\mathbb{P}(X \\leq t) = \\mu_X((-\\infty, t])\\).
</div>

<div class="theorem">
<strong>Proposition 2.6.</strong> A function \\(F : \\mathbb{R} \\to [0,1]\\) is the CDF of some random variable if and only if it is right-continuous, non-decreasing, with \\(\\lim_{t \\to -\\infty} F(t) = 0\\) and \\(\\lim_{t \\to +\\infty} F(t) = 1\\).
</div>
`,
            visualizations: [
                {
                    id: 'ch10-viz02',
                    title: 'Push-forward: From Sample Space to Distribution',
                    description: 'A random variable X maps outcomes in Omega to values in R. The push-forward P circ X^{-1} creates the distribution on R.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var nSamples = { value: 200 };
                        var slider = VizEngine.createSlider(container, 'samples', 50, 1000, 50, 200, function(v) { nSamples.value = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = container.clientWidth || 600;
                            var H = container.clientHeight || 400;
                            var N = nSamples.value;

                            var cx1 = W * 0.22, cy = H * 0.45;
                            var r = Math.min(W * 0.15, H * 0.3);
                            ctx.strokeStyle = '#555';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.arc(cx1, cy, r, 0, 2 * Math.PI);
                            ctx.stroke();

                            ctx.fillStyle = '#aaa';
                            ctx.font = '13px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Omega = [0, 2pi)', cx1, cy + r + 25);
                            var samples = [];
                            var values = [];
                            for (var i = 0; i < N; i++) {
                                var w = Math.random() * 2 * Math.PI;
                                samples.push(w);
                                values.push(Math.cos(w) + 0.5 * Math.sin(2 * w));
                            }

                            // Draw sample points on circle
                            ctx.fillStyle = 'rgba(79, 195, 247, 0.5)';
                            for (var i = 0; i < Math.min(N, 200); i++) {
                                var px = cx1 + r * Math.cos(samples[i]);
                                var py = cy + r * Math.sin(samples[i]);
                                ctx.beginPath();
                                ctx.arc(px, py, 2, 0, 2 * Math.PI);
                                ctx.fill();
                            }

                            // Arrow
                            var arrowX = W * 0.42;
                            ctx.strokeStyle = '#f0a030';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(arrowX - 30, cy);
                            ctx.lineTo(arrowX + 30, cy);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(arrowX + 30, cy);
                            ctx.lineTo(arrowX + 20, cy - 6);
                            ctx.lineTo(arrowX + 20, cy + 6);
                            ctx.closePath();
                            ctx.fillStyle = '#f0a030';
                            ctx.fill();

                            ctx.fillStyle = '#f0a030';
                            ctx.font = '12px "Source Sans Pro", sans-serif';
                            ctx.fillText('X(w) = cos(w) + sin(2w)/2', arrowX, cy - 15);

                            var hx = W * 0.55, hw = W * 0.38, hh = H * 0.6, hy = H * 0.15;
                            var bins = 30;
                            var minV = -1.6;
                            var maxV = 1.6;
                            var binW = (maxV - minV) / bins;
                            var counts = new Array(bins).fill(0);
                            for (var i = 0; i < N; i++) {
                                var bi = Math.floor((values[i] - minV) / binW);
                                if (bi >= 0 && bi < bins) counts[bi]++;
                            }
                            var maxC = Math.max.apply(null, counts);
                            if (maxC === 0) maxC = 1;

                            for (var i = 0; i < bins; i++) {
                                var bx = hx + (i / bins) * hw;
                                var bh = (counts[i] / maxC) * hh;
                                ctx.fillStyle = 'rgba(129, 199, 132, 0.7)';
                                ctx.fillRect(bx, hy + hh - bh, hw / bins - 1, bh);
                            }

                            // Axis
                            ctx.strokeStyle = '#666';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(hx, hy + hh);
                            ctx.lineTo(hx + hw, hy + hh);
                            ctx.stroke();

                            ctx.fillStyle = '#aaa';
                            ctx.font = '13px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Distribution mu_X on R', hx + hw / 2, hy + hh + 25);
                            ctx.font = '11px monospace';
                            ctx.fillText('-1.5', hx, hy + hh + 14);
                            ctx.fillText('1.5', hx + hw, hy + hh + 14);
                            ctx.fillText('N = ' + N, hx + hw / 2, hy - 5);
                        }
                        draw();
                        return { draw: draw };
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex04',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove Theorem 2.4 (the transfer formula). Start with indicator functions, extend to simple functions, then to nonneg measurable functions via MCT.',
                    hint: 'For f = 1_B, both sides equal P(X in B) = mu_X(B). Linearity extends to simple functions. MCT handles the general nonneg case.',
                    solution: 'For g = 1_B: LHS = E[1_B(X)] = P(X in B) = mu_X(B) = int 1_B d mu_X = RHS. Linearity of both integrals extends this to simple functions. For nonneg measurable g, choose simple g_n increasing to g. MCT on both sides gives the result. The general case follows by writing g = g^+ - g^-.'
                },
                {
                    id: 'ch10-ex05',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let X have CDF F(t) = 0 for t < 0, F(t) = t^2 for 0 <= t <= 1, and F(t) = 1 for t > 1. Find the density f, compute E[X], and verify using the transfer formula.',
                    hint: 'Differentiate F to get f, then integrate.',
                    solution: 'f(t) = F\'(t) = 2t for t in [0,1] and 0 otherwise. E[X] = int_0^1 t * 2t dt = 2/3. Via transfer: E[X] = int x d mu_X(x) = int_0^1 x * 2x dx = 2/3.'
                },
                {
                    id: 'ch10-ex06',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that if X_n -> X a.s. and g : R -> R is continuous, then g(X_n) -> g(X) a.s.',
                    hint: 'Use the definition of a.s. convergence and continuity of g on the set of full measure where X_n(w) -> X(w).',
                    solution: 'Let A = {w : X_n(w) -> X(w)}, so P(A) = 1. For w in A, X_n(w) -> X(w) in R, so by continuity of g, g(X_n(w)) -> g(X(w)). Thus g(X_n) -> g(X) on A, which has probability 1.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Independence
        // ============================================================
        {
            id: 'ch10-sec03',
            title: 'Independence of Events, Sigma-Algebras, and Random Variables',
            content: `
<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> Independence is the concept that most sharply distinguishes probability from general measure theory. We define independence at three levels (events, \\(\\sigma\\)-algebras, random variables), prove the key criterion via \\(\\pi\\)-systems, and state the second Borel-Cantelli lemma.</p>
</div>

<h2>3 &mdash; Independence</h2>

<h3>3.1 Independent Events</h3>

<div class="definition">
<strong>Definition 3.1.</strong> Events \\(A_1, \\ldots, A_n \\in \\mathcal{F}\\) are <em>independent</em> if for every subset \\(I \\subseteq \\{1, \\ldots, n\\}\\),
\\[\\mathbb{P}\\Bigl(\\bigcap_{i \\in I} A_i\\Bigr) = \\prod_{i \\in I} \\mathbb{P}(A_i).\\]
An arbitrary family \\((A_i)_{i \\in T}\\) is independent if every finite subfamily is.
</div>

<div class="remark">
<strong>Remark 3.2.</strong> Pairwise independence (the condition for \\(|I| = 2\\)) does not imply full independence. The classic example: flip two fair coins; let \\(A_1 = \\{\\text{first heads}\\}\\), \\(A_2 = \\{\\text{second heads}\\}\\), \\(A_3 = \\{\\text{both same}\\}\\). Any two are independent, but \\(\\mathbb{P}(A_1 \\cap A_2 \\cap A_3) = 1/4 \\neq 1/8 = \\mathbb{P}(A_1)\\mathbb{P}(A_2)\\mathbb{P}(A_3)\\).
</div>

<h3>3.2 Independence of Sigma-Algebras</h3>

<div class="definition">
<strong>Definition 3.3.</strong> Sub-\\(\\sigma\\)-algebras \\(\\mathcal{G}_1, \\ldots, \\mathcal{G}_n \\subseteq \\mathcal{F}\\) are <em>independent</em> if for all choices \\(A_i \\in \\mathcal{G}_i\\),
\\[\\mathbb{P}(A_1 \\cap \\cdots \\cap A_n) = \\mathbb{P}(A_1) \\cdots \\mathbb{P}(A_n).\\]
</div>

<h3>3.3 Independence of Random Variables</h3>

<div class="definition">
<strong>Definition 3.4.</strong> Random variables \\(X_1, \\ldots, X_n\\) are <em>independent</em> if the \\(\\sigma\\)-algebras \\(\\sigma(X_1), \\ldots, \\sigma(X_n)\\) are independent, where \\(\\sigma(X_i) = X_i^{-1}(\\mathcal{S}_i)\\).
</div>

<div class="theorem">
<strong>Proposition 3.5.</strong> Real-valued \\(X_1, \\ldots, X_n\\) are independent if and only if the joint CDF factors:
\\[F_{X_1, \\ldots, X_n}(t_1, \\ldots, t_n) = F_{X_1}(t_1) \\cdots F_{X_n}(t_n), \\quad \\forall \\, t_i \\in \\mathbb{R}.\\]
</div>

<h3>3.4 The Pi-System Criterion</h3>

<div class="theorem">
<strong>Theorem 3.6 (Dynkin's Pi-Lambda Criterion for Independence).</strong> Let \\(\\mathcal{P}_1, \\ldots, \\mathcal{P}_n\\) be \\(\\pi\\)-systems (closed under finite intersections) with \\(\\sigma(\\mathcal{P}_i) = \\mathcal{G}_i\\). If
\\[\\mathbb{P}(A_1 \\cap \\cdots \\cap A_n) = \\mathbb{P}(A_1) \\cdots \\mathbb{P}(A_n) \\quad \\forall A_i \\in \\mathcal{P}_i,\\]
then \\(\\mathcal{G}_1, \\ldots, \\mathcal{G}_n\\) are independent.
</div>

<p>This theorem is enormously useful: to verify independence of \\(\\sigma\\)-algebras, it suffices to check the factorization on generating \\(\\pi\\)-systems.</p>

<h3>3.5 Second Borel-Cantelli Lemma</h3>

<div class="theorem">
<strong>Lemma 3.7 (Second Borel-Cantelli).</strong> If \\((A_n)\\) are <em>independent</em> events with \\(\\sum_{n=1}^\\infty \\mathbb{P}(A_n) = \\infty\\), then \\(\\mathbb{P}(\\limsup_n A_n) = 1\\).
</div>

<div class="proof">
<strong>Proof.</strong> It suffices to show \\(\\mathbb{P}(\\liminf_n A_n^c) = 0\\), i.e., \\(\\mathbb{P}(\\bigcup_N \\bigcap_{n \\geq N} A_n^c) = 0\\). Fix \\(N\\). For \\(M > N\\), independence gives
\\[\\mathbb{P}\\Bigl(\\bigcap_{n=N}^M A_n^c\\Bigr) = \\prod_{n=N}^M (1 - \\mathbb{P}(A_n)) \\leq \\prod_{n=N}^M e^{-\\mathbb{P}(A_n)} = \\exp\\Bigl(-\\sum_{n=N}^M \\mathbb{P}(A_n)\\Bigr).\\]
Since \\(\\sum \\mathbb{P}(A_n) = \\infty\\), this tends to 0 as \\(M \\to \\infty\\). By continuity from above, \\(\\mathbb{P}(\\bigcap_{n \\geq N} A_n^c) = 0\\) for each \\(N\\), so a countable union of null sets is null. \\(\\square\\)
</div>

<div class="theorem">
<strong>Corollary 3.8.</strong> If \\(X_1, X_2, \\ldots\\) are independent and \\(\\mathbb{E}[X_i] = \\mu_i\\), then \\(\\mathbb{E}[\\prod_{i=1}^n X_i] = \\prod_{i=1}^n \\mu_i\\), provided the expectations exist.
</div>
`,
            visualizations: [
                {
                    id: 'ch10-viz03',
                    title: 'Independence vs Pairwise Independence',
                    description: 'Compare pairwise-independent but not mutually independent events. The area of rectangles represents probabilities.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = container.clientWidth || 600;
                            var H = container.clientHeight || 400;

                            ctx.fillStyle = '#ccc';
                            ctx.font = '14px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Two fair coins: A1={H on 1st}, A2={H on 2nd}, A3={both same}', W / 2, 25);

                            // Draw the sample space {HH, HT, TH, TT}
                            var outcomes = ['HH', 'HT', 'TH', 'TT'];
                            var boxSize = Math.min(100, W / 6);
                            var gap = 15;
                            var startX = (W - 4 * boxSize - 3 * gap) / 2;
                            var startY = 55;

                            var colors = [
                                ['A1,A2,A3', '#4fc3f7'],
                                ['A1', '#66bb6a'],
                                ['A2', '#ffa726'],
                                ['A3', '#ce93d8']
                            ];
                            // HH -> A1, A2, A3; HT -> A1; TH -> A2; TT -> A3
                            var membership = [
                                [true, true, true],
                                [true, false, false],
                                [false, true, false],
                                [false, false, true]
                            ];

                            for (var i = 0; i < 4; i++) {
                                var bx = startX + i * (boxSize + gap);
                                ctx.strokeStyle = '#666';
                                ctx.lineWidth = 2;
                                ctx.strokeRect(bx, startY, boxSize, boxSize);

                                // Fill based on membership
                                var memStr = '';
                                for (var j = 0; j < 3; j++) {
                                    if (membership[i][j]) memStr += (j + 1);
                                }
                                if (memStr === '123') ctx.fillStyle = 'rgba(79, 195, 247, 0.3)';
                                else if (memStr === '1') ctx.fillStyle = 'rgba(102, 187, 106, 0.3)';
                                else if (memStr === '2') ctx.fillStyle = 'rgba(255, 167, 38, 0.3)';
                                else ctx.fillStyle = 'rgba(206, 147, 216, 0.3)';
                                ctx.fillRect(bx + 1, startY + 1, boxSize - 2, boxSize - 2);

                                ctx.fillStyle = '#fff';
                                ctx.font = 'bold 18px monospace';
                                ctx.textAlign = 'center';
                                ctx.fillText(outcomes[i], bx + boxSize / 2, startY + boxSize / 2 + 6);

                                ctx.fillStyle = '#aaa';
                                ctx.font = '11px "Source Sans Pro", sans-serif';
                                ctx.fillText('P=1/4', bx + boxSize / 2, startY + boxSize + 16);
                            }

                            // Probabilities table
                            var ty = startY + boxSize + 45;
                            ctx.fillStyle = '#e0e0e0';
                            ctx.font = '13px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'left';
                            var lines = [
                                'P(A1) = 1/2,  P(A2) = 1/2,  P(A3) = 1/2',
                                'P(A1 n A2) = P(HH) = 1/4 = P(A1)P(A2)     [pairwise independent]',
                                'P(A1 n A3) = P(HH) = 1/4 = P(A1)P(A3)     [pairwise independent]',
                                'P(A2 n A3) = P(HH) = 1/4 = P(A2)P(A3)     [pairwise independent]',
                                '',
                                'P(A1 n A2 n A3) = P(HH) = 1/4  !=  1/8 = P(A1)P(A2)P(A3)'
                            ];
                            for (var i = 0; i < lines.length; i++) {
                                if (i === 5) ctx.fillStyle = '#ef5350';
                                ctx.fillText(lines[i], 30, ty + i * 22);
                            }

                            ctx.fillStyle = '#ef5350';
                            ctx.font = 'bold 14px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('NOT mutually independent!', W / 2, ty + 155);
                        }
                        draw();
                        return { draw: draw };
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex07',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove Theorem 3.6 for n=2: if P1 and P2 are pi-systems with P(A1 intersect A2) = P(A1)P(A2) for all A_i in P_i, then sigma(P1) and sigma(P2) are independent. Use the Dynkin pi-lambda theorem.',
                    hint: 'Fix A1 in P1. Show the collection {B in F : P(A1 intersect B) = P(A1)P(B)} is a lambda-system containing P2. Then fix B in sigma(P2) and repeat.',
                    solution: 'Fix A1 in P1. Let L = {B in F : P(A1 cap B) = P(A1)P(B)}. Then L contains P2 by hypothesis, Omega in L since P(A1 cap Omega) = P(A1) = P(A1)*1. If B in L, then P(A1 cap B^c) = P(A1) - P(A1 cap B) = P(A1)(1 - P(B)) = P(A1)P(B^c), so B^c in L. Closure under countable disjoint unions follows similarly. So L is a lambda-system containing the pi-system P2, hence L contains sigma(P2). This shows P(A1 cap B) = P(A1)P(B) for all A1 in P1, B in sigma(P2). Now fix B in sigma(P2) and repeat the argument with L\' = {A in F : P(A cap B) = P(A)P(B)}, which is a lambda-system containing P1, hence containing sigma(P1).'
                },
                {
                    id: 'ch10-ex08',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Let X and Y be independent random variables with finite second moments. Prove Var(X + Y) = Var(X) + Var(Y).',
                    hint: 'Expand and use E[XY] = E[X]E[Y] for independent variables.',
                    solution: 'Var(X+Y) = E[(X+Y)^2] - (E[X+Y])^2 = E[X^2] + 2E[XY] + E[Y^2] - (E[X])^2 - 2E[X]E[Y] - (E[Y])^2. By independence, E[XY] = E[X]E[Y], so the cross terms cancel: Var(X+Y) = (E[X^2] - (E[X])^2) + (E[Y^2] - (E[Y])^2) = Var(X) + Var(Y).'
                },
                {
                    id: 'ch10-ex09',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Use the second Borel-Cantelli lemma to prove: if (X_n) are i.i.d. with P(X_1 > t) > 0 for all t, then limsup X_n = +infinity a.s.',
                    hint: 'Apply BC2 to A_n = {X_n > M} for each fixed M.',
                    solution: 'Fix M > 0 and let A_n = {X_n > M}. By identical distribution, P(A_n) = P(X_1 > M) = p > 0 for all n. Since X_n are independent, so are the events A_n. Then sum P(A_n) = sum p = infinity. By the second Borel-Cantelli lemma, P(limsup A_n) = 1, meaning X_n > M for infinitely many n, a.s. Since this holds for every M, we get limsup X_n = +infinity a.s.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Kolmogorov Extension Theorem
        // ============================================================
        {
            id: 'ch10-sec04',
            title: 'Kolmogorov Extension Theorem',
            content: `
<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> How do we rigorously construct probability measures on infinite product spaces, for instance to model an infinite sequence of coin flips or an i.i.d. sequence? The Kolmogorov extension theorem provides the answer: given a consistent family of finite-dimensional distributions, there exists a unique probability measure on the infinite product. This is one of the foundational results of modern probability theory.</p>
</div>

<h2>4 &mdash; The Extension Theorem</h2>

<h3>4.1 The Setting: Infinite Product Spaces</h3>

<p>Let \\(T\\) be an arbitrary index set (often \\(T = \\mathbb{N}\\) or \\(T = [0,\\infty)\\)) and let \\((S, \\mathcal{S})\\) be a measurable space. The product space is
\\[\\Omega = S^T = \\prod_{t \\in T} S = \\{\\omega : T \\to S\\},\\]
the set of all functions from \\(T\\) to \\(S\\). For any finite \\(F = \\{t_1, \\ldots, t_n\\} \\subseteq T\\), define the <em>coordinate projection</em>
\\[\\pi_F : S^T \\to S^F, \\quad \\pi_F(\\omega) = (\\omega(t_1), \\ldots, \\omega(t_n)).\\]</p>

<p>The <em>product \\(\\sigma\\)-algebra</em> \\(\\mathcal{S}^{\\otimes T}\\) is the smallest \\(\\sigma\\)-algebra making all coordinate maps \\(\\omega \\mapsto \\omega(t)\\) measurable. Equivalently, it is generated by the <em>cylinder sets</em>
\\[\\pi_F^{-1}(B) = \\{\\omega \\in S^T : (\\omega(t_1), \\ldots, \\omega(t_n)) \\in B\\}, \\quad B \\in \\mathcal{S}^{\\otimes n}.\\]</p>

<h3>4.2 Finite-Dimensional Distributions</h3>

<div class="definition">
<strong>Definition 4.1.</strong> A family \\((\\mu_F)_{F \\subseteq T, |F| < \\infty}\\) of probability measures, where \\(\\mu_F\\) is defined on \\((S^F, \\mathcal{S}^{\\otimes F})\\), is called a <em>projective family</em> (or family of finite-dimensional distributions) if it satisfies the <em>consistency condition</em>: whenever \\(F \\subseteq G\\) are finite subsets of \\(T\\), the marginal of \\(\\mu_G\\) on \\(S^F\\) (obtained by projecting from \\(S^G\\) to \\(S^F\\)) equals \\(\\mu_F\\).
</div>

<h3>4.3 Statement of the Extension Theorem</h3>

<div class="theorem">
<strong>Theorem 4.2 (Kolmogorov Extension Theorem).</strong> Let \\(T\\) be an arbitrary index set and \\((S, \\mathcal{S})\\) a standard Borel space (e.g., \\(S = \\mathbb{R}\\), \\(\\mathcal{S} = \\mathcal{B}(\\mathbb{R})\\)). Given a consistent projective family \\((\\mu_F)_{F \\subseteq T, |F| < \\infty}\\), there exists a unique probability measure \\(\\mathbb{P}\\) on \\((S^T, \\mathcal{S}^{\\otimes T})\\) such that
\\[\\mathbb{P} \\circ \\pi_F^{-1} = \\mu_F \\quad \\text{for every finite } F \\subseteq T.\\]
</div>

<h3>4.4 Proof Sketch</h3>

<div class="proof">
<strong>Proof sketch.</strong>
<ol>
<li><em>Define on cylinder sets:</em> For a cylinder set \\(C = \\pi_F^{-1}(B)\\), set \\(\\mathbb{P}(C) = \\mu_F(B)\\). The consistency condition ensures this is well-defined (the same cylinder can be represented using different finite sets).</li>
<li><em>Finite additivity:</em> The collection of cylinder sets forms an algebra (closed under finite intersections and complements). One verifies \\(\\mathbb{P}\\) is finitely additive on this algebra.</li>
<li><em>Countable additivity:</em> This is the hard step. One must show that if cylinder sets \\(C_n \\downarrow \\emptyset\\), then \\(\\mathbb{P}(C_n) \\to 0\\). The standard Borel hypothesis is used here: by tightness of measures on Polish spaces, if \\(\\mathbb{P}(C_n) \\geq \\varepsilon > 0\\) for all \\(n\\), one can extract a point in \\(\\bigcap C_n\\) using compactness arguments, contradicting \\(\\bigcap C_n = \\emptyset\\).</li>
<li><em>Caratheodory extension:</em> Having established countable additivity on the algebra of cylinders, the Caratheodory extension theorem (Chapter 1) provides the unique extension to \\(\\mathcal{S}^{\\otimes T}\\).</li>
</ol>
\\(\\square\\)
</div>

<div class="remark">
<strong>Remark 4.3 (The role of topology).</strong> The standard Borel hypothesis cannot be dropped. Andersen and Jessen (1948) constructed counterexamples with non-standard spaces where consistent finite-dimensional distributions do not extend. For practically all spaces arising in probability (\\(\\mathbb{R}^d\\), Polish spaces, etc.), the theorem applies.
</div>
`,
            visualizations: [
                {
                    id: 'ch10-viz04',
                    title: 'Cylinder Sets and Finite-Dimensional Projections',
                    description: 'A cylinder set in an infinite product space is determined by finitely many coordinates. Visualize how projections from R^infinity to R^n define consistent families.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = container.clientWidth || 600;
                            var H = container.clientHeight || 400;

                            ctx.fillStyle = '#ccc';
                            ctx.font = '13px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Infinite product space S^T with cylinder sets', W / 2, 22);

                            // Draw "infinite" sequence of coordinates
                            var numCoords = 10;
                            var boxW = 40;
                            var boxH = H * 0.25;
                            var gap = 6;
                            var startX = (W - numCoords * (boxW + gap)) / 2;
                            var topY = 45;

                            for (var i = 0; i < numCoords; i++) {
                                var bx = startX + i * (boxW + gap);
                                ctx.strokeStyle = '#555';
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx, topY, boxW, boxH);
                                ctx.fillStyle = '#777';
                                ctx.font = '11px monospace';
                                ctx.textAlign = 'center';
                                ctx.fillText('t' + (i + 1), bx + boxW / 2, topY + boxH + 15);
                            }

                            ctx.fillStyle = '#888';
                            ctx.font = '18px serif';
                            ctx.fillText('...', startX + numCoords * (boxW + gap) + 10, topY + boxH / 2 + 5);

                            // Highlight cylinder: coordinates 2, 3, 5
                            var highlighted = [1, 2, 4]; // 0-indexed
                            for (var k = 0; k < highlighted.length; k++) {
                                var i = highlighted[k];
                                var bx = startX + i * (boxW + gap);
                                ctx.fillStyle = 'rgba(79, 195, 247, 0.25)';
                                ctx.fillRect(bx + 1, topY + 1, boxW - 2, boxH - 2);
                                ctx.strokeStyle = '#4fc3f7';
                                ctx.lineWidth = 2.5;
                                ctx.strokeRect(bx, topY, boxW, boxH);
                            }

                            // Arrow down to projection
                            var midY = topY + boxH + 30;
                            ctx.strokeStyle = '#f0a030';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(W / 2, midY);
                            ctx.lineTo(W / 2, midY + 30);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(W / 2, midY + 30);
                            ctx.lineTo(W / 2 - 6, midY + 22);
                            ctx.moveTo(W / 2, midY + 30);
                            ctx.lineTo(W / 2 + 6, midY + 22);
                            ctx.stroke();

                            ctx.fillStyle = '#f0a030';
                            ctx.font = '12px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('pi_F,  F = {t2, t3, t5}', W / 2, midY + 48);

                            // Draw the 3D projection
                            var projY = midY + 65;
                            var projW = 160;
                            var projH = 120;
                            var px = (W - projW) / 2;

                            ctx.strokeStyle = '#666';
                            ctx.lineWidth = 1.5;
                            ctx.strokeRect(px, projY, projW, projH);

                            ctx.fillStyle = 'rgba(129, 199, 132, 0.2)';
                            ctx.fillRect(px + 1, projY + 1, projW - 2, projH - 2);

                            // Draw a blob for mu_F
                            ctx.beginPath();
                            ctx.ellipse(px + projW / 2, projY + projH / 2, 45, 30, 0.3, 0, 2 * Math.PI);
                            ctx.fillStyle = 'rgba(129, 199, 132, 0.5)';
                            ctx.fill();
                            ctx.strokeStyle = '#66bb6a';
                            ctx.lineWidth = 1.5;
                            ctx.stroke();

                            ctx.fillStyle = '#aaa';
                            ctx.font = '12px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('mu_F on S^3 = R^3', px + projW / 2, projY + projH + 18);

                            ctx.fillStyle = '#bbb';
                            ctx.font = '12px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Cylinder: constrain t2,t3,t5 to B in R^3; rest unconstrained.', W / 2, projY + projH + 42);
                            ctx.fillText('Kolmogorov: consistent {mu_F} extend uniquely to P on S^T.', W / 2, projY + projH + 58);
                        }
                        draw();
                        return { draw: draw };
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex10',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Let (mu_n) be probability measures on (R^n, B(R^n)) satisfying the consistency condition. Show that the set function P defined on cylinder sets by P(pi_F^{-1}(B)) = mu_F(B) is well-defined, i.e., if the same cylinder is represented as pi_F^{-1}(B) = pi_G^{-1}(B\') with F subset G, then mu_F(B) = mu_G(B\').',
                    hint: 'B\' = B x S^{G\\F} under the natural identification. Use the consistency condition (marginal of mu_G on coordinates F is mu_F).',
                    solution: 'If C = pi_F^{-1}(B) and F subset G, then pi_G^{-1}(B\') where B\' = {(x_t)_{t in G} : (x_t)_{t in F} in B} = B x S^{G\\F}. The consistency condition says the marginal of mu_G on F is mu_F, so mu_G(B\') = mu_G(B x S^{G\\F}) = mu_F(B). Hence the set function is well-defined.'
                },
                {
                    id: 'ch10-ex11',
                    type: 'computation',
                    difficulty: 3,
                    question: 'Use the Kolmogorov extension theorem to construct a probability space supporting an i.i.d. sequence (X_n)_{n >= 1} of Bernoulli(1/2) random variables. Specify Omega, F, and the finite-dimensional distributions.',
                    hint: 'Take S = {0,1}, T = N, and mu_F = product of Bernoulli(1/2).',
                    solution: 'Set S = {0,1}, S = 2^S, T = N. For finite F = {n_1,...,n_k}, define mu_F on {0,1}^k by mu_F({(x_1,...,x_k)}) = (1/2)^k. This is the k-fold product of Bernoulli(1/2). Consistency: marginalizing mu_G over extra coordinates sums over the extra binary values, each contributing factor 1/2, yielding mu_F. By Kolmogorov, there exists P on ({0,1}^N, S^{otimes N}) with these finite-dimensional distributions. Setting X_n(w) = w(n), the coordinate projections, gives i.i.d. Bernoulli(1/2).'
                },
                {
                    id: 'ch10-ex12',
                    type: 'proof',
                    difficulty: 5,
                    question: 'Show that the standard Borel hypothesis is essential by explaining why the proof of countable additivity on the cylinder algebra requires tightness. Specifically, show that if C_n are cylinder sets with C_n superset C_{n+1} and mu(C_n) >= epsilon > 0, then intersection C_n is nonempty when S is a compact metrizable space.',
                    hint: 'Project to finite dimensions and use the finite intersection property plus compactness of S^F in the product topology.',
                    solution: 'Each C_n = pi_{F_n}^{-1}(B_n) for some finite F_n and closed B_n. WLOG, take B_n closed (approximate from inside using regularity). Consider the sets K_n = {x in S^T : pi_{F_n}(x) in B_n}. These are closed in the product topology on S^T. By Tychonoff, S^T is compact. The sets K_n are nested with K_n superset K_{n+1}. If any finite intersection were empty, some C_n would be empty, contradicting mu(C_n) >= epsilon. By compactness, intersection K_n is nonempty, so intersection C_n is nonempty. This contradicts the assumption intersection C_n = emptyset, establishing countable additivity.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Consistency Conditions and Applications
        // ============================================================
        {
            id: 'ch10-sec05',
            title: 'Consistency Conditions and Applications',
            content: `
<div class="bridge-block section-roadmap">
<p><strong>Section Roadmap.</strong> We reformulate the consistency conditions in the most commonly used form (the Kolmogorov conditions), discuss the construction of important stochastic processes as applications, and connect the extension theorem to the existence of conditional distributions.</p>
</div>

<h2>5 &mdash; Kolmogorov Consistency and Applications</h2>

<h3>5.1 The Kolmogorov Consistency Conditions</h3>

<p>When \\(T\\) is countable (or more generally, linearly ordered), the consistency conditions take a particularly clean form. Consider \\(T = \\mathbb{N}\\) and measures on \\(\\mathbb{R}^n\\) specified by densities or CDFs.</p>

<div class="definition">
<strong>Definition 5.1 (Kolmogorov Consistency).</strong> A family of probability measures \\(\\{\\mu_n\\}_{n \\geq 1}\\) on \\((\\mathbb{R}^n, \\mathcal{B}(\\mathbb{R}^n))\\) satisfies the <em>Kolmogorov consistency conditions</em> if:
<ol>
<li><em>Symmetry:</em> For every permutation \\(\\sigma\\) of \\(\\{1, \\ldots, n\\}\\) and every Borel set \\(B \\subseteq \\mathbb{R}^n\\),
\\[\\mu_n(B) = \\mu_n(\\sigma^{-1}(B)),\\]
where \\(\\sigma\\) acts by permuting coordinates.</li>
<li><em>Marginalization:</em> For every \\(n \\geq 1\\) and every \\(B \\in \\mathcal{B}(\\mathbb{R}^n)\\),
\\[\\mu_{n+1}(B \\times \\mathbb{R}) = \\mu_n(B).\\]</li>
</ol>
</div>

<div class="remark">
<strong>Remark 5.2.</strong> For an ordered index set \\(T = \\mathbb{N}\\), symmetry is often replaced by specifying measures on ordered tuples \\((x_1, \\ldots, x_n)\\), in which case only the marginalization condition is needed.
</div>

<h3>5.2 Application: Existence of i.i.d. Sequences</h3>

<div class="theorem">
<strong>Theorem 5.3.</strong> Let \\(\\nu\\) be any probability measure on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}))\\). There exists a probability space \\((\\Omega, \\mathcal{F}, \\mathbb{P})\\) supporting an i.i.d. sequence \\((X_n)_{n \\geq 1}\\) with \\(\\text{Law}(X_n) = \\nu\\) for all \\(n\\).
</div>

<div class="proof">
<strong>Proof.</strong> Define \\(\\mu_n = \\nu^{\\otimes n}\\) (the \\(n\\)-fold product measure) on \\(\\mathbb{R}^n\\). The marginalization condition holds: \\(\\nu^{\\otimes (n+1)}(B \\times \\mathbb{R}) = \\nu^{\\otimes n}(B) \\cdot \\nu(\\mathbb{R}) = \\nu^{\\otimes n}(B)\\). By the Kolmogorov extension theorem, there exists \\(\\mathbb{P}\\) on \\((\\mathbb{R}^{\\mathbb{N}}, \\mathcal{B}(\\mathbb{R})^{\\otimes \\mathbb{N}})\\) with these finite-dimensional distributions. The coordinate projections \\(X_n(\\omega) = \\omega(n)\\) are then i.i.d. with law \\(\\nu\\). \\(\\square\\)
</div>

<h3>5.3 Application: Existence of Gaussian Processes</h3>

<div class="theorem">
<strong>Theorem 5.4.</strong> Let \\(T\\) be any index set, \\(m : T \\to \\mathbb{R}\\) a mean function, and \\(K : T \\times T \\to \\mathbb{R}\\) a positive semi-definite kernel. There exists a probability space supporting a Gaussian process \\((X_t)_{t \\in T}\\) with \\(\\mathbb{E}[X_t] = m(t)\\) and \\(\\text{Cov}(X_s, X_t) = K(s,t)\\).
</div>

<div class="proof">
<strong>Proof.</strong> For each finite \\(F = \\{t_1, \\ldots, t_n\\} \\subseteq T\\), let \\(\\mu_F = \\mathcal{N}(m_F, K_F)\\) where \\(m_F = (m(t_1), \\ldots, m(t_n))\\) and \\((K_F)_{ij} = K(t_i, t_j)\\). The consistency condition holds because marginals of multivariate Gaussians are Gaussian with the corresponding sub-mean and sub-covariance. The Kolmogorov extension theorem then provides \\(\\mathbb{P}\\) on \\(\\mathbb{R}^T\\). \\(\\square\\)
</div>

<h3>5.4 Application: Kolmogorov's 0-1 Law</h3>

<div class="definition">
<strong>Definition 5.5.</strong> Let \\((X_n)_{n \\geq 1}\\) be random variables. The <em>tail \\(\\sigma\\)-algebra</em> is
\\[\\mathcal{T} = \\bigcap_{n=1}^\\infty \\sigma(X_{n+1}, X_{n+2}, \\ldots).\\]
Events in \\(\\mathcal{T}\\) are those whose occurrence does not depend on any finite collection of the \\(X_n\\).
</div>

<div class="theorem">
<strong>Theorem 5.6 (Kolmogorov 0-1 Law).</strong> If \\((X_n)\\) are independent, then every event \\(A \\in \\mathcal{T}\\) satisfies \\(\\mathbb{P}(A) = 0\\) or \\(\\mathbb{P}(A) = 1\\).
</div>

<div class="proof">
<strong>Proof.</strong> Let \\(\\mathcal{F}_n = \\sigma(X_1, \\ldots, X_n)\\) and \\(\\mathcal{F}_\\infty = \\sigma(X_1, X_2, \\ldots)\\). Any tail event \\(A \\in \\mathcal{T} \\subseteq \\sigma(X_{n+1}, X_{n+2}, \\ldots)\\) is independent of \\(\\mathcal{F}_n\\) (by independence of the \\(X_i\\)). Taking the union over \\(n\\), the \\(\\pi\\)-lambda theorem shows \\(A\\) is independent of \\(\\mathcal{F}_\\infty\\). But \\(A \\in \\mathcal{T} \\subseteq \\mathcal{F}_\\infty\\), so \\(A\\) is independent of itself: \\(\\mathbb{P}(A) = \\mathbb{P}(A \\cap A) = \\mathbb{P}(A)^2\\), giving \\(\\mathbb{P}(A) \\in \\{0, 1\\}\\). \\(\\square\\)
</div>

<div class="example">
<strong>Example 5.7.</strong> For independent \\((X_n)\\): the events \\(\\{\\sum X_n \\text{ converges}\\}\\), \\(\\{\\limsup X_n / n > 0\\}\\), and \\(\\{\\limsup_{n} n^{-1} \\sum_{k=1}^n X_k \\text{ exists}\\}\\) are all tail events, hence have probability 0 or 1.
</div>
`,
            visualizations: [
                {
                    id: 'ch10-viz05',
                    title: 'Consistency of Finite-Dimensional Distributions',
                    description: 'Visualize how marginalizing a 2D Gaussian recovers the correct 1D marginal, illustrating the Kolmogorov consistency condition.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var corrVal = { value: 0.5 };
                        var slider = VizEngine.createSlider(container, 'correlation', -0.95, 0.95, 0.05, 0.5, function(v) { corrVal.value = v; draw(); });

                        function gaussPdf1d(x, mu, sigma) {
                            var z = (x - mu) / sigma;
                            return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
                        }
                        function gaussPdf2d(x, y, rho) {
                            var denom = 1 - rho * rho;
                            var exponent = -(x * x - 2 * rho * x * y + y * y) / (2 * denom);
                            return Math.exp(exponent) / (2 * Math.PI * Math.sqrt(denom));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = container.clientWidth || 600;
                            var H = container.clientHeight || 400;
                            var rho = corrVal.value;

                            // Left: 2D density heatmap
                            var hx = 30;
                            var hy = 40;
                            var hw = Math.min(200, W * 0.33);
                            var hh = Math.min(200, H * 0.55);
                            var res = 60;

                            var maxD = 0;
                            for (var i = 0; i < res; i++) {
                                for (var j = 0; j < res; j++) {
                                    var x = -3 + 6 * i / res;
                                    var y = -3 + 6 * j / res;
                                    var d = gaussPdf2d(x, y, rho);
                                    if (d > maxD) maxD = d;
                                }
                            }

                            for (var i = 0; i < res; i++) {
                                for (var j = 0; j < res; j++) {
                                    var x = -3 + 6 * i / res;
                                    var y = -3 + 6 * j / res;
                                    var d = gaussPdf2d(x, y, rho);
                                    var intensity = Math.floor(255 * d / maxD);
                                    ctx.fillStyle = 'rgb(0, ' + intensity + ', ' + Math.floor(intensity * 0.7) + ')';
                                    ctx.fillRect(hx + i * hw / res, hy + j * hh / res, hw / res + 1, hh / res + 1);
                                }
                            }

                            ctx.strokeStyle = '#888';
                            ctx.lineWidth = 1;
                            ctx.strokeRect(hx, hy, hw, hh);

                            ctx.fillStyle = '#ccc';
                            ctx.font = '12px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('mu_2: Joint N(0, Sigma)', hx + hw / 2, hy - 8);
                            ctx.fillText('rho = ' + rho.toFixed(2), hx + hw / 2, hy + hh + 16);

                            // Arrow
                            var arrowX1 = hx + hw + 20;
                            var arrowX2 = arrowX1 + 50;
                            ctx.strokeStyle = '#f0a030';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(arrowX1, hy + hh / 2);
                            ctx.lineTo(arrowX2, hy + hh / 2);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(arrowX2, hy + hh / 2);
                            ctx.lineTo(arrowX2 - 8, hy + hh / 2 - 5);
                            ctx.moveTo(arrowX2, hy + hh / 2);
                            ctx.lineTo(arrowX2 - 8, hy + hh / 2 + 5);
                            ctx.stroke();
                            ctx.fillStyle = '#f0a030';
                            ctx.font = '11px "Source Sans Pro", sans-serif';
                            ctx.fillText('marginalize', (arrowX1 + arrowX2) / 2, hy + hh / 2 - 10);

                            // Right: 1D marginal
                            var mx = arrowX2 + 25;
                            var mw = W - mx - 30;
                            var mh = hh;
                            var my = hy;

                            ctx.strokeStyle = '#666';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(mx, my + mh);
                            ctx.lineTo(mx + mw, my + mh);
                            ctx.stroke();

                            // Plot N(0,1) density
                            var steps = 200;
                            ctx.strokeStyle = '#4fc3f7';
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var t = -3 + 6 * i / steps;
                                var p = gaussPdf1d(t, 0, 1);
                                var px2 = mx + (i / steps) * mw;
                                var py2 = my + mh - p * mh * 2.2;
                                if (i === 0) ctx.moveTo(px2, py2);
                                else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            // Shade
                            ctx.fillStyle = 'rgba(79, 195, 247, 0.15)';
                            ctx.beginPath();
                            ctx.moveTo(mx, my + mh);
                            for (var i = 0; i <= steps; i++) {
                                var t = -3 + 6 * i / steps;
                                var p = gaussPdf1d(t, 0, 1);
                                ctx.lineTo(mx + (i / steps) * mw, my + mh - p * mh * 2.2);
                            }
                            ctx.lineTo(mx + mw, my + mh);
                            ctx.closePath();
                            ctx.fill();

                            ctx.fillStyle = '#ccc';
                            ctx.font = '12px "Source Sans Pro", sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('mu_1: Marginal N(0,1)', mx + mw / 2, my - 8);
                            ctx.fillText('Consistency: mu_2(B x R) = mu_1(B) for all B', W / 2, H - 20);
                        }
                        draw();
                        return { draw: draw };
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex13',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove the Kolmogorov 0-1 law in detail. In particular, carefully justify the step where you use the pi-lambda theorem to show that a tail event A is independent of F_infinity = sigma(X_1, X_2, ...).',
                    hint: 'Show A is independent of each F_n = sigma(X_1,...,X_n). The collection {B in F : P(A cap B) = P(A)P(B)} is a lambda-system. The pi-system generating F_infinity is the union of all F_n.',
                    solution: 'Since A in T subset sigma(X_{n+1},...) and X_1,...,X_n are independent of X_{n+1},..., the event A is independent of F_n for each n. Let L = {B in F : P(A cap B) = P(A)P(B)}. Then L is a lambda-system (contains Omega, closed under complement and countable disjoint union). We have F_n subset L for each n. The class C = union_n F_n is closed under finite intersections (a pi-system) and sigma(C) = F_infinity. By the pi-lambda theorem, L contains sigma(C) = F_infinity. Since A in F_infinity, we get A in L, so P(A cap A) = P(A)^2, i.e., P(A) = P(A)^2, giving P(A) in {0,1}.'
                },
                {
                    id: 'ch10-ex14',
                    type: 'computation',
                    difficulty: 3,
                    question: 'Let X_1, X_2, ... be i.i.d. N(0,1). Verify the Kolmogorov consistency conditions for the finite-dimensional distributions mu_n = N(0, I_n) (the standard n-variate Gaussian).',
                    hint: 'Check that integrating out the last coordinate of N(0, I_{n+1}) gives N(0, I_n).',
                    solution: 'mu_{n+1} = N(0, I_{n+1}) has density (2pi)^{-(n+1)/2} exp(-|x|^2/2) on R^{n+1}. Integrating over x_{n+1}: int exp(-x_{n+1}^2/2) dx_{n+1} = sqrt(2pi). So the marginal density is (2pi)^{-(n+1)/2} * sqrt(2pi) * exp(-(x_1^2+...+x_n^2)/2) = (2pi)^{-n/2} exp(-|x\'|^2/2), which is exactly the density of N(0, I_n). The symmetry condition holds since the standard Gaussian is invariant under permutation of coordinates (I_n is preserved).'
                },
                {
                    id: 'ch10-ex15',
                    type: 'proof',
                    difficulty: 5,
                    question: 'Use the Kolmogorov extension theorem and the 0-1 law to prove: if X_1, X_2, ... are i.i.d. with E[X_1] = mu and Var(X_1) = sigma^2 < infinity, then the event {S_n/n converges} has probability 0 or 1, where S_n = X_1 + ... + X_n.',
                    hint: 'Show that {S_n/n converges} is a tail event, then apply the 0-1 law.',
                    solution: 'The event A = {S_n/n converges} can be written using limsup and liminf of S_n/n, which involves limits as n -> infinity. For any fixed N, knowing X_1,...,X_N does not determine whether S_n/n converges, since S_n/n = (X_1+...+X_N)/n + (X_{N+1}+...+X_n)/n and the first term vanishes. Formally, A in sigma(X_{N+1}, X_{N+2},...) for every N: replacing X_1,...,X_N by any other values changes only finitely many partial sums by a bounded amount divided by n, which vanishes. Thus A in T = intersection_N sigma(X_{N+1},...). By the 0-1 law (applicable since the X_i are independent), P(A) in {0,1}. (In fact, by the strong law of large numbers, P(A) = 1 and S_n/n -> mu a.s.)'
                }
            ]
        }
    ]
});
