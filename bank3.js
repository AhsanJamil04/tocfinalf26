// Turing machines, variants, decidability, reductions, countability
B('tm','F12/13/15/16/17/18/19/22 Finals (asked every year)',"In the course's formal definition of a Turing machine, (Q, Σ, Γ, δ, q0, F) in the L12 slides, what is δ?",'a',[
["δ : Q × Γ → Q × Γ × {L, R}","Correct. Read a tape symbol, then write a tape symbol and move left or right. There is no 'stay' move in the course's model."],
["δ : Q × Σ → Q × Σ × {L, R}","Must use Γ, the tape alphabet, since the machine reads and writes blanks and extra symbols."],
["δ : Q × Γ → Q × Γ × {L, R, S}","The S ('stay') move is a variant, not the course's definition."],
["δ : Q × Γ → P(Q × Γ × {L, R})","That is a non-deterministic TM."],
["δ : Q × Σ_ε × Γ_ε → P(Q × Γ_ε)","That is a PDA."]],
"Memorize the TM tuple: (Q, Σ, Γ, δ, q0, F) in L12; the A4 heptuple adds the blank B; older finals used Sipser's (Q, Σ, Γ, δ, q0, q_accept, q_reject). δ is the same in all of them.");

B('tm','TM definition',"Which statement about the alphabets of a TM is correct?",'c',[
["Σ contains the blank symbol ⊔","The input alphabet must <i>not</i> contain ⊔."],
["Γ = Σ","Γ must also contain ⊔."],
["⊔ ∉ Σ, and Σ ⊂ Γ with ⊔ ∈ Γ","Correct. So |Γ| > |Σ| always."],
["Γ ⊂ Σ","Backwards."]],"");

B('tm','F13 Final P1c',"TRUE or FALSE: The tape alphabet may contain the same number of characters as the input alphabet, as long as it contains the blank and the input alphabet doesn't.",'b',[
["TRUE","Γ ⊇ Σ ∪ {⊔} with ⊔ ∉ Σ, so |Γ| ≥ |Σ| + 1."],
["FALSE","Correct. Γ must be strictly bigger than Σ."]],"");

B('tm','TM definition',"How many states must a TM as defined in this course (L12: (Q, Σ, Γ, δ, q0, F)) have, at minimum?",'a',[
["1","Correct for the L12 definition: Q only needs q0, and F ⊆ Q may be ∅ or {q0}."],
["2","That is Sipser's 7-tuple, where q_accept ≠ q_reject forces two states. The slides use a set F of final states instead."],
["3","No definition needs three."],
["6","6 is the number of tuple components, not states."]],"Slides: F ⊆ Q is a set of final states, so one state can be enough. With Sipser's q_accept and q_reject the answer is 2.");

B('tm','F18 Final P5i · F12/13 P6a · F22 P6b · F25 Q8',"What components make up a <b>configuration</b> of a Turing machine?",'c',[
["input string, position of tape head, tape alphabet","Tape alphabet is fixed and part of the machine. The tape contents matter, not the original input."],
["tape alphabet, input alphabet, set of states","These are parts of the machine definition, not a snapshot of it."],
["contents of the tape, current state, position of tape head","Correct. These three describe the full instantaneous state."],
["current state, input string, position of tape head","The input may have been overwritten. You need the current tape contents."],
["contents of the tape, position of tape head, direction the head moves","Direction belongs to a transition, and the current state is missing (F19 trap, so the answer there was 'none')."]],
"Configuration = (tape contents, state, head position), often written uqv.");

B('tm','F17 Final P6b · F13 P6b',"An LBA (tape restricted to the input) has q states and tape alphabet size t. On input abcdeedcba (n = 10), how many configurations are possible?",'b',[
["q · t · 10","Each of the 10 squares independently holds one of t symbols."],
["10 · t^{10} · q","Correct. Head position (10) × tape contents (t^{10}) × state (q)."],
["q^{10} · t","Only one state at a time."],
["10! · t · q","Order isn't permuted. Each square independently holds a symbol."]],
"#configurations = states × head positions × (tape alphabet size)^(squares).");

B('tm','F12 Final P6b · F15 P4b',"A TM variant with only 100 tape squares has q states, an input alphabet of size n, and a tape alphabet of size m. How many configurations are possible?",'c',[
["100 · n^{100} · q","Squares can hold any <i>tape</i> symbol (m), not just input symbols."],
["q · m · 100","Contents of 100 squares: m^{100}."],
["m^{100} · q · 100","Correct."],
["(q + m)^{100}","Not how configurations are counted."]],"");

B('tm','F22 Final P6c · F13 P6c · F12 P6c',"Why is A_LBA = {⟨M, w⟩ | M is an LBA that accepts w} <b>decidable</b>?",'b',[
["Because LBAs are as powerful as DFAs","LBAs are much stronger than DFAs (they decide a^nb^nc^n)."],
["There are only q·n·k^n configurations; simulate for that many steps. If M hasn't halted, it has repeated a configuration and loops forever, so reject.","Correct. A finite configuration count lets us detect loops."],
["Because LBAs always halt","They can loop. We detect it."],
["Reduce A_TM to it","That would show it is <i>undecidable</i>."]],
"Finite configurations means looping is detectable, which makes it decidable.");

B('tm','F12 P5b · F15 P4c',"How do we show every non-deterministic TM has an equivalent deterministic TM?",'b',[
["Simulate the computation tree depth-first","A branch might loop forever and the DFS never returns."],
["Simulate the computation tree breadth-first; accept if any branch reaches an accept state","Correct. BFS visits every configuration at each depth, so an accepting branch is always found."],
["Pick a random branch at each step","Not deterministic, and it can miss the accepting branch."],
["Convert it to an NFA, then to a DFA","TMs aren't finite automata."]],
"NTM → DTM: BFS of the computation tree (DFS can get stuck).");

B('tm','F16 Final P6b',"A k-tape TM is simulated by a single-tape TM. What is the key idea?",'a',[
["Store all k tapes on one tape separated by #, mark each virtual head with a dotted symbol, and scan twice per step (read, then update), shifting right when a tape grows","Correct."],
["Use k separate states for each tape","The states don't store the unbounded tape contents."],
["Interleave tapes with no head markers","Then you don't know where each head is."],
["It can't be done. k-tape TMs are stronger","They are equivalent (only polynomially faster)."]],"");

B('tm','F13 Final P5b',"How do we show a <b>write-once</b> TM (each square written at most once) equals a regular TM?",'c',[
["It can't. Write-once is weaker","It is equivalent."],
["Use only the input portion of the tape","That gives an LBA, which is the wrong idea."],
["On every write, copy the whole tape to a fresh blank area with the change applied (spacing symbols leave room for cross-off marks)","Correct. Each fresh copy only writes to unused squares."],
["Simulate with a DFA","Too weak."]],"");

B('tm','F25 practice Q2',"Which is <b>equivalent</b> in power to a Turing machine?",'b',[
["A TM whose head can only move right or stay put","It can never go back to read what it wrote, so it is essentially a DFA."],
["A push-down automaton with two stacks","Correct. Two stacks simulate a tape (left part and right part)."],
["A linear bounded automaton (head stays on the input portion)","Strictly weaker. A_LBA is decidable, but A_TM isn't."],
["A CFG in Chomsky normal form","Only context-free power."],
["(none of the above)",""]],"");

B('tm','F25 practice Q3',"Which is <b>not</b> equivalent in power to a Turing machine?",'b',[
["A TM with 1000 tapes and 1000 heads","Multi-tape equals single-tape."],
["A TM whose head may only use the first 1000 tape squares","Correct choice. There are finitely many configurations, so it is basically a finite automaton."],
["A TM that can overwrite each square at most once","Equivalent (copy-the-tape trick)."],
["A non-deterministic TM","Equivalent (BFS simulation)."],
["(none of the above)",""]],"");

B('tm','F19 Final P6a · F18 P1e',"A TM variant can overwrite each tape square only once (after the input is placed). This variant:",'c',[
["is not as powerful as a non-deterministic TM","NTM ≡ TM ≡ write-once TM."],
["is equivalent to a DFA, since it only works on the input portion","It can use the rest of the tape."],
["is equivalent in power to a 4-stack (non-deterministic) PDA","Correct. A PDA with 2 or more stacks is already TM-equivalent, and so is the write-once TM."],
["cannot be used to recognize A_TM","It can, because it is TM-equivalent."],
["(none of the above)",""]],"");

B('tm','F18 Final P1e',"TRUE or FALSE: A non-deterministic PDA with two stacks is equivalent in power to a TM where each tape square can be written at most once.",'a',[
["TRUE","Correct. Both equal a standard TM."],
["FALSE",""]],"");

B('tm','F22 Final P5c',"Which is true of the Turing machine used in this course?",'d',[
["It works on a 2-way infinite tape","Not in the Sipser model this question uses: its tape is infinite only to the right. (Left-boundary behaviour is model-specific; L13 calls the semi-infinite tape an equally powerful restriction.)"],
["The tape alphabet equals the input alphabet","Γ contains ⊔, which isn't in Σ."],
["The head moves right if it tries to move left off the leftmost square","It stays put."],
["The head stays in place if it tries to move left off the leftmost square","Correct."],
["It is equivalent to an NFA but not a DFA","NFA ≡ DFA, and both are far weaker."]],"");

B('tm','F17 Final P5d · F19 Final P2c',"Which of the following is <b>NOT</b> true about Turing machines?",'f',[
["A TM is equivalent in power to a multi-tape TM","True."],
["When the head is at the leftmost square and moves left, it stays put","True."],
["The Church–Turing thesis says intuitive algorithms = TM algorithms","True."],
["The language of encodings of connected undirected graphs is decidable","True (BFS)."],
["TMs are equivalent in power to a PDA with two stacks","True."],
["There exists a context-free language that cannot be recognized by a TM","Correct choice. False. Every CFL is decidable."],
["(none of the above)",""]],"");

B('tm','F18 P3b · F19 P6c',"The Church–Turing thesis states:",'a',[
["Our intuitive notion of algorithms is the same as algorithms on Turing machines","Correct."],
["All problems in NP can be decided by a non-deterministic TM","True, but that isn't the thesis."],
["No machine is more powerful than a TM (robustness)","A related idea, but not the statement."],
["TMs are equivalent in power to modern computers","A consequence people often quote, not the thesis."]],"");

// ---------- decidability ----------
B('dec','F18 P4c · F16 P3c',"Which language is <b>Turing-recognizable but not decidable</b>?",'b',[
["{0^n1^n2^n | n ≥ 0}","Decidable."],
["A_TM = {⟨M, w⟩ | M is a TM that accepts w}","Correct. The universal TM recognizes it (simulate M on w), but it is undecidable by diagonalization."],
["complement of A_TM","Not even recognizable."],
["E_DFA","Decidable."]],"");

B('dec','F18 P4d · F16 P3d · F17 P6c',"Which language is <b>not Turing-recognizable</b>?",'c',[
["A_TM","It is recognizable."],
["PCP","It is recognizable (BFS over domino sequences)."],
["complement of A_TM","Correct. If both A_TM and its complement were recognizable, A_TM would be decidable."],
["{⟨G⟩ | G is a connected graph}","Decidable."]],
"L and its complement both recognizable ⇔ L decidable.");

B('dec','F17 P1e · F15 P1e · F16 P1e · F19 P1d',"TRUE or FALSE: A_TM (the halting problem) is undecidable, and moreover it is not even Turing-recognizable.",'b',[
["TRUE","A_TM IS recognizable: simulate M on w and accept if it accepts."],
["FALSE","Correct. It is undecidable but recognizable. Its complement is the one that isn't recognizable."]],"");

B('dec','F17 P1b · F19 P1e',"TRUE or FALSE: If a language L and its complement are both Turing-recognizable, then L is decidable.",'a',[
["TRUE","Correct. Run both recognizers in parallel (alternating steps). One must accept, and you answer based on which."],
["FALSE","This is a theorem in the course."]],"");

B('dec','F13 Final P1d · F12 P8b',"If L is decidable, then its complement is:",'a',[
["Decidable (swap accept/reject in the decider), so also recognizable","Correct."],
["Recognizable but possibly not decidable","It is decidable."],
["Not necessarily recognizable","It is decidable."],
["Regular","No."]],"");

B('dec','F18 P5g · F25 Q9',"Suppose L is Turing-recognizable but not decidable. Then:",'b',[
["complement(L) is recognizable but not decidable","If complement(L) were recognizable, L would be decidable."],
["complement(L) is not Turing-recognizable","Correct."],
["It is possible that L is decidable","It is given that it isn't."],
["L could be the complement of A_TM","complement(A_TM) isn't recognizable, so it can't be L."],
["(none of the above)",""]],"");

B('dec','F25 practice Q9',"L1 is Turing-recognizable but not decidable. L2 is decidable. Which is True?",'b',[
["complement(L2) is not decidable","Decidable languages are closed under complement."],
["complement(L1) is not Turing-recognizable","Correct, by the theorem above."],
["complement(L1) ∪ complement(L2) is recognizable","complement(L1) isn't recognizable, and adding a decidable set doesn't necessarily fix that."],
["L1 ∩ L2 is decidable","Not necessarily, e.g. L2 = Σ^* gives L1."],
["(none of the above)",""]],"");

B('dec','F22 Final P3b',"Suppose L is undecidable. What can we say about its complement?",'d',[
["It may or may not be decidable","If the complement were decidable, L would be too."],
["It is regular","Then L would be regular."],
["It is not Turing-recognizable","Not necessarily: L = complement(A_TM) has the recognizable complement A_TM."],
["It is not decidable, but might be Turing-recognizable","Correct."],
["It does not exist","Every language has a complement."]],"");

B('dec','F25 practice Q5',"Which language is <b>not</b> Turing-decidable?",'d',[
["A_DFA = {⟨B, w⟩ | B is a DFA that accepts w}","Decidable: simulate."],
["{0^n1^n0^n1^n | n ≥ 1}","Decidable."],
["{⟨φ⟩ | φ is a satisfiable 3-SAT formula}","Decidable (try every assignment), and in NP."],
["EQ_CFG = {⟨G, H⟩ | G, H are CFGs and L(G) = L(H)}","Correct. Undecidable (it reduces from ALL_CFG)."],
["(none of the above)",""]],"");

B('dec','F22 Final P2c',"Which language is <b>undecidable</b>?",'a',[
["{⟨M⟩ | M is a TM that rejects all inputs}","Correct. This is E_TM in disguise (L(M) = ∅ when M rejects or loops on everything), and it is undecidable."],
["{⟨G, k⟩ | G has a clique of size k}","Decidable (NP-complete)."],
["{⟨D, w⟩ | D is a DFA that accepts w}","A_DFA, decidable."],
["{⟨α, n⟩ | α is a de Bruijn sequence of order n}","Decidable: check every window."],
["(none of the above)",""]],"");

B('dec','F19 P5a',"Which language is <b>Turing-decidable but not regular</b>?",'b',[
["{w ∈ {0,1}^* | w contains exactly two 0s}","Regular."],
["{0^n1^n0^n1^n | n ≥ 1}","Correct. A TM decides it, and it isn't even CF."],
["Binary strings with equally many 01 and 10 substrings","Regular (same first and last symbol)."],
["A_TM","Undecidable."],
["(none of the above)",""]],"");

B('dec','F18 Final P2b · F19 P8a · F25 P2a',"How do we show <b>PCP</b> (Post Correspondence Problem) is Turing-recognizable?",'b',[
["DFS: keep extending one domino sequence","It may extend forever along a non-matching path and miss a match."],
["BFS by length: for n = 1, 2, 3, … try every sequence of n dominoes (with repetition); accept if any is a match","Correct. Each level is finite, so any existing match is found."],
["Try all sequences up to length |S|","A match may need longer sequences, possibly exponentially longer."],
["Reduce PCP to A_DFA","That would make it decidable, but PCP is undecidable."]],
"Recognizers for 'does there exist…' languages: dovetail or BFS by size.");

B('dec','F16 Final P1c',"TRUE or FALSE: PCP is undecidable; a solution might need exponentially many dominoes, so no polynomial verifier exists and PCP is not in NP.",'a',[
["TRUE","Correct. Also, NP ⊂ decidable, and PCP is undecidable, so it can't be in NP."],
["FALSE",""]],"");

B('dec','F18 P1d',"TRUE or FALSE: A_TM is in the class NP.",'b',[
["TRUE","NP ⊂ decidable."],
["FALSE","Correct. It is undecidable, so no polynomial guess-and-check algorithm exists."]],"");

B('dec','F18 Final P3c',"How do we show 3-CNF-SAT is <b>decidable</b>?",'a',[
["Try all 2^k truth assignments; accept if any satisfies φ","Correct. There are finitely many assignments, so it always halts (exponential time is fine for decidability)."],
["It's NP-complete, so it's undecidable","NP-complete problems are decidable."],
["Reduce from A_TM","That would prove undecidability."],
["Greedily set each variable to make one clause true","Not guaranteed correct."]],
"Decidable ≠ efficient. Brute force over a finite search space is fine.");

B('dec','F15 Final P8',"Is CLIQUE = {⟨G, k⟩ | G has a clique of size k} decidable?",'a',[
["Yes. Test every subset of k vertices for being a clique","Correct. The search space is finite."],
["No, it is NP-complete","NP-complete ≠ undecidable."],
["Only for fixed k","It is decidable for any k, just slow."],
["Only recognizable","It is decidable."]],"");

B('dec','F13 Final P7a',"Prove ODD_DFA = {⟨M⟩ | DFA M accepts no even-length strings} is decidable. Which algorithm works?",'b',[
["Run M on every even-length string","There are infinitely many. It never halts."],
["Build DFA D for even-length strings; build D' = D ∩ M (product construction); run the E_DFA decider on D'","Correct. L(M) has no even string ⇔ L(D') = ∅."],
["Reduce from A_TM","That would prove undecidability."],
["Check if M has an odd number of states","Unrelated."]],"");

B('dec','F16 Final P4a',"SUBSET_REG = {⟨R, S⟩ | L(R) ⊆ L(S)}. Which decider uses an emptiness tester correctly?",'c',[
["Build a DFA for L(R) ∩ L(S); accept if it's empty","That asks whether R and S are disjoint."],
["Build a DFA for L(R) ∪ L(S); accept if it's empty","Wrong condition."],
["Build a DFA C for L(R) ∩ complement(L(S)); accept if E_DFA says L(C) = ∅","Correct. R ⊆ S ⇔ nothing in R lies outside S."],
["Enumerate strings of R and check them in S","Infinite, so it never halts."]],"");

B('dec','F15 Final P2a',"ONE_DFA = {⟨M, w⟩ | DFA M accepts only the string w}. Which decider works?",'a',[
["Build a DFA M' for {w}; run the EQ_DFA decider on ⟨M, M'⟩","Correct."],
["Run M on w and accept if it accepts","Doesn't check that nothing else is accepted."],
["Check that M has |w| + 1 states","Not sufficient."],
["It's undecidable","DFA questions like this are decidable."]],"");

B('dec','Reductions: concept',"To prove a language X is <b>undecidable</b> using A_TM, you must show:",'b',[
["X reduces to A_TM (a decider for A_TM would decide X)","Backwards. That only shows X is no harder than A_TM (so X is recognizable), not that X is undecidable."],
["A_TM reduces to X: assume a decider R for X and use it to build a decider for A_TM, which is a contradiction","Correct. The known-hard problem is solved using the new one."],
["X is not in NP","Unrelated."],
["X's complement is recognizable","That doesn't show undecidability."]],
"Reduce FROM the known-hard problem TO the new one.");

B('dec','F18 Final P2a',"Proving INF_TM = {⟨M⟩ | L(M) is infinite} undecidable from A_TM: on input ⟨M, w⟩, which M' should be built?",'c',[
["M' rejects all inputs","Doesn't depend on whether M accepts w."],
["M' accepts only w","Finite either way."],
["M' on every input simulates M on w and accepts if M accepts. So L(M') = Σ^* (infinite) iff M accepts w, else ∅","Correct. The infinite-or-empty switch matches 'M accepts w'."],
["M' = M","L(M) being infinite doesn't tell you whether M accepts w."]],
"The standard trick: M' ignores its input and runs M on w, so L(M') is all-or-nothing.");

B('dec','F22 Final P7a',"Reducing A_TM to FINITE_TM = {⟨M⟩ | M accepts finitely many strings}: M1 runs M on w on all inputs. If R (decider for FINITE_TM) ACCEPTS ⟨M1⟩, the decider for A_TM should:",'b',[
["accept","A finite L(M1) means L(M1) = ∅, so M did NOT accept w."],
["reject","Correct. Finite ⇒ empty ⇒ M didn't accept w."],
["loop","A decider must halt."],
["run M on w","That could loop."]],"");

B('dec','F16 Final P4b',"Reducing A_TM to ONE_TM = {⟨M⟩ | M accepts exactly one string}. Which M' works?",'a',[
["M' rejects every input except ε; on ε it runs M on w and accepts if M accepts. So L(M') = {ε} iff M accepts w, else ∅","Correct."],
["M' accepts everything if M accepts w","Then L(M') = Σ^*, not exactly one string."],
["M' = M","Unrelated to w."],
["M' accepts ε and w always","Doesn't depend on M."]],"");

B('dec','F13 Final P7b',"Reducing A_TM to ODD_TM = {⟨M⟩ | M accepts no even-length string}: M' rejects all non-empty strings and on ε simulates M on w. If R accepts ⟨M'⟩, then:",'a',[
["M' accepts no even string, so it didn't accept ε, so M didn't accept w. Reject.","Correct."],
["M accepted w. Accept.","Backwards."],
["Nothing can be concluded","The construction ties the answer directly to whether M accepts w."],
["The reduction fails because ε has odd length","|ε| = 0 is even, which is why ε was chosen."]],"");

B('dec','F12 P8a · F15 P2b · F17 P4a',"Proving HALT_TM = {⟨M⟩ | M halts on all inputs} undecidable. On ⟨M, w⟩, build M' that runs M on w; if M accepts, accept; otherwise <b>loop</b>. Why loop instead of reject?",'c',[
["Looping is faster","Not the reason."],
["Rejecting is not allowed for TMs","TMs can reject."],
["So M' halts on all inputs ⇔ M accepts w. If M' rejected when M rejects, M' would halt even when M doesn't accept w.","Correct. The design makes 'halts on everything' line up exactly with 'M accepts w'."],
["Because A_TM requires looping","No."]],"");

B('dec','F18 Final P6b',"Proving EQ_CFG undecidable from ALL_CFG (= {⟨G⟩ | L(G) = Σ^*}, undecidable): on input ⟨G⟩:",'b',[
["Build G2 with L(G2) = ∅ and ask EQ_CFG(G, G2)","That tests emptiness, which is decidable for CFGs."],
["Build G2 with L(G2) = Σ^* (S → SS | 0 | 1 | ε) and accept iff EQ_CFG(G, G2) accepts","Correct."],
["Convert G to CNF and test equality with itself","Always true."],
["Reduce EQ_CFG to ALL_CFG","Wrong direction."]],"");

B('dec','F25 practice P2b',"BLANK_TM = {⟨M⟩ | M halts on the blank tape}. Proving A_TM ≤ BLANK_TM, which f(⟨M, w⟩) = ⟨M'⟩ works?",'a',[
["M' erases the tape and writes 1, then simulates M on w. If M accepts, M' clears the tape and accepts. If M rejects, M' rejects (leaving 1 on the tape).","Correct (official). M' halts on a blank tape exactly when M accepts w. If M rejects, M' halts with a non-blank tape, and if M loops, M' never halts."],
["M' = M","M halting on blank has nothing to do with w."],
["M' always accepts immediately","Doesn't depend on M or w."],
["M' simulates M on blank tape","Ignores w."]],"");

B('dec','F22 P7b · F17 P4b',"How do we show NE_TM = {⟨M⟩ | L(M) ≠ ∅} is Turing-recognizable?",'c',[
["Run M on ε; accept if it accepts","M might accept only other strings."],
["Run M on each string in order, one at a time","It gets stuck if M loops on an early string."],
["Dovetail: for i = 0, 1, 2, … run M on all strings of length ≤ i for i steps; accept if any accepts","Correct. If M accepts w of length n in m steps, this finds it at round max(m, n)."],
["Use the E_TM decider","E_TM is undecidable."]],
"Dovetailing avoids getting stuck on one looping input.");

B('dec','F16 Final P1f',"TRUE or FALSE: Determining whether a classmate's 3-stack sorting algorithm loops forever is Turing-decidable.",'a',[
["TRUE","Correct. There are finitely many stack configurations ((n+2)!/2), so a repeated configuration means a loop, and it can be detected."],
["FALSE","This isn't the general halting problem. The configuration space is finite."]],"");

B('dec','F15 Final P7a',"In the 3-stack sorting problem with n cards, how many different stack configurations are possible?",'c',[
["n!","Ignores how the cards are split among the 3 stacks."],
["3^n","Ignores order within each stack."],
["(n+2)!/2","Correct. Arrange n cards and 2 separators: (n+2)! orders ÷ 2! for the identical separators."],
["n³","Too small."]],"");

B('dec','F16 Final P5d',"3 stacks give 15 'top-of-stack' states. With only <b>2 stacks</b>, how many are there?",'g',[
["1",""],["2",""],["3",""],["5",""],["10",""],["15",""],
["(none of the above)","Correct. 4: A empty, B empty, a < b, or b < a."]],"");

// ---------- countability ----------
B('count','F13 P2a · F15 P9a',"A set S is <b>countable</b> if:",'b',[
["S is infinite","Infinite sets can be uncountable (ℝ)."],
["S is finite, or there's a bijection between ℕ and S","Correct."],
["S has an injection into ℝ","Every subset of ℝ does."],
["S is a subset of Σ^*","True for countable sets of strings, but it isn't the definition."]],"");

B('count','F22 P1a · F12 P1b',"TRUE or FALSE: The set of all Turing machines is countable.",'a',[
["TRUE","Correct. Each TM is a finite string ⟨M⟩, and Σ^* is countable."],
["FALSE",""]],"");

B('count','F18 P5e',"Which set is <b>uncountable</b>?",'a',[
["The set of all languages over {a}","Correct. Languages correspond to infinite binary strings (characteristic sequences), which are uncountable."],
["The set of all positive even integers","Countable."],
["Strings of length n > 100 over {a,…,z}","A subset of Σ^*, so countable."],
["The rational numbers","Countable (a zig-zag enumeration)."],
["The set of all valid C programs","Finite strings, so countable."]],"");

B('count','F19 P3a · F17 P5e',"Which set is <b>uncountable</b>?",'d',[
["The rationals","Countable."],
["All positive and negative integers","Countable."],
["The set of all Turing machines","Countable."],
["The set of all languages over {a}","Correct. Even a 1-letter alphabet gives the power set of a countable set, which is uncountable."],
["All strings of any length over {a,…,z}","Countable."]],"");

B('count','F15 P3e · F25 Q4',"Which set is <b>uncountable</b>?",'c',[
["The set of all odd integers","Countable."],
["All positive and negative rationals","Countable."],
["The real numbers between 0 and 1","Correct (Cantor's diagonal argument)."],
["{a, b, c, d, e, f, g}","Finite, so countable."],
["(none of the above)",""]],"");

B('count','F16 Final P5e',"Which set is <b>countable</b>?",'b',[
["The set of infinite binary strings","Uncountable (diagonalization)."],
["{0, 1}","Correct. Finite sets are countable."],
["All languages over {0,1}","Uncountable."],
["All languages over {a,b,c}","Uncountable."],
["Reals strictly between 0 and 1","Uncountable."]],"");

B('count','F25 practice Q4',"Which set is <b>countable</b>?",'a',[
["The set of all decidable languages","Correct. Each one has a TM (a finite description), and there are countably many TMs."],
["All languages over {0,1}","Uncountable."],
["The set of all infinite binary strings","Uncountable."],
["Real numbers between 0 and 1","Uncountable."],
["(none of the above)",""]],"");

B('count','F15 Final P9b',"In the diagonal proof that infinite binary strings B are uncountable, assume f : ℕ → B is a bijection. Build s where bit i of s is:",'c',[
["the i-th bit of f(i)","Then s might equal some f(n)."],
["always 1","Could equal some f(n)."],
["the complement of the i-th bit of f(i)","Correct. Then s differs from every f(n) at position n, so no n maps to s. Contradiction."],
["the i-th bit of f(i+1)","Doesn't guarantee a difference."]],"");

B('count','F15 P9c · F16 P9c',"How can we prove some language is not Turing-recognizable <b>without</b> naming one?",'b',[
["Show A_TM is undecidable","That names a specific language."],
["TMs are countable (finite strings), but languages are uncountable (infinite binary strings). So some language has no TM.","Correct. A counting argument."],
["Use the pumping lemma for TMs","There is no such lemma."],
["Every language is recognizable","False."]],"");
