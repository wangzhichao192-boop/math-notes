# Infinite Combinatorics

The [countable Ramsey theorem](ramsey-theory.md#thm-infinite-ramsey) guarantees infinite homogeneous sets. At uncountable cardinals, analogous questions depend on cardinal arithmetic and cofinality. We study obstructions at successor cardinals, then ordinal trees and weak compactness. Inverse limits extend the finite-branching principle to compatible families and yield compactness theorems for graph colouring and matchings.

We work in ZFC, using the [ordinals](axiomatic-set-theory.md#ordinals), [cardinals](axiomatic-set-theory.md#cardinals), [cofinality](axiomatic-set-theory.md#cofinality), and [Choice](axiomatic-set-theory.md#the-axiom-of-choice) developed in Set Theory.

<a id="trees-and-compactness"></a>

## Uncountable Partition Relations

!!! notation "Recall (Partition arrows)"
    <a id="notation-partition-arrows"></a>
    In $\kappa\longrightarrow(\lambda)^k_c$, $\kappa$ is the size of the starting set, $\lambda$ the required homogeneous subset size, $c$ the number of colours, and $k$ the size of the subsets being coloured; see [Notation](ramsey-theory.md#notation-partition-arrow). The symbol $\nrightarrow$ denotes the negation.

The countable theorem gives $\aleph_0\to(\aleph_0)^2_2$. Does there exist an ordinal $\alpha>0$ such that $\aleph_\alpha\to(\aleph_\alpha)^2_2$? The question leads to the weakly compact cardinals studied below. Sierpiński's construction gives an obstruction at every successor cardinal; it does not settle the question for all uncountable cardinals.

!!! theorem "Theorem (Sierpiński)"
    <a id="thm-sierpinski-partition"></a>
    For every infinite cardinal $\kappa$,

    $$
    2^\kappa=|\mathcal P(\kappa)|
    \nrightarrow(\kappa^+)^2_2.
    $$

Identify subsets of $\kappa$ with their characteristic functions. The construction compares two orders on the set of these functions: its lexicographic order and a well-order supplied by Choice.

!!! definition "Definition (Lexicographic order on binary functions)"
    <a id="def-binary-lexicographic-order"></a>
    Let $S={}^\kappa2=\{x:x:\kappa\to\{0,1\}\}$. For distinct $x,y\in S$, put

    $$
    d(x,y)=\min\{\xi<\kappa:x(\xi)\ne y(\xi)\}.
    $$

    Define

    $$
    x<_{\mathrm{lex}}y
    \quad\Longleftrightarrow\quad
    x(d(x,y))=0\text{ and }y(d(x,y))=1.
    $$

    This is a strict total order. For transitivity, if $x<_{\mathrm{lex}}y<_{\mathrm{lex}}z$, the two first-difference coordinates $d(x,y)$ and $d(y,z)$ cannot be equal, since equality would require the same value of $y$ to be both $1$ and $0$. At the smaller of the two coordinates, $x$ has value $0$ and $z$ has value $1$, and they agree before it. Thus $x<_{\mathrm{lex}}z$.

!!! lemma "Lemma (No long monotone sequence)"
    <a id="lem-lexicographic-no-long-monotone"></a>
    In $(S,<_{\mathrm{lex}})$, there is no strictly increasing or strictly decreasing sequence indexed by $\kappa^+$.

??? proof "Proof"
    Suppose $(x_\alpha)_{\alpha<\kappa^+}$ is strictly increasing. We prove by transfinite induction on $\xi\le\kappa$ that the sequence of restrictions

    $$
    (x_\alpha\mathbin{\upharpoonright}\xi)_{\alpha<\kappa^+}
    $$

    is eventually constant. Explicitly, there is $\beta_\xi<\kappa^+$ such that all the restrictions agree for $\alpha\ge\beta_\xi$.

    **Zero.** For $\xi=0$, every restriction is empty.

    **Successor.** Suppose the restrictions to $\xi<\kappa$ agree on a tail. On that tail, $x_\alpha(\xi)$ is nondecreasing: a change from $1$ to $0$ would make the later function lexicographically smaller, since all earlier coordinates agree. A nondecreasing sequence in $\{0,1\}$ is eventually constant. Combining this with the fixed earlier restriction proves the claim for $\xi+1$.

    **Limit.** Let $\lambda\le\kappa$ be a nonzero limit ordinal, and suppose the claim holds for every $\xi<\lambda$. For each such $\xi$, let $\beta_\xi<\kappa^+$ be the least stage after which the restrictions to $\xi$ are constant. Since $|\lambda|\le\kappa<\operatorname{cf}(\kappa^+)=\kappa^+$, regularity gives

    $$
    \beta:=\sup_{\xi<\lambda}\beta_\xi<\kappa^+.
    $$

    For any $\alpha,\alpha'\ge\beta$, their restrictions to every $\xi<\lambda$ agree. Each coordinate below $\lambda$ is included in one such restriction, so $x_\alpha\mathbin{\upharpoonright}\lambda=x_{\alpha'}\mathbin{\upharpoonright}\lambda$. This proves the limit step.

    Taking $\xi=\kappa$ shows that the original sequence is eventually constant, contradicting strict increase. For a strictly decreasing sequence, the successor step uses a nonincreasing binary sequence instead. Equivalently, replacing every bit $b$ by $1-b$ reverses the lexicographic order and reduces that case to the increasing case.

??? proof "Proof of Sierpiński's theorem"
    By Choice, fix a well-order $\prec$ on $S$. For $x\prec y$, define

    $$
    c(\{x,y\})=
    \begin{cases}
    0,&x<_{\mathrm{lex}}y,\\
    1,&y<_{\mathrm{lex}}x.
    \end{cases}
    $$

    Totality makes this a two-colouring of $[S]^2$. Suppose $H\subseteq S$ is homogeneous and $|H|=\kappa^+$. Its order type under $\prec$ is at least $\kappa^+$; take its first $\kappa^+$ elements and enumerate them in that order as $(x_\alpha)_{\alpha<\kappa^+}$.

    If the common colour is $0$, this sequence is strictly increasing for $<_{\mathrm{lex}}$. If it is $1$, the sequence is strictly decreasing. Both possibilities contradict [Lemma](#lem-lexicographic-no-long-monotone). Thus no such $H$ exists. Since $|S|=2^\kappa$, this is the asserted negative partition relation.

!!! corollary "Corollary (Failure at successor cardinals)"
    <a id="cor-successor-negative-partition"></a>
    For every infinite cardinal $\kappa$,

    $$
    \kappa^+\nrightarrow(\kappa^+)^2_2.
    $$

    In particular, $\aleph_1\nrightarrow(\aleph_1)^2_2$.

??? proof "Proof"
    Cantor's theorem gives $\kappa^+\le2^\kappa$. Restrict the colouring in [Theorem](#thm-sierpinski-partition) to a subset of $S$ of size $\kappa^+$. A homogeneous set of size $\kappa^+$ for the restricted colouring would also be one for the original colouring.

The positive relation at an uncountable cardinal defines [weak compactness](#weak-compactness), studied below through cofinal branches in trees.

## Ordinal Trees

Ordinal trees extend rooted trees to transfinite levels. Trees of large height need not have cofinal branches; the tree property controls this failure by also bounding the size of each level.

!!! definition "Definition (Ordinal tree)"
    <a id="def-ordinal-tree"></a>
    A **rooted ordinal tree** is a nonempty set $T$ with a strict partial order $<_T$ and a least element, such that the predecessor set

    $$
    T_{<t}=\{s\in T:s<_Tt\}
    $$

    is well-ordered by $<_T$ for every $t\in T$. Its order type is the **height** $\operatorname{ht}(t)$ of $t$. The **level** $\alpha$ and the **height of the tree** are

    $$
    T_\alpha=\{t\in T:\operatorname{ht}(t)=\alpha\},\qquad
    \operatorname{ht}(T)=\sup_{t\in T}\bigl(\operatorname{ht}(t)+1\bigr).
    $$

    Equivalently, $\operatorname{ht}(T)=\{\operatorname{ht}(t):t\in T\}$, since every predecessor height occurs. A **cofinal branch** is a chain meeting every level of $T$.

!!! definition "Definition (Tree property)"
    <a id="def-tree-property"></a>
    For an infinite cardinal $\kappa$, a **$\kappa$-tree** is a rooted ordinal tree of height $\kappa$ with $|T_\alpha|<\kappa$ for every $\alpha<\kappa$. The cardinal $\kappa$ has the **tree property** if every $\kappa$-tree has a cofinal branch.

!!! example "Example (Full binary tree)"
    <a id="ex-full-binary-tree"></a>
    For an ordinal $\eta>0$, the full binary tree of height $\eta$ is

    $$
    {}^{<\eta}2=\bigcup_{\alpha<\eta}{}^\alpha2,
    $$

    ordered by proper extension. A node $s:\alpha\to2$ has height $\alpha$, and the root is the empty function. Each $f:\eta\to2$ determines a cofinal branch $\{f|_\alpha:\alpha<\eta\}$.

!!! example "Example (Height $\omega$ without an infinite branch)"
    <a id="ex-decreasing-sequence-tree"></a>
    Let

    $$
    T=\{s:n\to\omega:n<\omega,\ s(i)>s(j)\text{ whenever }i<j<n\},
    $$

    ordered by proper extension. The empty sequence is the root, and $\operatorname{ht}(s)=n$. Every finite level is nonempty, so $\operatorname{ht}(T)=\omega$. A cofinal branch would give an infinite strictly decreasing sequence of natural numbers, which is impossible. This is not an $\omega$-tree: its first level is infinite.

    <figure markdown="span">
      ![Initial nodes of the tree of finite decreasing sequences of natural numbers](../assets/combinatorics/trees-decreasing-sequences.svg)
      <figcaption>The subtree below a first entry $m$ has bounded height, although the whole tree has nodes at every finite height.</figcaption>
    </figure>

!!! example "Example (Height $\omega_1$ without a cofinal branch)"
    <a id="ex-injection-tree"></a>
    The tree

    $$
    T=\{f:\alpha\to\omega:\alpha<\omega_1,\ f\text{ injective}\},
    $$

    ordered by proper extension, has height $\omega_1$: every countable ordinal injects into $\omega$. The union of a cofinal branch would inject $\omega_1$ into $\omega$, so no such branch exists.

    This is not an $\omega_1$-tree. Already its level $\omega$ has at least $2^{\aleph_0}\ge\aleph_1$ nodes: a binary sequence $x$ gives the injection $n\mapsto2n+x(n)$.

## Weak Compactness

The [infinite Ramsey theorem](ramsey-theory.md#thm-infinite-ramsey) gives $\aleph_0\to(\aleph_0)^2_2$, whereas [Sierpiński's theorem](#thm-sierpinski-partition) rules out the corresponding relation at successor cardinals. At uncountable cardinals the relation imposes stronger size and cofinality conditions.

!!! definition "Definition (Inaccessible and weakly compact cardinals)"
    <a id="def-inaccessible-cardinals"></a>
    A cardinal $\kappa$ is **weakly inaccessible** if it is an uncountable regular limit cardinal. It is a **strong limit** if $2^\lambda<\kappa$ for every cardinal $\lambda<\kappa$, and **strongly inaccessible** if it is an uncountable regular strong limit cardinal.

    An uncountable cardinal $\kappa$ is **weakly compact** if

    $$
    \kappa\longrightarrow(\kappa)^2_2.
    $$

    Thus every two-colouring of $[\kappa]^2$ has a homogeneous set of cardinality $\kappa$.

!!! theorem "Theorem (Weak compactness implies inaccessibility)"
    <a id="thm-weakly-compact-inaccessible"></a>
    Every weakly compact cardinal is strongly inaccessible.

??? proof "Proof"
    **Strong limit.** Let $\lambda<\kappa$ be an infinite cardinal. If $\kappa\le2^\lambda$, restrict a Sierpiński colouring on $2^\lambda$ to a set of size $\kappa$. It has no homogeneous subset of size $\lambda^+$. Since $\lambda^+\le\kappa$, it has none of size $\kappa$, contrary to weak compactness. Hence $2^\lambda<\kappa$. For finite $\lambda$, this follows from uncountability.

    **Regularity.** Suppose $\lambda=\operatorname{cf}(\kappa)<\kappa$. Choose a strictly increasing cofinal map $f:\lambda\to\kappa$. For $\alpha<\beta<\kappa$, set

    $$
    c(\{\alpha,\beta\})=
    \begin{cases}
    0,&\text{if }\alpha<f(\gamma)\le\beta\text{ for some }\gamma<\lambda,\\
    1,&\text{otherwise}.
    \end{cases}
    $$

    For each $\alpha<\kappa$, let $g(\alpha)$ be the least $\gamma<\lambda$ with $\alpha<f(\gamma)$. Then $c(\{\alpha,\beta\})=0$ exactly when $g(\alpha)\ne g(\beta)$: a cut separates the two vertices precisely when they lie in different fibres of $g$.

    A colour-$0$ homogeneous set contains at most one vertex from each fibre, so has size at most $\lambda<\kappa$. A colour-$1$ homogeneous set lies in one fibre $g^{-1}(\{\gamma\})\subseteq f(\gamma)$, so also has size less than $\kappa$. This contradicts $\kappa\to(\kappa)^2_2$.

    <figure markdown="span">
      ![A cofinal sequence partitions the ordinal kappa into bounded intervals, with two edge colours](../assets/combinatorics/trees-cofinal-intervals.svg)
      <figcaption>Colour $0$ joins different intervals; colour $1$ stays in one interval. Neither colour can have a homogeneous set of size $\kappa$ when there are fewer than $\kappa$ bounded intervals.</figcaption>
    </figure>

    Thus $\kappa$ is regular and a strong limit. Cantor's theorem excludes a successor cardinal: if $\kappa=\mu^+$, then $2^\mu\ge\mu^+=\kappa$. Hence $\kappa$ is also weakly inaccessible.

!!! theorem "Theorem (Tree characterisation of weak compactness)"
    <a id="thm-weak-compact-tree-property"></a>
    An uncountable cardinal is weakly compact if and only if it is strongly inaccessible and has the tree property.

!!! theorem "Theorem (Unprovability of inaccessible cardinals)"
    <a id="thm-inaccessible-unprovability"></a>
    If ZFC is consistent, ZFC does not prove that a weakly inaccessible cardinal exists. In particular, it does not prove the existence of a strongly inaccessible or weakly compact cardinal.

## Inverse Limits

An inverse system records objects together with maps that restrict larger stages to smaller ones. The generalised infinity lemma assembles compatible choices when every stage has only finitely many possibilities.

!!! definition "Definition (Directed set and inverse system)"
    <a id="def-inverse-system"></a>
    A partially ordered set $(I,\le)$ is **directed** if it is nonempty and every two elements have a common upper bound. By induction, every finite subset of $I$ has a common upper bound.

    An **inverse system of sets** over $I$ consists of sets $X_i$ and maps

    $$
    \pi_{ij}:X_j\longrightarrow X_i\qquad(i\le j)
    $$

    satisfying $\pi_{ii}=\operatorname{id}_{X_i}$ and $\pi_{ik}=\pi_{ij}\circ\pi_{jk}$ whenever $i\le j\le k$. Its **inverse limit** is

    $$
    \varprojlim_{i\in I}X_i
    =\left\{x\in\prod_{i\in I}X_i:
    \pi_{ij}(x_j)=x_i\text{ whenever }i\le j\right\}.
    $$

    An element of this limit is a **compatible family**.

!!! example "Example ($p$-adic integers)"
    <a id="ex-p-adic-inverse-limit"></a>
    Fix a prime $p$. For $n<\omega$, let $X_n=\mathbb Z/p^n\mathbb Z$, with the reduction maps $X_j\to X_i$ for $i\le j$. Then

    $$
    \mathbb Z_p=\varprojlim_{n<\omega}\mathbb Z/p^n\mathbb Z.
    $$

    Its elements are residue classes $(x_n)_{n<\omega}$ satisfying $x_j\equiv x_i\pmod{p^i}$ whenever $i\le j$.

!!! example "Example (Formal power series)"
    <a id="ex-formal-series-inverse-limit"></a>
    Truncation gives an inverse system $X_n=\mathbb C[t]/(t^n)$ with

    $$
    \mathbb C[[t]]\cong\varprojlim_{n<\omega}\mathbb C[t]/(t^n).
    $$

    A series $\sum_{r\ge0}a_rt^r$ determines its truncations modulo $t^n$; compatibility recovers each coefficient $a_r$ uniquely.

!!! example "Example (An empty inverse limit)"
    <a id="ex-empty-inverse-limit"></a>
    Let $X_n=\{k\in\omega:k\ge n\}$, and for $m\le n$ let $\pi_{mn}:X_n\to X_m$ be inclusion. Every $X_n$ is nonempty, but compatibility would make all coordinates equal to one natural number belonging to every $X_n$. Therefore

    $$
    \varprojlim_{n<\omega}X_n=\varnothing.
    $$

!!! theorem "Theorem (Generalised infinity lemma)"
    <a id="thm-generalised-infinity-lemma"></a>
    Every inverse system of nonempty finite sets over a directed set has a nonempty inverse limit.

??? proof "Proof"
    Write $\operatorname{Fin}(I)=\{F\subseteq I:F\text{ finite}\}$. For $F\in\operatorname{Fin}(I)$, let

    $$
    C(F)=\left\{q\in\prod_{i\in F}X_i:
    \pi_{ij}(q(j))=q(i)\text{ whenever }i,j\in F,\ i\le j\right\}.
    $$

    **Finite compatibility.** Each $C(F)$ is finite and nonempty. For nonempty $F$, choose an upper bound $u$ of $F$ and $a\in X_u$; then $q(i)=\pi_{iu}(a)$ lies in $C(F)$ by the composition law. For $F=\varnothing$, take the empty function. Restriction maps $C(H)$ into $C(F)$ whenever $F\subseteq H$.

    **Admissible partial choices.** A function $p$ on $D\subseteq I$, with $p(i)\in X_i$, is **admissible** if

    $$
    \text{for every }F\in\operatorname{Fin}(I),\quad
    \text{some }q\in C(F)\text{ satisfies }
    q|_{F\cap D}=p|_{F\cap D}.\tag{*}
    $$

    Order admissible functions by extension. The empty function is admissible. If $\mathcal C$ is a nonempty chain, put $p=\bigcup\mathcal C$ and $D=\operatorname{dom}(p)$. For finite $F$, the finitely many coordinates of $F\cap D$ all occur in the domain of one $p_0\in\mathcal C$. Admissibility of $p_0$ supplies the required $q\in C(F)$, so $p$ is admissible. The empty chain has the empty function as an upper bound. [Zorn's lemma](axiomatic-set-theory.md#thm-kuratowski-zorn) therefore gives a maximal admissible $p$.

    **Maximality gives a total choice.** Suppose $j\notin D$. For finite $F\subseteq I$, define

    $$
    E_F=\{a\in X_j:\text{some }q\in C(F\cup\{j\})
    \text{ agrees with }p\text{ on }F\cap D,\ q(j)=a\}.
    $$

    These sets are nonempty by $(*)$. Also $E_{F_1\cup\cdots\cup F_n}\subseteq\bigcap_{r=1}^nE_{F_r}$, so they have the finite intersection property. Since $X_j$ is finite, choose $a\in\bigcap_FE_F$. For any finite $F$, a witness for $a\in E_F$, restricted to $F$, verifies $(*)$ for $p\cup\{(j,a)\}$. This contradicts maximality. Thus $D=I$.

    Taking $F=\{i,j\}$ in $(*)$ now gives $\pi_{ij}(p(j))=p(i)$ whenever $i\le j$. Hence $p\in\varprojlim_iX_i$.

!!! corollary "Corollary (König's infinity lemma)"
    <a id="cor-konig-tree-property"></a>
    Every $\omega$-tree has a cofinal branch; equivalently, $\aleph_0$ has the tree property.

??? proof "Proof"
    Use the nonempty finite levels $X_n=T_n$. For $m\le n$, send a node of height $n$ to its unique predecessor of height $m$, using the identity when $m=n$. These maps form an inverse system. A compatible family supplied by the [Theorem](#thm-generalised-infinity-lemma) is a cofinal branch.

### Graph Compactness {#graph-compactness}

Colourings and matchings on finite vertex sets form inverse systems under restriction. Finite choice sets allow compatible local solutions to assemble into one global solution.

!!! theorem "Theorem (de Bruijn–Erdős)"
    <a id="thm-de-bruijn-erdos"></a>
    Let $G=(V,E)$ be a graph and $k\ge1$ a finite integer. If every finite induced subgraph of $G$ has a proper $k$-colouring, then $G$ has a proper $k$-colouring.

    A vertex colouring is **proper** if adjacent vertices receive different colours.

??? proof "Proof"
    The set $I=\operatorname{Fin}(V)$, ordered by inclusion, is directed. For $F\in I$, let

    $$
    X_F=\{c:F\to\{1,\ldots,k\}:c(u)\ne c(v)
    \text{ for every }\{u,v\}\in E\cap[F]^2\}.
    $$

    Each $X_F$ is finite and nonempty. For $F\subseteq H$, restriction $\pi_{FH}(c)=c|_F$ defines an inverse system. By the [Theorem](#thm-generalised-infinity-lemma), it has a compatible family $(c_F)_{F\in I}$. Its union is a function $c:V\to\{1,\ldots,k\}$: two local colourings agree on their overlap by restriction to a common larger finite set. Every edge lies in a finite $F$, so $c$ is proper.

!!! theorem "Theorem (Infinite Hall)"
    <a id="thm-infinite-hall"></a>
    Let $G=(A,B;E)$ be a bipartite graph in which every vertex of $A$ has finite degree. There is a matching saturating $A$ if and only if

    $$
    |N(F)|\ge|F|\qquad\text{for every finite }F\subseteq A.
    $$

??? proof "Proof"
    Necessity follows from the distinct partners of the vertices in $F$. Conversely, for finite $F\subseteq A$ let

    $$
    X_F=\{m:F\to B:m\text{ injective and }m(a)\in N(a)
    \text{ for every }a\in F\}.
    $$

    Each $X_F$ is finite because every $N(a)$ is finite. The finite graph on $F\cup N(F)$ satisfies Hall's condition for every subset of $F$, so the [finite Hall theorem](graphy-theorem.md#thm-hall) makes $X_F$ nonempty. Restriction maps form an inverse system over $\operatorname{Fin}(A)$. A compatible family has a union $m:A\to B$. It maps each $a$ to a neighbour, and is injective because any pair of vertices belongs to a common finite set. Thus $\{\{a,m(a)\}:a\in A\}$ is the required matching.

!!! example "Example (Why finite degrees are needed)"
    <a id="ex-infinite-hall-degree"></a>
    Let $A=\{a_i:i<\omega\}$ and $B=\{b_i:i<\omega\}$, with

    $$
    N(a_0)=B,\qquad N(a_{i+1})=\{b_i\}\quad(i<\omega).
    $$

    Every finite $F\subseteq A$ satisfies Hall's inequality: if $a_0\notin F$, its vertices have distinct singleton neighbourhoods; if $a_0\in F$, then $N(F)=B$ is infinite. A matching saturating $A$ would have to match every $a_{i+1}$ to $b_i$, leaving no partner for $a_0$. Thus no such matching exists.

!!! note "Further reading"
    The tree characterisation of weak compactness is developed in Akihiro Kanamori's [*The Higher Infinite*](https://math.bu.edu/people/aki/e.pdf). The [Stacks Project, Lemma 4.21.7](https://stacks.math.columbia.edu/tag/086J) gives another proof that directed inverse limits of nonempty finite sets are nonempty.

<script>
(function () {
  const fragment = decodeURIComponent(location.hash.slice(1));
  if (new Set(["applications", "compactness", "convex-position", "def-computable-function", "def-convex-position", "def-rooted-tree", "def-triple-orientation", "effective-colourings", "ex-infinite-chain-antichain", "ex-infinite-monotone-subsequence", "homogeneous-sets", "infinite-ramsey-theory", "lem-infinite-pigeonhole", "noncomputable-homogeneous-sets", "notation-partition-arrow", "order-and-convergence", "prop-computable-increasing-enumeration", "ramsey-and-compactness", "rem-effective-ramsey-question", "rem-ramsey-bolzano-weierstrass", "rem-ramsey-two-proofs", "schurs-theorem", "the-halting-problem", "thm-computable-colouring-no-computable-set", "thm-convex-polygon-ramsey", "thm-diagonal-noncomputable", "thm-finite-ramsey-subsets", "thm-infinite-ramsey", "thm-infinite-ramsey-subsets", "thm-konig-infinity", "thm-ramsey-compactness", "thm-schur-colouring"]).has(fragment)) {
    location.replace(new URL("../ramsey-theory/" + location.hash, location.href));
    return;
  }
  if (new Set(["cardinal-arithmetic", "cardinals", "cofinality", "cor-cardinal-union-bound", "cor-infinite-cardinal-operations", "def-alephs", "def-cardinal", "def-cardinal-arithmetic", "def-cofinality", "def-regular-cardinal", "def-successor-cardinal", "ex-aleph-omega-singular", "ex-cofinality-elementary", "ex-cofinality-omega-one", "ex-ordinal-cardinality-cofinality", "ordinals-and-cardinals", "prop-aleph-enumeration", "prop-cardinals-limit-ordinals", "prop-supremum-cardinals", "rem-pigeonhole-singular", "thm-cantor-cardinals", "thm-infinite-cardinal-pigeonhole", "thm-infinite-cardinal-square", "thm-successor-cardinal-regular", "thm-union-below-cofinality"]).has(fragment)) {
    location.replace(new URL("../axiomatic-set-theory/" + location.hash, location.href));
    return;
  }
})();
</script>
