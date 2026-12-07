// F26 course material (Dr. Obimbo): review sheet, lectures, assignments, labs
// ---------- math preliminaries ----------
B('math','F26 Review (relations)',"Let A = {a, b, c} and R = {(a,a), (a,c), (b,b), (c,a), (c,c)}. Then R is:",'d',[
["reflexive, but not symmetric","(a,c) and (c,a) are both present, so it is symmetric."],
["symmetric but not transitive","Check every chain: (a,c),(c,a) ⇒ (a,a) ✓; (c,a),(a,c) ⇒ (c,c) ✓. It is transitive."],
["transitive but not an equivalence relation","It is also reflexive and symmetric."],
["an equivalence relation","Correct. Reflexive (aa, bb, cc), symmetric (ac/ca), and transitive. The classes are {a, c} and {b}."],
["None of the above",""]],
"Equivalence relation = reflexive + symmetric + transitive.");

B('math','F26 A1 Q5',"R = {(x, y) | x, y ∈ ℕ and x + y + 1 is odd}. Is R an equivalence relation?",'a',[
["Yes. x + y + 1 is odd ⇔ x + y is even ⇔ x and y have the same parity, and 'same parity' is reflexive, symmetric and transitive","Correct."],
["No, it isn't reflexive","x + x + 1 = 2x + 1 is always odd, so it is reflexive."],
["No, it isn't symmetric","Addition is commutative."],
["No, it isn't transitive","Same parity is transitive."]],"");

B('math','F26 Review (sets #8)',"TRUE or FALSE: {∅} ∩ {177, {∅}, {∅, {∅}}} = {∅}",'b',[
["TRUE","The only element of {∅} is ∅. Is ∅ itself an element of the second set? Its elements are 177, {∅} and {∅,{∅}}, and none of them is ∅."],
["FALSE","Correct. The intersection is ∅ (the empty set), not {∅}."]],
"Element (∈) vs subset (⊆): {∅} ≠ ∅.");

B('math','F26 Review (sets #10–14)',"Which statement is <b>false</b>?",'b',[
["∅ ⊆ ∅","True. The empty set is a subset of every set."],
["∅ ∈ ∅","Correct choice. False, since ∅ has no elements at all."],
["∅ ∈ {∅}","True. {∅} has exactly one element, ∅."],
["∅ ⊆ {∅}","True. ∅ is a subset of everything."]],"");

B('math','F26 Review (sets #9)',"TRUE or FALSE: {(1,2), (x,x), (x,y), (y,1)} ⊆ {1, x, 2, y} × {2, y, 1, x}",'a',[
["TRUE","Correct. Each pair's first entry is in {1, x, 2, y} and its second entry is in {2, y, 1, x}."],
["FALSE",""]],"");

B('math','F26 A1 Q1d',"What is {n | n ∈ ℕ and n = 2n + 1}?",'c',[
["{−1}","−1 solves the equation but isn't a natural number."],
["{1}","1 ≠ 3."],
["∅","Correct. n = 2n + 1 ⇒ n = −1 ∉ ℕ."],
["ℕ",""]],"");

B('math','F26 A1 Q1',"{…, −27, −8, −1, 0, 1, 8, 27, …} is best described as:",'b',[
["The odd integers","0 and 8 are in the set."],
["The perfect cubes: {n | n = m³ for some integer m}","Correct."],
["The perfect squares","Squares can't be negative."],
["Powers of 3",""]],"");

B('math','F26 Review (sets)',"If |A| = n, how many elements does the power set P(A) have?",'c',[
["n",""],["n²",""],["2^n","Correct. Each element is either in or out of a subset."],["n!",""]],"");

B('math','F26 A1 Q6',"Which expression equals the symmetric difference (X − Y) ∪ (Y − X)?",'a',[
["(X ∪ Y) − (X ∩ Y)","Correct. Elements in exactly one of the two sets."],
["(X ∩ Y) − (X ∪ Y)","Always ∅."],
["X ∪ Y","Includes the overlap."],
["complement(X ∩ Y)","Also includes elements outside both sets."]],"");

B('math','F26 A1 Q4',"Inductive step for 'for all n ≥ 1, 5 | (7^n − 2^n)'. Which identity makes it work?",'b',[
["7^{n+1} − 2^{n+1} = (7 − 2)^{n+1}","False algebra."],
["7^{n+1} − 2^{n+1} = 7(7^n − 2^n) + 5·2^n","Correct. 5 divides the first term by the inductive hypothesis, and the second term is a multiple of 5."],
["7^{n+1} − 2^{n+1} = 7^n − 2^n + 5","False."],
["7^{n+1} − 2^{n+1} = 2(7^n − 2^n)",""]],"");

B('math','F26 Review (induction)',"To prove every amount ≥ 8¢ can be made from 3¢ and 5¢ coins by (strong) induction, which base cases are needed?",'c',[
["8 only","The step n → n + 3 needs three consecutive starting points."],
["8 and 9",""],
["8, 9 and 10 (3+5, 3+3+3, 5+5), then n ⇒ n + 3 by adding a 3¢ coin","Correct."],
["0",""]],"");

B('math','F26 A1 Q3',"Σ_{i=1}^{n} i³ equals:",'b',[
["n(n+1)/2",""],
["n²(n+1)²/4","Correct. It is (n(n+1)/2)², which you prove by induction."],
["n(n+1)(2n+1)/6","That is Σ i²."],
["n⁴/4","Only the leading term."]],"");

// ---------- automata (F26 coverage) ----------
B('reg','F26 Review (DFA def)',"In the DFA 5-tuple (Q, Σ, δ, q0, F), which is correct?",'a',[
["δ : Q × Σ → Q; exactly one start state; F ⊆ Q (zero or more final states)","Correct."],
["δ : Q × Σ → P(Q)","That is an NFA."],
["There can be several start states",""],
["F must be non-empty","F may be empty, giving L = ∅."]],"");

B('reg','F26 Review (subset construction)',"The subset construction converts an NFA with n states into an equivalent DFA with at most how many states?",'c',[
["n",""],["n²",""],["2^n","Correct. Each DFA state is a subset of the NFA's states."],["n!",""]],"");

B('reg','F26 subset construction',"In the subset construction for an ε-NFA, the DFA's start state is:",'b',[
["{q0}","Must include everything reachable by ε-moves."],
["ε-closure(q0)","Correct. q0 plus every state reachable from it by ε-transitions."],
["The set of all NFA states",""],
["F",""]],"");

B('reg','F26 Review (Thompson)',"The Thompson construction is used to:",'c',[
["Minimize a DFA",""],
["Convert an NFA to a DFA","That is the subset construction."],
["Build an ε-NFA from a regular expression, using small fragments for union, concatenation and star","Correct."],
["Convert a CFG to CNF",""]],"");

B('reg','F26 Review (minimization)',"In the DFA minimization algorithm (table-filling / partition refinement), the first partition is:",'a',[
["Accepting states vs. non-accepting states","Correct. Then blocks are split whenever some input sends two states into different blocks."],
["Each state in its own block",""],
["States reachable vs. unreachable","Unreachable states are removed beforehand, but that isn't the first partition."],
["By number of outgoing edges",""]],"");

B('reg','F26 minimization',"Two DFA states p and q are <b>equivalent</b> (can be merged) when:",'b',[
["They have the same outgoing labels",""],
["For every string w, δ(p, w) ∈ F ⇔ δ(q, w) ∈ F","Correct. No string distinguishes them."],
["They are both accepting","Necessary but not enough."],
["They are adjacent",""]],"");

B('reg','F26 A2 Q1',"DFA with start q3, accept {q4}, δ(q3,c) = δ(q3,f) = δ(q3,s) = q2, δ(q2,a) = q1, δ(q1,t) = q4 (all other moves go to a dead state). L(M) = ?",'b',[
["{cat}",""],
["{cat, fat, sat}","Correct. Paths q3 →(c|f|s) q2 →a q1 →t q4."],
["(c ∪ f ∪ s)a^*t","There is no loop on a."],
["{cats, fats}",""]],"");

B('reg','F26 A2 Q2a',"Regex for {w ∈ {0,1}^* | |w| ≥ 3 and the third symbol is 1}:",'a',[
["ΣΣ1Σ^*","Correct."],["Σ^*1ΣΣ","That says the third symbol from the <i>end</i> is 1."],["1Σ^*",""],["ΣΣ1",""]],"");

B('reg','F26 A2 Q5',"Which strings are members of (ε ∪ 0)·1 ?",'c',[
["ε and 0","They don't end in 1."],
["1 and 11",""],
["1 and 01","Correct. The language is exactly {1, 01}."],
["01 and 001",""]],"");

B('reg','F26 A2 Q2c',"How many states does a minimal DFA for {w ∈ {0,1}^* | w ∉ {11, 111}} need?",'c',[
["3",""],
["4",""],
["5","Correct. Track the prefixes ε, 1, 11, 111 (11 and 111 are the only non-accepting ones), plus a 'too long or contains 0' accept sink. These five states are pairwise distinguishable."],
["2",""]],"");

// ---------- CFG / parsing (F26) ----------
B('parse','F26 L07 (left recursion)',"Why must left recursion (e.g. E → E + T) be removed before writing a recursive-descent / predictive parser?",'b',[
["It makes the grammar ambiguous","Not necessarily."],
["E() calls E() again before consuming any token, so it recurses forever (stack overflow)","Correct."],
["Left recursion generates a non-context-free language",""],
["It slows the parser by a constant factor",""]],"");

B('parse','F26 L07 · Lab 6 Q1.1',"Remove the left recursion from A → Ad | Ae | aB | ac.",'a',[
["A → aBA' | acA';  A' → dA' | eA' | ε","Correct. A → Aα | β becomes A → βA', A' → αA' | ε."],
["A → dA | eA | aB | ac","That changes the language, putting d and e in front."],
["A → aBA | acA | d | e",""],
["A' → Ad | Ae;  A → aB | ac","Still left-recursive through A'."]],
"A → Aα | β  ⟹  A → βA',  A' → αA' | ε.");

B('parse','F26 L07 (left factoring)',"Left factoring A → ab | ac gives:",'c',[
["A → a | b | c",""],
["A → ab;  A → ac",""],
["A → aA';  A' → b | c","Correct. Factor out the common prefix so one token of lookahead is enough."],
["A → A'a;  A' → b | c",""]],"");

B('parse','F26 L09 parse tables',"Grammar: Z → XYZ | d;  Y → c | ε;  X → a | bYe. Which nonterminal(s) are <b>nullable</b>?",'b',[
["Z and Y","Z → XYZ needs X, which isn't nullable, and Z → d isn't nullable."],
["Y only","Correct. Y → ε."],
["X and Y","X → a | bYe always produces a terminal."],
["None",""]],"");

B('parse','F26 L09 parse tables',"Grammar: Z → XYZ | d;  Y → c | ε;  X → a | bYe. FIRST(Z) = ?",'c',[
["{d}","Also add FIRST(X), since Z → XYZ."],
["{a, b}",""],
["{a, b, d}","Correct. FIRST(X) = {a, b} through XYZ, plus d."],
["{a, b, c, d}","X isn't nullable, so Y's c never comes first."]],"");

B('parse','F26 L09 parse tables',"Grammar: Z → XYZ | d;  Y → c | ε;  X → a | bYe. FOLLOW(X) = ?",'d',[
["{c}","Y is nullable, so whatever follows Y also follows X."],
["{c, e}","e follows Y, not X."],
["{a, b, d}",""],
["{a, b, c, d}","Correct. In Z → X Y Z: FIRST(Y) = {c}, and since Y is nullable, FIRST(Z) = {a, b, d}."]],"");

B('parse','F26 L09 parse tables',"Grammar: Z → XYZ | d;  Y → c | ε;  X → a | bYe. FOLLOW(Y) = ?",'a',[
["{a, b, d, e}","Correct. Z → XY<b>Z</b> gives FIRST(Z) = {a, b, d}, and X → bY<b>e</b> gives e."],
["{c}",""],
["{e}","Missing FIRST(Z)."],
["{$}","Nothing ends with Y at the end of the start production."]],"");

B('parse','F26 L09 parse tables',"Rule for filling LL(1) table entry M[X, T] with production X → s:",'b',[
["Put it in M[X, T] for every T in FOLLOW(X)","Only when s is nullable."],
["Put it in M[X, T] for each T ∈ FIRST(s); if s is nullable, also for each T ∈ FOLLOW(X)","Correct."],
["Put it in M[X, T] for every terminal T",""],
["Put it in M[X, T] for T ∈ FIRST(X) ∩ FOLLOW(X)",""]],"");

B('parse','F26 L09 parse tables',"For Z → XYZ | d;  Y → c | ε;  X → a | bYe, what is in table cell M[Y, e]?",'b',[
["Y → c",""],
["Y → ε","Correct. e ∈ FOLLOW(Y) and Y → ε is nullable."],
["empty (error)",""],
["Both Y → c and Y → ε (conflict)","c ∉ FOLLOW(Y) and e ∉ FIRST(c), so there's no conflict."]],"");

B('parse','F26 L09',"A grammar is <b>LL(1)</b> when:",'c',[
["It has no ε-productions",""],
["It is in Chomsky normal form",""],
["Its predictive parse table has at most one production in every cell","Correct."],
["It is unambiguous","Necessary but not sufficient."]],"");

B('parse','F26 L09',"Which grammar can <b>never</b> be LL(1)?",'a',[
["Any left-recursive grammar (e.g. E → E + T | T)","Correct. Both productions of E share FIRST(T), which causes a table conflict."],
["E → TE';  E' → +TE' | ε","This is the standard LL(1) version."],
["S → aS | b",""],
["S → (S) | ε",""]],"");

B('parse','F26 Lab 6 (expr grammar)',"For E → TE';  E' → +TE' | ε;  T → FT';  T' → ∗FT' | ε;  F → (E) | id: FIRST(E) = ?",'b',[
["{+, ∗}",""],
["{(, id}","Correct. FIRST(E) = FIRST(T) = FIRST(F)."],
["{(, id, ε}","E isn't nullable."],
["{), $}","That is FOLLOW(E)."]],"");

B('parse','F26 Lab 6 (expr grammar)',"Same grammar: FOLLOW(T') = ?",'c',[
["{∗, ε}","That is FIRST(T')."],
["{), $}","That is FOLLOW(E)."],
["{+, ), $}","Correct. FOLLOW(T') = FOLLOW(T) = FIRST(E') − ε ∪ FOLLOW(E')."],
["{∗, +, ), $}","That is FOLLOW(F)."]],"");

B('parse','F26 Lab 6 (expr grammar)',"Same grammar: FOLLOW(F) = ?",'d',[
["{∗}",""],["{+, ∗}",""],["{), $}",""],
["{∗, +, ), $}","Correct. FIRST(T') − ε gives ∗, and since T' is nullable, FOLLOW(T) = {+, ), $} is added."]],"");

B('parse','F26 Lab 6 (expr grammar)',"Same grammar: which production goes in M[E', )] ?",'b',[
["E' → +TE'",""],
["E' → ε","Correct. ) ∈ FOLLOW(E') and E' → ε."],
["error",""],
["E → TE'",""]],"");

B('parse','F26 Lab 6 Q3.1',"Tracing the LL(1) parser on a ∗ (c + d)$ from stack $E: after E → TE' and T → FT' the stack is $E'T'F. What happens next?",'a',[
["Use F → a, then match a; the stack becomes $E'T' with input ∗(c+d)$","Correct. M[F, a] = F → a."],
["Use T' → ∗FT' immediately","F is on top of the stack, so it must be expanded first."],
["Pop E'",""],
["Error, since a isn't in FIRST(E)","a is in FIRST(E)."]],"");

B('parse','F26 L06',"A variable X is <b>useless</b> if:",'c',[
["X appears in only one rule",""],
["X → ε",""],
["(Type 1) X derives no terminal string, or (Type 2) X is unreachable from S","Correct."],
["X is left-recursive",""]],"");

B('parse','F26 Lab 6 Q2',"When simplifying a CFG, in which order should useless symbols be removed?",'a',[
["First non-generating (type 1), then unreachable (type 2)","Correct. Removing type-1 symbols can make others unreachable, so the reverse order may leave junk behind."],
["First unreachable, then non-generating",""],
["The order doesn't matter","It does."],
["Remove unit rules first",""]],"");

B('parse','F26 Review (simplification)',"Which three kinds of productions/variables are removed when simplifying a CFG (before CNF)?",'b',[
["Terminals, variables, start symbol",""],
["Useless variables, ε-productions (A → ε), unit productions (A → B)","Correct."],
["Left recursion, ambiguity, ε",""],
["Long rules only",""]],"");

B('parse','F26 L07 (Sipser 2.x o)',"S → aTb | bTa;  T → XTX | X | ε;  R → XRX | S (X = a | b). What is L(G)?",'c',[
["All palindromes",""],
["All strings of even length",""],
["All non-palindromes { w | w ≠ w^R }","Correct. A mismatched symmetric pair is forced somewhere."],
["{ab, ba}",""]],"");

B('parse','F26 Review (ambiguity)',"Why is E → E + E | E ∗ E | (E) | x | y | z ambiguous?",'a',[
["x + y + z has two different leftmost derivations / parse trees","Correct."],
["It has ε-rules",""],
["It is left-recursive","Left recursion alone isn't ambiguity."],
["It generates an infinite language",""]],"");

B('parse','F26 A3 Q2a',"Which CFG generates {w ∈ {0,1}^* | w has equally many 0s and 1s}?",'b',[
["S → 0S1 | ε","Only 0^n1^n."],
["S → 0S1S | 1S0S | ε","Correct."],
["S → 01 | 10 | SS","Misses ε."],
["S → 0S | 1S | ε","All strings."]],"");

B('parse','F26 Lab 6 FLEX',"FLEX rules in order: [a-zA-Z][a-zA-Z0-9]* → ID, then \"if\" → IF, \"while\" → WHILE. Why is IF never returned?",'c',[
["FLEX always picks the shortest match",""],
["Keywords need quotes",""],
["Longest match ties (\"if\" matches 2 chars for both), and on a tie the first-listed rule (ID) wins","Correct. Move the keyword rules above the ID rule."],
["IF is a reserved token",""]],"");

// ---------- PDA / CFL pumping (F26) ----------
B('cfl','F26 L07',"In F26 notes a PDA is a 6-tuple (Q, Σ, Γ, δ, q0, F). An instantaneous description (ID) is:",'b',[
["(q, w)",""],
["(q, w, γ): current state, remaining input, stack contents","Correct."],
["(q, Γ, F)",""],
["(tape, state, head)","That is a TM configuration."]],"");

B('cfl','F26 L07 (DPDA)',"Which condition makes a PDA <b>deterministic</b>?",'a',[
["For every q, a, Z there is at most one move, and if δ(q, ε, Z) is non-empty then δ(q, a, Z) is empty for every a ∈ Σ","Correct. No choice between moves, and no choice between an ε-move and reading a symbol."],
["It has no ε-transitions at all","DPDAs may use ε-moves."],
["It has one accept state",""],
["The stack alphabet equals Σ",""]],"");

B('cfl','F26 Lab 6 PDA',"Which PDA idea recognizes {a^ib^jc^i | i ≥ 0, j > 0}?",'b',[
["Push on a, pop on b",""],
["Push on each a; read b's (at least one) without touching the stack; pop one per c; accept on the $ bottom marker","Correct."],
["Push on b, pop on c",""],
["It isn't context-free",""]],"");

B('pump','F26 Review (CFL pumping)',"The pumping lemma for <b>context-free</b> languages splits s (|s| ≥ p) into:",'c',[
["xyz with |xy| ≤ p and |y| > 0","That is the regular pumping lemma."],
["uvxyz with |uv| ≤ p",""],
["uvxyz with uv^ixy^iz ∈ A for all i ≥ 0, |vy| > 0, |vxy| ≤ p","Correct."],
["uvw with v^i pumped",""]],"");

B('pump','F26 Review (CFL pumping)',"Why does the CFL pumping lemma hold?",'a',[
["In a tall enough parse tree some variable A repeats on a path; the subtree between the two A's can be repeated (or removed)","Correct."],
["Because a DFA has finitely many states","That is the regular version."],
["Because the stack is finite",""],
["Because CFGs are in CNF",""]],"");

B('pump','F26 CFL pumping',"Use the CFL pumping lemma on s = a^pb^pc^p ∈ {a^nb^nc^n}. Why is there always a contradiction?",'b',[
["v and y must both be a's",""],
["|vxy| ≤ p means vxy touches at most two of the three letter-blocks, so pumping changes at most two counts","Correct."],
["s isn't in the language",""],
["p must be even",""]],"");

// ---------- TMs / enumerability (F26) ----------
B('dec','F26 L13 (RE)',"A language is <b>recursively enumerable</b> (RE) if:",'b',[
["Some TM halts on every input and accepts exactly L","That is recursive."],
["Some TM accepts exactly the strings of L (it may reject or loop on strings not in L)","Correct. RE = Turing-recognizable."],
["Some DFA lists L",""],
["L is countable","Every language over Σ is countable, but not every one is RE."]],"");

B('dec','F26 L13 (recursive)',"A language is <b>recursive</b> if:",'a',[
["Some TM halts on all inputs: accepts w ∈ L and rejects w ∉ L","Correct. Recursive = decidable."],
["Some TM accepts L but may loop","That is RE."],
["Its grammar is recursive",""],
["It is infinite",""]],"");

B('dec','F26 L13',"Which inclusion is correct?",'c',[
["RE ⊂ Recursive",""],
["Recursive = RE",""],
["Recursive ⊊ RE ⊊ all languages (there are non-RE languages)","Correct."],
["Non-RE ⊂ RE",""]],"");

B('dec','F26 L13 (Ld)',"L_d = { k | T_k does not accept input k }. Why is L_d not RE?",'b',[
["It is infinite",""],
["Diagonalization: if T_i accepted L_d, then i ∈ L_d ⇔ T_i doesn't accept i ⇔ i ∉ L(T_i) = L_d, a contradiction","Correct."],
["Because T_k can't be encoded",""],
["Because the halting problem is RE",""]],"");

B('dec','F26 L13 (encoding)',"When TMs are enumerated as T1, T2, … by binary encodings, what happens to integers that aren't valid encodings?",'c',[
["They are skipped, so the list has gaps",""],
["They crash the enumeration",""],
["They are treated as a TM with one non-accepting state and no transitions, which accepts nothing","Correct. So every k names some TM."],
["They are treated as a TM that accepts everything",""]],"");

B('tm','F26 L13 (counter machines)',"A stack over Γ = {Z, A, B, C} is stored in one integer x using Z=1, A=2, B=3, C=4 in base 5. Push(y) is x := 5x + y. Why base 5 instead of base 4?",'a',[
["The digit 0 is never used, so the empty stack (x = 0) and stacks with leading symbols stay distinguishable","Correct."],
["Base 4 can't represent 4",""],
["Base 5 is faster",""],
["It must be prime",""]],"");

B('tm','F26 L13',"Which restricted machines have the <b>same</b> power as a basic TM (per the F26 notes)?",'b',[
["One-stack PDA and DFA",""],
["Semi-infinite-tape TM, 2-stack PDA, counter machines","Correct."],
["Linear bounded automata",""],
["NFA with ε-moves",""]],"");

B('tm','F26 L12',"A TM in the F26 lectures is often given as a 'heptuple'. Which component is the <b>blank</b> symbol B?",'c',[
["B ∈ Σ","The blank isn't an input symbol."],
["B ∈ Q",""],
["B ∈ Γ − Σ","Correct."],
["B ∈ F",""]],"");

B('tm','F26 L13',"The palindrome TM: read and erase the first symbol (remember it in state B or C), go right to the end, compare with the last symbol. What is its running time on input length n?",'c',[
["O(n)",""],["O(n log n)",""],["O(n²)","Correct. Each pass crosses about n squares, and there are about n/2 passes."],["O(2^n)",""]],"");

B('tm',"F26 Review (Turing's thesis)","Turing's thesis (1930s) says:",'a',[
["Any computation carried out by mechanical means can be performed by a Turing machine","Correct."],
["TMs are faster than computers",""],
["P ≠ NP",""],
["Every language is RE",""]],"");

B('dec','F26 L17 (PCP)',"PCP instance: A = (10, 011, 101), B = (101, 11, 011). Which index must come <b>first</b> in any solution, and why does this instance have no solution?",'a',[
["Index 1 (10 vs 101, a prefix match). After it, B is always one unmatched 1 ahead; only index 3 keeps it consistent, and it reproduces the same dangling 1 forever","Correct."],
["Index 2",""],
["Index 3",""],
["Any index; it has a solution 1,3,2",""]],"");

B('dec','F26 Review (PCP)',"PCP asks whether there is a sequence of indices i1…im (m ≥ 1) such that:",'b',[
["w_{i1}…w_{im} is a palindrome",""],
["w_{i1}w_{i2}…w_{im} = x_{i1}x_{i2}…x_{im} (top string equals bottom string)","Correct."],
["Each w_i = x_i",""],
["The lists have equal length",""]],"");

// ---------- complexity (F26) ----------
B('cx','F26 A4 Q4d',"An algorithm runs in Θ(n lg n) and solves size 1000 in 14 s. Size 10,000 takes slightly over:",'a',[
["3 mins","Correct. Ratio = (10⁴·lg 10⁴)/(10³·lg 10³) = 10 · 4/3 ≈ 13.3, and 14 × 13.3 ≈ 187 s ≈ 3.1 min."],
["16 mins",""],
["5 mins",""],
["1 Hour",""],
["1 Day",""]],"");

B('cx','F26 A4 Q4e',"Which pair of functions has the <b>same</b> order (Θ)?",'b',[
["n! and (n+1)!","(n+1)! = (n+1)·n!, which grows faster."],
["2^n and 2^{n+1}","Correct. 2^{n+1} = 2·2^n, a constant factor."],
["n lg n and n²/lg n",""],
["n^{lg n} and n^8",""]],"");

B('cx','F26 A4 Q4a–c',"Which statement is <b>false</b>?",'d',[
["3^n ∈ O(n!)","True. n! eventually beats any c^n."],
["2n² + 3n + 5 ∈ Θ(n²)","True."],
["n lg n ∈ Ω(n)","True."],
["n^{lg n} ∈ O(n^8)","Correct choice. False, since n^{lg n} = 2^{(lg n)²} is super-polynomial."]],"");

B('cx','F26 A4 Q4e',"Order these from slowest to fastest growth: n^{lg n}, (1+ε)^n, n^8 (0 < ε < 1).",'c',[
["(1+ε)^n ⊂ n^8 ⊂ n^{lg n}",""],
["n^{lg n} ⊂ n^8 ⊂ (1+ε)^n",""],
["n^8 ⊂ n^{lg n} ⊂ (1+ε)^n","Correct. Polynomial < quasi-polynomial 2^{lg² n} < exponential."],
["They are all equal",""]],"");

B('cx','F26 Review (complexity)',"Match the typical complexities: binary search, merge sort, TSP by dynamic programming.",'b',[
["n, n², 2^n",""],
["lg n, n lg n, n²2^n","Correct."],
["lg n, n², n!",""],
["1, n, n²",""]],"");

B('cx','F26 NP Reductions',"The Cook–Levin theorem states:",'a',[
["CIRCUIT-SAT (equivalently SAT) is NP-complete, proved from scratch since every NP verifier can be built as a circuit","Correct. It is the root of every reduction chain."],
["P ≠ NP",""],
["3-SAT is in P",""],
["Every NP problem reduces to CLIQUE by definition",""]],"");

B('cx','F26 NP Reductions',"In the F26 reduction chain, which order is used to show VERTEX-COVER is NP-complete?",'b',[
["VERTEX-COVER ≤p SAT","Wrong direction. That only shows VC is no harder than SAT."],
["SAT ≤p 3-SAT ≤p VERTEX-COVER","Correct. The arrow points from known-hard to new."],
["VERTEX-COVER ≤p 3-SAT ≤p SAT",""],
["CLIQUE ≤p SAT",""]],"");

B('cx','F26 NP Reductions',"In the F26 slides, doing steps 2–4 (choose a known NPC source, build f, prove both directions) <b>without</b> step 1 (show B ∈ NP) proves that B is:",'c',[
["NP-complete",""],["in P",""],
["NP-hard","Correct. NP-complete also needs B ∈ NP."],["undecidable",""]],"");

B('cx*','F26 NP Reductions',"3-SAT → VERTEX-COVER with n variables and m clauses: one edge (x, ¬x) per variable, one triangle per clause. The target cover size k is:",'c',[
["n",""],["m",""],["n + 2m","Correct. One endpoint per variable edge and two vertices per clause triangle."],["2n + m",""]],"");

B('cx','F26 NP Reductions',"A polynomial reduction f from A to B must satisfy:",'a',[
["x is a YES instance of A ⇔ f(x) is a YES instance of B, and f runs in polynomial time","Correct. That is the one rule."],
["Only x ∈ A ⇒ f(x) ∈ B",""],
["f must be invertible",""],
["f must run in linear time",""]],"");

// ---------- logic (F26 L19/L21) ----------
B('logic','F26 L21',"Which is the correct distinction?",'b',[
["Truth is syntactic; provability is semantic",""],
["Truth is semantic (holds in an interpretation); provability is syntactic (a finite derivation from axioms and rules)","Correct."],
["They are always the same",""],
["Both are syntactic",""]],"");

B('logic','F26 L21',"A logical theory is <b>sound</b> if:",'a',[
["Every theorem it proves is true in the model (nothing but the truth)","Correct."],
["Every true statement is a theorem","That is completeness."],
["It has no axioms",""],
["It is decidable",""]],"");

B('logic','F26 L21',"A logical theory is <b>complete</b> if:",'b',[
["It proves only true statements","That is soundness."],
["Every statement true in the model is a theorem (the whole truth)","Correct."],
["It is consistent",""],
["Its axioms are independent",""]],"");

B('logic','F26 L21',"How do you show two axioms are <b>independent</b>?",'c',[
["Prove each from the other",""],
["Show the theory is consistent",""],
["Exhibit a model where one axiom is true and the other is false","Correct."],
["Use a truth table on both",""]],"");

B('logic','F26 L21',"If a logical theory has a model, then the theory is:",'a',[
["Consistent (no contradiction can be derived)","Correct."],
["Complete",""],
["Decidable",""],
["Inconsistent",""]],"");

B('logic','F26 L21',"Can an algorithm decide the truth of every statement?",'c',[
["Yes, by truth tables",""],
["Yes, for every formal system",""],
["No. Propositional logic is decidable (truth tables), but sufficiently expressive systems (e.g. ones that can express program halting) are not","Correct."],
["No, not even propositional logic",""]],"");

B('logic','F26 L21',"From P → Q and ~Q we conclude ~P. This rule is:",'b',[
["Modus Ponens",""],["Modus Tollens","Correct."],["Disjunctive Syllogism",""],["Hypothetical Syllogism",""]],"");

B('logic','F26 L21',"From P ∨ Q and ~P we conclude Q. This rule is:",'c',[
["Simplification",""],["Addition",""],["Disjunctive Syllogism","Correct."],["Modus Tollens",""]],"");

B('logic','F26 L21',"From P → Q and Q → R we conclude P → R. This rule is:",'d',[
["Modus Ponens",""],["Implication",""],["Simplification",""],["Hypothetical Syllogism","Correct."]],"");

B('logic','F26 L21 (Mrs. Smith)',"Premises: N → S;  S → (C ∨ B);  N;  ~C. Which derivation of B is valid?",'a',[
["N, N → S ⊢ S (MP); S, S → (C∨B) ⊢ C ∨ B (MP); C ∨ B, ~C ⊢ B (DS)","Correct."],
["~C ⊢ ~S (MT), so B",""],
["N ⊢ N ∨ B (Add), so B",""],
["B can't be derived",""]],"");

B('logic','F26 L21',"Which equivalence is correct (absorption)?",'b',[
["P ∧ (P ∨ Q) ≡ Q",""],
["P ∧ (P ∨ Q) ≡ P","Correct. Check the truth table: the column matches P."],
["P ∨ (P ∧ Q) ≡ P ∧ Q",""],
["P ∨ (P ∧ Q) ≡ Q",""]],"");

B('logic','F26 L21',"Which is De Morgan's law?",'a',[
["~(P ∧ Q) ≡ ~P ∨ ~Q","Correct (and ~(P ∨ Q) ≡ ~P ∧ ~Q)."],
["~(P ∧ Q) ≡ ~P ∧ ~Q",""],
["~~P ≡ ~P",""],
["P → Q ≡ Q → P","That is the converse, which isn't equivalent."]],"");

B('logic','F26 L21',"P → Q is logically equivalent to:",'c',[
["Q → P",""],["~P → ~Q",""],["~P ∨ Q","Correct (Impl)."],["P ∧ ~Q","That is its negation."]],"");

// ---------- NP definitions (what the F26 exam expects: definitions + general steps, no proofs) ----------
B('cx','F26 NP definitions',"What is <b>SAT</b>?",'b',[
["Given a graph, is there a set of k vertices touching every edge?","That is VERTEX-COVER."],
["Given a Boolean formula, is there a truth assignment that makes it true?","Correct."],
["Given a formula, is it true under every assignment?","That is TAUTOLOGY/validity."],
["Given numbers, does some subset sum to t?","That is SUBSET-SUM."]],"");

B('cx','F26 NP definitions',"<b>3-SAT</b> is SAT restricted to formulas that are:",'a',[
["In CNF (an AND of clauses) where every clause is an OR of exactly 3 literals","Correct."],
["An OR of ANDs (DNF) with 3 terms",""],
["Over exactly 3 variables","Any number of variables; the 3 is the number of literals per clause."],
["Satisfiable by exactly 3 assignments",""]],"");

B('cx','F26 NP definitions',"A formula is in <b>conjunctive normal form (CNF)</b> when it is:",'c',[
["An OR of ANDs",""],["Any formula using only ¬",""],
["An AND of clauses, each clause an OR of literals, e.g. (x ∨ ¬y) ∧ (¬x ∨ z)","Correct."],
["A formula with no variables",""]],"");

B('cx','F26 NP definitions',"VERTEX-COVER as a decision problem is:",'b',[
["Find the smallest set of vertices touching every edge","That's the optimization version, not a decision problem."],
["{⟨G, k⟩ | G has a set of k vertices such that every edge has at least one endpoint in the set}","Correct."],
["{⟨G, k⟩ | G has k pairwise-adjacent vertices}","That is CLIQUE."],
["{⟨G⟩ | G has a cycle through every vertex}","That is HAM-CYCLE."]],"");

B('cx','F26 NP definitions',"Is {1, 2} a vertex cover of the triangle on vertices {1, 2, 3}?",'a',[
["Yes. Edges 12, 13 and 23 each have an endpoint in {1, 2}","Correct. A triangle needs 2 vertices to cover it."],
["No, vertex 3 isn't included","A vertex cover covers edges, not vertices."],
["No, it needs all 3 vertices",""],
["Only if 1 and 2 are adjacent",""]],"");

B('cx','F26 NP definitions',"What is a <b>certificate</b> (witness) in the definition of NP?",'c',[
["A proof that the problem is NP-hard",""],
["A polynomial-time algorithm that solves the problem",""],
["A proposed solution (e.g. a truth assignment for SAT, a set of k vertices for VC) that a polynomial-time checker can verify","Correct."],
["The input encoding",""]],"");

B('cx','F26 NP definitions',"A problem B is <b>NP-hard</b> when:",'b',[
["B is in NP and hard",""],
["Every problem in NP reduces to B in polynomial time (B need not be in NP)","Correct."],
["B has no polynomial algorithm (proven)",""],
["B is undecidable",""]],"");

B('cx','F26 NP definitions',"What does A ≤p B mean?",'a',[
["A reduces to B in polynomial time, so B is at least as hard as A: a fast solver for B gives a fast solver for A","Correct."],
["A is harder than B",""],
["A and B are the same problem",""],
["B reduces to A",""]],"");

B('cx','F26 NP definitions',"Which relationship between the classes is <b>known</b> for certain?",'b',[
["P = NP",""],
["P ⊆ NP (every problem solvable fast can also be checked fast)","Correct. Whether P = NP is the open question."],
["NP ⊆ P",""],
["NP-complete ⊆ P",""]],"");

B('cx','F26 NP definitions',"The general steps to show a new problem B is NP-complete are:",'c',[
["Show B ∈ P, then reduce B to SAT",""],
["Reduce B to a known NP-complete problem",""],
["(1) Show B ∈ NP (certificate + poly checker); (2) pick a known NP-complete A; (3) build a poly-time f mapping A-instances to B-instances; (4) show x ∈ A ⇔ f(x) ∈ B","Correct."],
["Run B on all inputs",""]],"");

B('cx','F26 NP definitions',"If any single NP-complete problem were solved in polynomial time, then:",'a',[
["P = NP: every NP problem could be solved in polynomial time via reductions","Correct."],
["Only that problem gets faster",""],
["The halting problem becomes decidable",""],
["P ≠ NP",""]],"");

B('cx','F26 NP definitions',"Which is <b>not</b> a well-known NP-complete problem?",'d',[
["SAT / 3-SAT",""],["VERTEX-COVER",""],["CLIQUE, HAM-CYCLE, SUBSET-SUM",""],
["Shortest path between two vertices","Correct choice. It is solvable in polynomial time (BFS/Dijkstra)."]],"");
