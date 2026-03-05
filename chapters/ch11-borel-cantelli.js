window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'ch11',
  number: 11,
  title: 'Borel-Cantelli Lemmas & Zero-One Laws',
  subtitle: 'When events occur infinitely often and when probabilities collapse to zero or one',
  sections: [

    // ==================== SECTION 1: Limsup and Liminf of Events ====================
    {
      id: 'ch11-sec01',
      title: '1. Limsup and Liminf of Events',
      content: `
<div class="env-block intuition"><div class="env-title">From Sequences of Numbers to Sequences of Events</div><div class="env-body"><p>In analysis, the limsup and liminf of a sequence of real numbers capture the eventual behavior of the sequence. We now develop the analogous concepts for sequences of events (measurable sets). The limsup of events, often read as "infinitely often," and the liminf, read as "eventually," are fundamental to understanding almost sure convergence and the Borel-Cantelli lemmas.</p></div></div>

<p class="section-roadmap"><em>In this section, you will learn the set-theoretic definitions of limsup and liminf for sequences of events, their probabilistic interpretations, and key properties that connect them to convergence.</em></p>

<h2>Set-Theoretic Limsup and Liminf</h2>

<div class="env-definition">
<strong>Definition (Limsup and Liminf of Events).</strong> Let \\((A_n)_{n \\geq 1}\\) be a sequence of events in a probability space \\((\\Omega, \\mathcal{F}, P)\\). Define:
\\[
\\limsup_{n \\to \\infty} A_n := \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k = \\{\\omega \\in \\Omega : \\omega \\in A_n \\text{ for infinitely many } n\\}
\\]
\\[
\\liminf_{n \\to \\infty} A_n := \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k = \\{\\omega \\in \\Omega : \\omega \\in A_n \\text{ for all but finitely many } n\\}
\\]
We use the shorthand \\(\\{A_n \\text{ i.o.}\\}\\) (infinitely often) for \\(\\limsup A_n\\) and \\(\\{A_n \\text{ ev.}\\}\\) (eventually) for \\(\\liminf A_n\\).
</div>

<h3>Unpacking the Definitions</h3>

<p>To understand \\(\\limsup A_n\\), define the "tail unions":</p>
\\[ B_n := \\bigcup_{k=n}^{\\infty} A_k \\]
<p>Then \\(B_1 \\supseteq B_2 \\supseteq B_3 \\supseteq \\cdots\\) is a decreasing sequence of events, and</p>
\\[ \\limsup A_n = \\bigcap_{n=1}^{\\infty} B_n. \\]
<p>An outcome \\(\\omega\\) belongs to \\(\\limsup A_n\\) if and only if, for every \\(n\\), there exists \\(k \\geq n\\) with \\(\\omega \\in A_k\\). In words: no matter how far out you look, \\(\\omega\\) appears in at least one more \\(A_k\\).</p>

<p>Similarly, define the "tail intersections":</p>
\\[ C_n := \\bigcap_{k=n}^{\\infty} A_k \\]
<p>Then \\(C_1 \\subseteq C_2 \\subseteq C_3 \\subseteq \\cdots\\) is an increasing sequence, and</p>
\\[ \\liminf A_n = \\bigcup_{n=1}^{\\infty} C_n. \\]
<p>An outcome \\(\\omega\\) belongs to \\(\\liminf A_n\\) if and only if there exists \\(N\\) such that \\(\\omega \\in A_k\\) for all \\(k \\geq N\\).</p>

<div class="env-block intuition"><div class="env-title">Key Intuition</div><div class="env-body"><p>Think of \\(\\omega\\) as a student attending a sequence of classes \\(A_1, A_2, A_3, \\ldots\\). Then \\(\\omega \\in \\limsup A_n\\) means the student shows up to infinitely many classes (but may skip infinitely many too). Meanwhile, \\(\\omega \\in \\liminf A_n\\) means from some point on, the student never misses a class.</p></div></div>

<h3>Fundamental Properties</h3>

<div class="env-block theorem"><div class="env-title">Proposition (Basic Properties)</div><div class="env-body">
<p>For any sequence of events \\((A_n)\\):</p>
<ol>
<li>\\(\\liminf A_n \\subseteq \\limsup A_n\\).</li>
<li>\\((\\limsup A_n)^c = \\liminf A_n^c\\) and \\((\\liminf A_n)^c = \\limsup A_n^c\\).</li>
<li>If \\(A_n \\subseteq A_n'\\) for all \\(n\\), then \\(\\limsup A_n \\subseteq \\limsup A_n'\\) and \\(\\liminf A_n \\subseteq \\liminf A_n'\\).</li>
<li>By continuity of probability from above/below:
\\[ P(\\limsup A_n) = \\lim_{n \\to \\infty} P\\Bigl(\\bigcup_{k=n}^{\\infty} A_k\\Bigr), \\quad P(\\liminf A_n) = \\lim_{n \\to \\infty} P\\Bigl(\\bigcap_{k=n}^{\\infty} A_k\\Bigr). \\]</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof of (2)</div><div class="env-body">
<p>By De Morgan's laws:</p>
\\[
(\\limsup A_n)^c = \\Bigl(\\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k\\Bigr)^c = \\bigcup_{n=1}^{\\infty} \\Bigl(\\bigcup_{k=n}^{\\infty} A_k\\Bigr)^c = \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k^c = \\liminf A_n^c. \\quad \\square
\\]
</div></div>

<h3>Connection to Convergence of Indicators</h3>

<p>Let \\(\\mathbf{1}_{A_n}\\) denote the indicator function of \\(A_n\\). Then:</p>
<ul>
<li>\\(\\omega \\in \\limsup A_n\\) if and only if \\(\\limsup_{n \\to \\infty} \\mathbf{1}_{A_n}(\\omega) = 1\\).</li>
<li>\\(\\omega \\in \\liminf A_n\\) if and only if \\(\\liminf_{n \\to \\infty} \\mathbf{1}_{A_n}(\\omega) = 1\\).</li>
<li>The limit \\(\\lim_{n \\to \\infty} \\mathbf{1}_{A_n}(\\omega)\\) exists if and only if \\(\\omega \\in (\\limsup A_n \\cap \\liminf A_n) \\cup (\\limsup A_n)^c\\).</li>
</ul>

<div class="env-block intuition"><div class="env-title">Looking Ahead</div><div class="env-body"><p>The limsup event \\(\\{A_n \\text{ i.o.}\\}\\) is central to the Borel-Cantelli lemmas, which give simple criteria (convergence or divergence of \\(\\sum P(A_n)\\)) to determine whether \\(P(A_n \\text{ i.o.}) = 0\\) or \\(1\\).</p></div></div>`,

      visualizations: [
        {
          id: 'ch11-viz-limsup-liminf',
          title: 'Limsup and Liminf of Events',
          description: 'Visualize which outcomes belong to infinitely many events (limsup) versus all-but-finitely-many events (liminf).',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 400});
            var t = 0;
            var running = true;
            var numEvents = 20;
            var currentN = 1;
            var speed = 1;

            // Generate random intervals on [0,1] representing events A_n
            var events = [];
            for (var i = 0; i < numEvents; i++) {
              var center = 0.3 + 0.4 * Math.sin(0.5 * i) + 0.1 * Math.cos(1.3 * i);
              var halfwidth = 0.1 + 0.15 * Math.abs(Math.sin(0.7 * i + 1));
              events.push({
                left: Math.max(0, center - halfwidth),
                right: Math.min(1, center + halfwidth)
              });
            }

            function membershipCount(x) {
              var count = 0;
              for (var i = 0; i < numEvents; i++) {
                if (x >= events[i].left && x <= events[i].right) count++;
              }
              return count;
            }

            function inTailUnion(x, fromN) {
              for (var i = fromN; i < numEvents; i++) {
                if (x >= events[i].left && x <= events[i].right) return true;
              }
              return false;
            }

            function inTailIntersection(x, fromN) {
              for (var i = fromN; i < numEvents; i++) {
                if (x < events[i].left || x > events[i].right) return false;
              }
              return true;
            }

            VizEngine.createButton(controls, 'Reset', function() { currentN = 1; });
            VizEngine.createButton(controls, speed === 1 ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              t += 0.02;
              if (running) {
                currentN = Math.min(numEvents, 1 + Math.floor(t * 0.5));
              }

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var leftMargin = 60;
              var rightMargin = 40;
              var barW = W - leftMargin - rightMargin;
              var barH = 12;
              var topY = 40;

              // Title
              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 14px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Events A_1, A_2, ... as subsets of [0, 1]', W / 2, 20);

              // Draw each event as a colored bar
              ctx.font = '10px monospace';
              ctx.textAlign = 'right';
              var visibleCount = Math.min(currentN + 2, numEvents);
              for (var i = 0; i < visibleCount; i++) {
                var y = topY + i * (barH + 4);
                var alpha = i < currentN ? 1.0 : 0.3;

                ctx.fillStyle = 'rgba(150,150,160,' + (alpha * 0.3) + ')';
                ctx.fillRect(leftMargin, y, barW, barH);

                var hue = (i * 18) % 360;
                ctx.fillStyle = 'hsla(' + hue + ',70%,55%,' + alpha + ')';
                var x1 = leftMargin + events[i].left * barW;
                var x2 = leftMargin + events[i].right * barW;
                ctx.fillRect(x1, y, x2 - x1, barH);

                ctx.fillStyle = 'rgba(230,237,243,' + alpha + ')';
                ctx.textAlign = 'right';
                ctx.fillText('A' + (i + 1), leftMargin - 5, y + barH - 2);
              }

              // Draw limsup/liminf indicator at bottom
              var indicatorY = topY + visibleCount * (barH + 4) + 20;
              var resolution = 200;

              ctx.fillStyle = '#58a6ff';
              ctx.font = 'bold 12px sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('Tail union (from n=' + currentN + '):', leftMargin, indicatorY);
              indicatorY += 8;

              for (var px = 0; px < resolution; px++) {
                var x = px / resolution;
                var sx = leftMargin + x * barW;
                var sw = barW / resolution + 1;
                if (inTailUnion(x, currentN - 1)) {
                  ctx.fillStyle = 'rgba(88,166,255,0.6)';
                } else {
                  ctx.fillStyle = 'rgba(50,50,60,0.3)';
                }
                ctx.fillRect(sx, indicatorY, sw, barH);
              }

              indicatorY += barH + 18;
              ctx.fillStyle = '#3fb950';
              ctx.font = 'bold 12px sans-serif';
              ctx.fillText('Tail intersection (from n=' + currentN + '):', leftMargin, indicatorY);
              indicatorY += 8;

              for (var px2 = 0; px2 < resolution; px2++) {
                var x2b = px2 / resolution;
                var sx2 = leftMargin + x2b * barW;
                var sw2 = barW / resolution + 1;
                if (inTailIntersection(x2b, currentN - 1)) {
                  ctx.fillStyle = 'rgba(63,185,80,0.6)';
                } else {
                  ctx.fillStyle = 'rgba(50,50,60,0.3)';
                }
                ctx.fillRect(sx2, indicatorY, sw2, barH);
              }

              indicatorY += barH + 18;
              ctx.fillStyle = '#e6edf3';
              ctx.font = '12px sans-serif';
              ctx.fillText('As n increases, the tail union shrinks toward limsup (i.o.),', leftMargin, indicatorY);
              ctx.fillText('and the tail intersection grows toward liminf (ev.).', leftMargin, indicatorY + 16);
            });
          }
        },
        {
          id: 'ch11-viz-membership-count',
          title: 'Membership Frequency Along the Sample Space',
          description: 'For each point in [0,1], count how many events contain it. Points in limsup are contained in infinitely many events.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 350});
            var numEvents = 40;
            var animPhase = 0;
            var running = true;

            var events = [];
            for (var i = 0; i < numEvents; i++) {
              var center = 0.5 + 0.3 * Math.sin(0.4 * i + 0.3) + 0.1 * Math.cos(1.1 * i);
              var halfwidth = 0.05 + 0.12 / (1 + 0.05 * i);
              events.push({
                left: Math.max(0, center - halfwidth),
                right: Math.min(1, center + halfwidth)
              });
            }

            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) animPhase += 0.01;
              var showN = Math.min(numEvents, Math.max(5, Math.floor(5 + animPhase * 3)));

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var leftM = 60;
              var rightM = 30;
              var botM = 50;
              var topM = 40;
              var plotW = W - leftM - rightM;
              var plotH = H - topM - botM;

              // Axes
              ctx.strokeStyle = '#30363d';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(leftM, topM);
              ctx.lineTo(leftM, topM + plotH);
              ctx.lineTo(leftM + plotW, topM + plotH);
              ctx.stroke();

              // Title
              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 13px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Number of events containing each point (n = ' + showN + ' events)', W / 2, 20);

              // Compute counts
              var resolution = 300;
              var maxCount = 0;
              var counts = [];
              for (var px = 0; px < resolution; px++) {
                var x = px / resolution;
                var c = 0;
                for (var i = 0; i < showN; i++) {
                  if (x >= events[i].left && x <= events[i].right) c++;
                }
                counts.push(c);
                if (c > maxCount) maxCount = c;
              }
              if (maxCount === 0) maxCount = 1;

              // Draw bars
              for (var px2 = 0; px2 < resolution; px2++) {
                var frac = counts[px2] / maxCount;
                var barH = frac * plotH;
                var barX = leftM + (px2 / resolution) * plotW;
                var barWidth = plotW / resolution + 1;

                var r = Math.floor(88 + frac * 167);
                var g = Math.floor(166 - frac * 100);
                var b = Math.floor(255 - frac * 200);
                ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                ctx.fillRect(barX, topM + plotH - barH, barWidth, barH);
              }

              // Y-axis label
              ctx.save();
              ctx.translate(18, topM + plotH / 2);
              ctx.rotate(-Math.PI / 2);
              ctx.fillStyle = '#8b949e';
              ctx.font = '11px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Count', 0, 0);
              ctx.restore();

              // X-axis labels
              ctx.fillStyle = '#8b949e';
              ctx.font = '11px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('0', leftM, topM + plotH + 16);
              ctx.fillText('0.5', leftM + plotW / 2, topM + plotH + 16);
              ctx.fillText('1', leftM + plotW, topM + plotH + 16);
              ctx.fillText('Sample space [0, 1]', W / 2, H - 10);

              // Max count label
              ctx.fillStyle = '#8b949e';
              ctx.textAlign = 'right';
              ctx.fillText(maxCount.toString(), leftM - 5, topM + 10);
              ctx.fillText('0', leftM - 5, topM + plotH + 4);
            });
          }
        }
      ],

      exercises: [
        {
          id: 'ch11-ex01',
          type: 'proof',
          difficulty: 3,
          title: 'Limsup via Indicator Functions',
          question: 'Let \\((A_n)_{n \\geq 1}\\) be a sequence of events. Prove that \\(\\mathbf{1}_{\\limsup A_n}(\\omega) = \\limsup_{n \\to \\infty} \\mathbf{1}_{A_n}(\\omega)\\) for all \\(\\omega \\in \\Omega\\).',
          hint: 'Show both directions: if \\(\\omega \\in \\limsup A_n\\), then for every \\(N\\) there exists \\(n \\geq N\\) with \\(\\mathbf{1}_{A_n}(\\omega) = 1\\), so the limsup of the numerical sequence is at least 1.',
          solution: 'Recall \\(\\limsup_{n} x_n = \\inf_n \\sup_{k \\geq n} x_k\\) for a bounded sequence. Since \\(\\mathbf{1}_{A_n} \\in \\{0,1\\}\\), we have \\(\\sup_{k \\geq n} \\mathbf{1}_{A_k}(\\omega) = 1\\) iff \\(\\omega \\in \\bigcup_{k \\geq n} A_k\\). Thus \\(\\limsup_n \\mathbf{1}_{A_n}(\\omega) = \\inf_n \\sup_{k \\geq n} \\mathbf{1}_{A_k}(\\omega) = 1\\) iff \\(\\omega \\in \\bigcap_n \\bigcup_{k \\geq n} A_k = \\limsup A_n\\). Otherwise both sides equal 0.'
        },
        {
          id: 'ch11-ex02',
          type: 'computation',
          difficulty: 2,
          title: 'Explicit Limsup and Liminf',
          question: 'Let \\(A_n = [0, 1/n]\\) for \\(n \\geq 1\\) as subsets of \\(\\Omega = [0,1]\\). Compute \\(\\limsup A_n\\) and \\(\\liminf A_n\\).',
          hint: 'The sequence is nested: \\(A_1 \\supseteq A_2 \\supseteq \\cdots\\). What is the intersection of all \\([0,1/n]\\)?',
          solution: 'Since \\(A_n \\supseteq A_{n+1}\\) for all \\(n\\), we have \\(\\limsup A_n = \\liminf A_n = \\lim A_n = \\bigcap_{n=1}^{\\infty} [0, 1/n] = \\{0\\}\\).'
        },
        {
          id: 'ch11-ex03',
          type: 'computation',
          difficulty: 3,
          title: 'Alternating Events',
          question: 'Define \\(A_n = [0, 1/2]\\) for \\(n\\) odd and \\(A_n = (1/2, 1]\\) for \\(n\\) even. Compute \\(\\limsup A_n\\) and \\(\\liminf A_n\\) in \\(\\Omega = [0,1]\\).',
          hint: 'For any \\(N\\), consider what \\(\\bigcup_{k \\geq N} A_k\\) looks like.',
          solution: 'For any \\(n\\), \\(\\bigcup_{k \\geq n} A_k = [0,1/2] \\cup (1/2,1] = [0,1]\\), so \\(\\limsup A_n = [0,1]\\). Meanwhile \\(\\bigcap_{k \\geq n} A_k = [0,1/2] \\cap (1/2,1] = \\emptyset\\) for all \\(n\\) (the intersection always includes both odd and even indices), so \\(\\liminf A_n = \\emptyset\\). No point is eventually always in \\(A_n\\), but every point is in infinitely many \\(A_n\\).'
        },
        {
          id: 'ch11-ex04',
          type: 'proof',
          difficulty: 2,
          title: 'Subadditivity Bound on Limsup Probability',
          question: 'Prove that \\(P(\\limsup A_n) \\leq \\liminf_{n \\to \\infty} \\sum_{k=n}^{\\infty} P(A_k)\\) (assuming the tail sums are finite or infinite).',
          hint: 'Use \\(\\limsup A_n \\subseteq \\bigcup_{k=n}^{\\infty} A_k\\) and subadditivity.',
          solution: 'For each \\(n\\), \\(\\limsup A_n \\subseteq \\bigcup_{k \\geq n} A_k\\), so \\(P(\\limsup A_n) \\leq P(\\bigcup_{k \\geq n} A_k) \\leq \\sum_{k=n}^{\\infty} P(A_k)\\). Since this holds for every \\(n\\), taking \\(\\liminf\\) over \\(n\\) gives \\(P(\\limsup A_n) \\leq \\liminf_{n} \\sum_{k=n}^{\\infty} P(A_k)\\).'
        }
      ]
    },

    // ==================== SECTION 2: First Borel-Cantelli Lemma ====================
    {
      id: 'ch11-sec02',
      title: '2. The First Borel-Cantelli Lemma',
      content: `
<div class="env-block intuition"><div class="env-title">Convergent Series Implies Finitely Often</div><div class="env-body"><p>The first Borel-Cantelli lemma is one of the most widely used results in probability theory. It provides a simple sufficient condition for \\(P(A_n \\text{ i.o.}) = 0\\): if the sum of the probabilities converges, then with probability one, only finitely many of the events occur.</p></div></div>

<p class="section-roadmap"><em>In this section, you will learn the first Borel-Cantelli lemma, see its proof via subadditivity, and explore several applications.</em></p>

<h2>Statement and Proof</h2>

<div class="env-block theorem"><div class="env-title">Theorem (First Borel-Cantelli Lemma)</div><div class="env-body">
<p>Let \\((A_n)_{n \\geq 1}\\) be a sequence of events in \\((\\Omega, \\mathcal{F}, P)\\). If</p>
\\[ \\sum_{n=1}^{\\infty} P(A_n) < \\infty, \\]
<p>then \\(P(\\limsup_{n \\to \\infty} A_n) = P(A_n \\text{ i.o.}) = 0\\).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>By subadditivity of \\(P\\),</p>
\\[ P\\Bigl(\\bigcup_{k=n}^{\\infty} A_k\\Bigr) \\leq \\sum_{k=n}^{\\infty} P(A_k). \\]
<p>Since \\(\\sum_{k=1}^{\\infty} P(A_k) < \\infty\\), the tail sum \\(\\sum_{k=n}^{\\infty} P(A_k) \\to 0\\) as \\(n \\to \\infty\\). Therefore,</p>
\\[ P(\\limsup A_n) = P\\Bigl(\\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k\\Bigr) = \\lim_{n \\to \\infty} P\\Bigl(\\bigcup_{k=n}^{\\infty} A_k\\Bigr) \\leq \\lim_{n \\to \\infty} \\sum_{k=n}^{\\infty} P(A_k) = 0. \\]
<p>The second equality uses continuity of probability from above (the events \\(\\bigcup_{k \\geq n} A_k\\) decrease in \\(n\\)). \\(\\square\\)</p>
</div></div>

<div class="env-block intuition"><div class="env-title">Why Convergence Matters</div><div class="env-body"><p>The proof is strikingly simple. The key insight is that convergent series have vanishing tails. If \\(\\sum P(A_n) < \\infty\\), then the "remaining probability budget" \\(\\sum_{k \\geq n} P(A_k)\\) shrinks to zero, leaving no room for infinitely many events to occur.</p></div></div>

<h3>Applications of the First Borel-Cantelli Lemma</h3>

<div class="env-example">
<strong>Example 1 (Almost Sure Convergence from Summability).</strong> Let \\(X_n \\to X\\) in probability. Suppose there exists a subsequence \\((n_k)\\) such that \\(\\sum_k P(|X_{n_k} - X| > \\epsilon) < \\infty\\) for every \\(\\epsilon > 0\\). Then \\(X_{n_k} \\to X\\) almost surely.
<br><br>
<strong>Proof sketch:</strong> By the first Borel-Cantelli lemma, for each \\(\\epsilon > 0\\), \\(P(|X_{n_k} - X| > \\epsilon \\text{ i.o.}) = 0\\). Taking \\(\\epsilon = 1/m\\) and a countable union, \\(P(X_{n_k} \\not\\to X) = P\\bigl(\\bigcup_m \\{|X_{n_k} - X| > 1/m \\text{ i.o.}\\}\\bigr) = 0\\).
</div>

<div class="env-example">
<strong>Example 2 (Normal Numbers).</strong> Consider the event \\(A_n = \\{|S_n/n - 1/2| > \\epsilon\\}\\) where \\(S_n = X_1 + \\cdots + X_n\\) for i.i.d. \\(\\text{Bernoulli}(1/2)\\) random variables. By Hoeffding's inequality, \\(P(A_n) \\leq 2e^{-2n\\epsilon^2}\\), so \\(\\sum_n P(A_n) < \\infty\\). By the first Borel-Cantelli lemma, \\(S_n/n \\to 1/2\\) almost surely (a special case of the strong law).
</div>

<h3>Limitations</h3>

<p>The first Borel-Cantelli lemma is one-directional: convergence of \\(\\sum P(A_n)\\) implies \\(P(A_n \\text{ i.o.}) = 0\\), but the converse is false in general. For instance, take \\(A_n = A\\) for all \\(n\\) with \\(0 < P(A) < 1\\). Then \\(\\limsup A_n = A\\), so \\(P(A_n \\text{ i.o.}) = P(A) > 0\\), but also \\(\\sum P(A_n) = \\infty\\). One needs additional structure (independence) to obtain a converse, which is the content of the second Borel-Cantelli lemma.</p>

<div class="env-block intuition"><div class="env-title">Looking Ahead</div><div class="env-body"><p>When \\(\\sum P(A_n) = \\infty\\), the first Borel-Cantelli lemma is silent. The second Borel-Cantelli lemma asserts that, under independence, divergence of the sum forces \\(P(A_n \\text{ i.o.}) = 1\\).</p></div></div>`,

      visualizations: [
        {
          id: 'ch11-viz-bc1-convergence',
          title: 'First Borel-Cantelli: Convergent Series',
          description: 'Watch the partial sums of P(A_n) converge and the tail sums vanish, driving P(A_n i.o.) to zero.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 380});
            var t = 0;
            var running = true;
            var mode = 'convergent';

            VizEngine.createButton(controls, 'Convergent (1/n^2)', function() {
              mode = 'convergent'; t = 0;
            });
            VizEngine.createButton(controls, 'Divergent (1/n)', function() {
              mode = 'divergent'; t = 0;
            });
            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) t += 0.03;
              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var maxN = Math.min(80, Math.max(3, Math.floor(t * 5)));
              var leftM = 60;
              var rightM = 30;
              var topM = 50;
              var botM = 50;
              var plotW = W - leftM - rightM;
              var plotH = H - topM - botM;

              // Title
              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 14px sans-serif';
              ctx.textAlign = 'center';
              var seriesLabel = mode === 'convergent' ? 'P(A_n) = 1/n^2 (convergent)' : 'P(A_n) = 1/n (divergent)';
              ctx.fillText(seriesLabel, W / 2, 22);

              // Compute partial sums and tail sums
              var partialSums = [0];
              var probs = [];
              for (var i = 1; i <= maxN; i++) {
                var p = mode === 'convergent' ? 1 / (i * i) : 1 / i;
                probs.push(p);
                partialSums.push(partialSums[i - 1] + p);
              }
              var totalSum = partialSums[maxN];
              var maxY = mode === 'convergent' ? 2.5 : Math.max(5, totalSum * 1.1);

              // Axes
              ctx.strokeStyle = '#30363d';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(leftM, topM);
              ctx.lineTo(leftM, topM + plotH);
              ctx.lineTo(leftM + plotW, topM + plotH);
              ctx.stroke();

              // Plot partial sums
              ctx.strokeStyle = '#58a6ff';
              ctx.lineWidth = 2;
              ctx.beginPath();
              for (var j = 0; j <= maxN; j++) {
                var px = leftM + (j / maxN) * plotW;
                var py = topM + plotH - (partialSums[j] / maxY) * plotH;
                if (j === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.stroke();

              // Plot tail sums
              ctx.strokeStyle = '#f0883e';
              ctx.lineWidth = 2;
              ctx.beginPath();
              for (var k = 0; k < maxN; k++) {
                var tailSum = totalSum - partialSums[k];
                var px2 = leftM + ((k + 1) / maxN) * plotW;
                var py2 = topM + plotH - (tailSum / maxY) * plotH;
                if (k === 0) ctx.moveTo(px2, py2);
                else ctx.lineTo(px2, py2);
              }
              ctx.stroke();

              // Labels
              ctx.fillStyle = '#58a6ff';
              ctx.font = '12px sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('Partial sum: ' + totalSum.toFixed(4), leftM + 10, topM + 16);

              var lastTail = totalSum - partialSums[maxN - 1];
              ctx.fillStyle = '#f0883e';
              ctx.fillText('Tail sum from n=' + maxN + ': ' + lastTail.toFixed(4), leftM + 10, topM + 32);

              // Axis labels
              ctx.fillStyle = '#8b949e';
              ctx.font = '11px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('n', leftM + plotW / 2, H - 12);

              ctx.save();
              ctx.translate(16, topM + plotH / 2);
              ctx.rotate(-Math.PI / 2);
              ctx.fillText('Value', 0, 0);
              ctx.restore();

              // Result annotation
              ctx.font = 'bold 13px sans-serif';
              ctx.textAlign = 'center';
              if (mode === 'convergent') {
                ctx.fillStyle = '#3fb950';
                ctx.fillText('Tail sums vanish => P(A_n i.o.) = 0  [First B-C applies]', W / 2, H - 28);
              } else {
                ctx.fillStyle = '#f85149';
                ctx.fillText('Tail sums diverge => First B-C gives no information', W / 2, H - 28);
              }
            });
          }
        }
      ],

      exercises: [
        {
          id: 'ch11-ex05',
          type: 'computation',
          difficulty: 2,
          title: 'Geometric Probabilities',
          question: 'Let \\(P(A_n) = 2^{-n}\\) for \\(n \\geq 1\\). Show that \\(P(A_n \\text{ i.o.}) = 0\\).',
          hint: 'Compute the sum of a geometric series.',
          solution: '\\(\\sum_{n=1}^{\\infty} P(A_n) = \\sum_{n=1}^{\\infty} 2^{-n} = 1 < \\infty\\). By the first Borel-Cantelli lemma, \\(P(A_n \\text{ i.o.}) = 0\\).'
        },
        {
          id: 'ch11-ex06',
          type: 'proof',
          difficulty: 3,
          title: 'Quantitative First Borel-Cantelli',
          question: 'Prove the following quantitative refinement: if \\(\\sum P(A_n) < \\infty\\), then the number of events that occur, \\(N(\\omega) := \\sum_{n=1}^{\\infty} \\mathbf{1}_{A_n}(\\omega)\\), satisfies \\(E[N] < \\infty\\).',
          hint: 'Use linearity of expectation and Tonelli/Fubini.',
          solution: 'By linearity (Tonelli), \\(E[N] = E\\bigl[\\sum_{n=1}^{\\infty} \\mathbf{1}_{A_n}\\bigr] = \\sum_{n=1}^{\\infty} E[\\mathbf{1}_{A_n}] = \\sum_{n=1}^{\\infty} P(A_n) < \\infty\\). Since \\(E[N] < \\infty\\), \\(N < \\infty\\) a.s., which recovers the first Borel-Cantelli conclusion.'
        },
        {
          id: 'ch11-ex07',
          type: 'proof',
          difficulty: 4,
          title: 'Convergence Rate via Markov',
          question: 'Under the assumptions of the first Borel-Cantelli lemma, define \\(R_n := \\sum_{k=n}^{\\infty} P(A_k)\\) (the tail sum). Show that \\(P\\bigl(\\bigcup_{k=n}^{\\infty} A_k\\bigr) \\leq R_n\\) and deduce that \\(P(A_n \\text{ i.o.}) = 0\\) with convergence rate governed by \\(R_n \\to 0\\).',
          hint: 'This is essentially the proof itself, but focus on the rate: how fast does \\(R_n\\) decay for specific choices such as \\(P(A_n) = n^{-\\alpha}\\)?',
          solution: 'From the proof, \\(P(\\bigcup_{k \\geq n} A_k) \\leq R_n\\). For \\(P(A_k) = k^{-\\alpha}\\) with \\(\\alpha > 1\\), \\(R_n \\sim \\frac{n^{1-\\alpha}}{\\alpha - 1}\\) by integral comparison, giving polynomial decay. For \\(P(A_k) = e^{-ck}\\), \\(R_n = \\frac{e^{-cn}}{1 - e^{-c}}\\), giving exponential decay. The rate of \\(R_n \\to 0\\) controls how quickly the probability of the tail events vanishes.'
        }
      ]
    },

    // ==================== SECTION 3: Second Borel-Cantelli Lemma ====================
    {
      id: 'ch11-sec03',
      title: '3. The Second Borel-Cantelli Lemma',
      content: `
<div class="env-block intuition"><div class="env-title">Independence Unlocks the Converse</div><div class="env-body"><p>The first Borel-Cantelli lemma required no independence assumption. For the converse direction, independence is essential. The second Borel-Cantelli lemma states that if the events are independent and the sum of probabilities diverges, then almost surely infinitely many of them occur. This "zero-one" phenomenon is a hallmark of probability theory with no analogue in general measure theory.</p></div></div>

<p class="section-roadmap"><em>In this section, you will learn the second Borel-Cantelli lemma, master its proof using the key inequality \\(1 - x \\leq e^{-x}\\), and see how pairwise independence is insufficient.</em></p>

<h2>Statement and Proof</h2>

<div class="env-block theorem"><div class="env-title">Theorem (Second Borel-Cantelli Lemma)</div><div class="env-body">
<p>Let \\((A_n)_{n \\geq 1}\\) be a sequence of <strong>independent</strong> events. If</p>
\\[ \\sum_{n=1}^{\\infty} P(A_n) = \\infty, \\]
<p>then \\(P(A_n \\text{ i.o.}) = P(\\limsup A_n) = 1\\).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p>It suffices to show that \\(P\\bigl(\\bigcup_{k=n}^{m} A_k\\bigr) \\to 1\\) as \\(m \\to \\infty\\) for each fixed \\(n\\), since then \\(P(\\bigcup_{k \\geq n} A_k) = 1\\) for all \\(n\\), giving \\(P(\\limsup A_n) = 1\\).</p>

<p>By independence of the complements \\(A_k^c\\):</p>
\\[
P\\Bigl(\\bigcap_{k=n}^{m} A_k^c\\Bigr) = \\prod_{k=n}^{m} P(A_k^c) = \\prod_{k=n}^{m} (1 - P(A_k)).
\\]

<p>Using the inequality \\(1 - x \\leq e^{-x}\\) for \\(x \\in [0,1]\\):</p>
\\[
\\prod_{k=n}^{m} (1 - P(A_k)) \\leq \\prod_{k=n}^{m} e^{-P(A_k)} = \\exp\\Bigl(-\\sum_{k=n}^{m} P(A_k)\\Bigr).
\\]

<p>Since \\(\\sum P(A_k) = \\infty\\), for each fixed \\(n\\) we have \\(\\sum_{k=n}^{m} P(A_k) \\to \\infty\\) as \\(m \\to \\infty\\). Therefore:</p>
\\[
P\\Bigl(\\bigcap_{k=n}^{m} A_k^c\\Bigr) \\leq \\exp\\Bigl(-\\sum_{k=n}^{m} P(A_k)\\Bigr) \\to 0 \\quad \\text{as } m \\to \\infty.
\\]

<p>Taking complements: \\(P(\\bigcup_{k \\geq n} A_k) = 1\\) for every \\(n\\). By continuity from above,</p>
\\[
P(\\limsup A_n) = \\lim_{n \\to \\infty} P\\Bigl(\\bigcup_{k \\geq n} A_k\\Bigr) = 1. \\quad \\square
\\]
</div></div>

<h3>The Complete Borel-Cantelli Dichotomy</h3>

<p>Combining both lemmas for independent events:</p>

<div class="env-block theorem"><div class="env-title">Corollary (Borel-Cantelli Dichotomy for Independent Events)</div><div class="env-body">
<p>If \\((A_n)_{n \\geq 1}\\) are independent events, then</p>
\\[
P(A_n \\text{ i.o.}) = \\begin{cases} 0 & \\text{if } \\sum P(A_n) < \\infty, \\\\ 1 & \\text{if } \\sum P(A_n) = \\infty. \\end{cases}
\\]
<p>In particular, \\(P(A_n \\text{ i.o.}) \\in \\{0, 1\\}\\) for independent events.</p>
</div></div>

<h3>Why Independence Cannot Be Removed</h3>

<div class="env-example">
<strong>Counterexample.</strong> Let \\(\\Omega = [0,1]\\) with Lebesgue measure, and set \\(A_n = [0, 1/2]\\) for all \\(n\\). Then \\(\\sum P(A_n) = \\sum 1/2 = \\infty\\), but \\(P(A_n \\text{ i.o.}) = P([0,1/2]) = 1/2 \\neq 1\\). The events are identical (hence maximally dependent), and the conclusion fails.
</div>

<h3>Pairwise Independence Is Not Enough</h3>

<div class="env-example">
<strong>Example.</strong> There exist pairwise independent (but not mutually independent) events \\((A_n)\\) with \\(\\sum P(A_n) = \\infty\\) but \\(P(A_n \\text{ i.o.}) < 1\\). The classical construction uses events defined on product spaces where higher-order correlations create dependencies that concentrate the number of occurring events.
</div>

<h3>Extensions</h3>

<div class="env-block theorem"><div class="env-title">Theorem (Erdos-Renyi / Kochen-Stone Extension)</div><div class="env-body">
<p>Without assuming independence, if \\(\\sum P(A_n) = \\infty\\), then</p>
\\[
P(A_n \\text{ i.o.}) \\geq \\limsup_{N \\to \\infty} \\frac{\\bigl(\\sum_{n=1}^{N} P(A_n)\\bigr)^2}{\\sum_{m,n=1}^{N} P(A_m \\cap A_n)}.
\\]
<p>If the events are independent, the denominator equals \\(\\bigl(\\sum P(A_n)\\bigr)^2 + \\sum P(A_n)(1 - P(A_n)) \\sim \\bigl(\\sum P(A_n)\\bigr)^2\\), and the bound gives 1.</p>
</div></div>

<div class="env-block intuition"><div class="env-title">Looking Ahead</div><div class="env-body"><p>The Borel-Cantelli lemmas show that certain "tail events" have probability 0 or 1. Kolmogorov's zero-one law vastly generalizes this phenomenon: every event in the tail sigma-algebra of independent random variables has probability 0 or 1.</p></div></div>`,

      visualizations: [
        {
          id: 'ch11-viz-bc2-divergence',
          title: 'Second Borel-Cantelli: Divergent Series and Independence',
          description: 'Simulate independent events with divergent probability sum and observe that infinitely many occur.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 400});
            var t = 0;
            var running = true;
            var trials = [];
            var maxTrials = 100;
            var numSamples = 8;

            // Pre-generate: for each sample path, decide which events occur
            function generateTrials() {
              trials = [];
              for (var s = 0; s < numSamples; s++) {
                var path = [];
                for (var n = 1; n <= maxTrials; n++) {
                  var p = 1 / n; // P(A_n) = 1/n, divergent
                  path.push(Math.random() < p ? 1 : 0);
                }
                trials.push(path);
              }
            }
            generateTrials();

            VizEngine.createButton(controls, 'Regenerate', function() {
              generateTrials();
              t = 0;
            });
            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) t += 0.04;
              var showN = Math.min(maxTrials, Math.max(1, Math.floor(t * 4)));

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var leftM = 70;
              var topM = 50;
              var cellW = (W - leftM - 20) / maxTrials;
              var cellH = 28;

              // Title
              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 14px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Independent events with P(A_n) = 1/n: sample paths (n = ' + showN + ')', W / 2, 22);

              ctx.font = '10px monospace';
              ctx.textAlign = 'right';

              for (var s = 0; s < numSamples; s++) {
                var y = topM + s * (cellH + 4);
                var count = 0;

                ctx.fillStyle = '#8b949e';
                ctx.fillText('Path ' + (s + 1), leftM - 5, y + cellH / 2 + 4);

                for (var n = 0; n < showN; n++) {
                  var x = leftM + n * cellW;
                  if (trials[s][n] === 1) {
                    ctx.fillStyle = 'rgba(63,185,80,0.8)';
                    count++;
                  } else {
                    ctx.fillStyle = 'rgba(48,54,61,0.4)';
                  }
                  ctx.fillRect(x, y, Math.max(cellW - 1, 1), cellH);
                }

                // Show count
                ctx.fillStyle = '#58a6ff';
                ctx.font = '10px sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(count + ' hits', leftM + showN * cellW + 5, y + cellH / 2 + 4);
                ctx.font = '10px monospace';
                ctx.textAlign = 'right';
              }

              // Partial sum
              var partialSum = 0;
              for (var k = 1; k <= showN; k++) partialSum += 1 / k;

              var infoY = topM + numSamples * (cellH + 4) + 20;
              ctx.fillStyle = '#f0883e';
              ctx.font = 'bold 13px sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('Partial sum of 1/n up to n=' + showN + ': ' + partialSum.toFixed(3) + ' (diverges!)', leftM, infoY);

              ctx.fillStyle = '#3fb950';
              ctx.font = '13px sans-serif';
              ctx.fillText('Second B-C: P(A_n i.o.) = 1. Every sample path accumulates hits forever.', leftM, infoY + 22);
            });
          }
        },
        {
          id: 'ch11-viz-bc-comparison',
          title: 'Convergent vs Divergent: Side by Side',
          description: 'Compare the behavior of events with convergent (1/n^2) vs divergent (1/n) probability sums.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 380});
            var t = 0;
            var running = true;
            var maxN = 150;

            // Generate paths for both series
            var convPath = [];
            var divPath = [];
            for (var n = 1; n <= maxN; n++) {
              convPath.push(Math.random() < 1 / (n * n) ? 1 : 0);
              divPath.push(Math.random() < 1 / n ? 1 : 0);
            }

            VizEngine.createButton(controls, 'Regenerate', function() {
              for (var n = 1; n <= maxN; n++) {
                convPath[n - 1] = Math.random() < 1 / (n * n) ? 1 : 0;
                divPath[n - 1] = Math.random() < 1 / n ? 1 : 0;
              }
              t = 0;
            });
            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) t += 0.03;
              var showN = Math.min(maxN, Math.max(1, Math.floor(t * 6)));

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var leftM = 60;
              var midY = H / 2;
              var plotW = W - leftM - 30;

              // Top: convergent
              ctx.fillStyle = '#58a6ff';
              ctx.font = 'bold 13px sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('P(A_n) = 1/n^2 (convergent)', leftM, 22);

              var convCount = 0;
              var convPartial = 0;
              for (var i = 0; i < showN; i++) {
                var x = leftM + (i / maxN) * plotW;
                var barW = Math.max(plotW / maxN - 1, 1);
                if (convPath[i]) {
                  ctx.fillStyle = 'rgba(88,166,255,0.9)';
                  ctx.fillRect(x, 40, barW, midY - 60);
                  convCount++;
                }
                convPartial += 1 / ((i + 1) * (i + 1));
              }

              ctx.fillStyle = '#8b949e';
              ctx.font = '11px sans-serif';
              ctx.fillText('Hits: ' + convCount + '  |  Partial sum: ' + convPartial.toFixed(4), leftM, midY - 10);

              // Bottom: divergent
              ctx.fillStyle = '#f0883e';
              ctx.font = 'bold 13px sans-serif';
              ctx.fillText('P(A_n) = 1/n (divergent)', leftM, midY + 14);

              var divCount = 0;
              var divPartial = 0;
              for (var j = 0; j < showN; j++) {
                var x2 = leftM + (j / maxN) * plotW;
                var barW2 = Math.max(plotW / maxN - 1, 1);
                if (divPath[j]) {
                  ctx.fillStyle = 'rgba(240,136,62,0.9)';
                  ctx.fillRect(x2, midY + 28, barW2, H - midY - 68);
                  divCount++;
                }
                divPartial += 1 / (j + 1);
              }

              ctx.fillStyle = '#8b949e';
              ctx.font = '11px sans-serif';
              ctx.fillText('Hits: ' + divCount + '  |  Partial sum: ' + divPartial.toFixed(4), leftM, H - 18);
            });
          }
        }
      ],

      exercises: [
        {
          id: 'ch11-ex08',
          type: 'proof',
          difficulty: 3,
          title: 'The Inequality 1-x <= e^{-x}',
          question: 'Prove that \\(1 - x \\leq e^{-x}\\) for all \\(x \\in \\mathbb{R}\\), with equality if and only if \\(x = 0\\).',
          hint: 'Define \\(f(x) = e^{-x} - (1 - x)\\) and analyze using calculus.',
          solution: 'Let \\(f(x) = e^{-x} - 1 + x\\). Then \\(f(0) = 0\\) and \\(f\'(x) = -e^{-x} + 1\\). So \\(f\'(x) = 0\\) iff \\(x = 0\\), \\(f\'(x) < 0\\) for \\(x < 0\\), \\(f\'(x) > 0\\) for \\(x > 0\\). Thus \\(x = 0\\) is a global minimum with \\(f(0) = 0\\), proving \\(f(x) \\geq 0\\) with equality only at \\(x = 0\\).'
        },
        {
          id: 'ch11-ex09',
          type: 'computation',
          difficulty: 3,
          title: 'Infinitely Many Record Highs',
          question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. continuous random variables. Let \\(A_n = \\{X_n > \\max(X_1, \\ldots, X_{n-1})\\}\\) (the event that \\(X_n\\) is a record). Compute \\(P(A_n)\\) and determine whether records happen infinitely often a.s.',
          hint: 'By symmetry, each of the \\(n\\) values is equally likely to be the largest.',
          solution: 'By symmetry (continuous distribution, so ties have probability 0), \\(P(A_n) = 1/n\\). Since \\(\\sum 1/n = \\infty\\) and the events \\(A_n\\) are not independent, we cannot directly apply the second Borel-Cantelli. However, one can show that the record indicators are in fact independent (a classical result), so the second Borel-Cantelli applies: \\(P(A_n \\text{ i.o.}) = 1\\). Records occur infinitely often almost surely.'
        },
        {
          id: 'ch11-ex10',
          type: 'proof',
          difficulty: 4,
          title: 'Failure Without Independence',
          question: 'Construct a sequence \\((A_n)\\) of (dependent) events with \\(\\sum P(A_n) = \\infty\\) but \\(P(A_n \\text{ i.o.}) = 0\\).',
          hint: 'Consider events that are nested or eventually the same event with shrinking probability.',
          solution: 'Let \\(\\Omega = [0,1]\\) with Lebesgue measure. Define \\(A_n = [0, 1/n]\\). Then \\(P(A_n) = 1/n\\) and \\(\\sum 1/n = \\infty\\). But \\(\\limsup A_n = \\bigcap_n \\bigcup_{k \\geq n} A_k = \\bigcap_n [0, 1/n] = \\{0\\}\\), which has probability 0. The events are highly dependent (nested), and the divergence of the sum does not force \\(P(A_n \\text{ i.o.}) = 1\\).'
        }
      ]
    },

    // ==================== SECTION 4: Kolmogorov's Zero-One Law ====================
    {
      id: 'ch11-sec04',
      title: '4. Kolmogorov\'s Zero-One Law',
      content: `
<div class="env-block intuition"><div class="env-title">Tail Events Are Deterministic</div><div class="env-body"><p>The Borel-Cantelli dichotomy for independent events showed that \\(P(A_n \\text{ i.o.}) \\in \\{0,1\\}\\). Kolmogorov's zero-one law reveals this is a special case of a much deeper phenomenon: any event that depends only on the "tail" of an independent sequence has probability 0 or 1. This means that questions about the long-run behavior of independent random variables always have deterministic (yes or no) answers.</p></div></div>

<p class="section-roadmap"><em>In this section, you will learn the tail sigma-algebra, state and prove Kolmogorov's zero-one law, and explore its consequences for convergence and limits of independent sequences.</em></p>

<h2>The Tail Sigma-Algebra</h2>

<div class="env-definition">
<strong>Definition (Tail Sigma-Algebra).</strong> Let \\((X_n)_{n \\geq 1}\\) be a sequence of random variables on \\((\\Omega, \\mathcal{F}, P)\\). Define:
\\[
\\mathcal{T}_n := \\sigma(X_{n+1}, X_{n+2}, \\ldots) \\quad \\text{for each } n \\geq 0.
\\]
The <strong>tail sigma-algebra</strong> is
\\[
\\mathcal{T} := \\bigcap_{n=0}^{\\infty} \\mathcal{T}_n = \\bigcap_{n=1}^{\\infty} \\sigma(X_n, X_{n+1}, \\ldots).
\\]
Events in \\(\\mathcal{T}\\) are called <strong>tail events</strong>. They are not affected by changing any finite collection of the \\(X_n\\).
</div>

<h3>Examples of Tail Events</h3>

<ul>
<li>\\(\\{\\sum_{n=1}^{\\infty} X_n \\text{ converges}\\}\\) is a tail event: the convergence of a series does not depend on any finite number of initial terms.</li>
<li>\\(\\{\\limsup_{n \\to \\infty} X_n \\leq c\\}\\) is a tail event for any constant \\(c\\).</li>
<li>\\(\\{\\limsup_{n \\to \\infty} S_n / n = c\\}\\) where \\(S_n = X_1 + \\cdots + X_n\\) is a tail event (since changing finitely many terms does not affect the limit).</li>
<li>\\(\\{A_n \\text{ i.o.}\\}\\) for events \\(A_n \\in \\sigma(X_n)\\) is a tail event.</li>
</ul>

<h3>Non-Examples</h3>

<ul>
<li>\\(\\{X_1 > 0\\}\\) is <strong>not</strong> a tail event: it depends on \\(X_1\\).</li>
<li>\\(\\{X_1 + X_2 + X_3 > 10\\}\\) is not a tail event.</li>
<li>\\(\\{S_n > 0 \\text{ for all } n\\}\\) where \\(S_n = X_1 + \\cdots + X_n\\) is not a tail event (it depends on \\(X_1\\)).</li>
</ul>

<h2>Kolmogorov's Zero-One Law</h2>

<div class="env-block theorem"><div class="env-title">Theorem (Kolmogorov's Zero-One Law)</div><div class="env-body">
<p>Let \\(X_1, X_2, \\ldots\\) be independent random variables. Then every event \\(A \\in \\mathcal{T}\\) satisfies \\(P(A) \\in \\{0, 1\\}\\). Equivalently, the tail sigma-algebra \\(\\mathcal{T}\\) is \\(P\\)-trivial.</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof</div><div class="env-body">
<p><strong>Step 1.</strong> We use a key lemma: if \\(\\mathcal{A}\\) and \\(\\mathcal{B}\\) are independent sigma-algebras, then any event \\(A\\) that is measurable with respect to both \\(\\mathcal{A}\\) and \\(\\mathcal{B}\\) satisfies \\(P(A) \\in \\{0,1\\}\\). Indeed, \\(P(A \\cap A) = P(A)P(A)\\), so \\(P(A) = P(A)^2\\), giving \\(P(A) \\in \\{0,1\\}\\).</p>

<p><strong>Step 2.</strong> Let \\(\\mathcal{F}_n = \\sigma(X_1, \\ldots, X_n)\\). By independence, \\(\\mathcal{F}_n\\) and \\(\\mathcal{T}_n = \\sigma(X_{n+1}, X_{n+2}, \\ldots)\\) are independent. Since \\(\\mathcal{T} \\subseteq \\mathcal{T}_n\\), it follows that \\(\\mathcal{F}_n\\) and \\(\\mathcal{T}\\) are independent for each \\(n\\).</p>

<p><strong>Step 3.</strong> Let \\(\\mathcal{F}_{\\infty} = \\sigma\\bigl(\\bigcup_{n=1}^{\\infty} \\mathcal{F}_n\\bigr) = \\sigma(X_1, X_2, \\ldots)\\). Since the collection of events in \\(\\bigcup_n \\mathcal{F}_n\\) is a \\(\\pi\\)-system generating \\(\\mathcal{F}_{\\infty}\\), and this \\(\\pi\\)-system is independent of \\(\\mathcal{T}\\), the \\(\\pi\\)-\\(\\lambda\\) theorem (Dynkin) implies \\(\\mathcal{F}_{\\infty}\\) and \\(\\mathcal{T}\\) are independent.</p>

<p><strong>Step 4.</strong> But \\(\\mathcal{T} \\subseteq \\mathcal{F}_{\\infty}\\), so \\(\\mathcal{T}\\) is independent of itself. By Step 1, every \\(A \\in \\mathcal{T}\\) satisfies \\(P(A) \\in \\{0,1\\}\\). \\(\\square\\)</p>
</div></div>

<div class="env-block intuition"><div class="env-title">The Self-Independence Trick</div><div class="env-body"><p>The heart of the proof is the beautiful observation that \\(\\mathcal{T}\\) is independent of itself. If \\(A\\) is independent of \\(A\\), then \\(P(A) = P(A \\cap A) = P(A)^2\\), forcing \\(P(A) = 0\\) or \\(P(A) = 1\\). The hard work lies in upgrading "independent of each \\(\\mathcal{F}_n\\)" to "independent of \\(\\mathcal{F}_{\\infty}\\)," which requires the \\(\\pi\\)-\\(\\lambda\\) theorem.</p></div></div>

<h3>Consequences</h3>

<div class="env-block theorem"><div class="env-title">Corollary</div><div class="env-body">
<p>Let \\(X_1, X_2, \\ldots\\) be independent. Then:</p>
<ol>
<li>\\(P(\\sum X_n \\text{ converges})\\) is either 0 or 1.</li>
<li>\\(P(\\lim_{n \\to \\infty} S_n / n = c)\\) is either 0 or 1 for each \\(c \\in \\mathbb{R} \\cup \\{\\pm\\infty\\}\\).</li>
<li>Any tail-measurable random variable \\(Y\\) (\\(Y\\) is \\(\\mathcal{T}\\)-measurable) is almost surely constant: there exists \\(c \\in \\mathbb{R} \\cup \\{\\pm\\infty\\}\\) with \\(P(Y = c) = 1\\).</li>
</ol>
</div></div>

<div class="env-block proof"><div class="env-title">Proof of (3)</div><div class="env-body">
<p>For any \\(t \\in \\mathbb{R}\\), \\(\\{Y \\leq t\\} \\in \\mathcal{T}\\), so \\(P(Y \\leq t) \\in \\{0,1\\}\\). The function \\(F(t) = P(Y \\leq t)\\) jumps from 0 to 1 at some value \\(c = \\inf\\{t : P(Y \\leq t) = 1\\}\\). Hence \\(P(Y = c) = 1\\). \\(\\square\\)</p>
</div></div>

<div class="env-warning">
<strong>Important Caveat.</strong> Kolmogorov's zero-one law tells you that \\(P(\\sum X_n \\text{ converges})\\) is 0 or 1, but it does not tell you <em>which one</em>. Determining the actual value requires additional tools (e.g., the three-series theorem).
</div>

<div class="env-block intuition"><div class="env-title">Looking Ahead</div><div class="env-body"><p>Kolmogorov's law uses the tail sigma-algebra, which removes dependence on any finite set of initial variables. The Hewitt-Savage zero-one law goes further, showing triviality of the exchangeable (symmetric) sigma-algebra, which removes dependence on the order of the variables.</p></div></div>`,

      visualizations: [
        {
          id: 'ch11-viz-tail-sigma',
          title: 'Tail Sigma-Algebra Illustration',
          description: 'Visualize how the tail sigma-algebra shrinks as n increases, eventually containing only events with probability 0 or 1.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 380});
            var t = 0;
            var running = true;
            var currentN = 0;

            VizEngine.createButton(controls, 'Reset', function() { currentN = 0; t = 0; });
            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) t += 0.015;
              currentN = Math.min(8, Math.floor(t * 1.2));

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var cx = W / 2;
              var cy = H / 2 + 10;
              var maxR = 160;

              // Title
              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 14px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Nested tail sigma-algebras: T_0 contains T_1 contains T_2 contains ...', cx, 22);

              // Draw concentric circles for sigma-algebras
              var numLevels = 8;
              for (var i = 0; i < numLevels; i++) {
                var r = maxR - i * (maxR - 20) / numLevels;
                var alpha = i <= currentN ? 0.8 : 0.2;
                var hue = 200 + i * 20;

                ctx.strokeStyle = 'hsla(' + hue + ',60%,55%,' + alpha + ')';
                ctx.lineWidth = i <= currentN ? 2.5 : 1;
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, 2 * Math.PI);
                ctx.stroke();

                // Label
                ctx.fillStyle = 'hsla(' + hue + ',60%,65%,' + alpha + ')';
                ctx.font = '11px sans-serif';
                ctx.textAlign = 'left';
                var labelAngle = -Math.PI / 4;
                var lx = cx + r * Math.cos(labelAngle) + 5;
                var ly = cy + r * Math.sin(labelAngle);

                if (i === 0) {
                  ctx.fillText('F_inf = sigma(X_1,X_2,...)', lx, ly);
                } else {
                  ctx.fillText('T_' + i + ' = sigma(X_' + (i + 1) + ',X_' + (i + 2) + ',...)', lx, ly);
                }
              }

              // Center: the tail sigma-algebra
              ctx.fillStyle = 'rgba(248,81,73,0.6)';
              ctx.beginPath();
              ctx.arc(cx, cy, 18, 0, 2 * Math.PI);
              ctx.fill();
              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 12px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('T', cx, cy + 4);

              // Bottom text
              ctx.fillStyle = '#8b949e';
              ctx.font = '12px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('The tail sigma-algebra T is the intersection of all T_n.', cx, H - 40);
              ctx.fillStyle = '#f0883e';
              ctx.font = 'bold 12px sans-serif';
              ctx.fillText('For independent X_n: every event in T has probability 0 or 1.', cx, H - 18);
            });
          }
        },
        {
          id: 'ch11-viz-series-convergence-01',
          title: 'Zero-One Law for Series Convergence',
          description: 'Simulate independent random series and observe the all-or-nothing convergence behavior.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 380});
            var t = 0;
            var running = true;
            var mode = 'converges';
            var numPaths = 6;
            var maxN = 200;
            var paths = [];

            function generatePaths() {
              paths = [];
              for (var s = 0; s < numPaths; s++) {
                var sums = [0];
                for (var n = 1; n <= maxN; n++) {
                  var xn;
                  if (mode === 'converges') {
                    // X_n = +/- 1/n^2 with equal probability
                    xn = (Math.random() < 0.5 ? 1 : -1) / (n * n);
                  } else {
                    // X_n = +/- 1/sqrt(n) -- diverges
                    xn = (Math.random() < 0.5 ? 1 : -1) / Math.sqrt(n);
                  }
                  sums.push(sums[n - 1] + xn);
                }
                paths.push(sums);
              }
            }
            generatePaths();

            VizEngine.createButton(controls, 'sum 1/n^2 (converges)', function() {
              mode = 'converges';
              generatePaths();
              t = 0;
            });
            VizEngine.createButton(controls, 'sum 1/sqrt(n) (diverges)', function() {
              mode = 'diverges';
              generatePaths();
              t = 0;
            });
            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) t += 0.03;
              var showN = Math.min(maxN, Math.max(2, Math.floor(t * 8)));

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var leftM = 50;
              var rightM = 30;
              var topM = 50;
              var botM = 40;
              var plotW = W - leftM - rightM;
              var plotH = H - topM - botM;

              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 13px sans-serif';
              ctx.textAlign = 'center';
              var titleStr = mode === 'converges'
                ? 'X_n = +/- 1/n^2: series converges a.s. (all paths settle)'
                : 'X_n = +/- 1/sqrt(n): partial sums wander (diverges)';
              ctx.fillText(titleStr, W / 2, 22);

              // Find y range
              var minY = 0;
              var maxY = 0;
              for (var s = 0; s < numPaths; s++) {
                for (var n = 0; n <= showN; n++) {
                  if (paths[s][n] < minY) minY = paths[s][n];
                  if (paths[s][n] > maxY) maxY = paths[s][n];
                }
              }
              var yRange = Math.max(maxY - minY, 0.01);
              minY -= yRange * 0.1;
              maxY += yRange * 0.1;
              yRange = maxY - minY;

              // Axes
              ctx.strokeStyle = '#30363d';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(leftM, topM);
              ctx.lineTo(leftM, topM + plotH);
              ctx.lineTo(leftM + plotW, topM + plotH);
              ctx.stroke();

              // Zero line
              var zeroY = topM + plotH - ((0 - minY) / yRange) * plotH;
              ctx.strokeStyle = '#30363d';
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(leftM, zeroY);
              ctx.lineTo(leftM + plotW, zeroY);
              ctx.stroke();
              ctx.setLineDash([]);

              // Draw paths
              var colors = ['#58a6ff', '#3fb950', '#f0883e', '#bc8cff', '#f85149', '#d29922'];
              for (var s2 = 0; s2 < numPaths; s2++) {
                ctx.strokeStyle = colors[s2 % colors.length];
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                for (var n2 = 0; n2 <= showN; n2++) {
                  var px = leftM + (n2 / maxN) * plotW;
                  var py = topM + plotH - ((paths[s2][n2] - minY) / yRange) * plotH;
                  if (n2 === 0) ctx.moveTo(px, py);
                  else ctx.lineTo(px, py);
                }
                ctx.stroke();
              }

              // Labels
              ctx.fillStyle = '#8b949e';
              ctx.font = '11px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('n = ' + showN, leftM + plotW / 2, H - 10);

              ctx.textAlign = 'right';
              ctx.fillText(maxY.toFixed(3), leftM - 5, topM + 10);
              ctx.fillText(minY.toFixed(3), leftM - 5, topM + plotH);
            });
          }
        }
      ],

      exercises: [
        {
          id: 'ch11-ex11',
          type: 'proof',
          difficulty: 3,
          title: 'Tail Event Verification',
          question: 'Let \\(X_1, X_2, \\ldots\\) be random variables and \\(S_n = X_1 + \\cdots + X_n\\). Prove that \\(\\{\\lim_{n \\to \\infty} S_n/n \\text{ exists}\\}\\) is a tail event.',
          hint: 'Show that changing any finite number of \\(X_i\\) does not affect whether \\(S_n/n\\) converges.',
          solution: 'For any fixed \\(m\\), define \\(S_n\' = X_{m+1} + \\cdots + X_n\\) (omitting the first \\(m\\) terms). Then \\(S_n/n = (X_1 + \\cdots + X_m)/n + S_n\'/n\\). Since \\((X_1 + \\cdots + X_m)/n \\to 0\\), we have \\(S_n/n\\) converges iff \\(S_n\'/n\\) converges. The event \\(\\{S_n\'/n \\text{ converges}\\}\\) is measurable with respect to \\(\\sigma(X_{m+1}, X_{m+2}, \\ldots) = \\mathcal{T}_m\\). Since this holds for every \\(m\\), the event is in \\(\\bigcap_m \\mathcal{T}_m = \\mathcal{T}\\).'
        },
        {
          id: 'ch11-ex12',
          type: 'proof',
          difficulty: 4,
          title: 'Tail Measurable Random Variables Are a.s. Constant',
          question: 'Let \\(X_1, X_2, \\ldots\\) be independent, and let \\(Y\\) be \\(\\mathcal{T}\\)-measurable with \\(E[Y^2] < \\infty\\). Prove directly (without citing the general zero-one law) that \\(\\mathrm{Var}(Y) = 0\\), hence \\(Y\\) is a.s. constant.',
          hint: 'Use the fact that \\(Y\\) is independent of \\(\\sigma(X_1, \\ldots, X_n)\\) for every \\(n\\), and approximate \\(Y\\) by \\(\\mathcal{F}_n\\)-measurable functions.',
          solution: 'Since \\(Y\\) is \\(\\mathcal{T}\\)-measurable, \\(Y\\) is independent of \\(\\mathcal{F}_n = \\sigma(X_1, \\ldots, X_n)\\) for each \\(n\\). By the martingale convergence theorem (or direct L^2 approximation), \\(E[Y | \\mathcal{F}_n] = E[Y]\\) a.s. for all \\(n\\) (since \\(Y\\) is independent of \\(\\mathcal{F}_n\\)). As \\(n \\to \\infty\\), \\(E[Y | \\mathcal{F}_n] \\to E[Y | \\mathcal{F}_\\infty] = Y\\) in \\(L^2\\). But \\(E[Y | \\mathcal{F}_n] = E[Y]\\) for all \\(n\\), so \\(Y = E[Y]\\) a.s., giving \\(\\mathrm{Var}(Y) = 0\\).'
        },
        {
          id: 'ch11-ex13',
          type: 'computation',
          difficulty: 3,
          title: 'Applying the Zero-One Law',
          question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. \\(N(0,1)\\). Use Kolmogorov\'s zero-one law to show that \\(\\limsup_{n \\to \\infty} X_n / \\sqrt{2 \\ln n} = 1\\) a.s. (you may assume this holds with positive probability).',
          hint: 'Show the event is a tail event, then apply the zero-one law.',
          solution: 'The event \\(A = \\{\\limsup_{n \\to \\infty} X_n / \\sqrt{2 \\ln n} = 1\\}\\) is a tail event: changing finitely many \\(X_i\\) does not affect the limsup. Since \\(X_1, X_2, \\ldots\\) are independent, by Kolmogorov\'s zero-one law, \\(P(A) \\in \\{0,1\\}\\). We are given \\(P(A) > 0\\), so \\(P(A) = 1\\). (The actual verification that \\(P(A) > 0\\) uses the Borel-Cantelli lemmas and Gaussian tail asymptotics.)'
        }
      ]
    },

    // ==================== SECTION 5: Hewitt-Savage Zero-One Law ====================
    {
      id: 'ch11-sec05',
      title: '5. Hewitt-Savage Zero-One Law & Tail Sigma-Algebras',
      content: `
<div class="env-block intuition"><div class="env-title">Symmetry Implies Triviality</div><div class="env-body"><p>Kolmogorov's zero-one law applies to tail events, which are insensitive to any finite set of variables. The Hewitt-Savage zero-one law applies to a different class of events: those that are invariant under finite permutations of the sequence. For i.i.d. sequences, the exchangeable sigma-algebra contains the tail sigma-algebra, so the Hewitt-Savage law is a genuine strengthening.</p></div></div>

<p class="section-roadmap"><em>In this section, you will learn the exchangeable (symmetric) sigma-algebra, the Hewitt-Savage zero-one law, and how it compares to Kolmogorov's law. You will also explore applications to random walks and other symmetric problems.</em></p>

<h2>Exchangeable Events</h2>

<div class="env-definition">
<strong>Definition (Finite Permutation).</strong> A <strong>finite permutation</strong> of \\(\\mathbb{N}\\) is a bijection \\(\\pi : \\mathbb{N} \\to \\mathbb{N}\\) such that \\(\\pi(n) = n\\) for all but finitely many \\(n\\).
</div>

<div class="env-definition">
<strong>Definition (Exchangeable Event).</strong> Let \\(X_1, X_2, \\ldots\\) be random variables on \\((\\Omega, \\mathcal{F}, P)\\). An event \\(A \\in \\sigma(X_1, X_2, \\ldots)\\) is <strong>exchangeable</strong> (or <strong>symmetric</strong>) if for every finite permutation \\(\\pi\\),
\\[ \\{\\omega : (X_1(\\omega), X_2(\\omega), \\ldots) \\in B\\} = \\{\\omega : (X_{\\pi(1)}(\\omega), X_{\\pi(2)}(\\omega), \\ldots) \\in B\\} \\]
whenever \\(A = \\{(X_1, X_2, \\ldots) \\in B\\}\\). The collection of all exchangeable events forms the <strong>exchangeable sigma-algebra</strong> \\(\\mathcal{E}\\).
</div>

<h3>Examples of Exchangeable Events</h3>

<ul>
<li>\\(\\{\\sum_{n=1}^{\\infty} X_n \\text{ converges}\\}\\): permuting finitely many terms does not affect convergence of a series.</li>
<li>\\(\\{\\sup_n S_n > c\\}\\) where \\(S_n = X_1 + \\cdots + X_n\\): this is exchangeable because any finite permutation only affects finitely many partial sums, and the supremum over all \\(n\\) sees the same total eventually.</li>
<li>\\(\\{S_n > 0 \\text{ for infinitely many } n\\}\\): swapping finitely many terms changes only finitely many partial sums.</li>
</ul>

<div class="env-block intuition"><div class="env-title">Tail vs. Exchangeable</div><div class="env-body"><p>Every tail event is exchangeable (changing finitely many variables is a special kind of finite permutation), but not every exchangeable event is a tail event. For example, \\(\\{\\sup_n S_n = \\infty\\}\\) is exchangeable but not tail: the value of \\(\\sup S_n\\) depends on all the variables, not just the tail. The Hewitt-Savage law thus covers strictly more events than Kolmogorov's law, but only for i.i.d. sequences.</p></div></div>

<h2>The Hewitt-Savage Zero-One Law</h2>

<div class="env-block theorem"><div class="env-title">Theorem (Hewitt-Savage Zero-One Law, 1955)</div><div class="env-body">
<p>Let \\(X_1, X_2, \\ldots\\) be <strong>i.i.d.</strong> random variables. Then every exchangeable event \\(A \\in \\mathcal{E}\\) satisfies \\(P(A) \\in \\{0, 1\\}\\).</p>
</div></div>

<div class="env-block proof"><div class="env-title">Proof Sketch</div><div class="env-body">
<p>The proof uses an approximation argument. For any exchangeable event \\(A \\in \\mathcal{E}\\) and any \\(\\epsilon > 0\\), there exists \\(n\\) and an event \\(B \\in \\sigma(X_1, \\ldots, X_n)\\) with \\(P(A \\triangle B) < \\epsilon\\).</p>

<p>Now consider the finite permutation \\(\\pi\\) that swaps \\(\\{1, \\ldots, n\\}\\) with \\(\\{n+1, \\ldots, 2n\\}\\). Let \\(B' = \\{(X_{n+1}, \\ldots, X_{2n}) \\in C\\}\\) be the "swapped" version of \\(B\\). Since the \\(X_i\\) are i.i.d., \\(P(B') = P(B)\\), and since \\(A\\) is exchangeable, \\(P(A \\triangle B') < \\epsilon\\).</p>

<p>Crucially, \\(B\\) and \\(B'\\) are independent (they depend on disjoint sets of i.i.d. variables). Therefore:</p>
\\[
P(A) \\approx P(B) \\quad \\text{and} \\quad P(A) \\approx P(B'),
\\]
\\[
P(A) = P(A \\cap A) \\approx P(B \\cap B') = P(B)P(B') \\approx P(A)^2.
\\]
<p>Since \\(\\epsilon\\) is arbitrary, \\(P(A) = P(A)^2\\), so \\(P(A) \\in \\{0,1\\}\\). \\(\\square\\)</p>
</div></div>

<h3>Application: Random Walk Returns</h3>

<div class="env-example">
<strong>Example (Symmetric Random Walk).</strong> Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(P(X_i = 1) = P(X_i = -1) = 1/2\\), and \\(S_n = X_1 + \\cdots + X_n\\). Consider the event
\\[ A = \\{S_n = 0 \\text{ for infinitely many } n\\}. \\]
This event is exchangeable: permuting finitely many \\(X_i\\) changes only finitely many \\(S_n\\) values, so the "infinitely many returns" property is preserved. By the Hewitt-Savage zero-one law, \\(P(A) \\in \\{0,1\\}\\). Since the symmetric random walk is recurrent (returns to 0 with probability 1 by the classical result), \\(P(A) = 1\\).
</div>

<div class="env-example">
<strong>Example (Threshold Crossing).</strong> Let \\(X_i\\) be i.i.d. with \\(E[X_i] = 0\\) and \\(\\mathrm{Var}(X_i) = \\sigma^2 < \\infty\\). The event \\(\\{\\sup_n S_n = \\infty\\}\\) is exchangeable. By Hewitt-Savage, \\(P(\\sup S_n = \\infty) \\in \\{0,1\\}\\). (Note: this is not a tail event, so Kolmogorov's law alone would not apply.)
</div>

<h3>Relationship Between the Laws</h3>

<table style="width:100%;border-collapse:collapse;margin:1rem 0;">
<thead>
<tr style="background:#1a1a40;">
<th style="padding:8px;border:1px solid #30363d;color:#58a6ff;">Property</th>
<th style="padding:8px;border:1px solid #30363d;color:#3fb9a0;">Kolmogorov 0-1</th>
<th style="padding:8px;border:1px solid #30363d;color:#f0883e;">Hewitt-Savage 0-1</th>
</tr>
</thead>
<tbody>
<tr>
<td style="padding:8px;border:1px solid #30363d;">Applies to</td>
<td style="padding:8px;border:1px solid #30363d;">Tail events</td>
<td style="padding:8px;border:1px solid #30363d;">Exchangeable events</td>
</tr>
<tr>
<td style="padding:8px;border:1px solid #30363d;">Requires</td>
<td style="padding:8px;border:1px solid #30363d;">Independence</td>
<td style="padding:8px;border:1px solid #30363d;">i.i.d. (identical distribution too)</td>
</tr>
<tr>
<td style="padding:8px;border:1px solid #30363d;">Scope</td>
<td style="padding:8px;border:1px solid #30363d;">Narrower (tail is subset of exchangeable)</td>
<td style="padding:8px;border:1px solid #30363d;">Broader (covers non-tail symmetric events)</td>
</tr>
<tr>
<td style="padding:8px;border:1px solid #30363d;">Key technique</td>
<td style="padding:8px;border:1px solid #30363d;">Pi-lambda theorem</td>
<td style="padding:8px;border:1px solid #30363d;">Approximation + independence</td>
</tr>
</tbody>
</table>

<div class="env-block intuition"><div class="env-title">Chapter Summary</div><div class="env-body"><p>The Borel-Cantelli lemmas and zero-one laws form the backbone of "almost sure" reasoning in probability. The first Borel-Cantelli lemma (no independence needed) says convergent sums yield finitely many occurrences. The second (with independence) says divergent sums yield infinitely many. Kolmogorov's zero-one law shows that tail events for independent sequences are trivial, and the Hewitt-Savage law extends this to exchangeable events for i.i.d. sequences. Together, these results ensure that the long-run behavior of independent processes is deterministic in the probabilistic sense.</p></div></div>`,

      visualizations: [
        {
          id: 'ch11-viz-exchangeable',
          title: 'Exchangeable vs Tail Events',
          description: 'Visualize how permuting a finite prefix of an i.i.d. sequence changes partial sums but preserves exchangeable events.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 380});
            var t = 0;
            var running = true;
            var numSteps = 50;
            var original = [];
            var permuted = [];
            var permSize = 10;

            function generateWalk() {
              original = [];
              for (var i = 0; i < numSteps; i++) {
                original.push(Math.random() < 0.5 ? 1 : -1);
              }
              // Permute first permSize elements
              permuted = original.slice();
              for (var j = permSize - 1; j > 0; j--) {
                var k = Math.floor(Math.random() * (j + 1));
                var tmp = permuted[j];
                permuted[j] = permuted[k];
                permuted[k] = tmp;
              }
            }
            generateWalk();

            VizEngine.createButton(controls, 'New Walk', function() {
              generateWalk();
              t = 0;
            });
            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) t += 0.02;
              var showN = Math.min(numSteps, Math.max(2, Math.floor(t * 5)));

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var leftM = 50;
              var rightM = 30;
              var topM = 50;
              var botM = 50;
              var plotW = W - leftM - rightM;
              var plotH = H - topM - botM;

              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 13px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Original (blue) vs. permuted first ' + permSize + ' steps (orange)', W / 2, 22);

              // Compute partial sums
              var origSums = [0];
              var permSums = [0];
              for (var i = 0; i < showN; i++) {
                origSums.push(origSums[i] + original[i]);
                permSums.push(permSums[i] + permuted[i]);
              }

              // Find y range
              var minY = 0;
              var maxY = 0;
              for (var j = 0; j <= showN; j++) {
                minY = Math.min(minY, origSums[j], permSums[j]);
                maxY = Math.max(maxY, origSums[j], permSums[j]);
              }
              var yRange = Math.max(maxY - minY, 1);
              minY -= yRange * 0.15;
              maxY += yRange * 0.15;
              yRange = maxY - minY;

              // Axes
              ctx.strokeStyle = '#30363d';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(leftM, topM);
              ctx.lineTo(leftM, topM + plotH);
              ctx.lineTo(leftM + plotW, topM + plotH);
              ctx.stroke();

              // Shade the permuted region
              var permEndX = leftM + (permSize / numSteps) * plotW;
              ctx.fillStyle = 'rgba(255,255,255,0.03)';
              ctx.fillRect(leftM, topM, permEndX - leftM, plotH);
              ctx.strokeStyle = 'rgba(248,81,73,0.4)';
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(permEndX, topM);
              ctx.lineTo(permEndX, topM + plotH);
              ctx.stroke();
              ctx.setLineDash([]);

              // Zero line
              var zeroY = topM + plotH - ((0 - minY) / yRange) * plotH;
              ctx.strokeStyle = '#30363d';
              ctx.setLineDash([3, 3]);
              ctx.beginPath();
              ctx.moveTo(leftM, zeroY);
              ctx.lineTo(leftM + plotW, zeroY);
              ctx.stroke();
              ctx.setLineDash([]);

              // Draw original path
              ctx.strokeStyle = '#58a6ff';
              ctx.lineWidth = 2;
              ctx.beginPath();
              for (var k = 0; k <= showN; k++) {
                var px = leftM + (k / numSteps) * plotW;
                var py = topM + plotH - ((origSums[k] - minY) / yRange) * plotH;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.stroke();

              // Draw permuted path
              ctx.strokeStyle = '#f0883e';
              ctx.lineWidth = 2;
              ctx.beginPath();
              for (var k2 = 0; k2 <= showN; k2++) {
                var px2 = leftM + (k2 / numSteps) * plotW;
                var py2 = topM + plotH - ((permSums[k2] - minY) / yRange) * plotH;
                if (k2 === 0) ctx.moveTo(px2, py2);
                else ctx.lineTo(px2, py2);
              }
              ctx.stroke();

              // Annotation
              ctx.fillStyle = '#8b949e';
              ctx.font = '12px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('After the permuted region, both paths have the same tail behavior.', W / 2, H - 22);
              ctx.fillStyle = '#3fb950';
              ctx.font = 'bold 12px sans-serif';
              ctx.fillText('Exchangeable events (e.g., limsup S_n = inf) are preserved.', W / 2, H - 6);
            });
          }
        },
        {
          id: 'ch11-viz-random-walk-returns',
          title: 'Random Walk Returns to Zero',
          description: 'Simulate a symmetric random walk and observe returns to the origin, an exchangeable event with P = 0 or 1.',
          setup: function(body, controls) {
            var viz = new VizEngine(body, {width: 700, height: 350});
            var t = 0;
            var running = true;
            var numSteps = 300;
            var walks = [];
            var numWalks = 4;

            function generateWalks() {
              walks = [];
              for (var w = 0; w < numWalks; w++) {
                var sums = [0];
                for (var i = 0; i < numSteps; i++) {
                  sums.push(sums[i] + (Math.random() < 0.5 ? 1 : -1));
                }
                walks.push(sums);
              }
            }
            generateWalks();

            VizEngine.createButton(controls, 'New Walks', function() {
              generateWalks();
              t = 0;
            });
            VizEngine.createButton(controls, running ? 'Pause' : 'Play', function() {
              running = !running;
              this.textContent = running ? 'Pause' : 'Play';
            });

            viz.onFrame(function(ctx, W, H) {
              if (running) t += 0.03;
              var showN = Math.min(numSteps, Math.max(2, Math.floor(t * 10)));

              ctx.fillStyle = '#0d1117';
              ctx.fillRect(0, 0, W, H);

              var leftM = 50;
              var rightM = 20;
              var topM = 40;
              var botM = 40;
              var plotW = W - leftM - rightM;
              var plotH = H - topM - botM;

              ctx.fillStyle = '#e6edf3';
              ctx.font = 'bold 13px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Symmetric random walk: returns to 0 (exchangeable, P = 1)', W / 2, 18);

              // Y range
              var minY = 0;
              var maxY = 0;
              for (var w = 0; w < numWalks; w++) {
                for (var i = 0; i <= showN; i++) {
                  if (walks[w][i] < minY) minY = walks[w][i];
                  if (walks[w][i] > maxY) maxY = walks[w][i];
                }
              }
              var yr = Math.max(maxY - minY, 2);
              minY -= yr * 0.1;
              maxY += yr * 0.1;
              yr = maxY - minY;

              // Axes
              ctx.strokeStyle = '#30363d';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(leftM, topM);
              ctx.lineTo(leftM, topM + plotH);
              ctx.lineTo(leftM + plotW, topM + plotH);
              ctx.stroke();

              // Zero line
              var zy = topM + plotH - ((0 - minY) / yr) * plotH;
              ctx.strokeStyle = '#f8514980';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(leftM, zy);
              ctx.lineTo(leftM + plotW, zy);
              ctx.stroke();

              var colors = ['#58a6ff', '#3fb950', '#f0883e', '#bc8cff'];
              for (var w2 = 0; w2 < numWalks; w2++) {
                ctx.strokeStyle = colors[w2];
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                var returns = 0;
                for (var j = 0; j <= showN; j++) {
                  var px = leftM + (j / numSteps) * plotW;
                  var py = topM + plotH - ((walks[w2][j] - minY) / yr) * plotH;
                  if (j === 0) ctx.moveTo(px, py);
                  else ctx.lineTo(px, py);
                  if (j > 0 && walks[w2][j] === 0) returns++;
                }
                ctx.stroke();

                // Mark returns with dots
                for (var j2 = 1; j2 <= showN; j2++) {
                  if (walks[w2][j2] === 0) {
                    var dotX = leftM + (j2 / numSteps) * plotW;
                    ctx.fillStyle = colors[w2];
                    ctx.beginPath();
                    ctx.arc(dotX, zy, 3, 0, 2 * Math.PI);
                    ctx.fill();
                  }
                }

                ctx.fillStyle = colors[w2];
                ctx.font = '10px sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText('Walk ' + (w2 + 1) + ': ' + returns + ' returns', W - 120, topM + 15 + w2 * 14);
              }

              ctx.fillStyle = '#8b949e';
              ctx.font = '11px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('n = ' + showN + ' / ' + numSteps, W / 2, H - 8);
            });
          }
        }
      ],

      exercises: [
        {
          id: 'ch11-ex14',
          type: 'proof',
          difficulty: 3,
          title: 'Tail Implies Exchangeable',
          question: 'Prove that every tail event is an exchangeable event (assuming the random variables are defined on the same space).',
          hint: 'A tail event depends only on variables with index beyond any finite threshold. A finite permutation only moves finitely many indices.',
          solution: 'Let \\(A \\in \\mathcal{T}\\) be a tail event, and let \\(\\pi\\) be a finite permutation. There exists \\(N\\) such that \\(\\pi(n) = n\\) for all \\(n > N\\). Since \\(A \\in \\mathcal{T} \\subseteq \\sigma(X_{N+1}, X_{N+2}, \\ldots)\\), and \\(\\pi\\) acts as the identity on indices \\(> N\\), we have \\(A = \\pi^{-1}(A)\\). That is, \\(A\\) is invariant under \\(\\pi\\). Since \\(\\pi\\) was an arbitrary finite permutation, \\(A \\in \\mathcal{E}\\).'
        },
        {
          id: 'ch11-ex15',
          type: 'proof',
          difficulty: 4,
          title: 'Exchangeable But Not Tail',
          question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. random variables with \\(E[X_i] = 0\\) and \\(E[X_i^2] = 1\\). Show that \\(A = \\{\\sup_n S_n = +\\infty\\}\\) (where \\(S_n = X_1 + \\cdots + X_n\\)) is exchangeable but not necessarily a tail event.',
          hint: 'For exchangeability: a finite permutation changes only finitely many partial sums. For non-tailness: \\(\\sup_n S_n\\) depends on all variables including \\(X_1\\).',
          solution: 'Exchangeability: Let \\(\\pi\\) be a finite permutation with \\(\\pi(n) = n\\) for \\(n > N\\). The permuted sequence \\((X_{\\pi(1)}, X_{\\pi(2)}, \\ldots)\\) has partial sums \\(S_n\' = \\sum_{k=1}^n X_{\\pi(k)}\\). For \\(n > N\\), \\(S_n\' = S_N\' + (S_n - S_N)\\), so \\(\\sup_n S_n\' = \\infty\\) iff \\(\\sup_n S_n = \\infty\\) (the difference \\(S_N\' - S_N\\) is a finite constant). Thus \\(A\\) is exchangeable. Non-tailness: Consider the degenerate case \\(X_i \\equiv 0\\). Then \\(\\sup S_n = 0 < \\infty\\). If we replace \\(X_1\\) by 1, then \\(\\sup S_n \\geq 1\\). The event can depend on the value of \\(X_1\\), so it is not in \\(\\sigma(X_2, X_3, \\ldots) = \\mathcal{T}_1\\), hence not a tail event.'
        },
        {
          id: 'ch11-ex16',
          type: 'computation',
          difficulty: 3,
          title: 'Application to Sums of i.i.d. Variables',
          question: 'Let \\(X_1, X_2, \\ldots\\) be i.i.d. with \\(P(X_i = 1) = p\\) and \\(P(X_i = 0) = 1-p\\), where \\(0 < p < 1\\). Define \\(S_n = X_1 + \\cdots + X_n\\). Using the Hewitt-Savage zero-one law, show that \\(P(S_n/n \\to p) \\in \\{0,1\\}\\).',
          hint: 'Show the event is exchangeable. By the strong law of large numbers, which value must the probability take?',
          solution: 'The event \\(A = \\{S_n/n \\to p\\}\\) is exchangeable: for any finite permutation \\(\\pi\\), the permuted partial sums satisfy \\(S_n\'/n = S_n/n + O(1/n) \\to\\) the same limit. (More precisely, \\(S_n\' - S_n\\) is bounded, so \\(S_n\'/n - S_n/n \\to 0\\).) By the Hewitt-Savage zero-one law for i.i.d. sequences, \\(P(A) \\in \\{0,1\\}\\). By the strong law of large numbers, \\(S_n/n \\to E[X_1] = p\\) a.s., so \\(P(A) = 1\\).'
        }
      ]
    }
  ]
});
