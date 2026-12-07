// Regular languages, regular expressions, DFAs/NFAs, pumping lemma
// B(topic, source, stem, answerLetter, [[option, why], ...], takeaway)
B('reg','F25 practice Q1',"Which of the following is <b>not</b> a regular expression for the language of all strings over Σ = {0,1}?",'d',[
["Σ^*0^*","Σ^* already produces every string; appending 0^* (which can be ε) changes nothing. So it is still all strings."],
["((0 ∪ 1)^+)^*","(0∪1)^+ covers every non-empty string, and the outer star adds ε. That is every string."],
["(0 ∪ 1)^*","This is the textbook definition of Σ^*: all strings."],
["(0^+1^*)^*","Correct choice. Every block 0^+1^* starts with a 0, so no non-empty string beginning with 1 (e.g. \"1\") can be made."],
["(none of the above)","Wrong, because option (d) cannot produce strings that begin with 1."]],
"Check each regex against a small counterexample like \"1\" or ε.");

B('reg','F18 Final P5a · F15 Final P3b',"Which of the following is <b>NOT</b> a regular expression for the language of all even-length strings over Σ = {0,1}?",'d',[
["(ΣΣ)^*","Two symbols per repetition, so every even length including 0. Correct regex."],
["((0 ∪ 1)(0 ∪ 1))^*","Same as (ΣΣ)^*, with Σ written out. Correct regex."],
["ε ∪ (ΣΣ)^+","(ΣΣ)^+ gives lengths 2, 4, 6, … and ε adds length 0. That is all even lengths."],
["(0 ∪ 1)(0 ∪ 1)^+ ∪ (0 ∪ 1)(0 ∪ 1)^+ ∪ ε","Correct choice. Σ Σ^+ gives every length ≥ 2, odd lengths like 3 included. So it is all strings except those of length 1."],
["(none of the above)","Wrong, option (d) generates odd-length strings such as 000."]],
"ΣΣ^+ means length ≥ 2, not even length.");

B('reg','F18 Final P5b · F19 Final P6b',"Which is a regular expression for the set of all strings over Σ = {0,1} that contain an <b>even number of 1s</b>?",'f',[
["(Σ^*1)^*","Each block ends in 1 and can contain any number of 1s, so the parity is not controlled. It also can't make \"0\"."],
["(1Σ^*1Σ^*)^*","Every non-empty string here starts with 1, so \"0\" is missed. Σ^* can also add extra 1s."],
["(0^+1)^*","Every block contributes exactly one 1, so any count of 1s works. It also can't make \"0\"."],
["(0^*10^*10^*)^*","Close, but each block has exactly two 1s. The only string with zero 1s it makes is ε, so \"0\" and \"00\" are missed."],
["(Σ ∪ 1)^+ ∪ ε","That is just Σ^*: all strings."],
["(none of the above)","Correct choice. None of them generate 0^*, the strings with zero 1s. A correct answer would be (0^*10^*10^*)^*0^*."]],
"The usual trap is forgetting strings with zero of the counted symbol (like 0^*).");

B('reg','F25 practice Q12',"What is a regular expression for the set of all binary strings with an <b>even number of 0s</b>?",'c',[
["(1^*01^*01^*)^*","Misses strings made only of 1s, such as \"1\", because the only 0-free string it makes is ε. (Also a F22 midterm T/F trap.)"],
["1^*(00)^*1^*","The 0s must all be next to each other here, so 0110 is not generated."],
["(1^*01^*0)^*1^*","Correct. Each starred block holds exactly two 0s with any 1s around them, and the trailing 1^* handles strings of only 1s and trailing 1s."],
["(0Σ0)^*","Every string has length divisible by 3, and Σ can be 0. Wrong language."],
["(none of the above)","Wrong, option (c) works."]],
"Pattern for an even number of x's: (y^*xy^*x)^*y^* or y^*(xy^*xy^*)^*.");

B('reg','F22 Final P4b',"Which of the following is a regular expression for the set of strings over Σ = {0,1} with an <b>even number of 0s</b>?",'f',[
["(1^*01^*01^*)^*","Misses strings like \"1\" that have zero 0s but aren't empty."],
["(1^*0)^+","Any number of 0s, at least one, and always ending in 0. Wrong."],
["(Σ^*0)^*","Doesn't control the parity of 0s."],
["(Σ ∪ 0)^+ ∪ ε","Equals Σ^*."],
["(0Σ^*0^*Σ^*)^*","The Σ^* parts can hold any number of 0s, so the parity isn't controlled."],
["1^*(01^*01^*)^*","Correct. Leading 1s, then blocks with exactly two 0s each, each followed by any 1s."],
["(none of the above)","Wrong, option (f) works."]],
"");

B('reg','F17 Final P5b · F19 Final P2a',"Which of the following is a regular expression for the language of all strings over Σ = {0,1} containing <b>at least one 0</b>?",'c',[
["Σ^*0","Only strings that <i>end</i> in 0, so 01 is missed."],
["Σ0(0 ∪ 1)^*","Forces a symbol before the first 0, so \"0\" is missed."],
["Σ^*Σ^*0Σ^*","Correct. Σ^*Σ^* = Σ^*, so this is Σ^*0Σ^*: any string containing a 0."],
["Σ^*Σ","All non-empty strings. \"1\" is included even though it has no 0."],
["Σ^*0Σ^* ∪ ε","Adds ε, which has no 0."],
["(none of the above)","Wrong, option (c) is correct."]],
"Repeated Σ^*Σ^* is harmless: it equals Σ^*.");

B('reg','F16 Final P5b',"Which of the following is <b>NOT</b> a regular expression for the language of all <b>odd-length</b> strings over Σ = {0,1}?",'b',[
["Σ(ΣΣ)^*","1 + an even number = odd. Correct regex."],
["(Σ(0 ∪ 1)(0 ∪ 1))^*","Correct choice. Each block has length 3, so the lengths are 0, 3, 6, 9, …. It includes ε and 6, and misses 1 and 5."],
["Σ ∪ Σ(ΣΣ)^+","Length 1, plus lengths 3, 5, 7, …. All odd lengths."],
["(0 ∪ 1) ∪ Σ(ΣΣ)^+","Same as (c)."],
["(none of the above)","Wrong, option (b) fails."]],
"");

B('reg','F22 Midterm P4e',"Which regular expression corresponds to the set of all binary strings with <b>exactly four 1s</b>?",'d',[
["(0^*10^*) ∪ (0^*10^*) ∪ (0^*10^*) ∪ (0^*10^*)","Union, not concatenation, so it means exactly one 1."],
["0^*11110^*","The four 1s must be next to each other, so 10101010 is missed."],
["(010^*10)^2","Forces specific 0s at fixed places, so 1111 is not generated."],
["(0^*10^*10^*)(0^*10^*10^*)","Correct. Two blocks with exactly two 1s each, and 0s allowed anywhere in between."],
["(0^*10^*10^*10^*10^*)^*","The star allows 0, 4, 8, … 1s, not exactly four."],
["(none of the above)","Wrong, option (d) works."]],
"");

B('reg','F22 Midterm P5a',"Assume Σ = {0,1}. Which English description matches the regular expression 0^+Σ^* ∪ (0 ∪ 1)^*0 ?",'b',[
["All strings containing 0","1101 contains a 0 but neither begins nor ends with 0."],
["All binary strings that begin or end with 0","Correct. 0^+Σ^* = strings starting with 0, and Σ^*0 = strings ending with 0."],
["All strings that begin and end with 0","It's a union, so it means OR, not AND."],
["All strings with more 0s than 1s","Counts don't matter here. 0111 is in the language."]],
"");

B('reg','F22 Midterm P5b',"Which strings from {ε, 0, 101, 110011, 001100, 010100} are generated by ((00)^+(01)^* ∪ (1^*(01)^+))^* ?",'a',[
["ε, 101, 010100","Correct. ε comes from the star. 101 = (1·01). 010100 = (01)(01)·(00) pieces. 0 can't be made, since every piece has even length or contains 01."],
["ε, 0, 101","\"0\" can't be made: every piece is either 00… or ends in 01."],
["101, 110011, 010100","110011 fails: after 1^* = 11 the next piece must be 01, but the string continues with 00."],
["ε, 001100","001100 fails: after 00, the 11 must start a 1^*(01)^+ piece, but it is followed by 00, not 01."]],
"Trace each string piece by piece.");

B('reg','F22 Midterm P4c · F25 practice Q16',"What is the <b>formal definition</b> of a regular language (as defined in this course)?",'b',[
["A language that can be described by a regular expression","Equivalent (Kleene's theorem), but it is a theorem, not the definition."],
["A language that can be recognized by a deterministic finite automaton","Correct. Regular = recognized by some DFA. NFAs and regexes are then <i>proved</i> equivalent."],
["A language that can be recognized by a non-deterministic finite automaton","Also equivalent by theorem, not the definition."],
["A language that is closed under union, concatenation and star","Closure is a property of the <i>class</i>, not of a single language."],
["(all of the above)","Only one of these is the definition."]],
"Definition: DFA. Theorems: NFA ≡ DFA ≡ regex.");

B('reg','F12 Final P2a · F18 Final P5h',"Which of the following are <b>the regular operations</b>?",'c',[
["union, intersection, complement","Regular languages are closed under these, but these are not <i>the</i> regular operations."],
["union, intersection, concatenation, star","Intersection is not one of them."],
["union, concatenation, star","Correct. These three define regular expressions."],
["union, concatenation, complement","Complement is not a regular operation."]],
"");

B('reg','F16 Final P2a',"Given an alphabet Σ, which of these is <b>not</b> one of the six cases in the inductive definition of a regular expression R?",'e',[
["a, for some a ∈ Σ","Base case 1."],
["ε","Base case 2."],
["∅","Base case 3."],
["R1 ∪ R2, R1 ∘ R2, or R1^* for regular expressions R1, R2","These are the three inductive cases."],
["R1 ∩ R2 for regular expressions R1, R2","Correct choice. Intersection is not part of regular-expression syntax, even though regular languages are closed under it."]],
"Six cases: a, ε, ∅, union, concatenation, star.");

B('reg','F22 Final P5a',"The transition function δ in the formal definition of an <b>NFA</b> (Q, Σ, δ, q0, F) is:",'a',[
["δ : Q × Σ_ε → P(Q)","Correct. An NFA reads a symbol <i>or ε</i> and moves to a <i>set</i> of states (an element of the power set)."],
["δ : Q × Σ → P(Q)","This leaves out ε-transitions, which the course's NFA allows."],
["δ : Q × Σ → Q × Q","An NFA can go to any number of states, not exactly two."],
["δ : Q × Σ → Q","That is a DFA's transition function."],
["(none of the above)","Wrong, option (a) is the definition."]],
"DFA: Q×Σ→Q. NFA: Q×Σ_ε→P(Q).");

B('reg','F22 Midterm P2a',"Which of the following is <b>NOT</b> part of the 5-tuple formal definition of an NFA?",'c',[
["Q, a finite set of states","Part of the definition."],
["Σ, a finite input alphabet","Part of the definition."],
["A finite output alphabet","Correct choice. Finite automata have no output alphabet. The tuple is (Q, Σ, δ, q0, F)."],
["F ⊆ Q, the set of accept states","Part of the definition."],
["q0 ∈ Q, the start state","Part of the definition."]],
"NFA = (Q, Σ, δ, q0, F).");

B('reg','F18 Final P5d · F16 Final P2b · F13 Final P3c',"How many different <b>languages</b> can be recognized by a <b>two-state DFA</b> over the alphabet {a}?",'c',[
["4","Too few. The six are ∅, {ε}, a^*, a^+, (aa)^* and a(aa)^*."],
["5","Too few."],
["6","Correct. ∅, {ε}, a^*, a^+, (aa)^*, a(aa)^*. Each state has exactly one outgoing a-transition, and every choice of transitions and accept states gives one of these six."],
["7","Too many. Nothing else is possible with two states and a single letter."],
["9","9 is the count for two-state <b>NFAs</b> (F17). A DFA can't express a, ε∪a, etc."]],
"Memorize: 2-state DFA over {a} gives 6 languages; 2-state NFA over {0} gives 9.");

B('reg','F17 Final P2',"How many different languages over Σ = {0} can be recognized by a <b>two-state NFA</b>?",'d',[
["4","Too few."],
["6","That is the DFA count. NFAs can also express things like {0} and {ε, 0}."],
["8","Close, but the list has 9."],
["9","Correct. ∅, ε, 0^*, 0^+, 0, 0∪ε, (00)^*, 0(00)^*, ε∪00^+."],
["10 or more","An NFA with 2 states over a single symbol can't make any more."]],
"");

B('reg','F25 practice Q6',"How many different languages over Σ = {a,b} can be recognized by a <b>two-state NFA</b> where <b>only the start state</b> is an accept state?",'e',[
["less than 4","Far too few. With two letters there are many loop/transition combinations."],
["4 or 5","Too few."],
["6 or 7","Too few."],
["8 or 9","Too few."],
["10 or more","Correct. For example {ε}, a^*, b^*, Σ^*, (aa)^*, (bb)^*, (ab)^*, (ba)^*, (aa)^*∪b^*, (bb)^*∪a^*, … are all possible."]],
"With 2 letters, the choices of self-loops and cycles multiply quickly.");

B('reg','F19 Final P3c',"How many different languages over the alphabet {a, b, c} can be recognized by a <b>one-state NFA</b>?",'h',[
["1","The non-accepting machine gives ∅, and there are more."],
["2","More: the accepting state can loop on any subset of {a,b,c}."],
["3","Too few."],
["4","Too few."],
["5","5 is the answer for a <b>binary</b> alphabet (∅ plus 2² = 4)."],
["6","Too few."],
["8","Forgets ∅. The accepting cases alone give 2³ = 8."],
["(none of the above)","Correct. 9 languages: ∅ (non-accepting), plus S^* for each subset S ⊆ {a,b,c} (2³ = 8, including S = ∅ which gives {ε})."]],
"One state: non-accepting gives ∅, and accepting gives S^* for each subset S of Σ.");

B('reg','F13 Final P1a',"TRUE or FALSE: There are more than 4 different binary languages that can be recognized by a single-state NFA.",'a',[
["TRUE","Correct. ∅, {ε}, 0^*, 1^*, (0∪1)^*, which is 5 > 4."],
["FALSE","There are 5: ∅ plus 2² starred subsets."]],"");

B('reg','F22 Midterm P4a',"How many different <b>DFAs</b> (not languages) are there with <b>one state</b> over the alphabet {a, b, c, d}?",'b',[
["0 to 1","There is at least the accepting and the non-accepting version."],
["2 to 4","Correct. 2. Every transition must go to the single state, so the only choice is whether that state is accepting."],
["5 to 8","Transitions give no freedom: there is only one target."],
["9 to 16","That would mean a choice per symbol, but there is only one target state."],
["greater than 16","No."]],
"");

B('reg','F22 Final P3c',"How many different <b>DFAs</b> are there that have exactly two states over Σ = {x}? (Two different DFAs may accept the same language.)",'c',[
["between 1 and 4","Too low."],
["between 5 and 8","Too low."],
["between 9 and 16","Correct. 16. Each state has 2 choices for its x-transition (2·2 = 4 tables), times 2² = 4 choices of F, gives 16 (start state fixed)."],
["between 17 and 32","Only if you also varied the start state."],
["greater than 32","No."]],
"Count transition tables × accept-state subsets.");

B('reg','F18 Midterm P1d',"TRUE or FALSE: Let M1 and M2 be two different NFAs where L(M1) = A and L(M2) = B. Then A ≠ B.",'b',[
["TRUE","Different machines can recognize the same language."],
["FALSE","Correct. Many different NFAs (or DFAs) recognize the same language."]],"");

B('reg','F22 Midterm P4f',"If L is a regular language over Σ, which statement is true?",'e',[
["Every CFG that generates L is in Chomsky normal form","Most grammars aren't in CNF, regular language or not."],
["There exists an NFA for L with fewer states than any DFA for L","Not always. For example, when the minimal DFA has 1 state, no NFA has fewer."],
["There exists a DFA for L, and that DFA is unique","Infinitely many DFAs recognize L. Only the <i>minimal</i> one is unique."],
["L^* = Σ^*","False, for example L = {00} gives (00)^*."],
["(none of the above)","Correct. None of the statements always holds."]],"");

B('reg','F18 Midterm P1e',"TRUE or FALSE: The regular expression 1^+ ∪ (10)^*∅ is equivalent to 1^*.",'b',[
["TRUE","(10)^*∅ = ∅ (concatenating with ∅ gives ∅), so the expression is 1^+, which doesn't contain ε."],
["FALSE","Correct. The first expression is 1^+, which doesn't contain ε."]],
"R∘∅ = ∅, but ∅^* = {ε}.");

B('reg','F12 Final P1c',"TRUE or FALSE: The language {w | w has more 0s than 1s} corresponds to the regular expression (0 ∪ 1)^*0^*(0 ∪ 1)^*.",'b',[
["TRUE","That regex is Σ^* (0^* can be ε), so it also contains \"1\"."],
["FALSE","Correct. The regex is Σ^*. (\"More 0s than 1s\" isn't even regular.)"]],"");

B('reg','F12 Final P3a',"Which regular expression describes {w ∈ {0,1}^* | w has even length and contains the substring 010}?",'a',[
["(ΣΣ)^*010Σ(ΣΣ)^* ∪ (ΣΣ)^*Σ010(ΣΣ)^*","Correct. 010 has odd length, so exactly one side must be odd. The two cases are even–odd and odd–even."],
["(ΣΣ)^*010(ΣΣ)^*","Even + 3 + even is odd, so this gives only odd-length strings."],
["Σ^*010Σ^*","Has the right substring but doesn't control the length."],
["(ΣΣ)^* ∩ Σ^*010Σ^*","∩ isn't regex syntax, even though the language is the intersection."]],
"Split on parity around a fixed odd-length substring.");

B('reg','F22 Midterm P5c',"Which is a regular expression for {w | w has even length <b>or</b> does not contain the substring 00}?",'b',[
["(ΣΣ)^* ∩ 1^*(01^+)^*","\"or\" means union, and ∩ isn't regex syntax."],
["(ΣΣ)^* ∪ 1^*(01^+)^*(0 ∪ ε)","Correct. Even length OR \"no 00\": every 0 is followed by a 1 except possibly a final 0."],
["(ΣΣ)^* ∪ (1 ∪ 01)^*","(1 ∪ 01)^* can never end in 0, so odd strings with no 00 that end in 0 (like \"0\" or \"110\") are missed."],
["(ΣΣ)^*1^*","Doesn't describe either condition."]],"");

B('reg','F25 practice P1a',"For L = {ba^nb | n ≥ 0} ∪ {w | w contains abba}, which NFA construction proves L is regular?",'c',[
["A single DFA that counts the a's in ba^nb and compares them","No counting is needed. ba^nb is just the regex ba^*b."],
["A PDA that pushes a's","A PDA only shows context-free, not regular."],
["A new start state with ε-moves to two branches: one for ba^*b (b, loop on a, b to accept) and one for Σ^*abbaΣ^* (Σ loop, a,b,b,a chain, Σ loop on accept)","Correct. Regular languages are closed under union, and an NFA for a union just ε-branches to the two machines."],
["Use the pumping lemma on ba^pb","The pumping lemma proves languages are <i>not</i> regular. It can't prove regularity."]],
"Union via NFA: new start state, ε-transitions to each machine.");

B('reg','F22 Midterm P2b',"Which NFA strategy correctly recognizes {w ∈ {a,b}^* | w contains both aab and baa}?",'d',[
["Check for aab, then reset and check for baa","Misses strings where baa comes first, and strings where they overlap."],
["Accept anything containing aabaa","Misses aab...baa where they are far apart."],
["Only two cases: aab before baa, or baa before aab","Misses overlapping strings like baab, where baa (positions 1–3) and aab (positions 2–4) share letters."],
["Branch nondeterministically over all orderings, including overlaps: aab…baa, baa…aab, aabaa, baab, baaab, each surrounded by Σ^*","Correct. The official solution lists these five cases. Overlaps such as baab and aabaa must be handled."]],
"Watch for overlapping substrings in \"contains both\" questions.");

B('reg','F12 Final P1a',"TRUE or FALSE: If a language L can be recognized by a non-deterministic finite automaton, then L is Turing-recognizable.",'a',[
["TRUE","Correct. NFA → regular → context-free → decidable → recognizable. A TM can just simulate the NFA."],
["FALSE","Every regular language is decidable, so it is also recognizable."]],"");

B('reg','F22 Final P1f',"TRUE or FALSE: The language of all strings (over the English alphabet) that contain the substring \"worldcup\" is regular, context-free, and Turing-recognizable.",'a',[
["TRUE","Correct. Σ^*worldcupΣ^* is regular, and regular ⊂ CFL ⊂ decidable ⊂ recognizable."],
["FALSE","Containment is strict-subset chained: regular implies all the rest."]],"");

B('reg','F22 Midterm P1b',"TRUE or FALSE: The language {a^na^n | n ≥ 0} is regular.",'a',[
["TRUE","Correct. a^na^n = a^{2n}, all strings with an even number of a's: (aa)^*."],
["FALSE","Don't be fooled by superscripts. There is nothing to match here."]],
"Rewrite exponents before deciding: a^na^n = (aa)^*.");

B('reg','F22 Midterm P1a',"TRUE or FALSE: If L is a language containing three strings, then L∘L has at least as many elements as the power set of L.",'b',[
["TRUE","The power set has 2³ = 8 elements, but L∘L can be smaller."],
["FALSE","Correct. L = {0, 00, 000} gives L∘L = {00, …, 000000}, only 5 strings < 8."]],"");

B('reg','F18 Midterm P1a',"TRUE or FALSE: Let A and B be non-empty sets. The number of elements in the concatenation of A and B equals the size of the Cartesian product A × B.",'b',[
["TRUE","Different pairs can concatenate to the same string."],
["FALSE","Correct. A = {1, 11} and B = {1, 11} give AB = {11, 111, 1111}, 3 elements, but |A×B| = 4."]],"");

// ---------- pumping lemma ----------
B('pump','F22 Midterm P7a',"Let M be a DFA with p states and s a string of length ≥ p accepted by M. What does the Pumping Lemma guarantee?",'a',[
["s = xyz with xy^iz ∈ L for all i ≥ 0, |y| > 0, and |xy| ≤ p","Correct. These are exactly the three conditions."],
["s = xyz with xy^iz ∈ L for all i ≥ 1, |y| ≥ 0, |xy| ≤ p","i starts at 0 (pumping down), and y must be non-empty."],
["s = xyz with |y| ≤ p and |xyz| ≤ p","|s| ≥ p. The bound is on |xy|, not on |xyz|."],
["Every string of length ≥ p is in L","The lemma only talks about strings already in L."]],
"Three conditions: xy^iz ∈ L for all i ≥ 0; |y| > 0; |xy| ≤ p.");

B('pump','F15 Final P3c · F16 Final P5c',"If a language L satisfies the conditions of the Pumping Lemma for regular languages, then:",'e',[
["L is regular","The lemma is necessary, not sufficient. Some non-regular languages also satisfy it."],
["if s ∈ L then ss ∈ L","Pumping repeats y, not the whole string."],
["the complement of L is not regular","No such conclusion follows."],
["L is not regular","Satisfying the lemma never proves non-regularity."],
["it is possible that L is not regular","Correct. The lemma is a one-way implication (regular ⇒ pumpable), so a pumpable language may still be non-regular."]],
"Pumping lemma: regular ⇒ pumpable. Use it only to prove NON-regularity.");

B('pump','F18 Final P5c',"If L is regular and recognized by a DFA M with p states, then from the Pumping Lemma we know:",'c',[
["there is a string s of length ≥ p accepted by M that can be written s = xyz","L might be finite with no long strings at all."],
["every string accepted by M has length ≥ p","Short strings can be accepted too."],
["if M accepts 00110011 and p = 8, then L is infinite","Correct. A string of length ≥ p must revisit a state, and that loop can be pumped forever, giving infinitely many strings."],
["L can not be decided by a Turing machine","Every regular language is decidable."],
["(none of the above)","Wrong, option (c) is right."]],
"An accepted string of length ≥ #states means L is infinite.");

B('pump','F17 Final P5c · F19 Final P2b',"If L is regular and recognized by a DFA M with 21 states, then from the Pumping Lemma we know:",'d',[
["There exists a string of length at least 22 accepted by M","L could be finite (even empty)."],
["L is infinite","Not necessarily, e.g. L = ∅."],
["L is not context-free","Every regular language is context-free."],
["If M accepts a string of length 50, then L is infinite","Correct. 50 ≥ 21 states means a state repeats, so the string can be pumped."],
["(none of the above)","Wrong, option (d) holds."]],"");

B('pump','F25 practice Q19',"Suppose an <b>infinite</b> regular language L is recognized by a DFA M with 30 states. Which must be true?",'c',[
["M accepts some string of length between 0 and 25","Not forced. For example, L = all strings of length ≥ 29 over {a} needs about 30 states and has no string shorter than 29."],
["M accepts some string of length between 25 and 35","The guaranteed string has length in [30, 59], not necessarily in [25, 35]."],
["M accepts some string of length between 100 and 200","Correct. An infinite L has an accepted string s with 30 ≤ |s| ≤ 59 whose loop has length k ≤ 30. Pumping gives lengths |s| + ik, which must land in any window of 30 or more consecutive lengths above 59."],
["M accepts infinitely many strings of even length","L could contain only odd-length strings, e.g. a(aa)^*."],
["(none of the above)","Wrong, option (c) is forced."]],
"Infinite regular L: pumpable strings appear in every long enough length window.");

B('pump','F22 Midterm P7b',"To prove L = {b^naab^n | n ≥ 0} is not regular with the Pumping Lemma, which choice of s and argument works?",'b',[
["s = (baab)^p, then pump anything","s isn't in L when p > 1."],
["s = b^paab^p. Since |xy| ≤ p, y = b^t with t ≥ 1, so xyyz = b^{p+t}aab^p ∉ L","Correct. This is the standard argument, and it contradicts condition 1."],
["s = aa. Pump the a's","|s| = 2 < p, so the lemma doesn't apply."],
["s = b^paab^p, and choose y = aa","You don't get to choose y. The proof must work for every allowed split."]],
"Pick s so that |xy| ≤ p traps y inside the first block.");

B('pump','F13 Final P3b',"To show L = {w ∈ {0,1}^* | w has twice as many 0s as 1s} is not regular, which string s is a good choice?",'a',[
["s = 0^{2p}1^p","Correct. y = 0^t lies in the first p symbols, so pumping up gives 0^{2p+t}1^p ∉ L."],
["s = (001)^p","y could be \"001\", which keeps the ratio when pumped. No contradiction."],
["s = 0^21","Shorter than p."],
["s = (01)^p","Not in L: it has equal numbers of 0s and 1s, not twice as many 0s."]],
"");

B('pump','F12 Final P3c',"To show L = {wxw^R | x ∈ {0,1}, w ∈ {0,1}^+} is not regular, which pumping argument works?",'c',[
["s = 010, pump the middle","|s| < p."],
["s = (01)^p, then pump","(01)^p has even length, but every string in L has odd length (2|w| + 1). So s isn't in L."],
["s = 0^p10^p. y = 0^t, so xyyz = 0^{p+t}10^p ∉ L","Correct. The center symbol must be the 1, and then the sides no longer match."],
["The language is regular, so no argument works","It isn't regular. It needs matching w and w^R."]],"");

B('pump','Concept',"Which language is <b>regular</b>?",'c',[
["{0^n1^n | n ≥ 0}","The classic non-regular language. Pump 0^p1^p."],
["{ww | w ∈ {0,1}^*}","Not even context-free."],
["{w | w has the same number of 01 and 10 substrings}","Correct. This holds exactly when w is empty or starts and ends with the same symbol, which is regular."],
["{w | w has equal numbers of 0s and 1s}","Non-regular: pump 0^p1^p."]],
"\"Same number of 01 and 10\" is a famous trick: it is regular.");
