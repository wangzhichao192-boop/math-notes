# Discrete-Time Stochastic Processes

We study processes observed at integer times. Transition probabilities
describe how a Markov chain moves and whether it returns to a state.
Generating functions determine the extinction probability of a branching
population. For martingales, conditional expectation describes how
information and stopping rules affect the process.

## Markov Chains and Recurrence

!!! definition "Definition (Filtration and adapted process)"
    <a id="def-filtration"></a>
    A **filtration** $(\mathcal{F}_t)_{t\in T}$ on a probability space
    $(\Omega,\mathcal{F},\mathbb{P})$ is an increasing family of
    sub-sigma-algebras of $\mathcal{F}$ indexed by an ordered set $T$.
    A process $(X_t)_{t\in T}$ is **adapted** if $X_t$ is
    $\mathcal{F}_t$-measurable for every $t$. Its **natural filtration** is
    $\mathcal{F}_t^X=\sigma(X_s:s\leq t)$.

!!! definition "Definition (Stopping time)"
    <a id="def-stopping-time"></a>
    In discrete time, a random time
    $\tau:\Omega\to\{0,1,2,\ldots\}\cup\{\infty\}$ is a **stopping time**
    for $(\mathcal{F}_n)$ if $\{\tau\leq n\}\in\mathcal{F}_n$ for every
    $n\geq0$. Equivalently, $\{\tau=n\}\in\mathcal{F}_n$ for every $n$.
    In particular, for $n\geq1$, the event
    $\{\tau\geq n\}=\{\tau\leq n-1\}^c$ belongs to $\mathcal{F}_{n-1}$.

!!! definition "Definition (Markov chain and transition probabilities)"
    <a id="def-markov-chain"></a>
    A process $(X_n)_{n\geq0}$ on a countable state space $S$ is a
    **Markov chain** if for every history of positive probability

    $$
    \mathbb{P}(X_{n+1}=y\mid X_0=x_0,\ldots,X_n=x_n)
    =\mathbb{P}(X_{n+1}=y\mid X_n=x_n).
    $$

    The chain is **time homogeneous** if the conditional transition
    probabilities do not depend on $n$. Its one-step probabilities
    $p(x,y)$ satisfy $p(x,y)\geq0$ and $\sum_{y\in S}p(x,y)=1$. They
    determine the law together with the initial distribution by factoring
    the probability of each finite path into its initial and transition
    probabilities.

Throughout this section the chain is time homogeneous. Write $\mathbb{P}_x$
and $\mathbb{E}_x$ for probability and expectation when $X_0=x$, and
$p^{(n)}(x,y)=\mathbb{P}_x(X_n=y)$ for $n\geq0$.

!!! definition "Definition (First return and recurrence)"
    <a id="def-first-return-and-recurrence"></a>
    The **first return time** to a state $x$ is

    $$
    T_x^+(\omega)=\inf\{n\geq1:X_n(\omega)=x\},
    \qquad \inf\varnothing=\infty.
    $$

    It is a stopping time for the natural filtration because

    $$
    \{T_x^+\leq n\}=\bigcup_{k=1}^n\{X_k=x\}
    \in\sigma(X_0,\ldots,X_n).
    $$

    Put $f_x=\mathbb{P}_x(T_x^+<\infty)$. The state $x$ is **recurrent**
    if $f_x=1$ and **transient** if $f_x<1$. Two states **communicate**
    if each can reach the other with positive probability in some
    finite number of steps. The chain is **irreducible** if, for every
    $x,y\in S$, there is an $n\geq0$ with $p^{(n)}(x,y)>0$.

!!! proposition "Proposition (Return criterion)"
    <a id="prop-markov-return-criterion"></a>
    Let $V_x=\sum_{n\geq1}\mathbf{1}_{\{X_n=x\}}$ count the returns to
    $x$ after time zero. Then

    $$
    \mathbb{E}_x V_x=\sum_{n\geq1}p^{(n)}(x,x)=\sum_{k\geq1}f_x^k.
    $$

    Thus $x$ is recurrent exactly when
    $\sum_{n\geq0}p^{(n)}(x,x)=\infty$. Starting from $x$, there are
    infinitely many returns almost surely if $x$ is recurrent and only
    finitely many almost surely if it is transient.

??? proof "Proof"
    Let $T_k$ be the time of the $k$-th return to $x$, with value
    $\infty$ if fewer than $k$ returns occur. On $\{T_k=m\}$ the
    history through time $m$ ends at $x$. By the Markov property at
    time $m$ and time homogeneity, the conditional probability of any
    further return is $f_x$. Summing over finite $m$ gives
    $\mathbb{P}_x(T_{k+1}<\infty)=f_x\mathbb{P}_x(T_k<\infty)$, hence
    $\mathbb{P}_x(V_x\geq k)=f_x^k$ for $k\geq1$.

    Applying monotone convergence first to the visit indicators and
    then to $V_x=\sum_{k\geq1}\mathbf{1}_{\{V_x\geq k\}}$ gives the two
    sums. The geometric sum diverges exactly when $f_x=1$, and
    $\mathbb{P}_x(V_x=\infty)=\lim_k f_x^k$.

!!! proposition "Proposition (Recurrence is a class property)"
    <a id="prop-recurrence-class-property"></a>
    Communicating states are either both recurrent or both transient.
    In an irreducible chain all states therefore have the same type.

??? proof "Proof"
    If $x$ and $y$ communicate, choose $m,n\geq0$ with
    $p^{(m)}(x,y)p^{(n)}(y,x)>0$. For every $k\geq0$, the paths
    visiting $y$ at times $m$ and $m+k$ give

    $$
    p^{(m+k+n)}(x,x)
    \geq p^{(m)}(x,y)p^{(k)}(y,y)p^{(n)}(y,x).
    $$

    The return criterion shows that recurrence of $y$ implies recurrence
    of $x$. Interchanging the states proves the claim.

!!! example "Example (Simple random walk on the integer lattice)"
    <a id="ex-simple-random-walk-recurrence"></a>
    Let $S_0=0$ and $S_n=\sum_{j=1}^nY_j$ on $\mathbb{Z}^d$, where
    the increments are independent and uniform on
    $\{\pm e_1,\ldots,\pm e_d\}$. The walk is irreducible, and each
    step changes the parity of the sum of the coordinates, so a return
    to zero can occur only at even times.

    In dimension one, exactly $n$ of the $2n$ steps must be positive.
    Stirling's formula gives

    $$
    \mathbb{P}(S_{2n}=0)=2^{-2n}\binom{2n}{n}
    \sim\frac{1}{\sqrt{\pi n}}.
    $$

    In dimension two, a return with $k$ steps in each of the two
    horizontal directions requires $n-k$ in each vertical direction.
    Counting the arrangements and applying Vandermonde's identity gives

    $$
    \begin{aligned}
    \mathbb{P}(S_{2n}=0)
    &=4^{-2n}\sum_{k=0}^n\frac{(2n)!}{(k!)^2((n-k)!)^2}\\
    &=4^{-2n}\binom{2n}{n}\sum_{k=0}^n\binom{n}{k}^2
      =4^{-2n}\binom{2n}{n}^2\sim\frac{1}{\pi n}.
    \end{aligned}
    $$

    Both series of return probabilities diverge, so both walks are
    recurrent.

    In dimension three the numbers of steps in opposite directions
    are $k_j$ each along axis $j$, with $k_1+k_2+k_3=n$. This gives

    $$
    \mathbb{P}(S_{2n}=0)
    =2^{-2n}\binom{2n}{n}3^{-2n}
      \sum_{k_1+k_2+k_3=n}\binom{n}{k_1,k_2,k_3}^2.
    $$

    The multinomial coefficients sum to $3^n$. The largest occurs when
    the three counts differ by at most one: transferring a unit from a
    count $a$ to a count $b$ with $a>b+1$ multiplies the coefficient by
    $a/(b+1)>1$. Stirling's formula at these balanced counts bounds the
    largest coefficient by $C3^n/n$ for $n\geq1$. Thus the sum of
    squares is at most $C3^{2n}/n$ and
    $\mathbb{P}(S_{2n}=0)\leq C'n^{-3/2}$. The series converges, so the
    walk is transient.

## Branching Processes

!!! definition "Definition (Galton–Watson process)"
    <a id="def-galton-watson"></a>
    Start with one individual, $Z_0=1$. For $n\geq1$, let
    $\xi_n^{(j)}$, $j\geq1$, be independent offspring counts with
    common law $p_k=\mathbb{P}(\xi_n^{(j)}=k)$ for $k\geq0$, also
    independent across generations. The $j$-th individual in
    generation $n-1$ has $\xi_n^{(j)}$ children. Thus the population
    size in generation $n$ is

    $$
    Z_n=\sum_{j=1}^{Z_{n-1}}\xi_n^{(j)}.
    $$

    The empty sum is zero, so $0$ is an absorbing state. The
    **offspring probability generating function** is

    $$
    G(s)=\mathbb{E}s^{\xi_1^{(1)}}=\sum_{k\geq0}p_ks^k,
    \qquad 0\leq s\leq1,
    $$

    with $0^0=1$.

!!! theorem "Theorem (Extinction probability)"
    <a id="thm-branching-extinction"></a>
    Let $q_n=\mathbb{P}(Z_n=0)$ and let $q$ be the probability of
    eventual extinction. Then

    $$
    q_0=0,\qquad q_{n+1}=G(q_n),\qquad q_n=G^{\circ n}(0)\uparrow q.
    $$

    The extinction probability $q$ is the smallest solution of
    $G(s)=s$ in $[0,1]$.

??? proof "Proof"
    Because zero is absorbing, the events $\{Z_n=0\}$ increase to the
    event of eventual extinction. Conditional on the first generation
    having size $k$, the $k$ individuals' lines of descent evolve as
    independent copies of the original process. By time $n+1$ each
    has had $n$ generations to become extinct, so
    $q_{n+1}=\sum_{k\geq0}p_kq_n^k=G(q_n)$. The generating function
    is continuous and nondecreasing on $[0,1]$, so $G(q)=q$. If
    $G(s)=s$, then $q_0\leq s$ and induction gives $q_n\leq s$ for
    every $n$. Taking the limit gives $q\leq s$.

!!! proposition "Proposition (Mean offspring and extinction)"
    <a id="prop-offspring-mean-extinction"></a>
    Suppose the mean offspring number $m=\sum_{k\geq0}kp_k$ is finite.
    If $p_1=1$, then $Z_n=1$ for every $n$ and $q=0$. Otherwise,
    $q=1$ for $m\leq1$ and $q<1$ for $m>1$.

??? proof "Proof"
    If $p_0=1$, extinction occurs at the first step. In the remaining
    case with $p_1\ne1$, some $p_k>0$ for $k\geq2$. Then $G$ is
    strictly convex, $G(1)=1$, and its left derivative at $1$ equals
    $m$ by monotone convergence applied to the derivative series as
    $s\uparrow1$. If $m\leq1$, the graph lies strictly above its
    tangent at $1$ for $s<1$, so $G(s)>s$ there. If $m>1$, then
    $G(s)<s$ for $s<1$ sufficiently close to $1$. Since $G(0)\geq0$,
    continuity yields a fixed point in $[0,1)$.

!!! example "Example (Zero or two offspring)"
    If an individual has no children with probability $a\in(0,1)$ and
    two with probability $1-a$, then $G(s)=a+(1-a)s^2$ and
    $m=2(1-a)$. The two roots of $G(s)=s$ are $1$ and $a/(1-a)$.
    Taking the smallest root in $[0,1]$ gives

    $$
    q=\begin{cases}
    1,&a\geq\tfrac12,\\
    a/(1-a),&a<\tfrac12.
    \end{cases}
    $$

## Martingales

### Conditional Expectation and Martingale Transforms

!!! definition "Definition (Conditional expectation)"
    <a id="def-conditional-expectation"></a>
    For integrable $X$ and a sub-sigma-algebra
    $\mathcal{G}\subseteq\mathcal{F}$, the **conditional expectation**
    $\mathbb{E}(X\mid\mathcal{G})$ is the integrable
    $\mathcal{G}$-measurable random variable $Y$ satisfying

    $$
    \int_A Y\,d\mathbb{P}=\int_A X\,d\mathbb{P}
    \qquad\text{for every }A\in\mathcal{G}.
    $$

    The Radon–Nikodym theorem gives existence by taking the derivative
    of the signed measure $A\mapsto\int_A X\,d\mathbb{P}$ with respect
    to $\mathbb{P}$ on $\mathcal{G}$. Uniqueness holds almost surely:
    test the defining identity on the sets where one version is
    strictly larger than another.

!!! proposition "Proposition (Conditioning identities)"
    <a id="prop-conditioning-identities"></a>
    Conditional expectation is linear and preserves expectation. If
    $\mathcal{H}\subseteq\mathcal{G}$, the **tower property** gives
    $\mathbb{E}(\mathbb{E}(X\mid\mathcal{G})\mid\mathcal{H})
    =\mathbb{E}(X\mid\mathcal{H})$, almost surely. If $H$ is
    $\mathcal{G}$-measurable and $HX$ is integrable, the **pull-out
    property** gives
    $\mathbb{E}(HX\mid\mathcal{G})=H\mathbb{E}(X\mid\mathcal{G})$
    almost surely. If $X$ is independent of $\mathcal{G}$, then
    $\mathbb{E}(X\mid\mathcal{G})=\mathbb{E}X$ almost surely.

??? proof "Proof"
    Linearity and the tower property follow by testing the defining
    integrals on the appropriate events. Testing on $\Omega$ gives
    preservation of expectation, and testing on the set where a
    conditional expectation is negative gives positivity for
    nonnegative $X$. For the pull-out property, take $H$
    simple first, then bounded and measurable by bounded
    approximation. For general $H$, use the bounded truncations
    $H_m=H\mathbf{1}_{\{|H|\leq m\}}$. Positivity gives
    $|H_m\mathbb{E}(X\mid\mathcal{G})|
    \leq |H_m|\mathbb{E}(|X|\mid\mathcal{G})$.
    The expectation on the right is $\mathbb{E}|H_mX|$ by the
    bounded case. Monotone convergence yields integrability of
    $H\mathbb{E}(X\mid\mathcal{G})$, and dominated convergence in
    the defining integrals gives the identity. For independence,
    $\mathbb{E}[X\mathbf{1}_A]=\mathbb{E}X\,\mathbb{P}(A)$ for
    $A\in\mathcal{G}$, so the constant $\mathbb{E}X$ satisfies the
    defining identity.

!!! definition "Definition (Martingale)"
    <a id="def-martingale"></a>
    A real-valued process $(M_t)_{t\in T}$ is a **martingale**
    with respect to $(\mathcal{F}_t)$ if it is adapted,
    $\mathbb{E}|M_t|<\infty$ for every $t$, and

    $$
    \mathbb{E}(M_t\mid\mathcal{F}_s)=M_s
    \qquad\text{almost surely for }s\leq t.
    $$

    Taking expectations shows that its mean is constant. In discrete
    time the one-step identities
    $\mathbb{E}(M_n\mid\mathcal{F}_{n-1})=M_{n-1}$ suffice, by the
    tower property.

!!! definition "Definition (Predictable process)"
    <a id="def-predictable-process"></a>
    In discrete time a process $(H_n)_{n\geq0}$ is **predictable**
    (or **previsible**) if $H_0$ is $\mathcal{F}_0$-measurable and
    $H_n$ is $\mathcal{F}_{n-1}$-measurable for $n\geq1$. In a
    betting interpretation, $H_n$ is a stake chosen with the
    information available before the $n$-th outcome.

    In continuous time, predictability means measurability with
    respect to the predictable sigma-algebra on $[0,\infty)\times\Omega$
    generated by the left-continuous adapted processes.

!!! proposition "Proposition (Martingale transform)"
    <a id="prop-martingale-transform"></a>
    Let $(M_n)$ be a martingale and $(H_n)$ predictable for the same
    filtration. If each $H_k(M_k-M_{k-1})$ is integrable, then

    $$
    Z_0=0,\qquad Z_n=\sum_{k=1}^n H_k(M_k-M_{k-1})
    $$

    is a martingale. Boundedness of each $H_k$ suffices for
    integrability of the corresponding summand.

??? proof "Proof"
    The process is adapted and integrable. Using predictability to
    pull $H_n$ out of the conditional expectation gives

    $$
    \mathbb{E}(Z_n\mid\mathcal{F}_{n-1})
    =Z_{n-1}+H_n\mathbb{E}(M_n-M_{n-1}\mid\mathcal{F}_{n-1})
    =Z_{n-1}.
    $$

    The tower property gives the identity for all earlier times.

!!! example "Example (Sums and products of independent variables)"
    Let $\xi_1,\xi_2,\ldots$ be independent integrable random
    variables and use their natural filtration. If
    $\mathbb{E}\xi_k=0$ for every $k$, then
    $S_n=\sum_{k=1}^n\xi_k$, with $S_0=0$, is a martingale.
    If $\mathbb{E}\xi_k=1$ for every $k$, the product
    $P_n=\prod_{k=1}^n\xi_k$, with $P_0=1$, is a martingale.
    In each case condition on $\mathcal{F}_{n-1}$ and use the
    independence of $\xi_n$ from the earlier variables.

### Stopping and Convergence

!!! example "Example (An almost-surely finite stopping time)"
    <a id="ex-optional-stopping-warning"></a>
    For the simple symmetric random walk $(S_n)$ on $\mathbb{Z}$
    starting at zero, let $\tau=\inf\{n\geq1:S_n=1\}$. The walk
    returns to zero infinitely often almost surely. At each visit to
    zero, the probability of stepping to $1$ on the next step is
    $1/2$ conditional on the history through that visit. Thus the
    probability of failing on the first $k$ such opportunities is
    $2^{-k}$, and $\tau<\infty$ almost surely. Nevertheless,
    $\mathbb{E}S_\tau=1$ while $\mathbb{E}S_0=0$.

!!! theorem "Theorem (Optional stopping with bounded increments)"
    <a id="thm-optional-stopping-bounded-increments"></a>
    Let $(M_n)$ be a martingale and $\tau$ a stopping time. If
    $\mathbb{E}\tau<\infty$ and $|M_k-M_{k-1}|\leq C$ almost surely
    for every $k\geq1$ with one finite constant $C$, then $M_\tau$
    is integrable and $\mathbb{E}M_\tau=\mathbb{E}M_0$.

??? proof "Proof"
    Since $\tau<\infty$ almost surely, telescoping gives

    $$
    M_\tau=M_0+\sum_{k\geq1}
    \mathbf{1}_{\{\tau\geq k\}}(M_k-M_{k-1})
    \qquad\text{almost surely}.
    $$

    The expected sum of absolute values is at most
    $C\sum_{k\geq1}\mathbb{P}(\tau\geq k)=C\mathbb{E}\tau<\infty$,
    which gives integrability and permits interchanging expectation
    with the sum. Each summand has expectation zero, since
    $\{\tau\geq k\}\in\mathcal{F}_{k-1}$ and the conditional
    expectation of the increment given $\mathcal{F}_{k-1}$ is zero.

!!! example "Example (Waiting for a coin-toss pattern)"
    <a id="ex-waiting-for-coin-toss-pattern"></a>
    Toss a coin independently with head probability $p\in(0,1)$ and
    tail probability $q=1-p$. Let $\tau$ be the time at which the
    pattern $\mathrm{HHTTHH}$ first appears. Before each toss one new
    player pays one unit and bets it on the first letter of the pattern.
    On each correct letter a player's whole stake is multiplied by
    $1/p$ for heads or $1/q$ for tails, and the new stake is bet
    on the next letter. An incorrect letter wipes out the stake.
    A player leaves on losing or completing the pattern.

    Let $Z_n$ be the casino's net receipts, with the wealth of
    active players counted as owed. Each bet is fair conditional on
    past tosses, so $(Z_n)$ is a martingale with $Z_0=0$. At most
    six wagers occur in any round, and all stakes and resulting
    payouts are uniformly bounded, so the increments are bounded.
    Independent blocks of six tosses each match the pattern with
    probability $p^4q^2>0$. The waiting time is bounded above by
    six times the number of blocks up to the first matching block,
    so $\mathbb{E}\tau<\infty$.

    At time $\tau$ the surviving players have matched exactly the
    prefixes of the pattern that are also suffixes of the completed
    pattern, namely $\mathrm{H}$, $\mathrm{HH}$ and
    $\mathrm{HHTTHH}$. The casino has received $\tau$ entrance fees,
    and the three corresponding amounts owed or paid give

    $$
    Z_\tau=\tau-\frac1p-\frac1{p^2}-\frac1{p^4q^2}.
    $$

    Applying [Theorem](#thm-optional-stopping-bounded-increments)
    gives

    $$
    \mathbb{E}\tau=\frac1{p^4q^2}+\frac1{p^2}+\frac1p.
    $$

!!! theorem "Theorem ($L^2$ martingale convergence)"
    <a id="thm-l2-martingale-convergence"></a>
    If $(M_n)$ is a martingale with
    $\sup_n\mathbb{E}M_n^2<\infty$, then $M_n$ converges in $L^2$
    to some $M_\infty\in L^2$.

??? proof "Proof"
    Write $D_k=M_k-M_{k-1}$ for $k\geq1$. For $j<k$, the variable
    $D_j$ is $\mathcal{F}_{k-1}$-measurable and
    $\mathbb{E}(D_k\mid\mathcal{F}_{k-1})=0$. Conditioning therefore
    gives $\mathbb{E}(D_jD_k)=0$ and, by the same argument,
    $\mathbb{E}(M_0D_k)=0$. Hence

    $$
    \mathbb{E}M_n^2=\mathbb{E}M_0^2+\sum_{k=1}^n\mathbb{E}D_k^2.
    $$

    The uniform bound makes the series on the right convergent.
    Orthogonality also gives, for $n>m$,

    $$
    \mathbb{E}|M_n-M_m|^2=\sum_{k=m+1}^n\mathbb{E}D_k^2
    \longrightarrow0\qquad\text{as }m,n\to\infty.
    $$

    Thus $(M_n)$ is Cauchy in $L^2$, and completeness gives the limit.
