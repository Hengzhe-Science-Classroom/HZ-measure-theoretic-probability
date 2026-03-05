window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Abstract Lebesgue Integration',
    subtitle: 'Building the integral from simple functions to the full Lebesgue theory, and its fundamental properties',
    sections: [

    // ─── SECTION 1 ────────────────────────────────────────────────────────────
    {
      id: 'ch04-sec01',
      title: '1. Integration of Simple Functions',
      content: `
<div class="env-block intuition">
<strong>Where we are.</strong>
In Chapter 3 we developed measurable functions: the class of functions compatible with a given
\\(\\sigma\\)-algebra. We learned that every non-negative measurable function can be approximated
pointwise from below by simple functions. Now we exploit that approximation to build the
Lebesgue integral, starting with the simplest possible integrands: simple (or step) functions
that take finitely many values. The integral of a simple function is nothing more than a
weighted sum, where the "weights" are the measures of the level sets. This section lays the
foundation upon which the entire integration theory rests.
</div>

<h2>Integration of Simple Functions</h2>

<p><strong>Section roadmap.</strong>
We define simple functions formally, introduce the canonical (standard) representation,
define their integral, and prove that the definition is independent of representation.
We then establish linearity and monotonicity for simple-function integrals.</p>

<div class="definition">
  <strong>Definition (Simple Function).</strong><br>
  Let \\((\\Omega, \\mathcal{F}, \\mu)\\) be a measure space. A function
  \\(\\varphi : \\Omega \\to [0, \\infty)\\) is <em>simple</em> if it takes only finitely many values.
  Every such function can be written in <em>canonical form</em>
  \\[
    \\varphi = \\sum_{i=1}^{n} a_i \\, \\mathbf{1}_{A_i},
  \\]
  where \\(a_1, \\ldots, a_n\\) are the distinct non-negative values of \\(\\varphi\\),
  and \\(A_i = \\varphi^{-1}(\\{a_i\\})\\) are pairwise disjoint measurable sets with
  \\(\\bigcup_{i=1}^{n} A_i = \\Omega\\).
</div>

<p>
The canonical representation is unique: the values \\(a_i\\) are determined by the range of
\\(\\varphi\\), and the sets \\(A_i\\) are their preimages. However, one may also write \\(\\varphi\\) in a
non-canonical way, as a sum \\(\\varphi = \\sum_{j=1}^{m} b_j \\, \\mathbf{1}_{B_j}\\) with
\\(\\{B_j\\}\\) measurable but not necessarily disjoint. The integral must be invariant under
such rewriting.
</p>

<div class="definition">
  <strong>Definition (Integral of a Simple Function).</strong><br>
  For a non-negative simple function \\(\\varphi = \\sum_{i=1}^{n} a_i \\, \\mathbf{1}_{A_i}\\)
  in canonical form on \\((\\Omega, \\mathcal{F}, \\mu)\\), the <em>Lebesgue integral</em> of
  \\(\\varphi\\) is
  \\[
    \\int_{\\Omega} \\varphi \\, d\\mu = \\sum_{i=1}^{n} a_i \\, \\mu(A_i),
  \\]
  with the convention \\(0 \\cdot \\infty = 0\\).
</div>

<div class="env-block remark">
<strong>Remark.</strong>
The convention \\(0 \\cdot \\infty = 0\\) is essential: it ensures that a function equal to zero
on a set of infinite measure still integrates to zero. Without it, the integral of the zero
function over \\(\\mathbb{R}\\) would be undefined.
</div>

<div class="theorem">
  <strong>Proposition (Well-definedness and Linearity).</strong><br>
  Let \\(\\varphi, \\psi\\) be non-negative simple functions on \\((\\Omega, \\mathcal{F}, \\mu)\\),
  and let \\(\\alpha, \\beta \\geq 0\\). Then:
  <ol>
    <li>The integral \\(\\int \\varphi \\, d\\mu\\) is independent of the representation of \\(\\varphi\\).</li>
    <li>\\(\\int (\\alpha \\varphi + \\beta \\psi) \\, d\\mu = \\alpha \\int \\varphi \\, d\\mu + \\beta \\int \\psi \\, d\\mu\\).</li>
    <li>If \\(\\varphi \\leq \\psi\\) pointwise, then \\(\\int \\varphi \\, d\\mu \\leq \\int \\psi \\, d\\mu\\).</li>
  </ol>
</div>

<div class="proof">
  <strong>Proof sketch (well-definedness).</strong>
  Suppose \\(\\varphi = \\sum_{i} a_i \\mathbf{1}_{A_i} = \\sum_{j} b_j \\mathbf{1}_{B_j}\\).
  Consider the common refinement \\(C_{ij} = A_i \\cap B_j\\). On each \\(C_{ij}\\), both
  representations agree: \\(a_i = b_j\\) whenever \\(C_{ij} \\neq \\emptyset\\). By finite
  additivity of \\(\\mu\\),
  \\[
    \\sum_{i} a_i \\mu(A_i) = \\sum_{i} \\sum_{j} a_i \\mu(C_{ij})
    = \\sum_{j} \\sum_{i} b_j \\mu(C_{ij}) = \\sum_{j} b_j \\mu(B_j). \\quad \\square
  \\]
</div>

<div class="example">
  <strong>Example.</strong>
  Let \\(\\Omega = [0, 3]\\) with Lebesgue measure, and
  \\(\\varphi = 2 \\cdot \\mathbf{1}_{[0,1]} + 5 \\cdot \\mathbf{1}_{(1,2]} + 1 \\cdot \\mathbf{1}_{(2,3]}\\).
  Then
  \\[
    \\int_0^3 \\varphi \\, d\\lambda = 2 \\cdot \\lambda([0,1]) + 5 \\cdot \\lambda((1,2]) + 1 \\cdot \\lambda((2,3])
    = 2 \\cdot 1 + 5 \\cdot 1 + 1 \\cdot 1 = 8.
  \\]
  Geometrically, this is the total area of three horizontal rectangles stacked over
  the interval \\([0,3]\\).
</div>

<h3>The Key Idea: Horizontal Slicing</h3>

<p>
The Lebesgue integral partitions the <em>range</em> of the function (horizontal slicing),
whereas the Riemann integral partitions the <em>domain</em> (vertical slicing).
For a simple function, horizontal slicing amounts to grouping the domain into level
sets \\(A_i = \\{\\omega : \\varphi(\\omega) = a_i\\}\\) and summing
\\(a_i \\cdot \\mu(A_i)\\). This approach generalizes to arbitrary measurable functions and
arbitrary measure spaces, something the Riemann integral cannot do.
</p>

<div class="viz-placeholder" data-viz="ch04-viz01"></div>
<div class="viz-placeholder" data-viz="ch04-viz02"></div>
`,
      visualizations: [
        {
          id: 'ch04-viz01',
          title: 'Simple Function Integral: Horizontal Slicing',
          description: 'A simple function taking three values. Each horizontal level contributes value times measure (width). Drag the level values to see how the integral changes.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 50,
              originX: 60,
              originY: 340
            });

            let a1 = 2, a2 = 5, a3 = 1;
            const pt1 = viz.addDraggable('h1', 0.5, 2, viz.colors.blue, 7, (x, y) => { a1 = Math.max(0, Math.round(y * 2) / 2); });
            const pt2 = viz.addDraggable('h2', 1.5, 5, viz.colors.teal, 7, (x, y) => { a2 = Math.max(0, Math.round(y * 2) / 2); });
            const pt3 = viz.addDraggable('h3', 2.5, 1, viz.colors.orange, 7, (x, y) => { a3 = Math.max(0, Math.round(y * 2) / 2); });

            function draw() {
              pt1.y = a1; pt1.x = 0.5;
              pt2.y = a2; pt2.x = 1.5;
              pt3.y = a3; pt3.x = 2.5;

              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              const ctx = viz.ctx;

              // Draw rectangles for each level set
              // A1 = [0,1], value a1
              var s0 = viz.toScreen(0, a1);
              var s1 = viz.toScreen(1, 0);
              ctx.fillStyle = viz.colors.blue + '44';
              ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
              ctx.strokeStyle = viz.colors.blue;
              ctx.lineWidth = 2;
              ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);

              // A2 = (1,2], value a2
              s0 = viz.toScreen(1, a2);
              s1 = viz.toScreen(2, 0);
              ctx.fillStyle = viz.colors.teal + '44';
              ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
              ctx.strokeStyle = viz.colors.teal;
              ctx.lineWidth = 2;
              ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);

              // A3 = (2,3], value a3
              s0 = viz.toScreen(2, a3);
              s1 = viz.toScreen(3, 0);
              ctx.fillStyle = viz.colors.orange + '44';
              ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
              ctx.strokeStyle = viz.colors.orange;
              ctx.lineWidth = 2;
              ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);

              // Horizontal dashed lines at each level
              ctx.setLineDash([4, 4]);
              ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1;
              var ly = viz.toScreen(0, a1);
              ctx.beginPath(); ctx.moveTo(viz.toScreen(-0.3, a1)[0], ly[1]); ctx.lineTo(viz.toScreen(3.3, a1)[0], ly[1]); ctx.stroke();
              ctx.strokeStyle = viz.colors.teal;
              ly = viz.toScreen(0, a2);
              ctx.beginPath(); ctx.moveTo(viz.toScreen(-0.3, a2)[0], ly[1]); ctx.lineTo(viz.toScreen(3.3, a2)[0], ly[1]); ctx.stroke();
              ctx.strokeStyle = viz.colors.orange;
              ly = viz.toScreen(0, a3);
              ctx.beginPath(); ctx.moveTo(viz.toScreen(-0.3, a3)[0], ly[1]); ctx.lineTo(viz.toScreen(3.3, a3)[0], ly[1]); ctx.stroke();
              ctx.setLineDash([]);

              // Integral value
              var integral = a1 * 1 + a2 * 1 + a3 * 1;
              viz.screenText('Integral = ' + a1.toFixed(1) + ' x 1 + ' + a2.toFixed(1) + ' x 1 + ' + a3.toFixed(1) + ' x 1 = ' + integral.toFixed(1), viz.width / 2, 20, viz.colors.white, 14, 'center', 'top');

              // Labels
              viz.screenText('A1: [0,1]', viz.toScreen(0.5, 0)[0], viz.toScreen(0, -0.4)[1], viz.colors.blue, 11, 'center', 'top');
              viz.screenText('A2: (1,2]', viz.toScreen(1.5, 0)[0], viz.toScreen(0, -0.4)[1], viz.colors.teal, 11, 'center', 'top');
              viz.screenText('A3: (2,3]', viz.toScreen(2.5, 0)[0], viz.toScreen(0, -0.4)[1], viz.colors.orange, 11, 'center', 'top');

              viz.drawDraggables();
            }

            viz.animate(draw);
            return viz;
          }
        },
        {
          id: 'ch04-viz02',
          title: 'Indicator Function Integrals over Measurable Sets',
          description: 'The integral of an indicator function equals the measure of the set. Toggle different measurable sets to see how their indicators integrate.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 50,
              originX: 60,
              originY: 250
            });

            var setChoice = 0;
            VizEngine.createButton(controls, '1_[0,2]', () => { setChoice = 0; });
            VizEngine.createButton(controls, '1_[1,3] union [4,5]', () => { setChoice = 1; });
            VizEngine.createButton(controls, '1_Cantor-like', () => { setChoice = 2; });

            function draw() {
              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              var ctx = viz.ctx;
              var intervals, measure, label;

              if (setChoice === 0) {
                intervals = [[0, 2]];
                measure = 2;
                label = 'A = [0, 2], mu(A) = 2';
              } else if (setChoice === 1) {
                intervals = [[1, 3], [4, 5]];
                measure = 3;
                label = 'A = [1,3] union [4,5], mu(A) = 3';
              } else {
                intervals = [[0, 1/3], [2/3, 1], [2, 7/3], [8/3, 3]];
                measure = 0;
                for (var k = 0; k < intervals.length; k++) {
                  measure += intervals[k][1] - intervals[k][0];
                }
                label = 'Cantor-like set, mu(A) = ' + measure.toFixed(2);
              }

              // Draw indicator function
              for (var k = 0; k < intervals.length; k++) {
                var a = intervals[k][0], b = intervals[k][1];
                var s0 = viz.toScreen(a, 1);
                var s1 = viz.toScreen(b, 0);
                ctx.fillStyle = viz.colors.green + '44';
                ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                ctx.strokeStyle = viz.colors.green;
                ctx.lineWidth = 2;
                ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);

                // Top edge of indicator
                viz.drawSegment(a, 1, b, 1, viz.colors.green, 2.5);
              }

              // Draw y=1 reference
              ctx.setLineDash([3, 3]);
              ctx.strokeStyle = viz.colors.text;
              ctx.lineWidth = 0.5;
              var oneY = viz.toScreen(0, 1)[1];
              ctx.beginPath(); ctx.moveTo(0, oneY); ctx.lineTo(viz.width, oneY); ctx.stroke();
              ctx.setLineDash([]);

              viz.screenText(label, viz.width / 2, 18, viz.colors.white, 14, 'center', 'top');
              viz.screenText('integral 1_A d mu = mu(A) = ' + measure.toFixed(2), viz.width / 2, 40, viz.colors.green, 13, 'center', 'top');
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Let \\(\\varphi = 3 \\cdot \\mathbf{1}_{[0,2)} + 7 \\cdot \\mathbf{1}_{[2,5)} + 1 \\cdot \\mathbf{1}_{[5,8]}\\) on \\((\\mathbb{R}, \\mathcal{B}(\\mathbb{R}), \\lambda)\\). Compute \\(\\int \\varphi \\, d\\lambda\\).',
          hint: 'Apply the definition directly: sum each value times the Lebesgue measure of its level set.',
          solution: '\\(\\int \\varphi \\, d\\lambda = 3 \\cdot 2 + 7 \\cdot 3 + 1 \\cdot 3 = 6 + 21 + 3 = 30\\).'
        },
        {
          question: 'Prove that for any measurable set \\(A\\), \\(\\int \\mathbf{1}_A \\, d\\mu = \\mu(A)\\).',
          hint: 'Write \\(\\mathbf{1}_A\\) in canonical form: it takes value 1 on \\(A\\) and 0 on \\(A^c\\). Apply the definition and use the convention \\(0 \\cdot \\infty = 0\\).',
          solution: '\\(\\mathbf{1}_A = 1 \\cdot \\mathbf{1}_A + 0 \\cdot \\mathbf{1}_{A^c}\\). By definition, \\(\\int \\mathbf{1}_A \\, d\\mu = 1 \\cdot \\mu(A) + 0 \\cdot \\mu(A^c) = \\mu(A)\\), using \\(0 \\cdot \\mu(A^c) = 0\\) even if \\(\\mu(A^c) = \\infty\\).'
        },
        {
          question: 'Let \\(\\mu\\) be the counting measure on \\(\\Omega = \\{a, b, c\\}\\). Compute \\(\\int \\varphi \\, d\\mu\\) where \\(\\varphi(a) = 2, \\varphi(b) = 5, \\varphi(c) = 5\\).',
          hint: 'The counting measure assigns \\(\\mu(\\{x\\}) = 1\\) for every singleton. Find the canonical representation.',
          solution: 'Canonical form: \\(\\varphi = 2 \\cdot \\mathbf{1}_{\\{a\\}} + 5 \\cdot \\mathbf{1}_{\\{b, c\\}}\\). So \\(\\int \\varphi \\, d\\mu = 2 \\cdot 1 + 5 \\cdot 2 = 12\\). This equals \\(\\varphi(a) + \\varphi(b) + \\varphi(c) = 2 + 5 + 5 = 12\\), consistent with integration against counting measure being summation.'
        },
        {
          question: 'Show that the integral of a non-negative simple function is well-defined: if \\(\\varphi = \\sum_i a_i \\mathbf{1}_{A_i} = \\sum_j b_j \\mathbf{1}_{B_j}\\) are two representations (with disjoint decompositions), then \\(\\sum_i a_i \\mu(A_i) = \\sum_j b_j \\mu(B_j)\\).',
          hint: 'Form the common refinement \\(C_{ij} = A_i \\cap B_j\\). On each non-empty \\(C_{ij}\\), both representations agree. Use finite additivity of \\(\\mu\\).',
          solution: 'For each \\(i\\), \\(A_i = \\bigsqcup_j C_{ij}\\) so \\(\\mu(A_i) = \\sum_j \\mu(C_{ij})\\). Thus \\(\\sum_i a_i \\mu(A_i) = \\sum_{i,j} a_i \\mu(C_{ij})\\). On each non-empty \\(C_{ij}\\), \\(\\varphi\\) takes value \\(a_i = b_j\\). By the symmetric argument (splitting \\(B_j = \\bigsqcup_i C_{ij}\\)), \\(\\sum_j b_j \\mu(B_j) = \\sum_{i,j} b_j \\mu(C_{ij}) = \\sum_{i,j} a_i \\mu(C_{ij})\\).'
        }
      ]
    },

    // ─── SECTION 2 ────────────────────────────────────────────────────────────
    {
      id: 'ch04-sec02',
      title: '2. Integration of Non-negative Measurable Functions',
      content: `
<h2>Integration of Non-negative Measurable Functions</h2>

<p><strong>Section roadmap.</strong>
With the integral of simple functions in hand, we extend the definition to all non-negative
measurable functions by taking a supremum over approximating simple functions.
This is the critical step that elevates the Lebesgue integral from a finite sum to a
truly powerful analytical tool capable of handling functions with infinite discontinuities,
functions on abstract spaces, and limits under the integral sign.</p>

<div class="definition">
  <strong>Definition (Lebesgue Integral of a Non-negative Measurable Function).</strong><br>
  Let \\(f : \\Omega \\to [0, \\infty]\\) be measurable with respect to \\(\\mathcal{F}\\). The
  <em>Lebesgue integral</em> of \\(f\\) with respect to \\(\\mu\\) is
  \\[
    \\int_{\\Omega} f \\, d\\mu = \\sup\\!\\left\\{ \\int_{\\Omega} \\varphi \\, d\\mu : 0 \\leq \\varphi \\leq f, \\; \\varphi \\text{ simple} \\right\\}.
  \\]
  The value lies in \\([0, \\infty]\\).
</div>

<div class="env-block intuition">
<strong>Intuition.</strong>
We approximate \\(f\\) from below by simple functions, compute their (easy) integrals,
and take the supremum. Think of it as filling in the area under the graph of \\(f\\) with
ever-finer horizontal slabs. The Monotone Convergence Theorem (Chapter 5) will show
that this supremum is achieved as a limit along any increasing sequence of simple
functions converging to \\(f\\).
</div>

<div class="theorem">
  <strong>Theorem (Standard Approximation).</strong><br>
  For any measurable \\(f : \\Omega \\to [0, \\infty]\\), there exists a sequence
  \\((\\varphi_n)_{n \\geq 1}\\) of non-negative simple functions such that:
  <ol>
    <li>\\(0 \\leq \\varphi_1 \\leq \\varphi_2 \\leq \\cdots \\leq f\\),</li>
    <li>\\(\\varphi_n(\\omega) \\to f(\\omega)\\) for every \\(\\omega \\in \\Omega\\),</li>
    <li>if \\(f\\) is bounded, the convergence is uniform.</li>
  </ol>
</div>

<div class="proof">
  <strong>Proof.</strong>
  For each \\(n \\geq 1\\), define
  \\[
    \\varphi_n(\\omega) = \\begin{cases}
      \\frac{k}{2^n} & \\text{if } \\frac{k}{2^n} \\leq f(\\omega) < \\frac{k+1}{2^n}, \\quad k = 0, 1, \\ldots, n \\cdot 2^n - 1, \\\\
      n & \\text{if } f(\\omega) \\geq n.
    \\end{cases}
  \\]
  Then \\(\\varphi_n\\) is simple and measurable, the sequence is non-decreasing (each
  \\(\\varphi_{n+1}\\) uses a finer partition of \\([0, n+1)\\)), and
  \\(0 \\leq f(\\omega) - \\varphi_n(\\omega) \\leq \\frac{1}{2^n}\\) whenever \\(f(\\omega) \\leq n\\).
  If \\(f(\\omega) = \\infty\\), then \\(\\varphi_n(\\omega) = n \\to \\infty\\). Hence
  \\(\\varphi_n \\uparrow f\\) pointwise.
  \\(\\square\\)
</div>

<div class="example">
  <strong>Example: Standard Approximation of \\(f(x) = x^2\\) on \\([0, 2]\\).</strong><br>
  With \\(n = 2\\), we partition \\([0, 2)\\) into intervals of length \\(\\frac{1}{4}\\). The
  simple approximation \\(\\varphi_2\\) takes value \\(\\frac{k}{4}\\) on the set where
  \\(\\frac{k}{4} \\leq x^2 < \\frac{k+1}{4}\\). As \\(n \\to \\infty\\), the "staircase" of
  horizontal slabs converges to the parabola \\(x^2\\) from below.
</div>

<h3>Integration over Subsets</h3>

<p>
For any measurable set \\(E \\in \\mathcal{F}\\), we define
\\[
  \\int_E f \\, d\\mu = \\int_{\\Omega} f \\cdot \\mathbf{1}_E \\, d\\mu.
\\]
Since \\(f \\cdot \\mathbf{1}_E\\) is measurable (product of measurable functions), this is well-defined.
The set function \\(E \\mapsto \\int_E f \\, d\\mu\\) is itself a measure on \\((\\Omega, \\mathcal{F})\\),
a fact we will use heavily when studying the Radon-Nikodym theorem.
</p>

<div class="env-block warning">
<strong>Warning.</strong>
At this stage the integral is defined only for <em>non-negative</em> measurable functions.
We always get a value in \\([0, \\infty]\\), which may be \\(+\\infty\\). To integrate functions
that take both positive and negative values, we need the decomposition introduced in
Section 3.
</div>

<div class="viz-placeholder" data-viz="ch04-viz03"></div>
`,
      visualizations: [
        {
          id: 'ch04-viz03',
          title: 'Standard Approximation: Simple Functions Converging to f',
          description: 'Watch how the standard approximation sequence of simple functions converges to a target function from below as the resolution n increases.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 55,
              originX: 60,
              originY: 310
            });

            var n = 1;
            var funcChoice = 0;

            VizEngine.createSlider(controls, 'n (resolution)', 1, 8, 1, 1, function(v) { n = Math.round(v); });
            VizEngine.createButton(controls, 'f = x^2', function() { funcChoice = 0; });
            VizEngine.createButton(controls, 'f = sqrt(x)', function() { funcChoice = 1; });
            VizEngine.createButton(controls, 'f = sin(pi*x)', function() { funcChoice = 2; });

            function getFunc() {
              if (funcChoice === 0) return function(x) { return x * x; };
              if (funcChoice === 1) return function(x) { return Math.sqrt(Math.max(0, x)); };
              return function(x) { return Math.max(0, Math.sin(Math.PI * x)); };
            }

            function draw() {
              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              var f = getFunc();
              var xMin = 0, xMax = 2;
              var ctx = viz.ctx;
              var dn = Math.pow(2, n);

              // Draw the simple function approximation as horizontal bars
              var approxIntegral = 0;
              for (var k = 0; k < n * dn; k++) {
                var level = k / dn;
                var nextLevel = (k + 1) / dn;

                // Find the subset of [xMin, xMax] where level <= f(x) < nextLevel
                var step = (xMax - xMin) / 500;
                var segStart = -1;
                for (var xi = xMin; xi <= xMax; xi += step) {
                  var fv = f(xi);
                  if (fv >= level && fv < nextLevel) {
                    if (segStart < 0) segStart = xi;
                  } else {
                    if (segStart >= 0) {
                      // Draw rectangle
                      var s0 = viz.toScreen(segStart, level);
                      var s1 = viz.toScreen(xi, 0);
                      ctx.fillStyle = viz.colors.blue + '33';
                      ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                      ctx.strokeStyle = viz.colors.blue;
                      ctx.lineWidth = 0.5;
                      ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                      approxIntegral += level * (xi - segStart);
                      segStart = -1;
                    }
                  }
                }
                if (segStart >= 0) {
                  var s0 = viz.toScreen(segStart, level);
                  var s1 = viz.toScreen(xMax, 0);
                  ctx.fillStyle = viz.colors.blue + '33';
                  ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                  ctx.strokeStyle = viz.colors.blue;
                  ctx.lineWidth = 0.5;
                  ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                  approxIntegral += level * (xMax - segStart);
                }
              }

              // Capping region f(x) >= n
              for (var xi = xMin; xi <= xMax; xi += step) {
                var fv = f(xi);
                if (fv >= n) {
                  var s0 = viz.toScreen(xi, n);
                  var s1 = viz.toScreen(xi + step, 0);
                  ctx.fillStyle = viz.colors.purple + '22';
                  ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                  approxIntegral += n * step;
                }
              }

              // Draw the actual function on top
              viz.drawFunction(f, xMin, xMax, viz.colors.teal, 2.5);

              viz.screenText('n = ' + n + ', partition size = 1/' + dn, viz.width / 2, 18, viz.colors.white, 14, 'center', 'top');
              viz.screenText('Approx integral = ' + approxIntegral.toFixed(3), viz.width / 2, 38, viz.colors.blue, 13, 'center', 'top');
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Using the definition, compute \\(\\int_0^1 c \\, d\\lambda\\) for a constant \\(c \\geq 0\\) directly from the supremum definition.',
          hint: 'The constant function \\(c\\) is itself a simple function. What is the supremum of the integrals of all simple functions below \\(c\\)?',
          solution: 'The function \\(f = c\\) is already simple: \\(f = c \\cdot \\mathbf{1}_{[0,1]}\\). So \\(\\int_0^1 c \\, d\\lambda = c \\cdot \\lambda([0,1]) = c\\). Since \\(f\\) itself is in the set over which the supremum is taken, the sup is achieved at \\(f\\).'
        },
        {
          question: 'Let \\(f(x) = \\infty \\cdot \\mathbf{1}_{\\{0\\}}\\) on \\(([0,1], \\mathcal{B}([0,1]), \\lambda)\\). Compute \\(\\int_0^1 f \\, d\\lambda\\).',
          hint: 'For any simple function \\(\\varphi \\leq f\\), what values can \\(\\varphi\\) take on \\(\\{0\\}\\) and on \\((0,1]\\)?',
          solution: 'On \\((0,1]\\), \\(f = 0\\), so any simple \\(\\varphi \\leq f\\) must satisfy \\(\\varphi = 0\\) on \\((0,1]\\). On \\(\\{0\\}\\), \\(\\varphi\\) can be any finite value \\(M\\), so \\(\\int \\varphi \\, d\\lambda = M \\cdot \\lambda(\\{0\\}) + 0 \\cdot \\lambda((0,1]) = M \\cdot 0 = 0\\). The sup over all \\(M\\) is 0. Alternatively: \\(f = 0\\) a.e., so the integral is 0.'
        },
        {
          question: 'Let \\(f = \\mathbf{1}_{\\mathbb{Q} \\cap [0,1]}\\) (the indicator of the rationals in \\([0,1]\\)). Compute \\(\\int_0^1 f \\, d\\lambda\\).',
          hint: 'What is \\(\\lambda(\\mathbb{Q} \\cap [0,1])\\)? This function equals \\(\\mathbf{1}_A\\) for a specific measurable set \\(A\\).',
          solution: '\\(f = \\mathbf{1}_A\\) where \\(A = \\mathbb{Q} \\cap [0,1]\\). Since \\(A\\) is countable, \\(\\lambda(A) = 0\\). By the result from Section 1, \\(\\int_0^1 f \\, d\\lambda = \\mu(A) = 0\\). This function is nowhere Riemann integrable, yet Lebesgue integrable with integral 0.'
        }
      ]
    },

    // ─── SECTION 3 ────────────────────────────────────────────────────────────
    {
      id: 'ch04-sec03',
      title: '3. The General Lebesgue Integral and Integrability',
      content: `
<h2>The General Lebesgue Integral and Integrability</h2>

<p><strong>Section roadmap.</strong>
We now extend the integral to functions taking both positive and negative values (and even
complex values). The idea is classical: decompose \\(f\\) into its positive and negative parts,
integrate each separately, and subtract. The catch is that \\(\\infty - \\infty\\) is undefined, so
we must require at least one of the two integrals to be finite. When both are finite,
\\(f\\) is called <em>integrable</em> (or <em>summable</em>).</p>

<div class="definition">
  <strong>Definition (Positive and Negative Parts).</strong><br>
  For a measurable function \\(f : \\Omega \\to \\overline{\\mathbb{R}}\\), define
  \\[
    f^+ = \\max(f, 0), \\qquad f^- = \\max(-f, 0).
  \\]
  Both \\(f^+\\) and \\(f^-\\) are non-negative measurable functions, and
  \\[
    f = f^+ - f^-, \\qquad |f| = f^+ + f^-.
  \\]
</div>

<div class="env-block remark">
<strong>Remark.</strong>
Note that \\(f^-\\) is <em>not</em> the negative part of \\(f\\) in the colloquial sense.
It is \\(\\max(-f, 0)\\), so it is always non-negative. The name "negative part" is a misnomer
inherited from tradition. Think of \\(f^-\\) as measuring the magnitude of the part of \\(f\\)
that lies below zero.
</div>

<div class="definition">
  <strong>Definition (General Lebesgue Integral).</strong><br>
  Let \\(f : \\Omega \\to \\overline{\\mathbb{R}}\\) be measurable. If at least one of
  \\(\\int f^+ \\, d\\mu\\) and \\(\\int f^- \\, d\\mu\\) is finite, define
  \\[
    \\int_{\\Omega} f \\, d\\mu = \\int_{\\Omega} f^+ \\, d\\mu - \\int_{\\Omega} f^- \\, d\\mu.
  \\]
  The function \\(f\\) is called <em>\\(\\mu\\)-integrable</em> (or in \\(L^1(\\mu)\\)) if
  \\[
    \\int_{\\Omega} |f| \\, d\\mu = \\int_{\\Omega} f^+ \\, d\\mu + \\int_{\\Omega} f^- \\, d\\mu < \\infty.
  \\]
</div>

<div class="theorem">
  <strong>Proposition (Characterization of Integrability).</strong><br>
  A measurable function \\(f\\) is integrable if and only if \\(\\int |f| \\, d\\mu < \\infty\\).
  Equivalently, \\(f \\in L^1(\\mu)\\) iff both \\(\\int f^+ \\, d\\mu < \\infty\\) and
  \\(\\int f^- \\, d\\mu < \\infty\\).
</div>

<div class="example">
  <strong>Example.</strong>
  Let \\(f(x) = \\sin(x)\\) on \\(([0, 2\\pi], \\mathcal{B}, \\lambda)\\). Then
  \\(f^+(x) = \\max(\\sin x, 0)\\) and \\(f^-(x) = \\max(-\\sin x, 0)\\). Both integrals
  are finite:
  \\[
    \\int_0^{2\\pi} f^+ \\, d\\lambda = \\int_0^{\\pi} \\sin x \\, dx = 2, \\qquad
    \\int_0^{2\\pi} f^- \\, d\\lambda = \\int_{\\pi}^{2\\pi} (-\\sin x) \\, dx = 2.
  \\]
  So \\(\\int_0^{2\\pi} \\sin x \\, d\\lambda = 2 - 2 = 0\\), and
  \\(\\int_0^{2\\pi} |\\sin x| \\, d\\lambda = 2 + 2 = 4\\). The function is integrable.
</div>

<h3>The Space \\(L^1(\\mu)\\)</h3>

<p>
The set of all integrable functions forms a vector space (up to \\(\\mu\\)-a.e. equivalence):
if \\(f, g \\in L^1(\\mu)\\) and \\(\\alpha, \\beta \\in \\mathbb{R}\\), then
\\(\\alpha f + \\beta g \\in L^1(\\mu)\\). The integral is a linear functional on \\(L^1(\\mu)\\).
The space \\(L^1(\\mu)\\) becomes a Banach space under the norm
\\(\\|f\\|_1 = \\int |f| \\, d\\mu\\), after identifying functions that agree
\\(\\mu\\)-almost everywhere.
</p>

<div class="env-block warning">
<strong>Warning: Almost-everywhere equivalence.</strong>
Technically, \\(L^1(\\mu)\\) consists of equivalence classes of functions, not individual
functions. Two functions \\(f\\) and \\(g\\) belong to the same class if
\\(f = g\\) \\(\\mu\\)-a.e. This is necessary because \\(\\|f\\|_1 = 0\\) implies
\\(f = 0\\) \\(\\mu\\)-a.e., not pointwise.
</div>

<div class="definition">
  <strong>Definition (Integration over Subsets, Signed Version).</strong><br>
  For \\(f \\in L^1(\\mu)\\) and \\(E \\in \\mathcal{F}\\),
  \\[
    \\int_E f \\, d\\mu = \\int_{\\Omega} f \\cdot \\mathbf{1}_E \\, d\\mu.
  \\]
  Since \\(|f \\cdot \\mathbf{1}_E| \\leq |f|\\), this is well-defined and finite.
</div>

<div class="viz-placeholder" data-viz="ch04-viz04"></div>
`,
      visualizations: [
        {
          id: 'ch04-viz04',
          title: 'Decomposition: f = f+ minus f-',
          description: 'See how a function is split into its positive and negative parts. The signed integral is the area of f+ minus the area of f-.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 40,
              originX: 80,
              originY: 200
            });

            var showParts = true;
            VizEngine.createButton(controls, 'Toggle f+ / f-', function() { showParts = !showParts; });

            function f(x) { return Math.sin(x) * (1 + 0.3 * x); }
            function fPlus(x) { return Math.max(f(x), 0); }
            function fMinus(x) { return Math.max(-f(x), 0); }

            function draw() {
              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              var xMin = -1, xMax = 8;

              if (showParts) {
                // Shade f+ region
                viz.shadeBetween(fPlus, function() { return 0; }, xMin, xMax, viz.colors.green + '33');
                // Shade f- region (below axis)
                viz.shadeBetween(function() { return 0; }, function(x) { return -fMinus(x); }, xMin, xMax, viz.colors.red + '33');

                viz.drawFunction(fPlus, xMin, xMax, viz.colors.green, 2);
                viz.drawFunction(function(x) { return -fMinus(x); }, xMin, xMax, viz.colors.red, 2);

                viz.screenText('f+ (green)', 14, 18, viz.colors.green, 13, 'left', 'top');
                viz.screenText('f- (red, shown below axis)', 14, 36, viz.colors.red, 13, 'left', 'top');
              }

              // Always draw f on top
              viz.drawFunction(f, xMin, xMax, viz.colors.blue, 2.5);

              // Compute numerical integrals
              var intPlus = 0, intMinus = 0;
              var steps = 500;
              var dx = (xMax - xMin) / steps;
              for (var i = 0; i < steps; i++) {
                var x = xMin + (i + 0.5) * dx;
                intPlus += fPlus(x) * dx;
                intMinus += fMinus(x) * dx;
              }
              var intF = intPlus - intMinus;

              viz.screenText('f(x) = sin(x)(1 + 0.3x)', viz.width - 14, 18, viz.colors.blue, 12, 'right', 'top');
              viz.screenText('integral f+ = ' + intPlus.toFixed(2) + ', integral f- = ' + intMinus.toFixed(2), viz.width / 2, viz.height - 30, viz.colors.white, 12, 'center', 'bottom');
              viz.screenText('integral f = ' + intPlus.toFixed(2) + ' - ' + intMinus.toFixed(2) + ' = ' + intF.toFixed(2), viz.width / 2, viz.height - 10, viz.colors.teal, 13, 'center', 'bottom');
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Let \\(f(x) = x\\) on \\([-1, 2]\\) with Lebesgue measure. Find \\(f^+\\), \\(f^-\\), and compute \\(\\int_{-1}^{2} f \\, d\\lambda\\) and \\(\\int_{-1}^{2} |f| \\, d\\lambda\\).',
          hint: 'On \\([-1, 0)\\), \\(f < 0\\), so \\(f^+ = 0\\) and \\(f^- = -x\\). On \\([0, 2]\\), \\(f \\geq 0\\), so \\(f^+ = x\\) and \\(f^- = 0\\).',
          solution: '\\(f^+(x) = x \\cdot \\mathbf{1}_{[0,2]}(x)\\) and \\(f^-(x) = (-x) \\cdot \\mathbf{1}_{[-1,0)}(x)\\). Then \\(\\int f^+ = \\int_0^2 x \\, dx = 2\\) and \\(\\int f^- = \\int_{-1}^{0} (-x) \\, dx = \\frac{1}{2}\\). So \\(\\int f = 2 - \\frac{1}{2} = \\frac{3}{2}\\) and \\(\\int |f| = 2 + \\frac{1}{2} = \\frac{5}{2}\\).'
        },
        {
          question: 'Show that \\(f\\) is integrable if and only if both \\(f^+\\) and \\(f^-\\) have finite integrals.',
          hint: 'Use the identity \\(|f| = f^+ + f^-\\) and the fact that non-negative measurable functions have well-defined (possibly infinite) integrals.',
          solution: '\\(\\int |f| = \\int f^+ + \\int f^-\\) (by linearity for non-negative functions). So \\(\\int |f| < \\infty\\) iff both \\(\\int f^+ < \\infty\\) and \\(\\int f^- < \\infty\\), since both terms are non-negative. This is precisely the definition of \\(f \\in L^1(\\mu)\\).'
        },
        {
          question: 'Let \\(f(x) = 1/x\\) on \\((0, 1]\\). Show that \\(f \\notin L^1(\\lambda)\\), even though \\(f\\) is non-negative and measurable.',
          hint: 'Compute \\(\\int_0^1 \\frac{1}{x} \\, dx\\) and show it diverges.',
          solution: 'Since \\(f \\geq 0\\), integrability requires \\(\\int_0^1 f \\, d\\lambda < \\infty\\). For \\(\\varepsilon > 0\\), \\(\\int_{\\varepsilon}^1 \\frac{1}{x} \\, dx = \\ln(1) - \\ln(\\varepsilon) = -\\ln(\\varepsilon) \\to \\infty\\) as \\(\\varepsilon \\to 0^+\\). By the monotone convergence theorem (or directly from the supremum definition), \\(\\int_0^1 \\frac{1}{x} \\, d\\lambda = \\infty\\). Hence \\(f \\notin L^1(\\lambda)\\).'
        },
        {
          question: 'Prove that if \\(f \\in L^1(\\mu)\\), then the set \\(\\{\\omega : f(\\omega) \\neq 0\\}\\) is \\(\\sigma\\)-finite with respect to \\(\\mu\\).',
          hint: 'Write \\(\\{f \\neq 0\\} = \\bigcup_{n=1}^{\\infty} \\{|f| \\geq 1/n\\}\\). Show each of these sets has finite measure using the Chebyshev/Markov inequality.',
          solution: 'Let \\(A_n = \\{|f| \\geq 1/n\\}\\). By Markov inequality, \\(\\mu(A_n) \\leq n \\int |f| \\, d\\mu < \\infty\\). Since \\(\\{f \\neq 0\\} = \\bigcup_{n=1}^{\\infty} A_n\\) and each \\(A_n\\) has finite measure, the set \\(\\{f \\neq 0\\}\\) is \\(\\sigma\\)-finite.'
        }
      ]
    },

    // ─── SECTION 4 ────────────────────────────────────────────────────────────
    {
      id: 'ch04-sec04',
      title: '4. Comparison with the Riemann Integral',
      content: `
<h2>Comparison with the Riemann Integral</h2>

<p><strong>Section roadmap.</strong>
A natural question arises: when a function is Riemann integrable, does the Lebesgue integral
agree? The answer is yes. Moreover, the Lebesgue integral strictly extends the Riemann
integral, handling functions and sets that Riemann cannot touch. We make this precise
with the Lebesgue criterion for Riemann integrability and illustrate the fundamental
difference in approach: vertical (domain) slicing versus horizontal (range) slicing.</p>

<h3>The Riemann Integral via Partitions</h3>

<p>
Recall that for a bounded function \\(f : [a, b] \\to \\mathbb{R}\\), the Riemann integral is
defined via partitions \\(P = \\{a = x_0 < x_1 < \\cdots < x_n = b\\}\\) of the domain. The
upper and lower Darboux sums are
\\[
  U(f, P) = \\sum_{i=1}^{n} \\left(\\sup_{x \\in [x_{i-1}, x_i]} f(x)\\right)(x_i - x_{i-1}),
  \\quad
  L(f, P) = \\sum_{i=1}^{n} \\left(\\inf_{x \\in [x_{i-1}, x_i]} f(x)\\right)(x_i - x_{i-1}).
\\]
The function is Riemann integrable if \\(\\inf_P U(f, P) = \\sup_P L(f, P)\\).
</p>

<div class="env-block intuition">
<strong>The Key Difference.</strong>
Riemann partitions the <em>domain</em> \\([a,b]\\) into small subintervals (vertical slicing).
Lebesgue partitions the <em>range</em> of the function into small strips (horizontal slicing),
grouping together all points in the domain where the function value falls in the same strip.
The horizontal approach is more flexible: it can handle wildly discontinuous functions
because it does not require the function to be "well-behaved" on any interval.
</div>

<div class="theorem">
  <strong>Theorem (Lebesgue Criterion for Riemann Integrability).</strong><br>
  A bounded function \\(f : [a, b] \\to \\mathbb{R}\\) is Riemann integrable if and only if the
  set of discontinuities of \\(f\\) has Lebesgue measure zero:
  \\[
    f \\in \\mathcal{R}[a,b] \\iff \\lambda\\bigl(\\{x \\in [a,b] : f \\text{ is discontinuous at } x\\}\\bigr) = 0.
  \\]
</div>

<div class="theorem">
  <strong>Theorem (Agreement of Integrals).</strong><br>
  If \\(f : [a,b] \\to \\mathbb{R}\\) is Riemann integrable, then \\(f\\) is Lebesgue integrable and
  \\[
    \\int_a^b f(x) \\, dx = \\int_{[a,b]} f \\, d\\lambda.
  \\]
  That is, the Riemann and Lebesgue integrals agree whenever the Riemann integral exists.
</div>

<div class="proof">
  <strong>Proof sketch.</strong>
  For any partition \\(P\\), the lower Darboux sum \\(L(f, P)\\) equals the integral of a
  simple function \\(\\varphi_P \\leq f\\), and similarly the upper sum \\(U(f, P)\\)
  equals the integral of \\(\\psi_P \\geq f\\). By taking partitions with mesh
  tending to 0, both converge to the Riemann integral. Since
  \\(\\int \\varphi_P \\leq \\int f \\, d\\lambda \\leq \\int \\psi_P\\), the Lebesgue integral
  is squeezed to the same value. \\(\\square\\)
</div>

<h3>Functions Lebesgue-Integrable but Not Riemann-Integrable</h3>

<div class="example">
  <strong>Example (Dirichlet Function).</strong>
  \\(f = \\mathbf{1}_{\\mathbb{Q} \\cap [0,1]}\\) is discontinuous everywhere on \\([0,1]\\), so not
  Riemann integrable. But it is Lebesgue integrable:
  \\(\\int_0^1 f \\, d\\lambda = \\lambda(\\mathbb{Q} \\cap [0,1]) = 0\\).
</div>

<div class="example">
  <strong>Example (Unbounded Functions).</strong>
  \\(f(x) = x^{-1/2}\\) on \\((0, 1]\\) is not bounded, so the Riemann integral does not
  apply directly (one must use an improper integral). The Lebesgue integral handles it
  naturally:
  \\(\\int_0^1 x^{-1/2} \\, d\\lambda = 2\\).
</div>

<h3>Summary Comparison</h3>

<table style="width:100%;border-collapse:collapse;margin:1rem 0;">
  <thead>
    <tr style="background:#1a1a40;">
      <th style="padding:8px;border:1px solid #30363d;color:#58a6ff;">Feature</th>
      <th style="padding:8px;border:1px solid #30363d;color:#3fb9a0;">Riemann</th>
      <th style="padding:8px;border:1px solid #30363d;color:#f0883e;">Lebesgue</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Slicing direction</td>
      <td style="padding:8px;border:1px solid #30363d;">Vertical (domain)</td>
      <td style="padding:8px;border:1px solid #30363d;">Horizontal (range)</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Requires bounded?</td>
      <td style="padding:8px;border:1px solid #30363d;">Yes (proper)</td>
      <td style="padding:8px;border:1px solid #30363d;">No</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Handles \\(\\mathbf{1}_\\mathbb{Q}\\)?</td>
      <td style="padding:8px;border:1px solid #30363d;">No</td>
      <td style="padding:8px;border:1px solid #30363d;">Yes</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Abstract measure spaces?</td>
      <td style="padding:8px;border:1px solid #30363d;">No</td>
      <td style="padding:8px;border:1px solid #30363d;">Yes</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Limit theorems (MCT, DCT)?</td>
      <td style="padding:8px;border:1px solid #30363d;">Limited</td>
      <td style="padding:8px;border:1px solid #30363d;">Full power</td>
    </tr>
  </tbody>
</table>

<div class="viz-placeholder" data-viz="ch04-viz05"></div>
<div class="viz-placeholder" data-viz="ch04-viz06"></div>
`,
      visualizations: [
        {
          id: 'ch04-viz05',
          title: 'Riemann vs Lebesgue: Vertical vs Horizontal Slicing',
          description: 'Compare how the Riemann integral slices the domain into vertical strips while the Lebesgue integral groups level sets horizontally. Use the slider to refine the partition.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 55,
              originX: 70,
              originY: 310
            });

            var mode = 'riemann';
            var nParts = 4;

            VizEngine.createSlider(controls, 'Partitions', 2, 20, 4, 1, function(v) { nParts = Math.round(v); });
            VizEngine.createButton(controls, 'Riemann (vertical)', function() { mode = 'riemann'; });
            VizEngine.createButton(controls, 'Lebesgue (horizontal)', function() { mode = 'lebesgue'; });

            function f(x) { return 0.3 * x * x + 0.2; }

            function draw() {
              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              var xMin = 0, xMax = 3;
              var ctx = viz.ctx;

              if (mode === 'riemann') {
                // Vertical slicing
                var dx = (xMax - xMin) / nParts;
                var totalArea = 0;
                for (var i = 0; i < nParts; i++) {
                  var xL = xMin + i * dx;
                  var xR = xL + dx;
                  var h = f((xL + xR) / 2); // midpoint
                  totalArea += h * dx;
                  var s0 = viz.toScreen(xL, h);
                  var s1 = viz.toScreen(xR, 0);
                  ctx.fillStyle = viz.colors.blue + '33';
                  ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                  ctx.strokeStyle = viz.colors.blue;
                  ctx.lineWidth = 1;
                  ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                }

                viz.drawFunction(f, xMin, xMax, viz.colors.teal, 2.5);
                viz.screenText('RIEMANN: ' + nParts + ' vertical strips, area = ' + totalArea.toFixed(3), viz.width / 2, 18, viz.colors.blue, 14, 'center', 'top');

              } else {
                // Horizontal slicing (Lebesgue)
                var fMin = f(xMin);
                var fMax = f(xMax);
                var dy = (fMax - fMin) / nParts;
                var totalArea = 0;

                for (var j = 0; j < nParts; j++) {
                  var yLow = fMin + j * dy;
                  var yHigh = yLow + dy;

                  // Find x-range where yLow <= f(x) < yHigh
                  // f(x) = 0.3x^2 + 0.2, so x = sqrt((y - 0.2)/0.3) for y >= 0.2
                  var x1 = Math.sqrt(Math.max(0, (yLow - 0.2) / 0.3));
                  var x2 = Math.sqrt(Math.max(0, (yHigh - 0.2) / 0.3));
                  x1 = Math.max(x1, xMin);
                  x2 = Math.min(x2, xMax);

                  if (x2 > x1) {
                    var setMeasure = x2 - x1;
                    totalArea += yLow * setMeasure;

                    // Draw horizontal strip
                    var s0 = viz.toScreen(x1, yHigh);
                    var s1 = viz.toScreen(x2, yLow);
                    var hues = [viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink, viz.colors.yellow, viz.colors.red, viz.colors.teal, viz.colors.blue];
                    var color = hues[j % hues.length];
                    ctx.fillStyle = color + '33';
                    ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 1;
                    ctx.strokeRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);

                    // Horizontal dashed line at yLow
                    ctx.setLineDash([3, 3]);
                    ctx.strokeStyle = color + '88';
                    ctx.lineWidth = 0.5;
                    var sy = viz.toScreen(0, yLow)[1];
                    ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                    ctx.setLineDash([]);
                  }
                }

                viz.drawFunction(f, xMin, xMax, viz.colors.teal, 2.5);
                viz.screenText('LEBESGUE: ' + nParts + ' horizontal strips, area = ' + totalArea.toFixed(3), viz.width / 2, 18, viz.colors.orange, 14, 'center', 'top');
              }
            }

            viz.animate(draw);
            return viz;
          }
        },
        {
          id: 'ch04-viz06',
          title: 'Lebesgue vs Riemann: The Dirichlet Function',
          description: 'The Dirichlet function (1 on rationals, 0 on irrationals) defeats the Riemann integral but is Lebesgue integrable with value 0.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 80,
              originX: 60,
              originY: 200
            });

            var showRational = true;
            var density = 30;
            VizEngine.createSlider(controls, 'Density', 5, 80, 30, 1, function(v) { density = Math.round(v); });
            VizEngine.createButton(controls, 'Toggle rational points', function() { showRational = !showRational; });

            function draw() {
              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              var ctx = viz.ctx;

              // Draw the interval [0, 1]
              viz.drawClosedInterval(0, 1, 0, viz.colors.text, 2);

              // Show rational points at y=1 and irrational-like points at y=0
              if (showRational) {
                // Plot p/q for small q
                var plotted = {};
                for (var q = 1; q <= density; q++) {
                  for (var p = 0; p <= q; p++) {
                    var val = p / q;
                    var key = val.toFixed(8);
                    if (!plotted[key] && val >= 0 && val <= 1) {
                      plotted[key] = true;
                      viz.drawPoint(val, 1, viz.colors.blue, null, 2);
                    }
                  }
                }
              }

              // Irrational "points" (of course we can only show approximations)
              var irrationals = [
                Math.sqrt(2) - 1, Math.PI - 3, Math.E - 2,
                (Math.sqrt(5) - 1) / 2, Math.sqrt(3) - 1,
                1 / Math.PI, 1 / Math.E, Math.sqrt(2) / 2,
                0.1 * Math.sqrt(7), 0.123456789
              ];
              for (var i = 0; i < irrationals.length; i++) {
                if (irrationals[i] > 0 && irrationals[i] < 1) {
                  viz.drawPoint(irrationals[i], 0, viz.colors.orange, null, 3);
                }
              }

              // Labels
              viz.screenText('y = 1 (rationals, dense but measure 0)', viz.width / 2, 20, viz.colors.blue, 12, 'center', 'top');
              viz.screenText('y = 0 (irrationals, measure 1)', viz.width / 2, 40, viz.colors.orange, 12, 'center', 'top');

              // Riemann info
              viz.screenText('Riemann: U(f,P) = 1, L(f,P) = 0 for every P', 14, viz.height - 50, viz.colors.red, 12, 'left', 'bottom');
              viz.screenText('NOT Riemann integrable (discontinuous everywhere)', 14, viz.height - 34, viz.colors.red, 11, 'left', 'bottom');
              viz.screenText('Lebesgue: integral = 1 * mu(Q) + 0 * mu(Q^c) = 0', 14, viz.height - 14, viz.colors.green, 12, 'left', 'bottom');
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Let \\(f(x) = x^{-1/2}\\) on \\((0, 1]\\). Show that \\(f\\) is Lebesgue integrable and compute \\(\\int_0^1 f \\, d\\lambda\\).',
          hint: 'Use the truncations \\(f_n = \\min(f, n)\\) and compute each integral. What limit do you get?',
          solution: 'The truncations \\(f_n(x) = \\min(x^{-1/2}, n)\\) are bounded measurable and \\(f_n \\uparrow f\\). By MCT, \\(\\int_0^1 f \\, d\\lambda = \\lim_n \\int_0^1 f_n \\, d\\lambda\\). For \\(x \\geq 1/n^2\\), \\(f_n = f\\), and for \\(x < 1/n^2\\), \\(f_n = n\\). So \\(\\int_0^1 f_n = \\int_{1/n^2}^1 x^{-1/2} dx + n \\cdot (1/n^2) = [2\\sqrt{x}]_{1/n^2}^1 + 1/n = 2 - 2/n + 1/n \\to 2\\). Hence \\(\\int_0^1 x^{-1/2} \\, d\\lambda = 2\\).'
        },
        {
          question: 'Give an example of a function that is improperly Riemann integrable but not Lebesgue integrable.',
          hint: 'Consider \\(f(x) = \\sin(x)/x\\) on \\([1, \\infty)\\). Show that the improper Riemann integral converges (conditionally), but \\(\\int_1^{\\infty} |f| = \\infty\\).',
          solution: 'The function \\(f(x) = \\sin(x)/x\\) on \\([1, \\infty)\\) has a convergent improper Riemann integral (by the Dirichlet test/alternating series), but \\(\\int_1^{\\infty} |\\sin(x)/x| \\, dx = \\infty\\) because \\(\\int_{k\\pi}^{(k+1)\\pi} |\\sin x|/x \\, dx \\geq \\frac{1}{(k+1)\\pi} \\int_{k\\pi}^{(k+1)\\pi} |\\sin x| \\, dx = \\frac{2}{(k+1)\\pi}\\), and \\(\\sum 1/k\\) diverges. So \\(f \\notin L^1(\\lambda)\\).'
        },
        {
          question: 'State and prove one direction of the Lebesgue criterion: if \\(f\\) is bounded and continuous a.e. on \\([a,b]\\), then \\(f\\) is Riemann integrable.',
          hint: 'For each partition \\(P\\), consider \\(U(f,P) - L(f,P)\\). Split the contribution from intervals containing discontinuities (small total length) and intervals where \\(f\\) is continuous (oscillation controlled).',
          solution: 'Let \\(D = \\{x : f \\text{ discontinuous at } x\\}\\) with \\(\\lambda(D) = 0\\), and \\(|f| \\leq M\\). Fix \\(\\varepsilon > 0\\). Cover \\(D\\) by open intervals of total length \\(< \\varepsilon\\). On \\([a,b] \\setminus D\\), \\(f\\) is continuous, hence uniformly continuous on any compact subset. Choose \\(\\delta > 0\\) so that \\(|f(x) - f(y)| < \\varepsilon\\) when \\(|x-y| < \\delta\\) outside the cover of \\(D\\). Take a partition \\(P\\) with mesh \\(< \\delta\\). Intervals intersecting the cover of \\(D\\) contribute at most \\(2M \\varepsilon\\) to \\(U - L\\); other intervals contribute at most \\(\\varepsilon(b-a)\\). Total: \\(U - L < \\varepsilon(2M + b - a) \\to 0\\).'
        }
      ]
    },

    // ─── SECTION 5 ────────────────────────────────────────────────────────────
    {
      id: 'ch04-sec05',
      title: '5. Basic Properties: Linearity, Monotonicity, Triangle Inequality',
      content: `
<h2>Basic Properties of the Lebesgue Integral</h2>

<p><strong>Section roadmap.</strong>
We collect the fundamental algebraic and order properties of the Lebesgue integral that
make it a powerful and practical tool. These properties (linearity, monotonicity, the
triangle inequality, and behavior under a.e. modifications) are used constantly throughout
measure-theoretic probability. Every limit theorem in Chapter 5 relies on them.</p>

<div class="theorem">
  <strong>Theorem (Linearity).</strong><br>
  If \\(f, g \\in L^1(\\mu)\\) and \\(\\alpha, \\beta \\in \\mathbb{R}\\), then
  \\(\\alpha f + \\beta g \\in L^1(\\mu)\\) and
  \\[
    \\int (\\alpha f + \\beta g) \\, d\\mu = \\alpha \\int f \\, d\\mu + \\beta \\int g \\, d\\mu.
  \\]
</div>

<div class="proof">
  <strong>Proof sketch.</strong>
  For non-negative simple functions, linearity was established in Section 1. For
  non-negative measurable functions, linearity follows by taking suprema of simple
  approximations. For the general case, write \\(f = f^+ - f^-\\) and \\(g = g^+ - g^-\\),
  and use the fact that \\((\\alpha f + \\beta g)^+\\) and \\((\\alpha f + \\beta g)^-\\) can
  be bounded by linear combinations of \\(f^+, f^-, g^+, g^-\\). The algebraic details
  require careful case analysis on the sign of \\(\\alpha\\). \\(\\square\\)
</div>

<div class="theorem">
  <strong>Theorem (Monotonicity).</strong><br>
  If \\(f, g\\) are measurable and \\(f \\leq g\\) \\(\\mu\\)-a.e., and if \\(\\int f \\, d\\mu\\) and
  \\(\\int g \\, d\\mu\\) are well-defined (not of the form \\(\\infty - \\infty\\)), then
  \\[
    \\int f \\, d\\mu \\leq \\int g \\, d\\mu.
  \\]
</div>

<div class="env-block remark">
<strong>Remark.</strong>
Monotonicity is immediate for non-negative functions: if \\(0 \\leq f \\leq g\\), then every
simple function \\(\\varphi \\leq f\\) also satisfies \\(\\varphi \\leq g\\), so the supremum
for \\(f\\) is at most that for \\(g\\). For general functions, apply the non-negative case
to \\(g - f \\geq 0\\).
</div>

<div class="theorem">
  <strong>Theorem (Triangle Inequality / Integral Bound).</strong><br>
  If \\(f \\in L^1(\\mu)\\), then
  \\[
    \\left| \\int f \\, d\\mu \\right| \\leq \\int |f| \\, d\\mu.
  \\]
</div>

<div class="proof">
  <strong>Proof.</strong>
  Since \\(-|f| \\leq f \\leq |f|\\), monotonicity gives
  \\[
    -\\int |f| \\, d\\mu \\leq \\int f \\, d\\mu \\leq \\int |f| \\, d\\mu,
  \\]
  which is exactly \\(|\\int f| \\leq \\int |f|\\). \\(\\square\\)
</div>

<h3>Behavior Under Almost-Everywhere Modifications</h3>

<div class="theorem">
  <strong>Proposition (Integrals Ignore Null Sets).</strong><br>
  <ol>
    <li>If \\(f = g\\) \\(\\mu\\)-a.e., then \\(\\int f \\, d\\mu = \\int g \\, d\\mu\\)
        (whenever either side is defined).</li>
    <li>If \\(f = 0\\) \\(\\mu\\)-a.e., then \\(\\int f \\, d\\mu = 0\\).</li>
    <li>If \\(\\int |f| \\, d\\mu = 0\\), then \\(f = 0\\) \\(\\mu\\)-a.e.</li>
  </ol>
</div>

<div class="proof">
  <strong>Proof of (3).</strong>
  Let \\(A_n = \\{|f| \\geq 1/n\\}\\). By Markov's inequality,
  \\(\\mu(A_n) \\leq n \\int |f| \\, d\\mu = 0\\). Hence
  \\(\\mu(\\{f \\neq 0\\}) = \\mu(\\bigcup_n A_n) \\leq \\sum_n \\mu(A_n) = 0\\). \\(\\square\\)
</div>

<h3>Markov's Inequality</h3>

<div class="theorem">
  <strong>Theorem (Markov's Inequality).</strong><br>
  If \\(f \\geq 0\\) is measurable and \\(c > 0\\), then
  \\[
    \\mu(\\{f \\geq c\\}) \\leq \\frac{1}{c} \\int f \\, d\\mu.
  \\]
</div>

<div class="proof">
  <strong>Proof.</strong>
  Since \\(f \\geq c \\cdot \\mathbf{1}_{\\{f \\geq c\\}}\\), monotonicity gives
  \\(\\int f \\, d\\mu \\geq c \\cdot \\mu(\\{f \\geq c\\})\\). Dividing by \\(c > 0\\)
  yields the result. \\(\\square\\)
</div>

<h3>Summary of Properties</h3>

<table style="width:100%;border-collapse:collapse;margin:1rem 0;">
  <thead>
    <tr style="background:#1a1a40;">
      <th style="padding:8px;border:1px solid #30363d;color:#58a6ff;">Property</th>
      <th style="padding:8px;border:1px solid #30363d;color:#3fb9a0;">Statement</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Linearity</td>
      <td style="padding:8px;border:1px solid #30363d;">\\(\\int (\\alpha f + \\beta g) = \\alpha \\int f + \\beta \\int g\\)</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Monotonicity</td>
      <td style="padding:8px;border:1px solid #30363d;">\\(f \\leq g\\) a.e. \\(\\Rightarrow \\int f \\leq \\int g\\)</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Triangle Inequality</td>
      <td style="padding:8px;border:1px solid #30363d;">\\(|\\int f| \\leq \\int |f|\\)</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Null-set invariance</td>
      <td style="padding:8px;border:1px solid #30363d;">\\(f = g\\) a.e. \\(\\Rightarrow \\int f = \\int g\\)</td>
    </tr>
    <tr>
      <td style="padding:8px;border:1px solid #30363d;">Markov</td>
      <td style="padding:8px;border:1px solid #30363d;">\\(\\mu(f \\geq c) \\leq \\frac{1}{c}\\int f\\)</td>
    </tr>
  </tbody>
</table>

<div class="viz-placeholder" data-viz="ch04-viz07"></div>
<div class="viz-placeholder" data-viz="ch04-viz08"></div>
`,
      visualizations: [
        {
          id: 'ch04-viz07',
          title: 'Triangle Inequality for Integrals',
          description: 'Compare the integral of f (signed area, with cancellation) to the integral of |f| (total area, no cancellation). The triangle inequality says the first never exceeds the second.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 40,
              originX: 70,
              originY: 200
            });

            var freq = 1.0;
            VizEngine.createSlider(controls, 'Frequency', 0.5, 4.0, 1.0, 0.1, function(v) { freq = v; });

            function f(x) { return Math.sin(freq * x) * Math.exp(-0.1 * x); }

            function draw() {
              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              var xMin = 0, xMax = 10;

              // Shade positive and negative parts differently
              viz.shadeBetween(
                function(x) { return Math.max(f(x), 0); },
                function() { return 0; },
                xMin, xMax, viz.colors.green + '33'
              );
              viz.shadeBetween(
                function() { return 0; },
                function(x) { return Math.min(f(x), 0); },
                xMin, xMax, viz.colors.red + '33'
              );

              viz.drawFunction(f, xMin, xMax, viz.colors.blue, 2.5);
              viz.drawFunction(function(x) { return Math.abs(f(x)); }, xMin, xMax, viz.colors.teal, 1.5);

              // Compute integrals numerically
              var intF = 0, intAbsF = 0;
              var steps = 500;
              var dx = (xMax - xMin) / steps;
              for (var i = 0; i < steps; i++) {
                var x = xMin + (i + 0.5) * dx;
                intF += f(x) * dx;
                intAbsF += Math.abs(f(x)) * dx;
              }

              viz.screenText('f (blue), |f| (teal)', viz.width / 2, 18, viz.colors.white, 13, 'center', 'top');
              viz.screenText('|integral f| = ' + Math.abs(intF).toFixed(3) + '  <=  integral |f| = ' + intAbsF.toFixed(3), viz.width / 2, 40, viz.colors.teal, 13, 'center', 'top');

              var ratio = intAbsF > 0 ? (Math.abs(intF) / intAbsF * 100).toFixed(1) : '0';
              viz.screenText('Ratio: ' + ratio + '%  (cancellation saves ' + (100 - parseFloat(ratio)).toFixed(1) + '%)', viz.width / 2, viz.height - 14, viz.colors.text, 11, 'center', 'bottom');
            }

            viz.animate(draw);
            return viz;
          }
        },
        {
          id: 'ch04-viz08',
          title: 'Markov Inequality Visualization',
          description: 'For a non-negative function, the measure of the set where f >= c is bounded by (1/c) times the integral. Drag the threshold c to see how the bound changes.',
          setup(container, controls) {
            const viz = new VizEngine(container, {
              scale: 45,
              originX: 70,
              originY: 310
            });

            var cVal = 1.5;
            var cDrag = viz.addDraggable('cpt', -0.5, 1.5, viz.colors.orange, 7, function(x, y) {
              cVal = Math.max(0.1, Math.round(y * 10) / 10);
            });

            function f(x) {
              if (x < 0) return 0;
              return 2 * Math.exp(-0.5 * x);
            }

            function draw() {
              cDrag.x = -0.5;
              cDrag.y = cVal;

              viz.clear();
              viz.drawGrid();
              viz.drawAxes();

              var xMin = -0.5, xMax = 8;
              var ctx = viz.ctx;

              // Shade the region where f >= c
              var steps = 400;
              var dx = (xMax - xMin) / steps;
              var exceedMeasure = 0;
              var totalIntegral = 0;

              for (var i = 0; i < steps; i++) {
                var x = xMin + (i + 0.5) * dx;
                var fv = f(x);
                totalIntegral += fv * dx;
                if (fv >= cVal && x >= 0) {
                  exceedMeasure += dx;
                  var s0 = viz.toScreen(x - dx / 2, fv);
                  var s1 = viz.toScreen(x + dx / 2, 0);
                  ctx.fillStyle = viz.colors.red + '33';
                  ctx.fillRect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]);
                }
              }

              // Draw function
              viz.drawFunction(f, 0, xMax, viz.colors.blue, 2.5);

              // Threshold line
              ctx.setLineDash([5, 5]);
              ctx.strokeStyle = viz.colors.orange;
              ctx.lineWidth = 1.5;
              var cy = viz.toScreen(0, cVal)[1];
              ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(viz.width, cy); ctx.stroke();
              ctx.setLineDash([]);

              var markovBound = totalIntegral / cVal;

              viz.screenText('f(x) = 2 exp(-x/2), c = ' + cVal.toFixed(1), viz.width / 2, 18, viz.colors.white, 13, 'center', 'top');
              viz.screenText('mu({f >= c}) = ' + exceedMeasure.toFixed(2) + ' <= (1/c) integral f = ' + markovBound.toFixed(2), viz.width / 2, 40, viz.colors.orange, 12, 'center', 'top');

              viz.drawDraggables();
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Prove linearity of the Lebesgue integral for non-negative simple functions: if \\(\\varphi = \\sum_i a_i \\mathbf{1}_{A_i}\\) and \\(\\psi = \\sum_j b_j \\mathbf{1}_{B_j}\\) are simple, show \\(\\int (\\varphi + \\psi) = \\int \\varphi + \\int \\psi\\).',
          hint: 'Use the common refinement \\(C_{ij} = A_i \\cap B_j\\) and write both functions in terms of this refinement.',
          solution: 'On each \\(C_{ij} = A_i \\cap B_j\\), \\((\\varphi + \\psi) = a_i + b_j\\). So \\(\\int (\\varphi + \\psi) = \\sum_{i,j} (a_i + b_j) \\mu(C_{ij}) = \\sum_{i,j} a_i \\mu(C_{ij}) + \\sum_{i,j} b_j \\mu(C_{ij}) = \\sum_i a_i \\mu(A_i) + \\sum_j b_j \\mu(B_j) = \\int \\varphi + \\int \\psi\\).'
        },
        {
          question: 'Use Markov\'s inequality to show: if \\(f \\in L^1(\\mu)\\), then for every \\(\\varepsilon > 0\\), the set \\(\\{|f| \\geq \\varepsilon\\}\\) has finite measure.',
          hint: 'Apply Markov to the non-negative function \\(|f|\\) with \\(c = \\varepsilon\\).',
          solution: 'By Markov, \\(\\mu(\\{|f| \\geq \\varepsilon\\}) \\leq \\frac{1}{\\varepsilon} \\int |f| \\, d\\mu < \\infty\\) since \\(f \\in L^1(\\mu)\\).'
        },
        {
          question: 'Let \\(f, g \\in L^1(\\mu)\\) with \\(f \\leq g\\) \\(\\mu\\)-a.e. and \\(\\int f \\, d\\mu = \\int g \\, d\\mu\\). Show that \\(f = g\\) \\(\\mu\\)-a.e.',
          hint: 'Consider \\(h = g - f \\geq 0\\) a.e. What does \\(\\int h = 0\\) imply?',
          solution: 'Set \\(h = g - f \\geq 0\\) \\(\\mu\\)-a.e. By linearity, \\(\\int h \\, d\\mu = \\int g - \\int f = 0\\). Since \\(h \\geq 0\\) a.e., we may modify \\(h\\) on a null set to make it non-negative everywhere. Then \\(\\int h = 0\\) with \\(h \\geq 0\\) implies \\(h = 0\\) \\(\\mu\\)-a.e. (from the proposition in this section). Hence \\(f = g\\) \\(\\mu\\)-a.e.'
        },
        {
          question: 'Prove that if \\(\\mu(\\Omega) < \\infty\\) and \\(f\\) is bounded and measurable, then \\(f \\in L^1(\\mu)\\). Give a bound on \\(\\|f\\|_1\\).',
          hint: 'If \\(|f| \\leq M\\), use monotonicity to bound \\(\\int |f|\\).',
          solution: 'If \\(|f(\\omega)| \\leq M\\) for all \\(\\omega\\), then \\(|f| \\leq M \\cdot \\mathbf{1}_\\Omega\\). By monotonicity, \\(\\int |f| \\, d\\mu \\leq M \\cdot \\mu(\\Omega) < \\infty\\). Hence \\(f \\in L^1(\\mu)\\) and \\(\\|f\\|_1 = \\int |f| \\, d\\mu \\leq M \\cdot \\mu(\\Omega)\\).'
        }
      ]
    }
  ]
});
