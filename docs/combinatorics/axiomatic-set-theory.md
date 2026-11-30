---
toc_depth: 3
---

# Set Theory

We develop the set-theoretic tools for [Infinite Combinatorics](infinite-combinatorics.md): ordinal-indexed constructions, well-orderings, and bounds on infinite unions. Basic set constructions come first; Infinity and Choice are introduced where needed. Foundation is not used.

<a id="axiomatic-set-theory"></a>

## Set Constructions {#set-constructions}

<a id="sets-and-the-membership-relation"></a>
<a id="set-theoretic-axioms"></a>
<a id="membership-structures"></a>

The axioms distinguish collections we can describe from sets we can use in constructions.

### Membership and Axioms

!!! definition "Definition (Membership and representation)"
    <a id="def-membership-structure"></a>
    In a nonempty directed graph, call the vertices **sets** and write $b\in a$ for an arrow $a\to b$. A **meta-set** is a set of the metatheory. A meta-set of vertices is **represented** by $a$ when its members are precisely the vertices $x\in a$.

    Write $a\subseteq b$ if every element of $a$ belongs to $b$. Braces denote represented sets.

!!! example "Example (An unrepresented meta-set)"
    <a id="ex-membership-arrows"></a>
    <a id="ex-vertex-element-collection"></a>
    Let the graph have exactly three vertices $a,b,c$ and arrows $a\to b$, $a\to c$. The meta-set with members $a,b$ has no representative: no vertex points exactly to $a$ and $b$.

    <figure markdown="span">
      ![The vertex a points to b and c, with no other arrows](../assets/combinatorics/sets-unrepresented-meta-set.svg){ width="320" }
      <figcaption>Arrows point from a set to its elements.</figcaption>
    </figure>

!!! definition "Definition (Basic axioms)"
    <a id="def-set-extensionality"></a>
    <a id="def-union-power-axioms"></a>

    + **Extensionality:** sets with the same elements are equal.
    + **Union:** $\bigcup a$ exists, with $x\in\bigcup a$ exactly when $x\in y$ for some $y\in a$.
    + **Power Set:** $\mathcal P(a)$ exists, with $x\in\mathcal P(a)$ exactly when $x\subseteq a$.

    The example above fails Extensionality: $b\ne c$ both have no elements.

<a id="formulas-relations-and-collections"></a>
<a id="definability"></a>

A **formula** uses membership, equality, logical connectives, and quantifiers over sets; fixed sets may be parameters. A **collection** is specified by such a formula, but need not be a set. A definable relation $F(x,y)$ is **functional** if each input has at most one output.

!!! definition "Definition (Replacement schema)"
    <a id="the-axiom-scheme-of-replacement"></a>
    <a id="replacement"></a>
    <a id="def-replacement-schema"></a>
    For each definable functional relation $F$ and each set $a$, its image is a set $b$:

    $$
    y\in b\quad\Longleftrightarrow\quad
    \exists x\in a\;F(x,y).
    $$

    The rule may be partial: inputs with no output contribute nothing.

!!! proposition "Proposition (Elementary constructions)"
    <a id="thm-separation-schema"></a>
    <a id="thm-empty-set-existence"></a>
    <a id="thm-pairing-existence"></a>
    <a id="thm-no-universal-set"></a>
    **Comprehension** (or **Separation**) gives $\{x\in a:G(x)\}$ for every formula $G$ and set $a$. The empty set $\varnothing$ and every pair $\{a,b\}$ exist. There is no set of all sets.

??? proof "Proof"
    Apply Replacement to the partial identity $F(x,y)\Longleftrightarrow(x=y\land G(x))$. Taking $G(x)$ to be $x\ne x$ gives the empty set.

    The set $\mathcal P(\mathcal P(\varnothing))=\{\varnothing,\{\varnothing\}\}$ has two elements. Replacement sending them to $a,b$ gives the pair. Extensionality ensures uniqueness in each construction.

    If a set $v$ contained all sets, then $r=\{x\in v:x\notin x\}$ would satisfy $r\in r\Longleftrightarrow r\notin r$, a contradiction.

!!! remark "Remark (ZF and ZFC)"
    <a id="rem-zf-zfc"></a>
    **ZF** (Zermelo–Fraenkel set theory) is the standard axiom system consisting of Extensionality, Empty Set, Pairing, Union, Power Set, Separation, Replacement, Infinity, and Foundation. Separation and Replacement are axiom schemas; some listed axioms can be derived from others, depending on the formulation.

    **ZFC** is ZF together with the Axiom of Choice (AC). Thus **ZF without Foundation** assumes neither Foundation nor Choice. Omitting an axiom does not mean assuming its negation.

    In these notes, Separation, Empty Set, and Pairing are derived from the earlier axioms. Foundation is not assumed; Infinity and Choice are introduced explicitly where needed.

<a id="def-binary-set-operations"></a>
<a id="def-difference-intersection"></a>

Thus the usual operations are available: $a\cup b=\bigcup\{a,b\}$, $a\cap b=\{x\in a:x\in b\}$, and $a\setminus b=\{x\in a:x\notin b\}$. Comprehension selects elements from a set; Replacement collects values indexed by a set.

### Functions and Indexed Families

!!! definition "Definition (Functions)"
    <a id="relations-functions-and-orders"></a>
    <a id="functions"></a>
    <a id="def-set-ordered-pair"></a>
    <a id="def-set-cartesian-product"></a>
    <a id="def-set-function"></a>
    <a id="thm-function-set"></a>
    Use ordered pairs $(x,y)=\{\{x\},\{x,y\}\}$ and the Cartesian product $a\times b=\{(x,y):x\in a,\ y\in b\}$. A **function** $f:a\to b$ is a subset of $a\times b$ assigning exactly one value to each $x\in a$. Its domain is $a$; its range is the set of values. Write $b^a$ or ${}^a b$ for the set of all such functions, and $f\mathbin{\upharpoonright}d$ for restriction to $d\subseteq a$.

    These are sets: $a\times b\subseteq\mathcal P(\mathcal P(a\cup b))$, and $b^a\subseteq\mathcal P(a\times b)$ are selected by Comprehension. A definable functional rule on a set domain likewise has a set graph, by Replacement.

!!! definition "Definition (Indexed families)"
    <a id="indexed-families"></a>
    <a id="def-indexed-set-family"></a>
    <a id="prop-indexed-union-intersection"></a>
    <a id="def-indexed-product"></a>
    A **family** $(a_i)_{i\in I}$ is a function with domain $I$. Its union consists of elements belonging to some $a_i$; for nonempty $I$, its intersection consists of elements belonging to every $a_i$. Its **product** $\prod_{i\in I}a_i$ is the set of functions $f:I\to\bigcup_{i\in I}a_i$ such that $f(i)\in a_i$ for every $i\in I$.

    For $I=\varnothing$, the union is empty and the product is $\{\varnothing\}$. An intersection over no sets requires a specified ambient set.

## Ordinals

Well-orders describe positions; ordinals give canonical labels for them. Transfinite induction and recursion extend arguments and constructions along these labels.

### Well-orders and Ordinals

!!! definition "Definition (Well-orders and initial segments)"
    <a id="well-orders"></a>
    <a id="def-order-relation"></a>
    <a id="def-well-ordered-set"></a>
    <a id="def-initial-segment"></a>
    A **partial order** is a reflexive, antisymmetric, transitive relation; it is **total** if any two elements are comparable. Its strict form is $x<y\Longleftrightarrow(x\le y\land x\ne y)$. A total order **well-orders** a set if every nonempty subset has a least element.

    For $x$ in a well-ordered set $a$, put $S_x(a)=\{y\in a:y<x\}$. An **initial segment** is a downward-closed subset. Every proper initial segment is $S_x(a)$ for a unique $x$: take the least element outside it.

    An **order isomorphism** is an order-preserving bijection. It maps initial segments to initial segments.

!!! definition "Definition (Ordinal)"
    <a id="def-ordinal"></a>
    An **ordinal** is a set $\alpha$ strictly well-ordered by membership and **transitive**, meaning $x\in y\in\alpha\Longrightarrow x\in\alpha$. Write $\mathrm{Ord}$ for the collection of ordinals, and $\alpha<\beta$ for $\alpha\in\beta$.

    The first ordinals are $0=\varnothing$, $1=\{0\}$, $2=\{0,1\}$, and $3=\{0,1,2\}$.

!!! proposition "Proposition (Elements and comparison)"
    <a id="prop-ordinal-elements"></a>
    <a id="prop-ordinal-irreflexivity"></a>
    <a id="thm-ordinal-comparison"></a>
    Every element $\xi$ of an ordinal $\alpha$ is an ordinal, and $S_\xi(\alpha)=\xi$. No ordinal belongs to itself. For ordinals $\alpha,\beta$, exactly one of

    $$
    \alpha=\beta,\qquad \alpha\in\beta,\qquad \beta\in\alpha
    $$

    holds. Consequently $\alpha\le\beta$ if and only if $\alpha\subseteq\beta$.

    <a id="prop-ord-well-order"></a>
    Every nonempty definable collection of ordinals has a least member; in particular, membership well-orders every set of ordinals.

??? proof "Proof"
    Transitivity gives $S_\xi(\alpha)=\xi$. Membership well-orders this initial segment; transitivity of the order makes $\xi$ a transitive set, hence an ordinal. If $\alpha\in\alpha$, irreflexivity of its strict order gives a contradiction.

    The intersection $\gamma=\alpha\cap\beta$ is an initial segment of both ordinals, hence is either the whole ordinal or an element of it. It cannot be proper in both, since that would give $\gamma\in\gamma$. The remaining cases give comparison; transitivity and irreflexivity exclude overlap between them. Inclusion is then equivalent to non-strict comparison.

    For the least-member assertion, choose $\alpha$ in the collection. If it is not least, Comprehension selects its predecessors in the collection; their least element is least in the whole collection.

!!! proposition "Proposition (Successors and suprema)"
    <a id="prop-successor-ordinal"></a>
    <a id="prop-ordinal-supremum"></a>
    <a id="prop-limit-ordinal-union"></a>
    The **successor** $\alpha+1=\alpha\cup\{\alpha\}$ is the least ordinal greater than $\alpha$. Every set $a$ of ordinals has a **supremum**, its least upper bound, given by

    $$
    \sup a=\bigcup a.
    $$

    A nonzero ordinal with no immediate predecessor is a **limit ordinal**. For such $\lambda$, $\lambda=\bigcup\lambda$.

??? proof "Proof"
    A transitive set of ordinals is an ordinal by comparison and [Proposition](#prop-ord-well-order). This applies to $\alpha\cup\{\alpha\}$ and $\bigcup a$. If $\alpha<\beta$, transitivity gives $\alpha\cup\{\alpha\}\subseteq\beta$, proving the successor assertion. An ordinal bounds every member of $a$ exactly when it contains $\bigcup a$, proving the supremum formula.

    If $\beta<\lambda$ and $\lambda$ is a limit, then $\beta+1<\lambda$, so $\beta\in\beta+1\in\lambda$. Thus $\lambda\subseteq\bigcup\lambda$; transitivity gives the reverse inclusion.

### Infinity and Order Types

!!! definition "Definition (Finite ordinals and Infinity)"
    <a id="finite-ordinals"></a>
    <a id="def-finite-ordinal"></a>
    <a id="def-finite-set"></a>
    <a id="def-axiom-infinity"></a>
    An ordinal $\alpha$ is **finite** if every nonzero ordinal $\beta\le\alpha$ is a successor. A set is **finite** if it is bijective with a finite ordinal.

    The **Axiom of Infinity**, assumed henceforth, asserts that an ordinal which is not finite exists.

!!! proposition "Proposition (The first infinite ordinal)"
    <a id="thm-finite-ordinal-induction"></a>
    <a id="prop-first-infinite-ordinal"></a>
    The least infinite ordinal $\omega$ is a limit ordinal and consists exactly of the finite ordinals. Finite ordinals satisfy induction for every definable property.

??? proof "Proof"
    The ordinals $0$ and the successor of any finite ordinal are finite. Thus the least infinite ordinal $\omega$ is neither zero nor a successor. Every smaller ordinal is finite; no finite ordinal can be at least $\omega$, since its predecessors would include this nonzero limit ordinal.

    Induction on finite ordinals follows by the same least-counterexample argument: a nonzero finite counterexample is a successor of a smaller finite ordinal.

Here $\omega$ is the set of internal natural numbers; $\mathbb N$ remains the metatheoretic notation used earlier in the course.

!!! theorem "Theorem (Burali–Forti)"
    <a id="thm-ord-proper-class"></a>
    The collection of all ordinals is not a set.

??? proof "Proof"
    If it were a set $a$, then $\delta=\bigcup a$ would be an upper bound for every ordinal. But $\delta+1$ is also an ordinal, contradicting $\delta<\delta+1$.

!!! theorem "Theorem (Order types)"
    <a id="order-types"></a>
    <a id="thm-ordinal-order-type"></a>
    Every well-ordered set is isomorphic to a unique ordinal, its **order type**, by a unique order isomorphism.

??? proof "Proof"
    <a id="lem-increasing-ordinal-map"></a>
    <a id="thm-ordinal-rigidity"></a>
    First, a strictly increasing map $f:\alpha\to\beta$ satisfies $\xi\le f(\xi)$ and hence $\alpha\le\beta$. Otherwise, at the least exception $\xi$, put $\eta=f(\xi)<\xi$; then $f(\eta)<f(\xi)=\eta$, contradicting minimality. Applying this to an isomorphism and its inverse proves uniqueness of both the ordinal and the map.

    For existence, let $d$ consist of those $x$ in the given well-order $a$ whose predecessor set $S_x(a)$ has an ordinal order type $\beta(x)$. Restricting its isomorphism at $y<x$ shows that $y\in d$ and that the labels $\beta(y)$ preceding $x$ are exactly the elements of $\beta(x)$.

    Thus $d$ is an initial segment, and Replacement gives a transitive set $B=\{\beta(x):x\in d\}$ of ordinals. The label map is an isomorphism $d\to B$. If $d\ne a$, then $d=S_t(a)$ for the first missing $t$; its order type $B$ would put $t$ in $d$, a contradiction. Hence $d=a$.

!!! example "Example (Order and size)"
    <a id="ex-infinite-order-types"></a>
    The orders

    $$
    \begin{gathered}
    0<1<2<\cdots,\\
    0<1<2<\cdots<\omega
    \end{gathered}
    $$

    have types $\omega$ and $\omega+1$. They are not isomorphic: only the second has a greatest element. Yet they are bijective as sets, by sending $\omega$ to $0$ and each $n<\omega$ to $n+1$. Order type records more than size.

### Transfinite Induction and Recursion

Induction proves a property at every ordinal from its validity at all earlier ordinals. Recursion constructs a value from the values already assigned.

!!! theorem "Theorem (Transfinite induction)"
    <a id="thm-transfinite-induction"></a>
    For a formula $P(\alpha)$, if

    $$
    (\forall\beta<\alpha\;P(\beta))\Longrightarrow P(\alpha)
    $$

    for every ordinal $\alpha$, then $P$ holds for all ordinals.

??? proof "Proof"
    A nonempty definable collection of counterexamples would have a least member, contradicting the induction step.

!!! theorem "Theorem (Transfinite recursion)"
    <a id="transfinite-recursion"></a>
    <a id="thm-transfinite-recursion"></a>
    <a id="def-h-inductive"></a>
    Fix an ordinal $\theta$. Let $H$ be a definable rule assigning a set $H(g)$ to every function $g$ whose domain is an ordinal less than $\theta$. There is a unique function $f$ on $\theta$ satisfying

    $$
    f(\alpha)=H(f\mathbin{\upharpoonright}\alpha)
    \qquad(\alpha<\theta).
    $$

??? proof "Proof"
    Two solutions agree on their common domain: at a first disagreement, their preceding restrictions would coincide and $H$ would give the same value.

    Construct solutions $f_\beta$ of length $\beta\le\theta$ by transfinite induction. Start with $f_0=\varnothing$. At a successor, extend $f_\beta$ by the pair $(\beta,H(f_\beta))$. At a limit $\lambda$, Replacement collects the earlier solutions and their union is $f_\lambda$. Agreement makes this union a function satisfying the same rule.

At a successor stage there is a last previous value; at a limit stage the whole earlier sequence is available. The rule specifies what to do in each case. Choice gives a first application: repeatedly select an element not chosen before.

## Choice {#the-axiom-of-choice}

Choice allows simultaneous selections from arbitrary families. Its useful consequences here are well-orderings for transfinite constructions and maximal elements for extension arguments.

!!! definition "Definition (Axiom of Choice)"
    <a id="def-axiom-choice"></a>
    **Choice** states that for any set $a$ of pairwise disjoint nonempty sets there is a set $c$ meeting each member of $a$ in exactly one element.

!!! theorem "Theorem (Equivalent forms of Choice)"
    <a id="thm-choice-forms"></a>
    The following are equivalent to Choice.

    + Every set $a$ has a choice function $h:\mathcal P(a)\setminus\{\varnothing\}\to a$ with $h(x)\in x$.
    + Every family of nonempty sets has a nonempty product.

??? proof "Proof"
    A choice function on the nonempty subsets of $\bigcup a$ gives the choice set $\{h(x):x\in a\}$ for a disjoint family $a$.

    Conversely, given a family $(a_i)_{i\in I}$, the sets $\{i\}\times a_i$ are nonempty and pairwise disjoint. A choice set, intersected with their union, is the graph of a function choosing one value from each $a_i$.

    Finally, apply the product assertion to the family $(x)_{x\in J}$ with $J=\mathcal P(a)\setminus\{\varnothing\}$. A member of the product is a choice function on the nonempty subsets of $a$.

!!! theorem "Theorem (Zermelo)"
    <a id="thm-zermelo-well-ordering"></a>
    Choice is equivalent to the assertion that every set can be well-ordered.

??? proof "Proof"
    A well-order supplies a choice function by taking least elements. Conversely, fix a choice function $h$ on the nonempty subsets of $a$. Recursively choose

    $$
    f(\beta)=h\bigl(a\setminus\{f(\xi):\xi<\beta\}\bigr)
    $$

    while the remainder is nonempty. To apply [recursion](#thm-transfinite-recursion), define the rule to return $\varnothing$ once the remainder is empty; those later values will not be used.

    If no initial segment exhausted $a$, recursion on every ordinal would give compatible injective enumerations into $a$. Their values define an injection $F$ from all ordinals into $a$. Replacement applied to the partial inverse of $F$ would make the ordinals a set, contradicting [Burali–Forti](#thm-ord-proper-class).

    Thus some initial segment exhausts $a$. The first such segment is a bijection from an ordinal onto $a$ and transfers its well-order to $a$.

!!! theorem "Theorem (Zorn)"
    <a id="def-chain-maximal"></a>
    <a id="thm-kuratowski-zorn"></a>
    Assume Choice. If every **chain** (totally ordered subset) of a nonempty partially ordered set $P$ has an upper bound in $P$, then $P$ has a **maximal element** $m$: $m\le p$ implies $p=m$.

??? proof "Proof"
    Well-order $P$ and enumerate it as $(p_\xi)_{\xi<\theta}$. By transfinite recursion, accept $p_\xi$ if it is comparable with every previously accepted element; otherwise skip it. Unions at limit stages preserve the chain property.

    The accepted elements form a maximal chain $C$: each omitted element was incomparable with one already accepted. An upper bound $u$ of $C$ is comparable with all of $C$, so belongs to $C$. If $u<v$, then $v$ is also comparable with all of $C$, hence belongs to $C$, contradicting $v\le u$. Thus $u$ is maximal.

## Cardinals

Assume Choice as well as Infinity henceforth. Ordinals distinguish order types; cardinals measure size. Cardinal arithmetic will bound the unions and products used in partition arguments.

### Cardinality and Alephs

!!! definition "Definition (Cardinality)"
    <a id="ordinals-and-cardinals"></a>
    <a id="def-cardinal"></a>
    Sets are **equipotent** if a bijection exists between them. A **cardinal** is an ordinal not equipotent to any smaller ordinal. The **cardinality** $|a|$ of a set $a$ is the least ordinal equipotent to it.

    Existence follows from Zermelo's theorem and ordinal order types. For cardinals, $\kappa\le\lambda$ exactly when there is an injection $\kappa\to\lambda$.

!!! proposition "Proposition (Finite and infinite cardinals)"
    <a id="prop-cardinals-limit-ordinals"></a>
    Every finite ordinal is a cardinal. Every infinite cardinal is a limit ordinal.

??? proof "Proof"
    Finite induction shows that no injection $n+1\to n$ exists. For the induction step, a putative injection $n+2\to n+1$ can be rearranged to send the last input to the last target; restricting gives an injection $n+1\to n$.

    For $\alpha\ge\omega$, a bijection $\alpha+1\to\alpha$ sends the extra point $\alpha$ to $0$, each $n<\omega$ to $n+1$, and fixes $[\omega,\alpha)$. Thus an infinite successor ordinal cannot be a cardinal.

!!! theorem "Theorem (Cantor)"
    <a id="thm-cantor-cardinals"></a>
    For every set $a$, $|a|<|\mathcal P(a)|$.

??? proof "Proof"
    No $f:a\to\mathcal P(a)$ is surjective: the set $d=\{x\in a:x\notin f(x)\}$ cannot equal $f(y)$ for any $y\in a$. The singleton map injects $a$ into $\mathcal P(a)$, giving strict inequality.

!!! definition "Definition (Successor cardinals and alephs)"
    <a id="def-successor-cardinal"></a>
    <a id="def-alephs"></a>
    The **successor cardinal** $\kappa^+$ is the least cardinal greater than $\kappa$; it exists by Cantor's theorem. The infinite cardinals are enumerated by

    $$
    \begin{aligned}
    \aleph_0&=\omega,\\
    \aleph_{\alpha+1}&=(\aleph_\alpha)^+,\\
    \aleph_\lambda&=\sup_{\alpha<\lambda}\aleph_\alpha,
    \end{aligned}
    $$

    where $\lambda$ is a nonzero limit ordinal. A set is **countable** if its cardinality is at most $\aleph_0$. The least uncountable ordinal is $\omega_1=\aleph_1=\aleph_0^+$; its elements are exactly the countable ordinals.

!!! proposition "Proposition (Suprema and enumeration)"
    <a id="prop-supremum-cardinals"></a>
    <a id="prop-aleph-enumeration"></a>
    The supremum of a set of cardinals is a cardinal. The alephs are strictly increasing, and every infinite cardinal occurs exactly once.

??? proof "Proof"
    Put $\delta=\sup a$ for a set $a$ of cardinals. If $\delta$ were equipotent to $\beta<\delta$, choose $\kappa\in a$ with $\beta<\kappa$. Restricting the bijection would inject $\kappa$ into a smaller ordinal, a contradiction.

    Each successor aleph is larger than its predecessor; at a limit, every earlier value is below a later one and hence below the supremum. Induction gives $\alpha\le\aleph_\alpha$, so alephs exceed any fixed cardinal. Given an infinite cardinal $\kappa$, take the least $\alpha$ with $\kappa\le\aleph_\alpha$. The definition at zero, successor, or limit forces equality; strict increase gives uniqueness.

### Cardinal Arithmetic

!!! definition "Definition (Cardinal arithmetic)"
    <a id="cardinal-arithmetic"></a>
    <a id="def-cardinal-arithmetic"></a>
    Cardinal sum, product, and exponentiation are

    $$
    \begin{aligned}
    \kappa+\lambda&=|\kappa\sqcup\lambda|,\\
    \kappa\cdot\lambda&=|\kappa\times\lambda|,\\
    \kappa^\lambda&=|{}^\lambda\kappa|,
    \end{aligned}
    $$

    where $\kappa\sqcup\lambda=(\{0\}\times\kappa)\cup(\{1\}\times\lambda)$ and ${}^\lambda\kappa$ is the set of functions $\lambda\to\kappa$. Characteristic functions give $|\mathcal P(\lambda)|=2^\lambda$.

!!! theorem "Theorem (Infinite cardinal arithmetic)"
    <a id="thm-infinite-cardinal-square"></a>
    <a id="cor-infinite-cardinal-operations"></a>
    For every infinite cardinal $\kappa$, $|\kappa\times\kappa|=\kappa$. Consequently, if at least one of $\kappa,\lambda$ is infinite,

    $$
    \kappa+\lambda=\max\{\kappa,\lambda\}.
    $$

    If both are also nonzero, $\kappa\cdot\lambda=\max\{\kappa,\lambda\}$.

??? proof "Proof"
    Suppose $\kappa$ is the least infinite counterexample to the square formula. Well-order $\kappa\times\kappa$ lexicographically by

    $$
    (\max\{\alpha,\beta\},\alpha,\beta).
    $$

    Every predecessor of $(\alpha,\beta)$ lies in $(\gamma+1)\times(\gamma+1)$, where $\gamma=\max\{\alpha,\beta\}<\kappa$. Since $\kappa$ is a limit ordinal, $\mu=|\gamma+1|<\kappa$. A finite square is finite; for infinite $\mu$, minimality gives $\mu^2=\mu$. Thus each predecessor set has size less than $\kappa$.

    The order type is at most $\kappa$, since otherwise the element in position $\kappa$ would have $\kappa$ predecessors. Hence $|\kappa\times\kappa|\le\kappa$; the map $\alpha\mapsto(\alpha,0)$ gives the reverse inequality. This contradiction proves the square formula.

    Put $\mu=\max\{\kappa,\lambda\}$. The disjoint union embeds in $\mu^2$ and contains a copy of $\mu$. When both factors are nonempty, the same bounds hold for their product, proving the remaining formulas.

!!! corollary "Corollary (Size of an indexed union)"
    <a id="cor-cardinal-union-bound"></a>
    If $\kappa$ is infinite, $|I|\le\kappa$, and $|a_i|\le\kappa$ for every $i\in I$, then

    $$
    \left|\bigcup_{i\in I}a_i\right|\le\kappa.
    $$

??? proof "Proof"
    Choose injections $e_i:a_i\to\kappa$ and well-order $I$. Send $x$ to $(i(x),e_{i(x)}(x))$, where $i(x)$ is the first index with $x\in a_{i(x)}$. This injects the union into $I\times\kappa$, whose size is at most $\kappa$.

## Cofinality

Cofinality controls unions of sets whose sizes are individually bounded below a cardinal. These bounds are used in transfinite partition and tree arguments.

### Regular and Singular Cardinals

!!! definition "Definition (Cofinality)"
    <a id="def-cofinality"></a>
    A subset $C\subseteq\alpha$ is **cofinal** if every $\beta<\alpha$ is at most some member of $C$. The **cofinality** $\operatorname{cf}(\alpha)$ is the least cardinality of a cofinal subset of $\alpha$.

    An infinite cardinal $\kappa$ is **regular** if $\operatorname{cf}(\kappa)=\kappa$, and **singular** otherwise.
    <a id="def-regular-cardinal"></a>

!!! example "Example (Cofinality and cardinality)"
    <a id="ex-cofinality-elementary"></a>
    One has $\operatorname{cf}(0)=0$, $\operatorname{cf}(\alpha+1)=1$, and $\operatorname{cf}(\omega)=\aleph_0$. For a nonzero limit ordinal $\lambda$, $C\subseteq\lambda$ is cofinal exactly when $\sup C=\lambda$; no finite subset is cofinal.

    In particular, $\omega$ and $\omega+1$ have the same cardinality but different cofinalities.

!!! theorem "Theorem (Regularity of successor cardinals)"
    <a id="thm-successor-cardinal-regular"></a>
    For every infinite cardinal $\kappa$, $\operatorname{cf}(\kappa^+)=\kappa^+$.

??? proof "Proof"
    If a cofinal $C\subseteq\kappa^+$ had size less than $\kappa^+$, then $|C|\le\kappa$ and $|\alpha|\le\kappa$ for every $\alpha\in C$. Since $\kappa^+$ is a limit ordinal, [Corollary](#cor-cardinal-union-bound) would give

    $$
    \kappa^+=\bigcup C,\qquad
    \left|\bigcup C\right|\le\kappa,
    $$

    a contradiction. In particular, $\operatorname{cf}(\omega_1)=\aleph_1$.

!!! example "Example (A singular cardinal)"
    <a id="ex-aleph-omega-singular"></a>
    Since $\aleph_\omega=\sup_{n<\omega}\aleph_n$, the set $\{\aleph_n:n<\omega\}$ is cofinal in $\aleph_\omega$. No finite subset is cofinal, so $\operatorname{cf}(\aleph_\omega)=\aleph_0<\aleph_\omega$.

### Unions below Cofinality

!!! theorem "Theorem (Unions below cofinality)"
    <a id="thm-union-below-cofinality"></a>
    Let $\kappa$ be infinite, $|I|<\operatorname{cf}(\kappa)$, and $|a_i|<\kappa$ for every $i\in I$. Then

    $$
    \left|\bigcup_{i\in I}a_i\right|<\kappa.
    $$

??? proof "Proof"
    For $\kappa=\aleph_0$, this is finite induction. Otherwise $B=\{|a_i|:i\in I\}$ has size less than $\operatorname{cf}(\kappa)$, so is not cofinal in $\kappa$. Choose an ordinal $\beta<\kappa$ bounding $B$. Then

    $$
    \mu=\max\{\aleph_0,|I|,|\beta|\}<\kappa
    $$

    bounds all the cardinalities $|a_i|$. Apply [Corollary](#cor-cardinal-union-bound) with $\mu$.

!!! corollary "Corollary (Infinite pigeonhole principle)"
    <a id="thm-infinite-cardinal-pigeonhole"></a>
    If $|a|=\kappa\ge\aleph_0$, $|I|<\operatorname{cf}(\kappa)$, and $f:a\to I$, then $|f^{-1}(\{i\})|=\kappa$ for some $i\in I$.

??? proof "Proof"
    Otherwise all fibres would have size less than $\kappa$. Their union is $a$, contradicting [Theorem](#thm-union-below-cofinality).

For a singular cardinal, the cofinality bound matters: $\aleph_\omega$ is a countable union of sets of size less than $\aleph_\omega$, so fewer than $\aleph_\omega$ classes need not force a full-size class.
