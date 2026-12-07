// Cheat sheet + worked examples
window.CHEAT = `
<h3>The three parts of the course</h3>
<ul>
<li><b>Automata theory:</b> definitions and properties of mathematical models of computation (DFA, NFA, PDA, TM).</li>
<li><b>Computability theory:</b> sorts problems into solvable (decidable) and unsolvable (undecidable).</li>
<li><b>Complexity theory:</b> sorts solvable problems into easy (P) and hard (NP-complete): tractable vs intractable.</li>
</ul>

<h3>Math preliminaries (Ch 1)</h3>
<ul>
<li><b>Set basics:</b> x ∈ A means x is an element. A ⊆ A' (subset): every element of A is in A'. A ⊂ A' (proper subset): A ⊆ A' and A ≠ A'. A = A' ⇔ A ⊆ A' and A' ⊆ A. |A| = cardinality (number of elements).</li>
<li><b>Operations:</b> A ∪ B, A ∩ B, A − B (in A, not B), complement Ā = U − A. De Morgan: complement(A ∪ B) = Ā ∩ B̄ and complement(A ∩ B) = Ā ∪ B̄.</li>
<li><b>Power set</b> P(A) = 2<sup>A</sup> = set of all subsets, |P(A)| = 2<sup>|A|</sup>. P(∅) = {∅}.</li>
<li><b>Empty-set traps:</b> ∅ ⊆ every set (including ∅). ∅ ∉ ∅ (∅ has no elements). ∅ ∈ {∅} and ∅ ⊆ {∅}. {∅} ≠ ∅.</li>
<li><b>Cartesian product</b> A × B = {(a, b) | a ∈ A, b ∈ B}, |A × B| = |A|·|B|. A <b>binary relation</b> on A is a subset of A × A.</li>
<li><b>Relation properties on A:</b> reflexive: (a,a) ∈ R for every a ∈ A. Symmetric: (a,b) ∈ R ⇒ (b,a) ∈ R. Transitive: (a,b), (b,c) ∈ R ⇒ (a,c) ∈ R. <b>Equivalence relation</b> = all three. Example from the review: R = {(a,a),(a,c),(b,b),(c,a),(c,c)} on {a,b,c} is an equivalence relation (classes {a,c} and {b}).</li>
<li><b>Recursive definition:</b> base case(s) + rules that build new elements from old ones + "nothing else". Regexes and CFGs are defined this way.</li>
<li><b>Induction:</b> (1) base case P(n<sub>0</sub>), (2) inductive hypothesis: assume P(k), (3) inductive step: prove P(k+1). <b>Strong induction</b> assumes P for all values up to k. Review examples: 1 + 2 + … + n = n(n+1)/2, and every amount ≥ 8¢ is a sum of 3¢ and 5¢ coins (base cases 8, 9, 10, then add a 3¢ coin).</li>
</ul>

<h3>Alphabets, strings, languages, problems</h3>
<ul>
<li><b>Alphabet Σ:</b> a finite, non-empty set of symbols. <b>String:</b> a finite sequence of symbols from Σ. ε = empty string, |ε| = 0. Σ<sup>*</sup> = all strings, Σ<sup>+</sup> = Σ<sup>*</sup> − {ε}.</li>
<li><b>Language:</b> any set of strings over Σ, i.e. a subset of Σ<sup>*</sup>. ∅ (no strings) ≠ {ε} (one string, the empty one).</li>
<li><b>Problem:</b> in automata theory, the question of deciding whether a given string is a member of a particular language.</li>
<li>Reverse w<sup>R</sup>; palindrome: w = w<sup>R</sup>; concatenation xy; w<sup>i</sup> = w repeated i times, w<sup>0</sup> = ε.</li>
</ul>

<h3>Machines (formal definitions)</h3>
<table class="cs"><tbody>
<tr><td>DFA</td><td>(Q, Σ, δ, q0, F), δ : Q × Σ → Q</td></tr>
<tr><td>NFA</td><td>(Q, Σ, δ, q0, F), δ : Q × Σ<sub>ε</sub> → P(Q)</td></tr>
<tr><td>ε-NFA</td><td>an NFA that may also move on ε without reading input. NFA ≡ ε-NFA ≡ DFA.</td></tr>
<tr><td>Notes</td><td>Exactly one start state q0; F can have zero or more states. DFA: exactly one move per (state, symbol). NFA: a move may lead to a set of states, including ∅.</td></tr>
<tr><td>CFG</td><td>(V, Σ, R, S): variables, terminals, rules, start variable</td></tr>
<tr><td>PDA</td><td>(Q, Σ, Γ, δ, q0, F), δ : Q × Σ<sub>ε</sub> × Γ<sub>ε</sub> → P(Q × Γ<sub>ε</sub>). Non-deterministic (DPDA is weaker). ID = (q, w, γ). Arrow label <b>a, b → c</b>: read a, pop b, push c (any can be ε). PDA for 0<sup>n</sup>1<sup>n</sup>: push $, push a 0 for each 0, pop a 0 for each 1, accept on popping $.</td></tr>
<tr><td>TM</td><td>(Q, Σ, Γ, δ, q0, q<sub>accept</sub>, q<sub>reject</sub>), δ : Q × Γ → Q × Γ × {L, R}. ⊔ ∈ Γ, ⊔ ∉ Σ. Moving left off the left end means staying put.</td></tr>
<tr><td>LBA</td><td>a TM whose head never leaves the cells holding the input</td></tr>
<tr><td>Configuration</td><td>tape contents + current state + head position</td></tr>
<tr><td>LBA configs</td><td>q · n · k<sup>n</sup> (states × head positions × tape contents), which is why A<sub>LBA</sub> is decidable</td></tr>
</tbody></table>

<h3>Regular languages</h3>
<ul>
<li><b>Definition:</b> recognized by a DFA. NFA ≡ DFA ≡ regex (theorems). NFA → DFA: subset construction (≤ 2<sup>n</sup> states, start = ε-closure(q0)). Regex → ε-NFA: Thompson. Minimization: start with {accepting, non-accepting}, split until stable.</li>
<li><b>Three kinds of finite automata:</b> DFA, NFA, ε-NFA. All recognize exactly the regular languages.</li>
<li><b>Regex (inductive definition):</b> base: ∅, ε, and each a ∈ Σ. Induction: if A and B are regexes, so are A + B (= A ∪ B), AB, and A<sup>*</sup>. Precedence: star, then concatenation, then union.</li>
<li><b>Three algorithms from the review:</b> NFA → DFA by subset construction; regex → NFA by Thompson's construction; minimize a DFA with the minimization (table-filling / partition) algorithm.</li>
<li><b>Regular operations:</b> union, concatenation, star (not ∩ or complement, although regular languages are closed under those).</li>
<li><b>Traps:</b> forgetting ε or strings with zero of the counted symbol (e.g. 1<sup>*</sup> in "even number of 0s"). R∅ = ∅ but ∅<sup>*</sup> = {ε}. ΣΣ<sup>+</sup> means length ≥ 2.</li>
<li><b>Counts:</b> 2-state DFA over {a}: <b>6</b> languages (∅, ε, a<sup>*</sup>, a<sup>+</sup>, (aa)<sup>*</sup>, a(aa)<sup>*</sup>). 2-state NFA over {0}: <b>9</b>. 1-state NFA over k letters: 1 + 2<sup>k</sup>. 1-state DFAs (machines): 2. 2-state DFAs over {x} (machines): 16.</li>
</ul>

<h3>Pumping lemmas (prove NOT regular / NOT context-free)</h3>
<ul>
<li><b>Regular:</b> s = xyz, xy<sup>i</sup>z ∈ L for all i ≥ 0, |y| &gt; 0, |xy| ≤ p. Pick s so that |xy| ≤ p traps y in the first block (e.g. 0<sup>p</sup>1<sup>p</sup>).</li>
<li><b>Context-free:</b> s = uvxyz, uv<sup>i</sup>xy<sup>i</sup>z ∈ L, |vy| &gt; 0, |vxy| ≤ p. Classic: a<sup>p</sup>b<sup>p</sup>c<sup>p</sup>.</li>
<li><b>Why the CFL lemma holds:</b> a long enough string has a tall parse tree, so some variable A repeats on one root-to-leaf path. The upper A yields vxy and the lower A yields x. Repeating the A…A part gives uv<sup>2</sup>xy<sup>2</sup>z; removing it gives uxz. So uv<sup>i</sup>xy<sup>i</sup>z ∈ L for all i ≥ 0.</li>
<li>Satisfying the lemma does NOT prove regular. An accepted string of length ≥ #states means L is infinite.</li>
</ul>

<h3>CFGs, CNF, parsing</h3>
<ul>
<li><b>Derivation:</b> ⇒ replaces one variable using a rule. <b>Leftmost derivation:</b> always replace the leftmost variable. <b>Parse tree:</b> root = start variable, internal nodes = variables, leaves = terminals or ε. <b>Yield:</b> the leaves read left to right, the string derived.</li>
<li><b>Ambiguity example (review):</b> E → E + E | E * E | (E) | x | y | z gives x + y + z two leftmost derivations, so it is ambiguous.</li>
<li><b>Theorem:</b> every context-free language (without ε) has a grammar in Chomsky Normal Form.</li>
<li><b>CNF conversion order:</b> (1) eliminate ε-productions (find the <b>nullable</b> variables, those with A ⇒<sup>*</sup> ε, and add copies of rules without them), (2) eliminate unit productions A → B, (3) replace terminals in long right sides with new variables (A → aB becomes A → XB, X → a), (4) break right sides longer than 2 into chains of two variables.</li>
<li><b>Useless variable X:</b> Type 1: X generates no terminal string. Type 2: X is unreachable from S. Remove type 1 first, then type 2.</li>
<li><b>CNF:</b> A → BC or A → a; start variable not on any right side; only S → ε allowed. Derivation of a length-n string takes 2n − 1 steps, which makes A<sub>CFG</sub> decidable (CYK is O(n³)).</li>
<li><b>Simplify:</b> remove non-generating (type 1), then unreachable (type 2), ε-rules, unit rules.</li>
<li><b>Ambiguous:</b> some string has two parse trees (leftmost derivations). CNF can still be ambiguous.</li>
<li><b>Left recursion:</b> A → Aα | β becomes A → βA', A' → αA' | ε. <b>Left factoring:</b> A → ab | ac becomes A → aA', A' → b | c.</li>
<li><b>FIRST(α):</b> terminals that can start α (add ε if α is nullable). <b>FOLLOW(A):</b> terminals that can appear right after A (start symbol gets $). For B → αAβ: add FIRST(β) − ε to FOLLOW(A), and if β is nullable, add FOLLOW(B).</li>
<li><b>LL(1) table:</b> put A → α in M[A, t] for t ∈ FIRST(α), and if α is nullable also for t ∈ FOLLOW(A). LL(1) means no cell holds two rules. Left-recursive or ambiguous grammars are never LL(1).</li>
<li>Palindromes: S → 0S0 | 1S1 | ε (even), add | 0 | 1 for all palindromes. Balanced parentheses: S → SS | (S) | ε.</li>
</ul>

<h3>Closure properties</h3>
<table class="cs"><thead><tr><th></th><th>∪</th><th>∘</th><th>*</th><th>∩</th><th>complement</th></tr></thead><tbody>
<tr><td>Regular</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>Context-free</td><td>✓</td><td>✓</td><td>✓</td><td>✗</td><td>✗</td></tr>
<tr><td>Decidable</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>Recognizable</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✗</td></tr>
</tbody></table>
<p>CFL ∩ regular is CF. CFL ∩ CFL counterexample: a<sup>n</sup>b<sup>n</sup>c<sup>m</sup> ∩ a<sup>m</sup>b<sup>n</sup>c<sup>n</sup> = a<sup>n</sup>b<sup>n</sup>c<sup>n</sup>.</p>

<h3>Hierarchy and examples</h3>
<ul>
<li>Regular ⊂ CFL ⊂ decidable (recursive) ⊂ recognizable (RE) ⊂ all languages.</li>
<li>CF, not regular: 0<sup>n</sup>1<sup>n</sup>, ww<sup>R</sup>. Decidable, not CF: 0<sup>n</sup>1<sup>n</sup>2<sup>n</sup>, ww. Recognizable, not decidable: A<sub>TM</sub>, PCP, NE<sub>TM</sub>. Not recognizable: complement of A<sub>TM</sub>, L<sub>d</sub>.</li>
<li>L and its complement both recognizable ⇔ L decidable.</li>
<li>TM-equivalent: multi-tape, non-deterministic (BFS of the computation tree, never DFS), 2-stack PDA, write-once TM, counter machines. Weaker: LBA, a TM limited to the first N squares.</li>
<li>Church–Turing thesis: our intuitive notion of algorithm = TM algorithm.</li>
</ul>

<h3>Turing machines and computability</h3>
<ul>
<li><b>Parts of a TM:</b> a tape holding the string, a head that reads and writes one cell and moves L or R, and a finite control that changes state based on what it reads.</li>
<li><b>Recursive (decidable):</b> L is accepted by a TM that halts on <b>every</b> input: accept if w ∈ L, reject (halt) otherwise.</li>
<li><b>Recursively enumerable (RE, recognizable):</b> L is accepted by a TM that halts and accepts when w ∈ L; when w ∉ L it may reject or loop forever.</li>
<li><b>Non-RE:</b> no TM accepts it, so no computer can solve it. Example: the diagonal language L<sub>d</sub> = {w<sub>i</sub> | TM T<sub>i</sub> does not accept w<sub>i</sub>}. Recursive ⊂ RE ⊂ all languages.</li>
<li><b>Turing's thesis (1930s):</b> any computation carried out by mechanical means can be performed by a Turing machine.</li>
<li><b>Computing functions:</b> a TM can be used as a transducer: the input is on the tape at the start and the output is what's left when it halts (e.g. add 1 in unary or binary, add or compare numbers, convert unary ↔ binary). TMs combine like blocks: e.g. a Comparer, then an Adder or Eraser, computes f(x, y) = x + y if x > y, else 0.</li>
<li><b>Encoding a TM as a binary string:</b> 0 → "0", 1 → "10", comma → "110", R → "1110", L → "11110", arrow → "111110". Each TM becomes a string, so TMs can be listed T<sub>1</sub>, T<sub>2</sub>, … and are countable, and a TM can take another TM as input (universal TM).</li>
<li><b>Diagonalization:</b> list every TM in rows and every string in columns, with entry 1 if T<sub>i</sub> accepts w<sub>j</sub>. Flipping the diagonal gives a row that differs from every T<sub>i</sub>, so it is no TM's language: that row is L<sub>d</sub>.</li>
<li><b>PCP:</b> given lists A = w<sub>1</sub>…w<sub>k</sub> and B = x<sub>1</sub>…x<sub>k</sub>, is there a sequence i<sub>1</sub>, …, i<sub>m</sub> (m ≥ 1, repeats allowed) with w<sub>i1</sub>…w<sub>im</sub> = x<sub>i1</sub>…x<sub>im</sub>? Each (w<sub>i</sub>, x<sub>i</sub>) is a corresponding pair (domino). PCP is undecidable but RE.</li>
<li><b>Grammars from PCP:</b> G<sub>u</sub>: S<sub>u</sub> → w<sub>i</sub>S<sub>u</sub>i | w<sub>i</sub>i, and G<sub>v</sub> the same with x<sub>i</sub> (the index symbols record which dominoes were used). A PCP match gives a string both generate. So these are <b>undecidable</b>: is a CFG ambiguous (use S → S<sub>u</sub> | S<sub>v</sub>), and are two CFGs' languages disjoint.</li>
</ul>

<h3>Decidability toolkit</h3>
<ul>
<li>Decidable: A<sub>DFA</sub>, E<sub>DFA</sub>, EQ<sub>DFA</sub>, A<sub>CFG</sub>, E<sub>CFG</sub>, A<sub>LBA</sub>, CLIQUE (brute force), 3-SAT.</li>
<li>Undecidable: A<sub>TM</sub>, HALT<sub>TM</sub>, E<sub>TM</sub>, EQ<sub>TM</sub>, ALL<sub>CFG</sub>, EQ<sub>CFG</sub>, PCP, INF/FINITE/ONE/ODD<sub>TM</sub>.</li>
<li><b>Reduction template:</b> assume R decides X. On ⟨M, w⟩ build M' that ignores its input and runs M on w (so L(M') is Σ<sup>*</sup> or ∅). Ask R about M', which decides A<sub>TM</sub>. Contradiction.</li>
<li><b>Recognizers for "there exists…":</b> BFS by size or dovetail (PCP, NE<sub>TM</sub>).</li>
<li><b>Countable:</b> finite, or a bijection with ℕ. Countable: TMs, strings, ℚ, decidable languages. Uncountable: ℝ, infinite binary strings, all languages over any alphabet. Diagonalization: flip the i-th bit of the i-th string.</li>
</ul>

<h3>Complexity (definitions and steps only)</h3>
<ul>
<li><b>Big-O:</b> f(n) is O(g(n)) if |f(n)| ≤ c·|g(n)| for all n > n<sub>0</sub>, for some constants c and n<sub>0</sub>. To prove it, give c and n<sub>0</sub>. <b>Tractable</b> = has a polynomial-time algorithm, O(p(n)) for some polynomial p.</li>
<li><b>Costs from the review:</b> binary search lg n; merge sort n lg n; quicksort n lg n on average (n² worst case); TSP by dynamic programming n²2<sup>n</sup>; brute-force TSP n!; maximum flow n³.</li>
<li><b>Decision vs optimization (L17):</b> "Is there a TSP route of cost &lt; X?" and "Can G be coloured with X colours?" are decision versions: hard to solve, <b>easy to verify</b> (in NP, NP-complete). "What is the least-cost route / fewest colours?" are optimization versions: hard to solve, <b>hard to verify</b>.</li>
<li><b>P:</b> decision problems decidable in polynomial time. <b>NP:</b> poly-time verifiable from a certificate (= poly-time NTM). P ⊆ NP; P = NP is open.</li>
<li><b>NP-hard:</b> every NP problem reduces to it. <b>NP-complete:</b> in NP AND NP-hard.</li>
<li><b>A ≤<sub>p</sub> B:</b> x ∈ A ⇔ f(x) ∈ B, with f poly-time, so B is at least as hard as A. Always reduce FROM the known NP-complete problem TO the new one.</li>
<li><b>Steps:</b> (1) B ∈ NP (certificate + checker), (2) pick a known NPC A, (3) build f, (4) prove both directions. Steps 2–4 alone show NP-hard.</li>
<li>Cook–Levin: SAT / CIRCUIT-SAT is NP-complete. Chain: SAT → 3-SAT → VERTEX-COVER / CLIQUE / SUBSET-SUM → PARTITION, HAM-CYCLE.</li>
<li><b>SAT:</b> is a Boolean formula satisfiable? <b>3-SAT:</b> CNF with 3 literals per clause. <b>Vertex cover:</b> k vertices touching every edge. <b>Clique:</b> k pairwise-adjacent vertices. <b>Independent set:</b> no edges among them. <b>Dominating set:</b> every vertex is in the set or adjacent to it.</li>
<li>In P: Euler cycle, 2-SAT, shortest path (decision version), a clique of a FIXED size k (O(n<sup>k</sup>)), primality. "Find the max…" is not a decision problem, so it is not in P or NP.</li>
<li>Big-O: lg n &lt; n &lt; n lg n &lt; n² &lt; n<sup>8</sup> &lt; n<sup>lg n</sup> &lt; (1+ε)<sup>n</sup> &lt; 2<sup>n</sup> = Θ(2<sup>n+1</sup>) &lt; n! &lt; (n+1)! &lt; n<sup>n</sup>.</li>
</ul>

<h3>Logic (F26)</h3>
<ul>
<li>Sound: every theorem is true. Complete: every truth is a theorem. A theory with a model is consistent. Independence: find a model where one axiom holds and the other doesn't. Truth = semantic; provability = syntactic.</li>
<li>MP: P→Q, P ⊢ Q. MT: P→Q, ¬Q ⊢ ¬P. DS: P∨Q, ¬P ⊢ Q. HS: P→Q, Q→R ⊢ P→R. Impl: P→Q ≡ ¬P∨Q. De Morgan. Absorption: P∧(P∨Q) ≡ P.</li>
</ul>`;

// Worked examples: each step teaches, then asks one cell. q = [stem, [options], correctIndex, why]
window.WORKED = [
{title:'Subset construction (NFA → DFA)',
 setup:`NFA N over {0,1}: states A (start), B, C (accept).<br>δ(A,0) = {A, B}, δ(A,1) = {A}, δ(B,1) = {C}. All other moves go to ∅. (L(N) = strings ending in 01.)<br>Each DFA state is a <i>set</i> of NFA states. Start at {A} and only build the states you can reach.`,
 steps:[
 ['From {A} on 0, which states can N be in?',['{A}','{B}','{A, B}','{A, B, C}'],2,'δ(A,0) = {A, B}.'],
 ['From {A} on 1?',['{A}','∅','{A, C}','{C}'],0,'δ(A,1) = {A}, so {A} loops on 1.'],
 ['From {A, B} on 1?',['{A}','{A, C}','{C}','{A, B}'],1,'Take the union: δ(A,1) ∪ δ(B,1) = {A} ∪ {C} = {A, C}.'],
 ['From {A, B} on 0?',['{A, B}','{A}','{B}','∅'],0,'δ(A,0) ∪ δ(B,0) = {A, B} ∪ ∅.'],
 ['From {A, C} on 0?',['{A, C}','{A, B}','{C}','∅'],1,'δ(A,0) ∪ δ(C,0) = {A, B} ∪ ∅.'],
 ['Which DFA states are accepting?',['{A} only','{A, B}','Any set containing C, so {A, C}','All of them'],2,'A DFA state accepts if it contains at least one NFA accept state.'],
 ['How many DFA states are reachable (out of 2³ = 8 possible)?',['2','3','4','8'],1,'{A}, {A, B}, {A, C}. The other subsets are never reached, so you never draw them.']
 ]},
{title:'DFA minimization (partition refinement)',
 setup:`DFA over {0,1}: start A, accepting {C, D}.<br>A: 0→B, 1→C &nbsp;·&nbsp; B: 0→A, 1→D &nbsp;·&nbsp; C: 0→D, 1→A &nbsp;·&nbsp; D: 0→C, 1→B.<br>Repeat until stable: split a block if some input sends two of its states into different blocks.`,
 steps:[
 ['What is the starting partition?',['{A},{B},{C},{D}','{A,B},{C,D}: non-accepting vs accepting','{A,C},{B,D}','{A,B,C,D}'],1,'Always start by splitting accepting from non-accepting states.'],
 ['Check A vs B. On 0: A→B and B→A. On 1: A→C and B→D. Do they split?',['Yes, they go to different states','No: on each input they land in the same BLOCK ({A,B} on 0, {C,D} on 1)','Yes, because B isn\'t the start state','Can\'t tell'],1,'Only the block matters, not the exact state.'],
 ['Check C vs D. On 0: C→D, D→C. On 1: C→A, D→B. Split?',['No, the same blocks ({C,D}, {A,B})','Yes','Only on input 1','Only on input 0'],0,'Both stay inside the same blocks, so nothing splits.'],
 ['How many states does the minimal DFA have?',['1','2','3','4'],1,'The partition is stable at {A,B}, {C,D}.'],
 ['In the minimal DFA, where does block {A,B} go on input 1?',['{A,B}','{C,D}','Nowhere','Both'],1,'A→C and B→D, and both are in {C,D}.'],
 ['What does this machine compute?',['Strings with an odd number of 1s','Strings ending in 1','Even length','Strings containing 11'],0,'0 never moves you between blocks, and 1 always does. Start is non-accepting, so you accept after an odd number of 1s.']
 ]},
{title:'Nullable / FIRST / FOLLOW and the LL(1) table',
 setup:`Grammar (Lecture 9): Z → X Y Z | d &nbsp;·&nbsp; Y → c | ε &nbsp;·&nbsp; X → a | b Y e.<br>Compute nullable, then FIRST, then FOLLOW (iterate until nothing changes), then fill the table.`,
 steps:[
 ['Which nonterminals are nullable?',['Y only','Y and Z','X and Y','None'],0,'Only Y has an ε-rule. Z → XYZ needs X, which always produces a terminal.'],
 ['FIRST(X) = ?',['{a}','{a, b}','{a, b, c}','{b, e}'],1,'From X → a and X → bYe.'],
 ['FIRST(Z) = ?',['{d}','{a, b}','{a, b, d}','{a, b, c, d}'],2,'Z → XYZ starts with FIRST(X) = {a, b}, and X isn\'t nullable, so stop there. Add d from Z → d.'],
 ['FOLLOW(X) = ?',['{c}','{c, e}','{a, b, c, d}','{$}'],2,'In Z → X·Y·Z: FIRST(Y) = {c}, and since Y is nullable, add FIRST(Z) = {a, b, d}.'],
 ['FOLLOW(Y) = ?',['{a, b, d, e}','{c}','{e}','{a, b, c, d, e}'],0,'Z → XY·Z gives FIRST(Z) = {a, b, d}, and X → bY·e gives e.'],
 ['Table cell M[Z, a] = ?',['Z → d','Z → XYZ','error','both'],1,'a ∈ FIRST(XYZ).'],
 ['Table cell M[Y, d] = ?',['Y → c','Y → ε','error','conflict'],1,'d ∈ FOLLOW(Y) and Y → ε is nullable.'],
 ['Table cell M[X, b] = ?',['X → a','X → bYe','error','X → ε'],1,'b ∈ FIRST(bYe).'],
 ['Is this grammar LL(1)?',['Yes, no cell has two rules','No, Z conflicts on a','No, Y conflicts on c','No, it is left-recursive'],0,'Y → c fills only column c, and Y → ε fills a, b, d, e, so nothing overlaps.']
 ]},
{title:'Predictive parse trace',
 setup:`E → TE' &nbsp;·&nbsp; E' → +TE' | ε &nbsp;·&nbsp; T → FT' &nbsp;·&nbsp; T' → ∗FT' | ε &nbsp;·&nbsp; F → (E) | id<br>Parse <b>id + id $</b>. The stack starts as $E (top on the right). At each step: if the top is a terminal, match it; otherwise replace it using M[top, next input].`,
 steps:[
 ['Stack $E, input id+id$. Which rule?',['E → TE\'','E\' → ε','F → id','error'],0,'id ∈ FIRST(TE\').'],
 ['Stack $E\'T, input id+id$. Which rule?',['T → FT\'','T\' → ε','F → id','E\' → +TE\''],0,''],
 ['Stack $E\'T\'F, input id+id$. Next?',['F → (E)','F → id, then match id','pop E\'','error'],1,'After matching, the stack is $E\'T\' and the input is +id$.'],
 ['Stack $E\'T\', input +id$. Which rule?',['T\' → ∗FT\'','T\' → ε','error','E\' → +TE\''],1,'+ ∈ FOLLOW(T\') and T\' is nullable.'],
 ['Stack $E\', input +id$. Which rule?',['E\' → ε','E\' → +TE\'','error','T → FT\''],1,'+ ∈ FIRST(+TE\'). Then match +.'],
 ['After T → FT\', F → id and matching id, the stack is $E\'T\' with input $. What happens next?',['error','T\' → ε, then E\' → ε, then accept on $','T\' → ∗FT\'','match $ immediately'],1,'$ ∈ FOLLOW(T\') and FOLLOW(E\'), so both vanish and $ matches $.']
 ]}
];
