# Set Theory

This chapter develops set constructions from membership axioms, followed by ordinals, transfinite recursion, Choice, cardinals, and cofinality. These provide the language and construction principles for [Infinite Combinatorics](infinite-combinatorics.md): ordinals index levels and transfinite stages, cardinals and cofinality control sizes and unions, and Choice supplies well-orderings and maximality arguments.

External collections are distinguished from sets represented inside a membership structure. Only the stated axioms are assumed: Infinity and Choice enter in their respective sections, and Foundation is not assumed. The axiomatic development explains the foundations of these tools; it is not needed for the preceding countable Ramsey and computability arguments.

<a id="axiomatic-set-theory"></a>

## Set-Theoretic Axioms

<a id="membership-structures"></a>

We interpret membership as a directed graph and use first-order formulas to state Replacement, from which Separation, the empty set, and Pairing follow.

!!! definition "Definition (Membership structure)"
    <a id="def-membership-structure"></a>
    A **membership structure** is a nonempty external set $M$ with a binary relation $\in_M$. Its vertices are the internal **sets**, with arrows directed by

    $$
    b\longrightarrow a
    \quad\Longleftrightarrow\quad a\in_M b.
    $$

    Elements are **outgoing neighbours**; a loop at $a$ means $a\in_M a$. Write $\in$ for $\in_M$ when the structure is fixed. All set-theoretic quantifiers range over $M$, and equality is equality of vertices.

!!! notation "Notation (Sets and meta-sets)"
    <a id="notation-set-meta-set"></a>
    External collections are called **meta-sets**. For a vertex $a$, put

    $$
    \operatorname{El}(a)=\{x\in M:x\in_M a\}.
    $$

    A meta-set $A\subseteq M$ is **represented** by $a$ if $\operatorname{El}(a)=A$. Not every external subset of $M$ need have a representative.

!!! example "Example (Reading the arrows)"
    <a id="ex-membership-arrows"></a>
    In the diagram $b\to a\leftarrow c$, the vertex $a$ belongs to both $b$ and $c$. If these are the only arrows, then

    $$
    \operatorname{El}(a)=\varnothing,\qquad
    \operatorname{El}(b)=\operatorname{El}(c)=\{a\}_{\mathrm{meta}}.
    $$

    The distinct vertices $b,c$ have the same elements, so this graph fails extensionality.

    <figure markdown="span">
      ![Two arrows from b and c to a, showing that a is an element of both vertices](../assets/combinatorics/sets-membership.svg)
      <figcaption>Arrows run from a set to an element.</figcaption>
    </figure>

!!! example "Example (A vertex and its element collection)"
    <a id="ex-vertex-element-collection"></a>
    The arrows $a\to b,c$ mean $b,c\in a$. If these are all of $a$'s outgoing edges, then $\operatorname{El}(a)=\{b,c\}_{\mathrm{meta}}$. The boundary is an external grouping, not a vertex; edges from $b,c$ are unspecified.

    <figure markdown="span">
      ![The vertex a points to b and c, which are grouped by an external boundary](../assets/combinatorics/sets-vertex-collection.svg)
      <figcaption>The vertex $a$ represents the externally grouped elements.</figcaption>
    </figure>

!!! definition "Definition (Inclusion and extensionality)"
    <a id="def-set-extensionality"></a>
    For internal sets $a,b$, write $a\subseteq b$ if

    $$
    \forall x\,(x\in a\longrightarrow x\in b).
    $$

    The **extensionality axiom** is

    $$
    \forall a\,\forall b\,
    \bigl(\forall x\,(x\in a\longleftrightarrow x\in b)
    \longrightarrow a=b\bigr).
    $$

    Thus representatives are unique, and mutual inclusion implies equality. Extensionality does not assert existence.

!!! definition "Definition (Union and power-set axioms)"
    <a id="def-union-power-axioms"></a>
    The **union axiom** states

    $$
    \forall a\,\exists b\,\forall x\,
    \bigl(x\in b\longleftrightarrow
    \exists y\,(y\in a\land x\in y)\bigr).
    $$

    Its unique witness $\bigcup a$ contains exactly the vertices reachable from $a$ in two steps.

    The **power-set axiom** states

    $$
    \forall a\,\exists b\,\forall x\,
    (x\in b\longleftrightarrow x\subseteq a).
    $$

    Its unique witness $\mathcal P(a)$ collects all existing internal subsets of $a$.

!!! remark "Remark (Pairing is still to be proved)"
    <a id="rem-pairing-deferred"></a>
    The **pairing assertion** is

    $$
    \forall a\,\forall b\,\exists c\,\forall x\,
    \bigl(x\in c\longleftrightarrow(x=a\lor x=b)\bigr).
    $$

    The witness $\{a,b\}$ will be derived below. Until then $\bigcup\{a,b\}$ is unavailable: Union requires an existing input. Binary intersections also need an existence proof.

!!! example "Example (Testing the axioms on small graphs)"
    <a id="ex-membership-counterexamples"></a>
    Consider the following graphs, with exactly the displayed vertices and arrows.

    + In the graph $c\to a$, $c\to b$, the distinct vertices $a,b$ both have no outgoing neighbours. Thus extensionality fails.
    + In the graph $a\to b$, $a\to c$, $b\to c$, the element collections are $\{b,c\}_{\mathrm{meta}}$, $\{c\}_{\mathrm{meta}}$, and $\varnothing_{\mathrm{meta}}$. They are distinct, so extensionality holds. Pairing fails: no vertex represents $\{a,c\}_{\mathrm{meta}}$.
    + In the complete directed triangle with both directions between every pair and no loops, each vertex has the other two as its elements. The would-be union of any vertex has all three vertices as elements. No vertex has that element collection, so Union fails.

    <figure markdown="span">
      ![Three directed graphs illustrating failure of extensionality, pairing, and union](../assets/combinatorics/sets-axiom-counterexamples.svg)
      <figcaption>To test an existence axiom, calculate the required outgoing-neighbour collection and check whether any vertex has exactly that collection.</figcaption>
    </figure>

!!! example "Example (The one-loop structure)"
    <a id="ex-one-loop-structure"></a>
    Let $M=\{q\}_{\mathrm{meta}}$ with the loop $q\to q$. Extensionality holds, as do Union and Power Set with $\bigcup q=\mathcal P(q)=q$. There is no internal empty set, since $q$ has an element. Thus these three axioms alone do not give a representative of the empty meta-set.

    <figure markdown="span">
      ![A single vertex q with a loop and its internal union and power set both equal to q](../assets/combinatorics/sets-one-loop.svg)
      <figcaption>This preliminary structure satisfies Extensionality, Union, and Power Set. It will fail the replacement schema introduced below.</figcaption>
    </figure>

!!! remark "Remark (What the internal power set contains)"
    <a id="rem-internal-power-set"></a>
    Suppose $a\ne b$ and an internal set $c$ representing $\{a,b\}_{\mathrm{meta}}$ exists. Externally, the four subsets of that two-element meta-set are

    $$
    \varnothing_{\mathrm{meta}},\quad
    \{a\}_{\mathrm{meta}},\quad
    \{b\}_{\mathrm{meta}},\quad
    \{a,b\}_{\mathrm{meta}}.
    $$

    The first three meta-sets need not yet have representatives. If $c$ is its only internal subset, then $\mathcal P(c)=\{c\}$. This conditional example concerns the axioms so far; Empty Set and Pairing will later supply all four subsets.

    <figure markdown="span">
      ![An internal power set collects represented subsets; an external list alone supplies no missing vertices](../assets/combinatorics/sets-internal-power.svg)
      <figcaption>Edges from $a,b$ are omitted. The external descriptions on the right are not additional vertices.</figcaption>
    </figure>

### Definability

Replacement applies to relations defined by first-order formulas.

!!! definition "Definition (Formulas of set theory)"
    <a id="def-set-theory-formulas"></a>
    Fix a countable external list of variable symbols $x_1,x_2,\ldots$. The **atomic formulas** are

    $$
    x_i=x_j,\qquad x_i\in x_j.
    $$

    Formulas without parameters are generated recursively:

    + Every atomic formula is a formula.
    + If $E$ is a formula, then $\neg E$ is a formula.
    + If $E,F$ are formulas, then $E\lor F$ is a formula.
    + If $E$ is a formula, then $\exists x_i\,E$ is a formula.

    Formulas are externally finite expressions; indexing their variables does not require an internal infinite set.

!!! notation "Notation (Derived logical operations)"
    The other connectives and the universal quantifier are abbreviations:

    $$
    \begin{aligned}
    E\land F&:=\neg(\neg E\lor\neg F),\\
    E\longrightarrow F&:=\neg E\lor F,\\
    E\longleftrightarrow F&:=(E\longrightarrow F)\land(F\longrightarrow E),\\
    \forall x_i\,E&:=\neg\exists x_i\,\neg E.
    \end{aligned}
    $$

!!! definition "Definition (Free variables, parameters, and sentences)"
    <a id="def-free-variables-parameters"></a>
    In $\exists x_i\,E$, $E$ is the quantifier's **scope**. An occurrence of $x_i$ within that scope is **bound**; an occurrence not bound by a quantifier is **free**. A symbol may have both kinds of occurrences.

    Write $F(y_1,\ldots,y_n)$ when all free variables lie among the listed symbols, which need not all occur. A **sentence** has no free variables.

    Given a parameter-free formula $F(y_1,\ldots,y_n,z_1,\ldots,z_k)$ and fixed internal sets $p_1,\ldots,p_k$, interpreting the free occurrences of $z_i$ as $p_i$ gives the formula with parameters

    $$
    F(y_1,\ldots,y_n,p_1,\ldots,p_k).
    $$

    Rename bound variables to avoid capture; parameters remain fixed during evaluation.

!!! example "Example (Keeping track of a parameter)"
    <a id="ex-parameter-scope"></a>
    In

    $$
    F(x,p):=x\in p\land\exists y\,(y\in x),
    $$

    $x,p$ are free and $y$ is bound. Fixing $p$ defines its nonempty elements, whereas $\forall x\,\forall p\,F(x,p)$ is a sentence about all pairs. Renaming bound $y$ does not change the property.

!!! definition "Definition (Definable relations and collections)"
    <a id="def-definable-collection"></a>
    A formula with parameters $F(y_1,\ldots,y_n,p_1,\ldots,p_k)$ defines an $n$-ary relation $R_F$ by

    $$
    R_F(a_1,\ldots,a_n)
    \quad\Longleftrightarrow\quad
    F(a_1,\ldots,a_n,p_1,\ldots,p_k)\text{ holds in }M.
    $$

    A **collection**, or **definable class**, is a unary definable relation. A set $b$ represents it if its defining property is equivalent to $x\in b$. For example, $x=x$ and $x\notin x$ define collections, without asserting their representability.

!!! remark "Remark (Three levels of description)"
    <a id="rem-three-levels"></a>

    | Term | What it means here | Existence of a representing vertex |
    |---|---|---|
    | Set | A vertex of the structure | Already an object of the theory |
    | Meta-set | An external collection used to discuss the structure | Not automatic |
    | Collection | The solutions of a formula with fixed parameters | Requires an existence argument |

    Every set defines a collection by $x\in a$. A meta-set need not be definable, and a definable collection need not be a set.

### Replacement

Replacement makes definable images of sets into sets. We use the partial-functional version: each input has at most one output.

!!! definition "Definition (Replacement schema)"
    <a id="def-replacement-schema"></a>
    For every parameter-free formula $F(x,y,z_1,\ldots,z_k)$, the following sentence is an axiom, where $a,b,y'$ are chosen fresh and $\bar z$ abbreviates $z_1,\ldots,z_k$:

    $$
    \begin{aligned}
    \forall z_1\cdots\forall z_k\,\Bigl[
    &\forall x\,\forall y\,\forall y'\,
       \bigl((F(x,y,\bar z)\land F(x,y',\bar z))\longrightarrow y=y'\bigr)\\
    &\longrightarrow
       \forall a\,\exists b\,\forall y\,
       \bigl(y\in b\longleftrightarrow
       \exists x\,(x\in a\land F(x,y,\bar z))\bigr)
    \Bigr].
    \end{aligned}
    $$

    Extensionality makes $b$ unique. Inputs without outputs contribute nothing; injectivity is not required. This is a **schema**, with one axiom for each formula $F$, rather than an internal quantifier over formulas.

!!! example "Example (Filtering by a partial identity)"
    <a id="ex-replacement-filter"></a>
    Fix a property $G(x,\bar p)$ and let

    $$
    F(x,y,\bar p):=(y=x\land G(x,\bar p)).
    $$

    This partial identity is functional: precisely the inputs satisfying $G$ map to themselves. Replacement therefore collects those inputs from any existing set, without default outputs for rejected inputs.

!!! theorem "Theorem (Separation schema)"
    <a id="thm-separation-schema"></a>
    For every formula $G(y,\bar p)$ with fixed parameters and every set $a$, there is a set $b$ such that

    $$
    \forall y\,
    \bigl(y\in b\longleftrightarrow(y\in a\land G(y,\bar p))\bigr).
    $$

    Write $\{y\in a:G(y,\bar p)\}$. This is the board's **comprehension schema**, restricted to an existing set and derived here from Replacement.

??? proof "Proof"
    Apply Replacement to the functional relation $F(x,y,\bar p):=(x=y\land G(x,\bar p))$. Its image of $a$ satisfies

    $$
    \begin{aligned}
    y\in b
    &\longleftrightarrow\exists x\,(x\in a\land x=y\land G(x,\bar p))\\
    &\longleftrightarrow y\in a\land G(y,\bar p).
    \end{aligned}
    $$

    Extensionality gives uniqueness.

!!! theorem "Theorem (Empty set)"
    <a id="thm-empty-set-existence"></a>
    There is a unique set with no elements. It is denoted by $\varnothing$.

??? proof "Proof"
    Choose any set $a$. By [Theorem](#thm-separation-schema),

    $$
    \{x\in a:x\ne x\}
    $$

    exists and has no elements. Uniqueness follows from extensionality.

!!! theorem "Theorem (Pairing)"
    <a id="thm-pairing-existence"></a>
    For any sets $a,b$, there is a unique set whose elements are precisely $a,b$. Denote it by $\{a,b\}$; when $a=b$, write $\{a\}$.

??? idea "Idea"
    Two successive power sets of the empty set provide a two-element source. Replacement sends its elements to $a,b$.

    <figure markdown="span">
      ![Dependencies from replacement to separation, the empty set, two power sets, and pairing](../assets/combinatorics/sets-pairing-dependencies.svg)
      <figcaption>The source has two distinct elements before Pairing is available.</figcaption>
    </figure>

??? proof "Proof"
    Extensionality makes $\varnothing$ its only subset, so

    $$
    \mathcal P(\varnothing)=\{\varnothing\}.
    $$

    Power Set thus supplies $\{\varnothing\}\ne\varnothing$ without Pairing.

    A subset of $\{\varnothing\}$ is either empty or contains its sole possible element. Hence

    $$
    D:=\mathcal P(\{\varnothing\})
      =\{\varnothing,\{\varnothing\}\}.
    $$

    Now apply Replacement to $D$ and the relation

    $$
    F(x,y):=(x=\varnothing\land y=a)
       \lor(x=\{\varnothing\}\land y=b).
    $$

    Since $\varnothing\ne\{\varnothing\}$, this relation is functional, with domain $D$ and image $\{a,b\}$, including when $a=b$. Extensionality gives uniqueness.

!!! example "Example (Revisiting the two-element power set)"
    <a id="ex-two-element-power-set"></a>
    For $a\ne b$, Empty Set and Pairing supply all four subsets, so

    $$
    \mathcal P(\{a,b\})
    =\{\varnothing,\{a\},\{b\},\{a,b\}\}.
    $$

    Power Set supplies the four-element set on the right.

## Set Constructions

Separation, Pairing, and Replacement now supply the usual set operations, Cartesian products, functions, and indexed families.

!!! theorem "Theorem (No universal set)"
    <a id="thm-no-universal-set"></a>
    The collection of all sets is not represented by a set.

??? proof "Proof"
    Suppose a set $V$ contained every set as an element. Separation gives

    $$
    R=\{x\in V:x\notin x\}.
    $$

    Since $R$ is a set, $R\in V$. Applying its defining condition to $x=R$ yields

    $$
    R\in R\longleftrightarrow R\notin R,
    $$

    a contradiction.

!!! remark "Remark (Russell's paradox and restricted comprehension)"
    <a id="rem-russell-separation"></a>
    Unrestricted comprehension gives $B=\{x:x\notin x\}$ and the contradiction $B\in B\longleftrightarrow B\notin B$. Separation gives only $R_a=\{x\in a:x\notin x\}$, for which necessarily $R_a\notin a$.

!!! definition "Definition (Binary intersection and union)"
    <a id="def-binary-set-operations"></a>
    For sets $a,b$, define

    $$
    a\cap b:=\{x\in a:x\in b\},
    \qquad
    a\cup b:=\bigcup\{a,b\}.
    $$

    Existence follows from Separation and from Pairing followed by Union, respectively. Thus

    $$
    \begin{aligned}
    x\in a\cap b&\longleftrightarrow(x\in a\land x\in b),\\
    x\in a\cup b&\longleftrightarrow(x\in a\lor x\in b).
    \end{aligned}
    $$

    Both operations are symmetric in $a,b$.

!!! definition "Definition (Ordered pairs and tuples)"
    <a id="def-set-ordered-pair"></a>
    The **Kuratowski ordered pair** is

    $$
    (a,b):=\{\{a\},\{a,b\}\}.
    $$

    Pairing supplies all three sets. Define tuples recursively, for example

    $$
    (a,b,c):=(a,(b,c)).
    $$

    The encoding uses unordered sets to record ordered coordinates.

!!! proposition "Proposition (Recovering the coordinates)"
    <a id="prop-ordered-pair-injective"></a>
    For all sets $a,b,c,d$,

    $$
    (a,b)=(c,d)\quad\Longleftrightarrow\quad a=c\text{ and }b=d.
    $$

??? proof "Proof"
    The reverse implication is immediate. If $p=(a,b)=(c,d)$, then $a$ is the unique element belonging to every member of $p$, as is $c$. Hence $a=c$, without using a general intersection operation.

    Now $\bigcup p=\{a,b\}=\{a,d\}$. If it contains only $a$, then $b=d=a$; otherwise its unique other element is both $b$ and $d$. This also covers the diagonal case.

!!! definition "Definition (Cartesian product)"
    <a id="def-set-cartesian-product"></a>
    For sets $a,b$, define

    $$
    a\times b:=
    \bigl\{z\in\mathcal P(\mathcal P(a\cup b)):
    \exists x\,\exists y\,(x\in a\land y\in b\land z=(x,y))\bigr\}.
    $$

    Separation supplies this set. Here $z=(x,y)$ abbreviates the Kuratowski-pair formula in membership and equality.

!!! remark "Remark (Why two power sets appear)"
    <a id="rem-cartesian-product-bound"></a>
    If $x\in a$ and $y\in b$, then $\{x\}$ and $\{x,y\}$ are subsets of $a\cup b$. Consequently,

    $$
    \{x\},\{x,y\}\in\mathcal P(a\cup b),
    \qquad
    (x,y)\subseteq\mathcal P(a\cup b),
    $$

    so $(x,y)\in\mathcal P(\mathcal P(a\cup b))$. The two power sets distinguish containment of the inner sets from membership of their pair.

!!! proposition "Proposition (Finite meta-sets are representable)"
    <a id="prop-finite-meta-sets"></a>
    Every externally finite meta-set of vertices is represented by an internal set.

??? proof "Proof"
    The empty meta-set is represented by $\varnothing$. Given a finite external list $a_1,\ldots,a_n$, start with $s_0=\varnothing$ and form successively

    $$
    s_{j+1}=s_j\cup\{a_{j+1}\}
    \qquad(0\le j<n).
    $$

    Pairing and binary union supply each step. Then $s_j$ has exactly the elements $a_1,\ldots,a_j$, so $s_n$ represents the meta-set, regardless of repetitions. This external finite induction requires no internal infinite set.

<a id="functions"></a>

Replacement supplies the range of a definable functional relation on a set; Separation then supplies its graph.

!!! notation "Notation (Evaluating a functional relation)"
    Write $E(a)$ for the unique output of a definable functional relation $E(x,y)$ at $a$, even before its graph is known to be a set.

!!! theorem "Theorem (Representing a functional relation)"
    <a id="thm-functional-relation-set"></a>
    Let $E(x,y,\bar p)$ be a definable functional relation whose domain is a set $a$: for each $x\in a$ there is exactly one $y$ satisfying $E(x,y,\bar p)$, and there are no inputs outside $a$. Then its range and its graph are sets.

??? proof "Proof"
    Replacement gives the range

    $$
    c=\{y:\exists x\,(x\in a\land E(x,y,\bar p))\}.
    $$

    Separation in $a\times c$ gives

    $$
    f=\{z\in a\times c:
    \exists x\,\exists y\,(z=(x,y)\land E(x,y,\bar p))\}.
    $$

    Functionality and uniqueness of pair coordinates make $f$ a graph with domain $a$ and range $c$.

!!! definition "Definition (Set functions)"
    <a id="def-set-function"></a>
    A **function** is a set $f$ of ordered pairs such that each input occurring in $f$ has exactly one output. Its **domain** and **range** are denoted by $\operatorname{dom}(f)$ and $\operatorname{ran}(f)$:

    $$
    \begin{aligned}
    \operatorname{dom}(f)&=\{x:\exists y\,((x,y)\in f)\},\\
    \operatorname{ran}(f)&=\{y:\exists x\,((x,y)\in f)\}.
    \end{aligned}
    $$

    Replacement applied to the coordinate maps gives both sets. Write $f(x)$ for the output at $x$, and $f:a\to b$ when $\operatorname{dom}(f)=a$ and $\operatorname{ran}(f)\subseteq b$.

!!! theorem "Theorem (Function sets)"
    <a id="thm-function-set"></a>
    For sets $a,b$, the collection of all functions $a\to b$ is a set, denoted by $b^a$.

??? proof "Proof"
    Apply Separation in $\mathcal P(a\times b)$:

    $$
    b^a=\bigl\{f\in\mathcal P(a\times b):
    \forall x\in a\;\exists!y\in b\;((x,y)\in f)\bigr\}.
    $$

    Here $\forall x\in a$ abbreviates $\forall x\,(x\in a\to\cdots)$, and $\exists!$ means unique existence. The bound $f\subseteq a\times b$ excludes other inputs and outputs.

!!! example "Example (Empty domains and empty codomains)"
    <a id="ex-empty-function-sets"></a>
    There is exactly one function with empty domain, the empty graph. Hence $b^{\varnothing}=\{\varnothing\}$ for every set $b$, including $b=\varnothing$. If $a\ne\varnothing$, there is no function $a\to\varnothing$, so $\varnothing^a=\varnothing$.

<a id="indexed-families"></a>

!!! definition "Definition (Indexed family)"
    <a id="def-indexed-set-family"></a>
    A **family of sets indexed by a set $I$** is a function $\alpha$ with domain $I$. Write $a_i=\alpha(i)$ and denote the family by $(a_i)_{i\in I}$.

    Distinguish the index set, the graph, and the range; repeated values occur only once in the range.

!!! proposition "Proposition (Unions and intersections of families)"
    <a id="prop-indexed-union-intersection"></a>
    For any set-indexed family $\alpha=(a_i)_{i\in I}$, its union exists and is

    $$
    \bigcup_{i\in I}a_i:=\bigcup\operatorname{ran}(\alpha).
    $$

    If $I\ne\varnothing$, choose $i_0\in I$. The intersection exists and is

    $$
    \bigcap_{i\in I}a_i
    :=\{x\in a_{i_0}:\forall i\,(i\in I\longrightarrow x\in a_i)\}.
    $$

    This definition is independent of the chosen $i_0$.

??? proof "Proof"
    Union applies to the range, giving $x\in\bigcup_{i\in I}a_i$ exactly when some $a_i$ contains $x$. For $I\ne\varnothing$, Separation in $a_{i_0}$ gives precisely the elements common to all factors, independently of $i_0$. Selecting this one index requires no Choice.

!!! remark "Remark (Why the empty intersection is different)"
    <a id="rem-empty-indexed-intersection"></a>
    For $I=\varnothing$, the intersection condition is vacuous and would define a universal set, contrary to [Theorem](#thm-no-universal-set); no factor supplies a bound. The empty union is $\varnothing$. Given an ambient set $U$, the **relative intersection** is

    $$
    \{x\in U:\forall i\in I\;(x\in a_i)\}.
    $$

    For $I=\varnothing$, it equals $U$.

!!! definition "Definition (Product of a family)"
    <a id="def-indexed-product"></a>
    Let $(a_i)_{i\in I}$ be a set-indexed family and put $U=\bigcup_{i\in I}a_i$. Its **product** is the set

    $$
    \prod_{i\in I}a_i
    :=\{f\in U^I:\forall i\in I\;(f(i)\in a_i)\}.
    $$

    This set exists by [Theorem](#thm-function-set) and Separation. Its members choose a value in each factor; existence of the product set does not imply its nonemptiness.

    If the indexing function is the identity $I\to I$, the family consists of the sets $i\in I$ themselves. In this case write $\bigcup I$, $\bigcap I$ (when $I\ne\varnothing$), and $\prod I$ for the corresponding operations.

!!! example "Example (A product as a choice of coordinates)"
    <a id="ex-product-coordinates"></a>
    For $I=\{\bar0,\bar1\}$, $a_{\bar0}=\{u,v\}$ and $a_{\bar1}=\{w\}$, with $u\ne v$, the product has the two function graphs

    $$
    \{(\bar0,u),(\bar1,w)\},\qquad
    \{(\bar0,v),(\bar1,w)\}.
    $$

    Here $\bar0=\varnothing$ and $\bar1=\{\varnothing\}$. The graphs retain the indices even when factors overlap. They may be identified with ordered pairs of values, though these are different encodings.

    An empty factor makes the product empty. An empty index set gives $\prod_{i\in\varnothing}a_i=\{\varnothing\}$. Choice will assert nonemptiness for arbitrary families of nonempty factors.

## Ordinals

<a id="well-orders"></a>

Initial segments identify the positions of a well-order and lead to its representation by an ordinal. We then study finite ordinals and use the axiom of Infinity to obtain the first infinite ordinal.

!!! definition "Definition (Orders)"
    <a id="def-order-relation"></a>
    An **order** or **partial order** on a collection $D$ is a binary relation $\le$ that is reflexive, antisymmetric, and transitive on $D$:

    $$
    \begin{aligned}
    x&\le x,\\
    (x\le y\land y\le x)&\Longrightarrow x=y,\\
    (x\le y\land y\le z)&\Longrightarrow x\le z.
    \end{aligned}
    $$

    Define $x<y$ by $x\le y$ and $x\ne y$. The order is **total** if any two elements are comparable, equivalently if exactly one of $x<y$, $x=y$, and $y<x$ holds.

    Relations on collections are definable, with parameters allowed; on a set $D$, they are subsets of $D\times D$.

!!! definition "Definition (Well-ordered set)"
    <a id="def-well-ordered-set"></a>
    A set $a$ contained in the domain of a total order is **well-ordered** if every nonempty subset $b\subseteq a$ has a **least element**: an element $m\in b$ such that $m\le x$ for every $x\in b$.

    Subsets here are internal, as in the power-set axiom.

!!! example "Example (Totality and well-ordering)"
    <a id="ex-total-versus-well-order"></a>
    The three-element chain $p<q<r$ is well-ordered. The inclusion order on $\mathcal P(\{p,q\})$, for $p\ne q$, is a partial order but not a total order: $\{p\}$ and $\{q\}$ are incomparable.

    Externally, the usual integer order is total but has no least element, hence is not a well-order. No internal infinite set is needed for this comparison.

!!! definition "Definition (Well-order relation on a collection)"
    <a id="def-class-well-order"></a>
    Let $<$ be a strict total order on a definable collection $D$. For $x\in D$, write

    $$
    S_x(D,<):=\{y\in D:y<x\}.
    $$

    The relation is a **well-order relation on $D$** if every $S_x(D,<)$ is a well-ordered set, even when $D$ is a proper class.

!!! proposition "Proposition (Least element of a subcollection)"
    <a id="prop-class-least-element"></a>
    If $<$ is a well-order relation on $D$, every nonempty definable subcollection $T$ of $D$ has a least element.

??? proof "Proof"
    Choose $t\in T$. If no element of $T$ precedes $t$, then $t$ is least. Otherwise Separation gives the nonempty set

    $$
    b=\{x\in S_t(D,<):T(x)\}.
    $$

    Let $m$ be the least element of $b$. For $y\in T$, either $y\in b$ and $m\le y$, or $t\le y$ and $m<t\le y$. Thus $m$ is least in $T$, without collecting $T$ into a set.

!!! definition "Definition (Initial segment)"
    <a id="def-initial-segment"></a>
    Let $(a,<)$ be a well-ordered set. For $x\in a$, its **initial segment at $x$** is

    $$
    S_x(a)=\{y\in a:y<x\}.
    $$

    An **initial segment** is a downward-closed subset $s\subseteq a$: if $x\in s$, $y\in a$, and $y<x$, then $y\in s$. This includes $\varnothing$ and $a$.

!!! proposition "Proposition (All initial segments)"
    <a id="prop-all-initial-segments"></a>
    Every initial segment $s$ of a well-ordered set $a$ is either $a$ itself or $S_x(a)$ for a unique $x\in a$.

??? proof "Proof"
    If $s\ne a$, let $x=\min(a\setminus s)$. Minimality gives $S_x(a)\subseteq s$, while downward closure excludes any $y\in s$ with $x\le y$. Hence $s=S_x(a)$. If $x<z$, then $x\in S_z(a)\setminus S_x(a)$, proving uniqueness.

!!! definition "Definition (Order isomorphism)"
    <a id="def-order-isomorphism"></a>
    An **order isomorphism** from $(a,<_{a})$ to $(b,<_{b})$ is a bijection $f:a\to b$ such that

    $$
    x<_{a}y\quad\Longleftrightarrow\quad f(x)<_{b}f(y)
    \qquad(x,y\in a).
    $$

    Write $(a,<_{a})\cong(b,<_{b})$. Such an $f$ restricts to $S_x(a)\cong S_{f(x)}(b)$.

!!! example "Example (Positions and their predecessors)"
    <a id="ex-initial-segment-positions"></a>
    In $p<q<r$, the predecessor sets are $\varnothing$, $\{p\}$, and $\{p,q\}$. The order-preserving labels $\bar0,\bar1,\bar2$ will each be the set of earlier labels.

    <figure markdown="span">
      ![A three-element chain mapped to ordinal positions, with each predecessor set displayed](../assets/combinatorics/sets-initial-segments.svg)
      <figcaption>Arrows show the order-preserving correspondence, not membership.</figcaption>
    </figure>

An ordinal's elements are its preceding positions; its construction requires neither Choice nor Infinity.

!!! definition "Definition (Ordinal)"
    <a id="def-ordinal"></a>
    A set $\alpha$ is an **ordinal** if membership $\in$ is a strict well-order on $\alpha$ and $\alpha$ is **transitive**:

    $$
    x\in\alpha\land y\in x\quad\Longrightarrow\quad y\in\alpha.
    $$

    Thus every element of $\alpha$ is a subset of $\alpha$. Write $\mathrm{Ord}$ for the definable collection of ordinals.

!!! example "Example (Standard finite ordinals)"
    <a id="ex-standard-finite-ordinals"></a>
    For each external natural number $n\in\mathbb N_{\mathrm{meta}}$, define $\bar n$ by external finite induction:

    $$
    \bar0:=\varnothing,\qquad
    \overline{n+1}:=\bar n\cup\{\bar n\}.
    $$

    Thus

    $$
    \bar1=\{\bar0\},\qquad
    \bar2=\{\bar0,\bar1\},\qquad
    \bar3=\{\bar0,\bar1,\bar2\}.
    $$

    Each is transitive and strictly well-ordered by membership. These individual finite constructions do not yet supply a set of all $\bar n$.

!!! proposition "Proposition (Elements are initial segments)"
    <a id="prop-ordinal-elements"></a>
    If $\alpha$ is an ordinal and $\xi\in\alpha$, then $S_\xi(\alpha)=\xi$. Moreover, every element of an ordinal is an ordinal.

??? proof "Proof"
    Transitivity of $\alpha$ gives $S_\xi(\alpha)=\xi\cap\alpha=\xi$, with its inherited well-order. If $\eta\in\beta\in\xi$, all three lie in $\alpha$; transitivity of its order gives $\eta\in\xi$. Thus $\xi$ is transitive and hence an ordinal.

!!! proposition "Proposition (No ordinal belongs to itself)"
    <a id="prop-ordinal-irreflexivity"></a>
    For every ordinal $\alpha$, one has $\alpha\notin\alpha$.

??? proof "Proof"
    If $\alpha\in\alpha$, its strict well-order would contain the diagonal pair $(\alpha,\alpha)$, contradicting irreflexivity. Foundation is unnecessary.

!!! theorem "Theorem (Comparison of ordinals)"
    <a id="thm-ordinal-comparison"></a>
    For any ordinals $\alpha,\beta$, exactly one of the following holds:

    $$
    \alpha=\beta,\qquad \alpha\in\beta,\qquad \beta\in\alpha.
    $$

??? proof "Proof"
    Put $\gamma=\alpha\cap\beta$. It is an initial segment of both ordinals: if $x\in\gamma$ and $y\in x$, transitivity puts $y$ in both $\alpha$ and $\beta$.

    By [Proposition](#prop-all-initial-segments) and [Proposition](#prop-ordinal-elements), $\gamma$ is either $\alpha$ or an element of $\alpha$, and either $\beta$ or an element of $\beta$. It cannot be a proper initial segment of both: then $\gamma\in\alpha\cap\beta=\gamma$, contrary to [Proposition](#prop-ordinal-irreflexivity). If $\gamma=\alpha=\beta$, the ordinals are equal. If $\gamma=\alpha\ne\beta$, then $\alpha=\gamma\in\beta$; the other case is symmetric.

    Equality or both membership relations would imply self-membership, so the possibilities are exclusive.

!!! notation "Notation (Ordinal comparison)"
    <a id="notation-ordinal-comparison"></a>
    For ordinals, write $\alpha<\beta$ for $\alpha\in\beta$, and $\alpha\le\beta$ for $\alpha<\beta$ or $\alpha=\beta$. Then

    $$
    \alpha\le\beta\quad\Longleftrightarrow\quad\alpha\subseteq\beta.
    $$

    The forward implication follows from transitivity of $\beta$. For the converse, comparison leaves only the possible obstruction $\beta\in\alpha$; together with $\alpha\subseteq\beta$, it would imply $\beta\in\beta$.

!!! proposition "Proposition (The well-order relation on ordinals)"
    <a id="prop-ord-well-order"></a>
    Membership is a well-order relation on $\mathrm{Ord}$. In particular, every nonempty definable collection of ordinals has a least member, and every set of ordinals is well-ordered by membership.

??? proof "Proof"
    Irreflexivity and comparison have been proved. If $\alpha\in\beta\in\gamma$, transitivity of $\gamma$ gives $\alpha\in\gamma$, so membership is a strict total order on $\mathrm{Ord}$. The predecessors of an ordinal $\alpha$ are exactly its elements, all of which are ordinals. Thus $S_\alpha(\mathrm{Ord},\in)=\alpha$, a well-ordered set. Now apply [Proposition](#prop-class-least-element).

!!! proposition "Proposition (Successor ordinal)"
    <a id="prop-successor-ordinal"></a>
    If $\alpha$ is an ordinal, then

    $$
    \alpha+\bar1:=\alpha\cup\{\alpha\}
    $$

    is an ordinal and is the least ordinal strictly greater than $\alpha$. It is called the **successor** of $\alpha$. A nonzero ordinal which is not a successor is called a **limit ordinal**.

??? proof "Proof"
    The displayed set is a transitive set of ordinals, hence an ordinal.

    It contains $\alpha$ as an element, so $\alpha<\alpha+\bar1$. If $\alpha<\beta$, then $\alpha\in\beta$ and $\alpha\subseteq\beta$, whence $\alpha\cup\{\alpha\}\subseteq\beta$. By ordinal comparison, $\alpha+\bar1\le\beta$.

    Here $+\bar1$ denotes the successor construction; general ordinal addition has not been defined.

!!! proposition "Proposition (Supremum of a set of ordinals)"
    <a id="prop-ordinal-supremum"></a>
    If $a$ is a set of ordinals, then $\bigcup a$ is an ordinal and

    $$
    \sup a=\bigcup a.
    $$

??? proof "Proof"
    If $x\in\alpha\in a$, then $x$ is an ordinal and $x\subseteq\alpha\subseteq\bigcup a$. Thus $\bigcup a$ is a transitive set of ordinals, hence an ordinal. It contains every $\alpha\in a$, and any ordinal containing all these $\alpha$ also contains their union. This proves the supremum assertion, including $\sup\varnothing=\bar0$.

!!! example "Example (Supremum need not be strictly larger)"
    <a id="ex-ordinal-supremum"></a>
    For $a=\{\bar1,\bar3\}$, the union is $\bar3$, so $\sup a=\bar3\in a$. By contrast, $\bar3+\bar1=\bar4$ is strictly greater than $\bar3$. Taking a supremum and taking a successor are different operations.

!!! theorem "Theorem (The ordinals do not form a set)"
    <a id="thm-ord-proper-class"></a>
    The collection $\mathrm{Ord}$ is not a set.

??? proof "Proof"
    Suppose it were a set $a$. By [Proposition](#prop-ordinal-supremum), $\bigcup a$ would be an ordinal and an upper bound for every ordinal. Since it would itself belong to $a$, it would be the greatest ordinal. But $\bigcup a<\bigcup a+\bar1$, and the latter is also an ordinal. This is a contradiction.

<a id="order-types"></a>

The following construction labels each position by the order type of its predecessor set.

!!! lemma "Lemma (Increasing maps between ordinals)"
    <a id="lem-increasing-ordinal-map"></a>
    If $f:\alpha\to\beta$ is strictly increasing between ordinals, then $\xi\le f(\xi)$ for every $\xi\in\alpha$, and $\alpha\le\beta$.

??? proof "Proof"
    Suppose there is a $\xi\in\alpha$ with $f(\xi)<\xi$, and choose the least such $\xi$. Put $\eta=f(\xi)$. Then $\eta<\xi$, so minimality gives $\eta\le f(\eta)$; strict increase gives $f(\eta)<f(\xi)=\eta$, a contradiction. Therefore $\xi\le f(\xi)$ everywhere.

    If $\beta<\alpha$, the input $\beta$ is in $\alpha$, and $\beta\le f(\beta)<\beta$, again a contradiction. Comparison gives $\alpha\le\beta$.

!!! theorem "Theorem (Rigidity of ordinals)"
    <a id="thm-ordinal-rigidity"></a>
    Two ordinals are order-isomorphic if and only if they are equal. Every order isomorphism between ordinals is the identity.

??? proof "Proof"
    If $f:\alpha\to\beta$ is an order isomorphism, apply [Lemma](#lem-increasing-ordinal-map) to $f$ and its inverse. It gives $\alpha\le\beta$ and $\beta\le\alpha$, hence $\alpha=\beta$. For $\xi\in\alpha$, the same lemma gives $\xi\le f(\xi)$ and $f(\xi)\le f^{-1}(f(\xi))=\xi$. Thus $f(\xi)=\xi$. Conversely, the identity is an order isomorphism.

!!! theorem "Theorem (Ordinal type of a well-order)"
    <a id="thm-ordinal-order-type"></a>
    Every well-ordered set is order-isomorphic to a unique ordinal, called its **order type**.

??? idea "Idea"
    Label $x$ by the ordinal type of $S_x(a)$. The existing labels form an ordinal, which would label any first missing position.

??? proof "Proof"
    For a well-ordered set $(a,<)$, form

    $$
    d=\{x\in a:S_x(a)\text{ is isomorphic to an ordinal}\}.
    $$

    Let $\beta(x)$ be the unique such ordinal, by [Theorem](#thm-ordinal-rigidity). Quantification over function sets makes $d$ and $\beta(x)$ definable.

    **Predecessors receive exactly the preceding labels.** Fix $x\in d$ and an isomorphism $g:S_x(a)\to\beta(x)$. For $y<x$, the restriction of $g$ gives

    $$
    S_y(a)\cong S_{g(y)}(\beta(x))=g(y).
    $$

    Thus $y\in d$ and $\beta(y)=g(y)$. In particular, $d$ is an initial segment, the labels increase strictly, and

    $$
    \{\beta(y):y<x\}=\beta(x).
    $$

    **The labels form an ordinal.** Replacement gives $B=\{\beta(x):x\in d\}$. The label map is an order isomorphism $d\to B$: strict increase implies injectivity and, by totality, also reflection of order. The displayed equality makes $B$ transitive. Hence $B$ is an ordinal.

    **There is no first missing position.** If $d\ne a$, let $t$ be the least element of $a\setminus d$. Then $S_t(a)=d$, so the isomorphism $d\to B$ shows $S_t(a)\cong B$. This puts $t$ in $d$, a contradiction. Therefore $d=a$, and $x\mapsto\beta(x)$ is the desired isomorphism onto $B$.

    Rigidity gives uniqueness; the unique labels require no Choice.

<a id="finite-ordinals-section"></a>

<a id="finite-ordinals"></a>

Finiteness is defined internally; standardness refers to the external numerals $\bar n$.

!!! definition "Definition (Finite ordinal)"
    <a id="def-finite-ordinal"></a>
    An ordinal $\alpha$ is **finite** if every nonzero ordinal $\beta\le\alpha$ is a successor ordinal. Each $\bar n$ for $n\in\mathbb N_{\mathrm{meta}}$ is finite, by external induction, and is called a **standard finite ordinal**.

    A finite ordinal unequal to every $\bar n$ is **nonstandard**, an external description whose realisation depends on the structure.

!!! remark "Remark (Why the standard part may not be an internal set)"
    <a id="rem-nonstandard-finite-ordinals"></a>
    If the structure contains a nonstandard finite ordinal, then the external collection

    $$
    \{\bar n:n\in\mathbb N_{\mathrm{meta}}\}
    $$

    has no internal representative. In particular, Separation cannot be applied to standardness without an internal defining formula.

    <figure markdown="span">
      ![Standard finite ordinals followed schematically by a nonstandard region without a first nonstandard finite ordinal](../assets/combinatorics/sets-standard-part.svg)
      <figcaption>The gap is schematic. Nonstandard finite ordinals, if present, have no externally least member and do not form an internal subset.</figcaption>
    </figure>

??? proof "Proof"
    Let $\nu$ be a nonstandard finite ordinal. Each $\bar n<\nu$: by comparison, $\nu\le\bar n$ would make $\nu$ one of the externally finitely many standard ordinals at most $\bar n$.

    If a set $s$ represented the standard ordinals, it would be a transitive subset of $\nu$, hence an ordinal $s\le\nu$. It is nonzero and has no greatest element, since $\bar n\in s$ implies $\overline{n+1}\in s$. This contradicts finiteness of $\nu$.

    Every nonstandard finite $\nu=\mu+\bar1$ has a nonstandard finite predecessor $\mu$. Thus the external collection has no least member, consistently with well-ordering of internal subsets.

!!! remark "Remark (What has not yet been assumed about infinity)"
    <a id="rem-infinity-not-yet-assumed"></a>
    The preceding results use no Infinity axiom. Constructing each $\bar n$ separately does not collect all numerals into a set; nor does the conditional nonstandard example settle whether all internally finite ordinals form a set.

!!! definition "Definition (Finite set)"
    <a id="def-finite-set"></a>
    A set is **finite** if it admits a bijection with a finite ordinal. Internal finiteness need not coincide with external meta-finiteness.

!!! theorem "Theorem (Induction on finite ordinals)"
    <a id="thm-finite-ordinal-induction"></a>
    Let $F(\alpha)$ be a formula, with parameters allowed. Suppose $F(\bar0)$ and, for every finite ordinal $\alpha$,

    $$
    F(\alpha)\Longrightarrow F(\alpha+\bar1).
    $$

    Then $F(\alpha)$ holds for every finite ordinal $\alpha$.

??? proof "Proof"
    Otherwise the definable collection of finite counterexamples has a least member $\beta$. Since $F(\bar0)$ holds, $\beta\ne\bar0$. Finiteness gives $\beta=\gamma+\bar1$, where $\gamma$ is finite. Minimality gives $F(\gamma)$, and the successor implication gives $F(\beta)$, a contradiction.

!!! remark "Remark (Why induction does not prove standardness)"
    <a id="rem-standardness-not-definable"></a>
    Does induction from standard $\bar0$ and closure under successor prove that every finite ordinal is standard? No: induction requires an internal formula. If nonstandard finite ordinals exist, the standard ones form no **definable collection**, even with parameters.

??? proof "Proof"
    Such a formula $C$ would satisfy $C(\bar0)$ and $C(\alpha)\Rightarrow C(\alpha+\bar1)$ for every finite $\alpha$. [Theorem](#thm-finite-ordinal-induction) would make every finite ordinal standard, a contradiction.

Infinity settles both the existence of a limit ordinal and of the set of finite ordinals.

!!! definition "Definition (Axiom of Infinity)"
    <a id="def-axiom-infinity"></a>
    The **Axiom of Infinity** asserts that there exists an ordinal which is not finite. Equivalently, the collection of all finite ordinals is a set.

!!! proposition "Proposition (The first infinite ordinal)"
    <a id="prop-first-infinite-ordinal"></a>
    Assuming Infinity, there is a least infinite ordinal, denoted by $\omega$. It is a limit ordinal and consists exactly of all finite ordinals:

    $$
    \omega=\{\alpha:\alpha\text{ is a finite ordinal}\}.
    $$

??? proof "Proof"
    Choose the least infinite ordinal $\omega$. Every smaller ordinal is finite. The successor of a finite ordinal is finite, directly from the definition, so $\omega$ is neither zero nor a successor. Every finite ordinal is smaller than $\omega$: otherwise its predecessors would include the nonzero limit ordinal $\omega$. Thus $\omega$ has exactly the stated elements.

    Conversely, suppose the finite ordinals form a set $w$. This set is transitive and consists of ordinals, so it is an ordinal. It contains $\bar0$ and contains $\alpha+\bar1$ whenever it contains $\alpha$. Hence it is nonzero and has no greatest element, so it is a limit ordinal and is not finite. This proves the equivalence in the axiom.

!!! proposition "Proposition (Limit ordinals as suprema)"
    <a id="prop-limit-ordinal-union"></a>
    For every nonzero limit ordinal $\lambda$,

    $$
    \lambda=\sup_{\beta<\lambda}\beta=\bigcup\lambda.
    $$

??? proof "Proof"
    Transitivity gives $\bigcup\lambda\subseteq\lambda$. For each $\beta<\lambda$, one has $\beta+\bar1<\lambda$, since $\lambda$ is not a successor. Thus $\beta\in\beta+\bar1\in\lambda$, giving the reverse inclusion.

!!! example "Example (Successive infinite order types)"
    <a id="ex-omega-order-types"></a>
    The order type $\omega$ is one increasing sequence of finite ordinals. Concatenating two such sequences gives $\omega+\omega$. Concatenating $\omega$ copies gives $\omega\cdot\omega=\omega^2$. Continuing with finite powers and taking their supremum gives

    $$
    \omega^\omega=\sup_{n<\omega}\omega^n.
    $$

    These are **ordinal** operations: $\alpha+\beta$ is the order type obtained by placing a copy of $\beta$ after a copy of $\alpha$, and $\alpha\cdot\beta$ consists of $\beta$ successive copies of $\alpha$. Here $\omega^0=1$ and $\omega^{n+1}=\omega^n\cdot\omega$; the displayed supremum defines the limit power in this example. All these order types are distinct even though, as sets, they are countably infinite.

    <figure markdown="span">
      ![One omega sequence, two omega sequences, omega many omega sequences, and the supremum of finite powers](../assets/combinatorics/sets-omega-orders.svg)
      <figcaption>Each row records the order of the blocks. The ellipses indicate continuing sequences, not additional elements.</figcaption>
    </figure>

## Transfinite Recursion

Induction proves statements from earlier cases; recursion constructs values from the preceding function.

!!! theorem "Theorem (Transfinite induction)"
    <a id="thm-transfinite-induction"></a>
    Let $F(x)$ be a formula, possibly with parameters. Suppose that for every ordinal $\alpha$,

    $$
    \bigl(\forall\beta<\alpha\;F(\beta)\bigr)
    \quad\Longrightarrow\quad F(\alpha).
    $$

    Then $F(\alpha)$ holds for every ordinal $\alpha$.

??? proof "Proof"
    Otherwise the definable collection of ordinals satisfying $\neg F$ is nonempty and has a least member $\alpha$, by [Proposition](#prop-ord-well-order). All $\beta<\alpha$ satisfy $F$, so the hypothesis gives $F(\alpha)$, a contradiction.

!!! remark "Remark (The zero and limit stages)"
    <a id="rem-transfinite-induction-stages"></a>
    The zero stage requires $F(\bar0)$; successor and limit stages may use all earlier cases. A limit ordinal has no immediate predecessor. The scheme does not assert the existence of a nonzero limit ordinal.

!!! notation "Notation (Functional relations and restriction)"
    <a id="notation-functional-restriction"></a>
    If a definable relation $F(x,y)$ has at most one output for each input, write $F(x)$ for that output when it exists. If a definable collection $C$ is contained in its domain, the restricted relation $F\mathbin{\upharpoonright}C$ is defined by

    $$
    (F\mathbin{\upharpoonright}C)(x,y)
    \quad\Longleftrightarrow\quad F(x,y)\land C(x).
    $$

    Its graph need not be a set for a proper class $C$. For a set function $f$ and $b\subseteq\operatorname{dom}(f)$, define

    $$
    f\mathbin{\upharpoonright}b=\{(x,y)\in f:x\in b\}.
    $$

    Restriction to an ordinal $\beta$ retains precisely the inputs below $\beta$.

!!! definition "Definition (Inductive function for a recursion rule)"
    <a id="def-h-inductive"></a>
    Let $H$ be a definable functional relation with one input and at most one output. A set function $f$ is **$H$-inductive** if its domain is an ordinal $\alpha$ and, for every $\beta<\alpha$, the function $f\mathbin{\upharpoonright}\beta$ belongs to the domain of $H$ and

    $$
    f(\beta)=H(f\mathbin{\upharpoonright}\beta).
    $$

    The rule acts on the entire preceding function and may be partial.

!!! theorem "Theorem (Transfinite recursion on an ordinal)"
    <a id="thm-transfinite-recursion"></a>
    Let $H$ be a definable functional relation and $\alpha$ an ordinal. Suppose that every $H$-inductive function whose domain is an ordinal $\beta<\alpha$ belongs to the domain of $H$. Then there exists a unique $H$-inductive function with domain $\alpha$.

??? idea "Idea"
    Partial constructions agree on overlaps. Add one forced value at successors; at limits, use Replacement to collect the shorter constructions and take their union.

    <figure markdown="span">
      ![A successor stage adds one pair, whereas a limit stage joins compatible earlier function graphs](../assets/combinatorics/sets-transfinite-recursion.svg)
      <figcaption>The recursion rule supplies a new value; Replacement and Union justify collecting the earlier stages into a set.</figcaption>
    </figure>

??? proof "Proof"
    **Agreement.** If $H$-inductive functions $f,g$ differ on their common ordinal domain, let $\xi$ be their first disagreement. Their restrictions to $\xi$ agree, so

    $$
    f(\xi)=H(f\mathbin{\upharpoonright}\xi)
    =H(g\mathbin{\upharpoonright}\xi)=g(\xi),
    $$

    a contradiction, proving uniqueness.

    **Existence.** By transfinite induction, construct the unique $H$-inductive function $f_\gamma$ for every $\gamma\le\alpha$. For $\gamma=\bar0$, take the empty function. At a successor $\gamma=\delta+\bar1\le\alpha$, one has $\delta<\alpha$, so the hypothesis ensures that $H(f_\delta)$ exists. Set

    $$
    f_\gamma=f_\delta\cup\{(\delta,H(f_\delta))\}.
    $$

    This extends the recursion equation to the new input.

    At a nonzero limit $\gamma\le\alpha$, the induction hypothesis and uniqueness make $\delta\mapsto f_\delta$ a definable functional relation on the set $\gamma$. Replacement gives the set of these functions; put

    $$
    f_\gamma=\bigcup_{\delta<\gamma}f_\delta.
    $$

    Agreement makes this a function with domain $\bigcup\gamma=\gamma$. For each $\xi<\gamma$, it agrees with $f_{\xi+\bar1}$ through $\xi$ and with $f_\xi$ below $\xi$, proving the recursion equation. This completes existence through $\alpha$. Unique earlier functions are collected by Replacement, without Choice.

!!! example "Example (A recursion that recovers its indices)"
    <a id="ex-recursion-identity"></a>
    Take $H(g)=\operatorname{ran}(g)$ for every set function $g$ with ordinal domain. For any ordinal $\alpha$, the theorem gives a function $f$ on $\alpha$ with

    $$
    f(\beta)=\{f(\xi):\xi<\beta\}.
    $$

    Induction gives $f(\beta)=\beta$, since the preceding range is then exactly $\beta$. Whenever these inputs lie in the domain, the first values are $\bar0$, $\{\bar0\}=\bar1$, and $\{\bar0,\bar1\}=\bar2$; a limit input $\lambda$ gives the set of all smaller ordinals, again $\lambda$.

!!! remark "Remark (Induction versus recursion)"
    <a id="rem-induction-recursion"></a>

    | Method | Input | Output | Main justification |
    |---|---|---|---|
    | Transfinite induction | An implication from all earlier cases to the current case | A property holds at every ordinal | A least counterexample cannot exist |
    | Transfinite recursion | A functional rule acting on the preceding function | A unique function on a specified ordinal | Agreement of partial functions, followed by Replacement and Union |

    A set function on a fixed ordinal is different from a functional relation defined on all ordinals. The latter can be described by a formula, but its domain is not a set by [Theorem](#thm-ord-proper-class).

## The Axiom of Choice

Choice asserts the existence of simultaneous selections from nonempty sets, beyond the uniquely determined constructions supplied by the earlier axioms.

!!! definition "Definition (Axiom of Choice)"
    <a id="def-axiom-choice"></a>
    The **Axiom of Choice (AC)** states that if $a$ is a set of pairwise disjoint nonempty sets, then there is a set $c\subseteq\bigcup a$ such that $c\cap x$ has exactly one element for each $x\in a$. Such a $c$ is a **choice set** for $a$.

    The preceding ordinal and recursion results do not require AC.

!!! theorem "Theorem (Equivalent forms of Choice)"
    <a id="thm-choice-forms"></a>
    The following are equivalent:

    + **AC:** Every set of pairwise disjoint nonempty sets has a choice set.
    + **AC$'$:** For every set $a$, there is a function $h:\mathcal P(a)\setminus\{\varnothing\}\to a$ such that $h(x)\in x$ for every nonempty subset $x\subseteq a$.
    + **AC$''$:** For every set-indexed family $(a_i)_{i\in I}$ of nonempty sets, the product $\prod_{i\in I}a_i$ is nonempty.

??? proof "Proof"
    **AC implies AC$'$.** For each nonempty $x\subseteq a$, form the tagged set

    $$
    B_x=\{(x,y):y\in x\}.
    $$

    Replacement gives the set of all these $B_x$. They are nonempty and pairwise disjoint, because an ordered pair uniquely determines its first coordinate. AC gives a choice set meeting each $B_x$ in one pair $(x,y)$. These pairs form the graph of the required function $h(x)=y$. If $a=\varnothing$, the empty function suffices.

    **AC$'$ implies AC$''$.** Put $U=\bigcup_{i\in I}a_i$ and take a choice function $h$ on the nonempty subsets of $U$. Then $f(i)=h(a_i)$ defines a function on $I$ by Replacement and belongs to the product. For $I=\varnothing$, use the empty function.

    **AC$''$ implies AC.** Apply the product statement to the identity-indexed family $(x)_{x\in a}$. A member $f$ of the product satisfies $f(x)\in x$. Its range $c$ is a set contained in $\bigcup a$. Since distinct members of $a$ are disjoint, $c\cap x=\{f(x)\}$ for every $x\in a$.

!!! remark "Remark (Existence of a product and existence of a choice)"
    <a id="rem-product-choice"></a>
    Separation gives the product set; AC$''$ gives its nonemptiness. Choosing from one nonempty set, or making externally finitely many choices, requires no AC.

!!! theorem "Theorem (Zermelo's well-ordering theorem)"
    <a id="thm-zermelo-well-ordering"></a>
    Assuming AC, every set can be well-ordered.

??? idea "Idea"
    Repeatedly choose from the remainder of $a$. Failure to exhaust it would inject all ordinals into a set.

??? proof "Proof"
    The empty set has its unique empty well-order, so let $a\ne\varnothing$. By AC$'$, fix a choice function $h$ on its nonempty subsets. Define a partial functional rule on functions by

    $$
    H(g)=h(a\setminus\operatorname{ran}(g))
    \quad\text{when }\operatorname{ran}(g)\subseteq a
    \text{ and }a\setminus\operatorname{ran}(g)\ne\varnothing.
    $$

    Every $H$-inductive function takes its values in $a$ and is injective, since each value is chosen outside the preceding range.

    If none has range $a$, [Theorem](#thm-transfinite-recursion) gives a unique $H$-inductive $f_\gamma$ on every ordinal $\gamma$. These functions agree under restriction.

    Consequently the formula

    $$
    F(\beta)=f_{\beta+\bar1}(\beta)
    $$

    defines an injective relation from $\mathrm{Ord}$ into $a$: compare any two inputs in a common $f_\gamma$. Separation gives its range $b\subseteq a$, and Replacement applied to the inverse on $b$ would collect all ordinals into a set, contradicting [Theorem](#thm-ord-proper-class).

    Thus some $f:\gamma\to a$ is bijective. Transfer the ordinal order by $f(\xi)<_a f(\eta)$ if and only if $\xi<\eta$.

!!! definition "Definition (Chains and maximal elements)"
    <a id="def-chain-maximal"></a>
    In a partially ordered set $(P,\le)$, a **chain** is a subset on which the order is total. An **upper bound** for $C\subseteq P$ is an element $u\in P$ with $c\le u$ for every $c\in C$. An element $m\in P$ is **maximal** if $m\le p$ implies $p=m$ for every $p\in P$.

    A greatest element lies above every element; maximality only excludes larger elements. In a two-element antichain, both elements are maximal and neither is greatest.

!!! theorem "Theorem (Kuratowski–Zorn)"
    <a id="thm-kuratowski-zorn"></a>
    Assume AC. Let $(P,\le)$ be a nonempty partially ordered set. If every chain in $P$ has an upper bound in $P$, then $P$ has a maximal element.

??? proof "Proof"
    Well-order $P$ and enumerate it as $(p_\beta)_{\beta<\theta}$ using [Theorem](#thm-ordinal-order-type).

    Recursively put $D_\beta=\bigcup_{\xi<\beta}C_\xi$. Set $C_\beta=D_\beta\cup\{p_\beta\}$ if $p_\beta$ is comparable with every member of $D_\beta$, and $C_\beta=D_\beta$ otherwise. This is a definable recursion into $\mathcal P(P)$. Induction shows that the $C_\beta$ are increasing chains: unions preserve this property, and a new element is added only if comparable with all previous ones.

    The union $C=\bigcup_{\beta<\theta}C_\beta$ is a maximal chain: any element comparable with all of $C$ was added at its own stage. An upper bound $u$ of $C$ is comparable with every member, hence belongs to $C$. If $u<v$, then $v$ is also comparable with all of $C$ and lies in $C$, contradicting the upper-bound property. Thus $u$ is maximal in $P$.

<a id="ordinals-and-cardinals"></a>

## Cardinals

Assume Infinity and Choice henceforth. Cardinals measure size through least representatives among ordinals. The arithmetic of infinite cardinals and their cofinalities will be used in [uncountable partition relations](infinite-combinatorics.md#uncountable-partition-relations).

!!! definition "Definition (Equipotence and cardinality)"
    <a id="def-cardinal"></a>
    Sets $a,b$ are **equipotent** if there is a bijection between them. An ordinal $\kappa$ is a **cardinal** if it is not equipotent to any smaller ordinal. The **cardinality** of a set $a$, written $|a|$ or $\operatorname{card}(a)$, is the unique cardinal equipotent to $a$.

    Existence follows by well-ordering $a$ and taking the least equipotent ordinal; uniqueness follows from minimality. For cardinals, $\kappa\le\lambda$ exactly when there is an injection $\kappa\to\lambda$.

!!! proposition "Proposition (Finite and infinite cardinals)"
    <a id="prop-cardinals-limit-ordinals"></a>
    Every $n<\omega$ is a cardinal. Every infinite cardinal is a limit ordinal.

??? proof "Proof"
    Finite induction proves that there is no injection $n+1\to n$. For the induction step, an injection $n+2\to n+1$ can be rearranged by a permutation of the target to send the last input to the last target; restricting then gives an injection $n+1\to n$. Consequently no finite ordinal is equipotent to a smaller one.

    If $\alpha\ge\omega$, a bijection $\alpha+1\to\alpha$ sends the extra point $\alpha$ to $0$, sends each $n<\omega$ to $n+1$, and fixes every $\xi$ with $\omega\le\xi<\alpha$. Thus an infinite successor ordinal cannot be a cardinal. An infinite cardinal is nonzero, so it is a limit ordinal.

!!! theorem "Theorem (Cantor)"
    <a id="thm-cantor-cardinals"></a>
    For every set $a$, no function $a\to\mathcal P(a)$ is surjective. Consequently,

    $$
    |a|<|\mathcal P(a)|.
    $$

??? proof "Proof"
    For $f:a\to\mathcal P(a)$, Separation gives $d=\{x\in a:x\notin f(x)\}$. If $f(y)=d$, then $y\in d\Longleftrightarrow y\notin d$, a contradiction. The singleton map injects $a$ into $\mathcal P(a)$, while a bijection would be a surjection, so their cardinals satisfy strict inequality.

!!! definition "Definition (Successor and limit cardinals)"
    <a id="def-successor-cardinal"></a>
    The **successor cardinal** $\kappa^+$ is the least cardinal strictly greater than $\kappa$. It exists by Cantor's theorem and well-ordering of the ordinals. An infinite cardinal is a **limit cardinal** if it is not the successor of any cardinal.

    A successor cardinal is different from a successor ordinal. For infinite $\kappa$, the ordinal $\kappa+1$ still has cardinality $\kappa$, whereas $\kappa^+>\kappa$ is itself a limit ordinal.

!!! proposition "Proposition (Suprema of cardinals)"
    <a id="prop-supremum-cardinals"></a>
    If $a$ is a set of cardinals, then $\sup a=\bigcup a$ is a cardinal and is their least upper bound among cardinals.

??? proof "Proof"
    Put $\delta=\sup a$. If $\delta$ were equipotent to some ordinal $\beta<\delta$, there would be $\kappa\in a$ with $\beta<\kappa$. Restricting a bijection $\delta\to\beta$ to $\kappa$ would inject the cardinal $\kappa$ into a smaller ordinal, a contradiction. Hence $\delta$ is a cardinal. For $a=\varnothing$, it is $0$.

!!! definition "Definition (Alephs and countability)"
    <a id="def-alephs"></a>
    By transfinite recursion, define the functional relation $\alpha\mapsto\aleph_\alpha$ on $\mathrm{Ord}$ by

    $$
    \begin{aligned}
    \aleph_0&=\omega,\\
    \aleph_{\alpha+1}&=(\aleph_\alpha)^+,\\
    \aleph_\lambda&=\sup_{\alpha<\lambda}\aleph_\alpha
    \quad(\lambda\text{ a nonzero limit}).
    \end{aligned}
    $$

    A set $a$ is **countable** if $|a|\le\aleph_0$, and **countably infinite** if $|a|=\aleph_0$. The least uncountable ordinal is

    $$
    \omega_1=\aleph_1=\aleph_0^+.
    $$

    As a set, $\omega_1$ consists exactly of all countable ordinals.

!!! proposition "Proposition (The increasing enumeration of infinite cardinals)"
    <a id="prop-aleph-enumeration"></a>
    For all ordinals $\alpha,\beta$,

    $$
    \alpha<\beta\quad\Longleftrightarrow\quad\aleph_\alpha<\aleph_\beta.
    $$

    Every infinite cardinal is $\aleph_\alpha$ for a unique ordinal $\alpha$. For $\alpha>0$, $\aleph_\alpha$ is a limit cardinal exactly when $\alpha$ is a limit ordinal. In addition, $\aleph_0$ is a limit cardinal, although $0$ is not a limit ordinal under our convention.

??? proof "Proof"
    Each successor stage strictly increases. At a limit stage $\lambda$, every earlier value $\aleph_\alpha$ is strictly below $\aleph_{\alpha+1}\le\aleph_\lambda$. Transfinite induction proves strict increase; ordinal comparison gives the converse implication.

    There are values exceeding any given cardinal $\kappa$. Indeed, induction gives $\alpha\le\aleph_\alpha$, so $\aleph_{\kappa+1}>\kappa$. Given an infinite cardinal $\kappa$, take the least $\alpha$ with $\kappa\le\aleph_\alpha$. If $\alpha=0$, equality follows. If $\alpha=\beta+1$, minimality gives $\aleph_\beta<\kappa\le(\aleph_\beta)^+$, again forcing equality. If $\alpha$ is a limit, all earlier alephs are below $\kappa$, so their supremum is at most $\kappa$, also forcing equality. Strict increase proves uniqueness.

    A positive successor index gives a successor cardinal. At a nonzero limit index, the earlier alephs are cofinal in its value and have no largest member, so the value cannot be a successor cardinal. Finally, no finite cardinal has successor $\aleph_0$.

<a id="cardinal-arithmetic"></a>

!!! definition "Definition (Cardinal operations)"
    <a id="def-cardinal-arithmetic"></a>
    The **disjoint union** of sets $a,b$ is

    $$
    a\sqcup b=(\{0\}\times a)\cup(\{1\}\times b).
    $$

    For cardinals $\kappa,\lambda$, define

    $$
    \begin{aligned}
    \kappa+\lambda&=|\kappa\sqcup\lambda|,\\
    \kappa\cdot\lambda&=|\kappa\times\lambda|,\\
    \kappa^\lambda&=|{}^\lambda\kappa|,
    \end{aligned}
    $$

    where ${}^\lambda\kappa$ is the set of functions $\lambda\to\kappa$. Here $+$ and $\cdot$ denote cardinal operations. Characteristic functions identify $\mathcal P(\lambda)$ with ${}^\lambda 2$, giving $|\mathcal P(\lambda)|=2^\lambda$.

!!! theorem "Theorem (The square of an infinite cardinal)"
    <a id="thm-infinite-cardinal-square"></a>
    For every infinite cardinal $\kappa$,

    $$
    |\kappa\times\kappa|=\kappa.
    $$

??? proof "Proof"
    Suppose $\kappa$ is the least infinite cardinal for which the assertion fails. Well-order $\kappa\times\kappa$ by comparing the triples

    $$
    (\max\{\alpha,\beta\},\alpha,\beta)
    $$

    lexicographically. This is a well-order: in any nonempty subset first minimise the maximum, then the first coordinate, then the second. The predecessors of $(\alpha,\beta)$ all lie in $(\gamma+1)\times(\gamma+1)$, where $\gamma=\max\{\alpha,\beta\}<\kappa$.

    Since $\kappa$ is a limit ordinal, $\gamma+1<\kappa$, and $\mu=|\gamma+1|<\kappa$. If $\mu$ is finite, that square is finite. If $\mu$ is infinite, minimality of $\kappa$ gives $\mu^2=\mu<\kappa$. Thus every predecessor set has cardinality less than $\kappa$.

    Let $\theta$ be the order type of this well-order. If $\theta>\kappa$, the element in position $\kappa$ would have $\kappa$ predecessors, a contradiction. Hence $\theta\le\kappa$, yielding $|\kappa\times\kappa|\le\kappa$. The map $\alpha\mapsto(\alpha,0)$ gives the reverse inequality. This contradicts the assumed counterexample.

!!! corollary "Corollary (Infinite sums and products)"
    <a id="cor-infinite-cardinal-operations"></a>
    If at least one of $\kappa,\lambda$ is infinite, then

    $$
    \kappa+\lambda=\max\{\kappa,\lambda\}.
    $$

    If both are also nonzero, then

    $$
    \kappa\cdot\lambda=\max\{\kappa,\lambda\}.
    $$

??? proof "Proof"
    Put $\mu=\max\{\kappa,\lambda\}$. The disjoint union injects into $\mu\times\mu$ and contains a copy of $\mu$, proving the first identity. The product also injects into $\mu\times\mu$; when both factors are nonempty it contains a copy of the larger factor, proving the second.

!!! corollary "Corollary (Size of an indexed union)"
    <a id="cor-cardinal-union-bound"></a>
    Let $\kappa$ be an infinite cardinal and $(a_i)_{i\in I}$ a family of sets. If $|I|\le\kappa$ and $|a_i|\le\kappa$ for every $i\in I$, then

    $$
    \left|\bigcup_{i\in I}a_i\right|\le\kappa.
    $$

    In particular, a countable union of countable sets is countable.

??? proof "Proof"
    By Choice, select injections $e_i:a_i\to\kappa$ and well-order $I$. For each $x$ in the union, let $i(x)$ be the least index with $x\in a_{i(x)}$. Then $x\mapsto(i(x),e_{i(x)}(x))$ injects the union into $I\times\kappa$, of cardinality at most $\kappa$. Apply this with $\kappa=\aleph_0$ for the last assertion.

## Cofinality

Cofinality measures approach from below and gives bounds for unions and infinite pigeonhole principles.

!!! definition "Definition (Cofinal subset and cofinality)"
    <a id="def-cofinality"></a>
    A subset $C\subseteq\alpha$ is **cofinal in $\alpha$** if for every $\beta<\alpha$ there is $\gamma\in C$ with $\beta\le\gamma$. Define

    $$
    \operatorname{cf}(\alpha)
    =\min\{|C|:C\subseteq\alpha\text{ is cofinal in }\alpha\}.
    $$

    The minimum exists since $\alpha$ itself is cofinal. In particular, $\operatorname{cf}(\alpha)\le|\alpha|$.

!!! example "Example (Zero, successors, and limits)"
    <a id="ex-cofinality-elementary"></a>
    One has $\operatorname{cf}(0)=0$ and $\operatorname{cf}(\alpha+1)=1$: the singleton $\{\alpha\}$ is cofinal in $\alpha+1$.

    If $\beta$ is a nonzero limit ordinal, then $C\subseteq\beta$ is cofinal exactly when $\sup C=\beta$. No finite subset is cofinal, since a nonempty finite subset has a greatest element and is bounded below $\beta$. Thus $\operatorname{cf}(\beta)\ge\aleph_0$, and in particular $\operatorname{cf}(\omega)=\aleph_0$.

!!! example "Example (The first uncountable ordinal)"
    <a id="ex-cofinality-omega-one"></a>
    The first uncountable ordinal satisfies $\operatorname{cf}(\omega_1)=\aleph_1$. In contrast, $\operatorname{cf}(\omega_1+1)=1$, since $\{\omega_1\}$ is cofinal in its successor. Both ordinals have cardinality $\aleph_1$.

??? proof "Proof"
    If $C\subseteq\omega_1$ is countable, each $\alpha\in C$ is countable, so $\sup C=\bigcup C$ is countable by [Corollary](#cor-cardinal-union-bound). It is therefore below $\omega_1$ and $C$ is not cofinal. Since $\omega_1$ itself is cofinal, its cofinality is $\aleph_1$.

!!! example "Example (Equal cardinalities, different cofinalities)"
    <a id="ex-ordinal-cardinality-cofinality"></a>
    Well-order $\omega\times\omega_1$ by

    $$
    (n,\alpha)\prec(m,\beta)
    \quad\Longleftrightarrow\quad
    n<m\ \text{ or }\ (n=m\text{ and }\alpha<\beta).
    $$

    Let $\eta$ be its order type. It consists of $\omega$ successive blocks of type $\omega_1$, so $\eta=\omega_1\cdot\omega$ in ordinal arithmetic. Cardinal arithmetic gives $|\eta|=\aleph_1$. However, $\{(n,0):n<\omega\}$ is cofinal: $(m+1,0)$ lies above every $(m,\beta)$. No finite set is cofinal, so $\operatorname{cf}(\eta)=\aleph_0$. Hence $\eta$ and $\omega_1$ have the same cardinality and different cofinalities.

!!! definition "Definition (Regular and singular cardinals)"
    <a id="def-regular-cardinal"></a>
    An infinite cardinal $\kappa$ is **regular** if $\operatorname{cf}(\kappa)=\kappa$, and **singular** if $\operatorname{cf}(\kappa)<\kappa$.

!!! example "Example (A singular limit cardinal)"
    <a id="ex-aleph-omega-singular"></a>
    Since

    $$
    \aleph_\omega=\sup_{n<\omega}\aleph_n,
    $$

    the set $\{\aleph_n:n<\omega\}$ is countable and cofinal in $\aleph_\omega$. No finite subset is cofinal in this limit ordinal. Therefore $\operatorname{cf}(\aleph_\omega)=\aleph_0<\aleph_\omega$, so $\aleph_\omega$ is singular.

!!! theorem "Theorem (Regularity of successor cardinals)"
    <a id="thm-successor-cardinal-regular"></a>
    For every infinite cardinal $\kappa$, its successor cardinal $\kappa^+$ is regular.

??? proof "Proof"
    Suppose $C\subseteq\kappa^+$ is cofinal and $|C|<\kappa^+$. Then $|C|\le\kappa$, and each $\alpha\in C$ has cardinality at most $\kappa$. Since $\kappa^+$ is a limit ordinal, cofinality and [Corollary](#cor-cardinal-union-bound) give

    $$
    \kappa^+=\sup C=\bigcup C,\qquad
    \left|\bigcup C\right|\le\kappa,
    $$

    a contradiction. Hence $\operatorname{cf}(\kappa^+)=\kappa^+$.

!!! theorem "Theorem (Unions below cofinality)"
    <a id="thm-union-below-cofinality"></a>
    Let $\kappa$ be an infinite cardinal and $(a_i)_{i\in I}$ a family with $|I|<\operatorname{cf}(\kappa)$ and $|a_i|<\kappa$ for every $i\in I$. Then

    $$
    \left|\bigcup_{i\in I}a_i\right|<\kappa.
    $$

??? proof "Proof"
    If $\kappa=\aleph_0$, the assertion is that a finite union of finite sets is finite, proved by finite induction.

    Suppose $\kappa>\aleph_0$. The set $B=\{|a_i|:i\in I\}$ has cardinality at most $|I|<\operatorname{cf}(\kappa)$, so it is not cofinal in $\kappa$. Choose $\beta<\kappa$ bounding all its members. The infinite cardinal

    $$
    \mu=\max\{\aleph_0,|I|,|\beta|\}
    $$

    is less than $\kappa$ and bounds every $|a_i|$ as well as $|I|$. By [Corollary](#cor-cardinal-union-bound), the union has size at most $\mu<\kappa$.

!!! theorem "Theorem (Infinite pigeonhole principle)"
    <a id="thm-infinite-cardinal-pigeonhole"></a>
    Let $|a|=\kappa\ge\aleph_0$ and $|I|<\operatorname{cf}(\kappa)$. For every function $f:a\to I$, some $i\in I$ satisfies

    $$
    |f^{-1}(\{i\})|=\kappa.
    $$

??? proof "Proof"
    If every fibre had cardinality less than $\kappa$, [Theorem](#thm-union-below-cofinality) applied to $a=\bigcup_{i\in I}f^{-1}(\{i\})$ would give $|a|<\kappa$, a contradiction. Every fibre is a subset of $a$, so a fibre not smaller than $\kappa$ has size exactly $\kappa$.

!!! remark "Remark (Why the cofinality bound matters)"
    <a id="rem-pigeonhole-singular"></a>
    At a regular cardinal, fewer than $\kappa$ classes suffice. At $\aleph_\omega$, countably many smaller classes can cover the entire cardinal: use $\aleph_0$ and the intervals $[\aleph_n,\aleph_{n+1})$ for $n<\omega$. Thus replacing the hypothesis by $|I|<\kappa$ would be false for singular cardinals.

!!! note "Further reading"
    See Tim Button's [*Set Theory: An Open Introduction*](https://builds.openlogicproject.org/courses/set-theory/) and the Open Logic Project chapters on [ordinals](https://builds.openlogicproject.org/content/set-theory/ordinals/ordinals.pdf) and [Choice](https://builds.openlogicproject.org/content/set-theory/choice/choice.pdf). When comparing conventions, note this chapter's outgoing membership arrows and partial-functional Replacement.
