// Complexity: P, NP, NP-complete, reductions, graph problems
B('cx','F16 Final P7a',"The complexity class <b>P</b> is:",'b',[
["All problems solvable in polynomial time","It must be <i>decision</i> problems (languages)."],
["All decision problems (languages) decidable in polynomial time by a deterministic TM","Correct."],
["All problems with a polynomial-time verifier","That is NP."],
["Problems that are not NP-hard","Not a definition, and not known."]],"");

B('cx','F16 P7b · F17 P7a',"The class <b>NP</b> is:",'c',[
["Non-polynomial problems","A common myth. NP stands for non-deterministic polynomial."],
["Problems that need exponential time","Not known. P ⊆ NP."],
["Decision problems with a polynomial-time guess-and-check (verification) algorithm. Equivalently, decided by an NTM in polynomial time.","Correct."],
["Problems that are NP-hard","Different class."]],"");

B('cx','F12 P9a · F13 P8a · F15 P5a · F16 P7c · F25 P3a',"A decision problem D is <b>NP-complete</b> if:",'a',[
["D ∈ NP, and every problem D' ∈ NP reduces to D in polynomial time","Correct. In NP, and NP-hard."],
["D ∈ NP and D ∉ P","That isn't known to be the definition, and isn't known to hold for any problem."],
["Every problem in NP reduces to D","That is only NP-hard. D must also be in NP."],
["D reduces to every problem in NP","Wrong direction."]],
"NPC = NP ∩ NP-hard.");

B('cx','F15 Final P1a',"TRUE or FALSE: If a decision problem is NP-complete, then it is also NP-hard.",'a',[
["TRUE","Correct. NPC = NP ∩ NP-hard."],["FALSE",""]],"");

B('cx','F13 Final P1e',"TRUE or FALSE: If P = NP and L is NP-hard, then L is NP-complete.",'b',[
["TRUE","NP-hard problems need not be in NP. For example A_TM is NP-hard but undecidable."],
["FALSE","Correct. NP-complete also requires L ∈ NP."]],"");

B('cx','F17 Final P1a',"TRUE or FALSE: Every NP-complete problem can be decided by a non-deterministic TM in polynomial time.",'a',[
["TRUE","Correct. NPC ⊆ NP = poly-time NTM."],["FALSE",""]],"");

B('cx','F22 Final P1c',"TRUE or FALSE: If a problem can be solved in polynomial time (e.g. finding a shortest path), then it is in P.",'b',[
["TRUE","P contains only decision problems."],
["FALSE","Correct. Finding a shortest path isn't a yes/no question, so it isn't in P as stated."]],
"P, NP and NPC contain only decision problems. 'Find / what is the size' questions aren't members.");

B('cx','F15 Final P5b',"Which problem can be solved in polynomial time but is <b>not in P</b>?",'c',[
["Is a graph connected?","A decision problem in P."],
["Does a graph have an Euler cycle?","A decision problem in P."],
["Sorting a list of n integers","Correct. Polynomial, but not a decision problem, so it isn't in P."],
["Does a graph have a clique of size 3?","In P."]],"");

B('cx','F18 Final P5f',"Which problem is known to be in the class <b>P</b>?",'a',[
["Does a simple graph G have an Euler cycle?","Correct. Check that it's connected and every degree is even."],
["Does G have a Hamilton cycle?","NP-complete."],
["What is the shortest path between u and v?","Not a decision problem."],
["Does G with n vertices have a clique of size n/100?","NP-complete (k grows with n)."],
["CIRCUIT-SAT","NP-complete."]],"");

B('cx','F19 P3b · F17 P5f',"Which problem is known <b>for certain not</b> to be in P?",'a',[
["What is the size of the largest vertex cover in G?","Correct. Rule out the rest first: a clique of fixed size 100, Euler cycle and primality are all in P, and Hamilton cycle is NP-complete, so nobody knows whether it is in P. This one is an optimization question, not a yes/no decision problem, and P and NP contain only decision problems. Dr. Obimbo's L17 table makes the same split: decision versions are 'easy to verify', optimization versions are 'hard to verify'."],
["Does G have a clique of size 100?","In P (O(n^{100}) brute force)."],
["Does G have an Euler cycle?","In P."],
["Does G have a Hamilton cycle?","NP-complete, so it's unknown whether it's in P."],
["Is integer x prime?","In P (AKS)."]],"");

B('cx','F16 Final P5f',"Which problem is known <b>not</b> to be NP-complete?",'c',[
["Does G have a clique of size k?","NP-complete."],
["Does G have a clique of size 100?","In P. It would be NP-complete if P = NP, so we can't rule it out."],
["What is the size of the largest clique in G?","Correct. Not a decision problem, so it isn't in NP, so it can't be NP-complete."],
["Does G have an Euler cycle?","In P, and possibly NPC if P = NP."],
["Does G have a Hamilton cycle?","NP-complete."]],"");

B('cx','F12 P1d · F13 P1f',"TRUE or FALSE: Finding a maximum clique in a graph is NP-complete.",'b',[
["TRUE","'Find the maximum' isn't a decision problem."],
["FALSE","Correct. Only the decision version (is there a clique of size k?) is NP-complete. Finding the maximum is an optimization problem: L17 lists optimization versions as 'hard to solve, hard to verify', so they are NP-hard but not in NP."]],"");

B('cx','F18 P1f · F17 P1c · F19 P1f',"TRUE or FALSE: {⟨G⟩ | G has a clique of size 50} is in P.",'a',[
["TRUE","Correct. k = 50 is a constant: test all C(n,50) = O(n^{50}) subsets, which is polynomial."],
["FALSE","Only CLIQUE with k as part of the input is NP-complete."]],
"A fixed constant k makes the problem polynomial. k given as input (or depending on n) makes it NP-complete.");

B('cx','F18 Midterm P1b',"TRUE or FALSE: There is a polynomial-time algorithm to decide whether a graph has a clique of size 4.",'a',[
["TRUE","Correct. Test all C(n,4) = O(n⁴) subsets."],["FALSE",""]],"");

B('cx','F22 Final P2b · F25 Q11',"Which problem is <b>known to be NP-complete</b>?",'c',[
["Does a graph contain a clique of size 4?","In P."],
["Is a 2-CNF formula satisfiable?","2-SAT is in P."],
["Does a graph contain a vertex cover of size k?","Correct. VERTEX-COVER is NP-complete."],
["Does a graph have an Euler cycle?","In P."],
["What is the size of the largest clique?","Not a decision problem."]],"");

B('cx','F25 practice Q11',"Which problem is <b>known to be</b> NP-complete?",'b',[
["Does a graph have a clique of size 10?","In P (fixed k)."],
["Does a graph have a path visiting all vertices exactly once?","Correct. Hamilton path."],
["Find the longest simple path between two vertices","Not a decision problem."],
["Are G1 and G2 isomorphic?","Unknown status."],
["(none of the above)",""]],"");

B('cx','F22 Final P2a · F17 P7c',"GRAPH-ISOMORPHISM = {⟨G1, G2⟩ | G1 ≅ G2}. Which is true?",'e',[
["It is regular","No."],
["It is known to be in P","Not known."],
["It is known to be NP-complete","Not known."],
["It is undecidable","Decidable: try all n! bijections."],
["(none of the above)","Correct. It is in NP and decidable, but its status for P and NPC is open."]],"");

B('cx','F25 practice Q14 · F22 Final P3a',"A <b>vertex cover</b> of G = (V, E) is:",'c',[
["A subset V' where every pair is adjacent","That is a clique."],
["A subset of edges E' where every edge has an endpoint in V'","A vertex cover is a set of vertices."],
["A subset V' ⊆ V where every edge in E has at least one endpoint in V'","Correct."],
["A subset V' where every vertex is in V' or adjacent to it","That is a dominating set."],
["A subset with no edges between its vertices","That is an independent set."]],
"Clique: all pairs adjacent. Independent: no pairs adjacent. Vertex cover: touches every edge. Dominating: every vertex is in it or adjacent to it.");

B('cx','F19 Final P10',"Each station must have a security team or be one stop from one. 'Are 30 teams enough?' is which graph problem, and what's its status?",'b',[
["Vertex cover of size 30, in P","Vertex cover is about covering edges, not stations."],
["Dominating set of size 30. DOMINATING-SET is NP-complete, so no efficient algorithm is known.","Correct. Every vertex is in the set or adjacent to one in it."],
["Clique of size 30","Unrelated."],
["Hamilton cycle, NP-complete","Unrelated."]],"");

B('cx','F18 Final P8',"A network's servers fail if some ⌈n/2⌉ clients are all mutual friends. Modelled on a graph, the question is:",'a',[
["BIG-CLIQUE: does G have a clique of size ⌈n/2⌉? It is NP-complete (reduce CLIQUE by padding with universal or isolated vertices).","Correct."],
["Does G have an independent set of size n/2? In P.","Friends are edges, so this asks for a clique, not an independent set."],
["Is G connected? In P.","Wrong question."],
["It is in P since k is fixed","k = ⌈n/2⌉ grows with n, so it isn't constant."]],"");

B('cx*','F18 Final P8',"Reducing CLIQUE ⟨G, k⟩ to BIG-CLIQUE (clique of size ⌈n/2⌉) when k < ⌈n/2⌉, we add:",'b',[
["2k − n isolated vertices","That is the k > ⌈n/2⌉ case."],
["n − 2k universal vertices (adjacent to everything)","Correct. Each universal vertex extends every clique by 1 and increases n by 1, which balances k against n/2."],
["Nothing","The target size wouldn't match."],
["A copy of G","Changes the clique structure the wrong way."]],"");

B('cx','Reductions: concept',"To prove a new problem X is NP-complete using a known NP-complete problem Y, you must:",'c',[
["Show X ∈ NP and reduce X to Y in polynomial time","Wrong direction. That shows X is no harder than Y."],
["Show X ∈ P","That would prove P = NP."],
["Show X ∈ NP, and give a poly-time reduction from Y to X (solve Y using a black box for X)","Correct."],
["Show Y ∈ NP and reduce Y to X","You must show X ∈ NP, not Y."]],
"Template: (1) X ∈ NP. (2) Known-NPC ≤p X.");

B('cx','F16 Final P8a',"Algo(S) decides PROBLEM, and some SUBSET-SUM algorithm calls Algo. What two extra conditions prove PROBLEM is NP-complete?",'d',[
["PROBLEM ∈ P and Algo runs in polynomial time","Not required, and not known."],
["SUBSET-SUM ∈ NP and PROBLEM ∈ P",""],
["PROBLEM is decidable and the algorithm halts","Too weak."],
["PROBLEM ∈ NP, and the SUBSET-SUM algorithm runs in polynomial time aside from the call to Algo","Correct."]],"");

B('cx','F18 P7a',"Which describes SUBSET-SUM as a language?",'a',[
["{⟨S, t⟩ | S has a subset summing to t}","Correct."],
["{⟨S⟩ | S can be split into two equal halves}","That is PARTITION."],
["{⟨S, t⟩ | the sum of S is t}","That uses the whole set, not a subset."],
["{⟨S⟩ | S has a subset summing to 0}","Different problem."]],"");

B('cx','F18 Final P7b',"Why is SUBSET-SUM in NP?",'b',[
["It can be solved by dynamic programming","Pseudo-polynomial, and not the reason."],
["Guess a subset T ⊆ S and check that it sums to t in polynomial time","Correct."],
["Because PARTITION is NP-complete","That gives hardness, not membership."],
["Try all 2^n subsets","That shows decidability, not NP membership."]],"");

B('cx*','F18 P7c · F16 P8b',"Polynomial reduction PARTITION ≤p SUBSET-SUM (or BACKPACK): given S with total sum n, query:",'c',[
["SUBSET-SUM(S, n)","The whole set always sums to n."],
["SUBSET-SUM(S, 2n)",""],
["SUBSET-SUM(S, n/2)","Correct. S splits into two equal halves ⇔ some subset sums to n/2."],
["SUBSET-SUM(S, 0)","The empty set always works."]],"");

B('cx*','F25 practice P3b',"DOUBLESUM = {⟨S, t⟩ | S contains two disjoint subsets that each sum to t}. Reduction from PARTITION: f(⟨S⟩) = ?",'b',[
["⟨S, n⟩ where n = sum of S","Two disjoint subsets can't both sum to n (positive integers)."],
["⟨S, ⌈n/2⌉⟩","Correct (official). Two disjoint subsets of sum n/2 cover everything (any leftovers sum to 0), which gives a partition."],
["⟨S ∪ S, n⟩","Duplicating changes the problem."],
["⟨S, 0⟩","Trivially true with empty sets."]],"");

B('cx*','F25 practice P3b',"For DOUBLESUM ∈ NP, the certificate check is:",'a',[
["Given disjoint X, Y ⊆ S, verify both sum to t: polynomial","Correct."],
["Try all pairs of subsets","That is exponential, so it's decidability rather than an NP check."],
["Reduce to PARTITION","That direction says nothing about membership."],
["Run a TM for t steps",""]],"");

B('cx*','F19 P9 · F13 P9b',"Reduce PARTITION to 3-PART (split into three equal-sum subsets). Given S with even total m:",'a',[
["Let S' = S ∪ {m/2}. S has an equal partition ⇔ S' splits into A, B, {m/2} with all sums m/2","Correct (Solution B). If m is odd, add an element so the total isn't divisible by 3, which forces a 'no' answer."],
["Let S' = S ∪ S ∪ S","The sums don't line up with PARTITION."],
["Let S' = S","3-way and 2-way splits differ."],
["Let S' = S ∪ {m}","A third part of size m doesn't balance."]],"");

B('cx*','F15 Final P6a',"Proving k-PART = {⟨S, k⟩ | S splits into k equal-sum subsets} NP-hard is easiest by:",'b',[
["Reducing k-PART to PARTITION","Wrong direction."],
["Noting PARTITION is the special case k = 2: ⟨S⟩ ∈ PARTITION ⇔ ⟨S, 2⟩ ∈ k-PART","Correct. Restriction is a valid reduction."],
["Reducing from CLIQUE","Possible but needlessly hard."],
["Showing it's in P","Unknown."]],"");

B('cx*','F17 Final P8',"CARGO: split n bags evenly into 4 holds. Reduction from PARTITION (total weight x):",'c',[
["Use the same bags","A 2-way split isn't the same as a 4-way split."],
["Add one bag of weight x","Doesn't balance 4 ways."],
["Add two extra bags of weight x/2 each","Correct. Each hold gets x/2: the two new bags fill two holds and the original bags split evenly into the other two."],
["Divide every weight by 2",""]],"");

B('cx','F17 Final P8d',"CARGO is proved NP-complete. Is CARGO in P?",'c',[
["Yes","Not known."],
["No","Not known either."],
["Unknown, because it's open whether P = NP","Correct."],
["Only if it's undecidable",""]],"");

B('cx','F22 Final P8c',"L is NP-complete. Could there be a polynomial-time algorithm for L?",'a',[
["Yes, if P = NP","Correct."],
["No, NP-complete means exponential","Not proven."],
["No, because it's undecidable","NPC problems are decidable."],
["Only for small inputs",""]],"");

B('cx*','F12 Final P11b',"KNAPSACK: items with weight w and value v, capacity C, target value V. Reduction from SUBSET-SUM ⟨S, t⟩:",'b',[
["w = 1, v = x for each x ∈ S, C = V = t","Weights don't track the sum."],
["For each x ∈ S, an item with w = v = x; set C = V = t","Correct. Weight ≤ t and value ≥ t together force a sum of exactly t."],
["C = t, V = 0","V = 0 makes the answer trivially yes."],
["w = x, v = 1, C = t, V = |S|",""]],"");

B('cx*','F12 Final P10',"stHAMILTON-PATH from HAMILTON-CYCLE. Given G, pick vertex s and:",'c',[
["Delete s","You lose information."],
["Add an isolated vertex t","t then can't be reached."],
["Add a new vertex t adjacent to exactly the neighbours of s, then ask for a Hamilton path from s to t","Correct. The last vertex of the cycle is adjacent to s, so it is adjacent to t too."],
["Connect s to every vertex",""]],"");

B('cx*','F22 Final P9',"HALF-PATH = {⟨G⟩ | G has 2n vertices and a simple path on n vertices}. Reduction from HAMILTON-PATH:",'b',[
["Add n universal vertices","Universal vertices create new long paths."],
["Add n isolated vertices to G (n = |V(G)|)","Correct. A path on n vertices can't use isolated vertices, so it is a Hamilton path in G."],
["Add a path of n new vertices","That path alone has n vertices, so the answer is always yes."],
["Remove half the vertices",""]],"");

B('cx*','F13 Final P10',"TRIPLE-CLIQUE (3 disjoint k-cliques) is NP-hard via CLIQUE ⟨G, k⟩ ↦ ?",'a',[
["⟨three disjoint copies of G, k⟩ (or G plus two extra k-cliques)","Correct."],
["⟨G, 3k⟩","One big clique isn't three disjoint ones."],
["⟨G, k/3⟩",""],
["⟨complement of G, k⟩","Gives independent sets."]],"");

B('cx*','F15 Final P6b',"In the 3-SAT → SUBSET-SUM reduction with 3 variables and 3 clauses, the target t is:",'c',[
["111111","Clause digits must allow slack up to 4."],
["333333",""],
["111444","Correct. Each variable digit is 1 (choose x or ¬x), and each clause digit is 4 (1–3 literals plus slack numbers 1 and 2)."],
["000444",""]],"");

B('cx','F12 Final P9b',"Which Venn diagrams of P, NP, NPC are possible?",'a',[
["Either P = NP = NPC, or P and NPC are disjoint subsets inside NP","Correct. Strictly, if P = NP then NPC = NP minus the trivial languages ∅ and Σ^*, but the course answer is this one."],
["P and NPC overlap partially",""],
["NP ⊂ P",""],
["NPC ⊂ P ⊂ NP always",""]],"");

B('cx','F13 P8b · F15 P5c',"Someone proves EULER (a problem in P) is <b>not</b> NP-complete. Implication?",'b',[
["Nothing. It's expected","If P = NP, every nontrivial problem in P is NPC, so this would rule that out."],
["P ≠ NP: no NP-complete problem has a polynomial-time algorithm","Correct."],
["P = NP",""],
["EULER is undecidable",""]],"");

B('cx','F19 Final P5c',"Your professor proves determining whether a graph has an <b>Euler path</b> is NP-complete. Then:",'b',[
["They will be ridiculed because it's impossible","It's only impossible if P ≠ NP, which isn't known."],
["The Hamilton cycle problem can be solved in polynomial time","Correct. Euler path is in P, so P = NP, so every NPC problem (Hamilton) is in P."],
["Problems in P can't be solved in polynomial time",""],
["All security systems stay safe","P = NP would break much of modern crypto."],
["P ≠ NP","Opposite."]],"");

B('cx','F16 Final P7d',"Why might someone believe 'is G connected?' is NP-complete?",'c',[
["Connectivity needs exponential search","BFS solves it in linear time."],
["It reduces from SAT",""],
["If P = NP (unknown), every nontrivial problem in P, connectivity included, is NP-complete","Correct."],
["It isn't in NP",""]],"");

B('cx','F16 Final P1a',"TRUE or FALSE: Some NP-complete problems (like SUBSET-SUM) can be very easy to solve, but they may take a very long time.",'a',[
["TRUE","Correct. They are easy to describe and brute force, just slow."],["FALSE",""]],"");

B('cx','F17 P7b',"Which language is <b>not in NP</b>?",'a',[
["A_TM","Correct. NP ⊂ decidable."],["CLIQUE","NP."],["SAT","NP."],["EULER","P ⊂ NP."]],"");

B('cx*','F22 Final P8',"L = {⟨G, s, t⟩ | G has a clique of size s and a vertex cover of size t}. Example: 8 vertices, max clique 4, min vertex cover 3:",'a',[
["A K4 plus 4 isolated vertices; any 3 of the K4's vertices form the cover","Correct. Covering K4's 6 edges needs 3 vertices."],
["K8","Its clique is 8."],
["An 8-cycle","Clique size 2."],
["Two disjoint K4s","Cover needs 6."]],"");

B('cx','F15 P5c · F12 graph',"EULER = {⟨G⟩ | G has an Euler cycle}. How is it decided in polynomial time?",'b',[
["Try all edge orders","Exponential."],
["Check G is connected (ignoring isolated vertices) and every vertex has even degree","Correct."],
["Check that a Hamilton cycle exists","Different problem, and NP-complete."],
["It's NP-complete",""]],"");

B('cx','F22 Midterm P8',"In the midterm graph, vertex c is a cut-vertex joining {a, b} to the rest. Does a Hamilton <b>cycle</b> exist?",'b',[
["Yes",""],
["No. A cycle can't pass through a cut-vertex twice, so the two sides can't both be covered.","Correct."],
["Only if n is even",""],
["Undecidable",""]],"");

B('cx','F18 Midterm P1c',"TRUE or FALSE: No algorithm can decide whether an arbitrary simple graph has a Hamilton cycle.",'b',[
["TRUE","Brute force works."],
["FALSE","Correct. Test every permutation of the vertices. It is decidable (and NP-complete)."]],"");
