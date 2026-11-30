# Characteristic Functions

Characteristic functions encode probability laws by Fourier transforms.
They turn sums of independent variables into products and provide a test for
weak convergence. When exponential moments are finite, moment generating
functions also yield exponential probability bounds and changes of measure.

## Characteristic Functions and Inversion

!!! definition "Definition (Characteristic and moment generating functions)"
    <a id="def-characteristic-and-moment-generating-functions"></a>
    For a real-valued random variable $X$, its **characteristic function**
    and **moment generating function** are

    $$
    \varphi_X(t)=\mathbb{E}e^{itX},
    \qquad
    M_X(t)=\mathbb{E}e^{tX}\in(0,\infty],
    \qquad t\in\mathbb{R}.
    $$

    Both equal $1$ at zero. The characteristic function exists for every
    real $t$ because $|e^{itX}|=1$. The moment generating function can be
    infinite away from zero. If $X$ has density $f$, then

    $$
    \varphi_X(t)=\int_{\mathbb{R}}e^{itx}f(x)\,dx,
    \qquad
    M_X(t)=\int_{\mathbb{R}}e^{tx}f(x)\,dx.
    $$

    If $X$ and $Y$ are independent, factorization of expectations gives
    $\varphi_{X+Y}(t)=\varphi_X(t)\varphi_Y(t)$ and
    $M_{X+Y}(t)=M_X(t)M_Y(t)$.

!!! definition "Definition (Positive definite function)"
    <a id="def-positive-definite-function"></a>
    A function $\varphi:\mathbb{R}\to\mathbb{C}$ is **positive definite**
    if, for all $t_1,\ldots,t_n\in\mathbb{R}$ and
    $c_1,\ldots,c_n\in\mathbb{C}$,

    $$
    \sum_{k,l=1}^n\varphi(t_k-t_l)c_k\overline{c_l}\geq0.
    $$

!!! proposition "Proposition (Positivity and uniform continuity)"
    <a id="prop-characteristic-positivity-continuity"></a>
    Every characteristic function is positive definite and uniformly
    continuous.

??? proof "Proof"
    For $\varphi=\varphi_X$, the quadratic form in the definition equals

    $$
    \mathbb{E}\left|\sum_{k=1}^n c_k e^{it_kX}\right|^2\geq0.
    $$

    Also, with $h=t-s$, use $|e^{iu}-1|\leq\min(|u|,2)$ to obtain, for
    $K>0$,

    $$
    |\varphi(t)-\varphi(s)|
    \leq\mathbb{E}|e^{ihX}-1|
    \leq K|h|+2\mathbb{P}(|X|>K).
    $$

    For any $\varepsilon>0$, first choose $K$ so that the tail term is
    smaller than $\varepsilon/2$, then take $|h|<\varepsilon/(2K)$.
    The bound is independent of $s$.

!!! proposition "Proposition (Derivatives and moments)"
    <a id="prop-characteristic-derivatives"></a>
    If $\mathbb{E}|X|^n<\infty$ for some integer $n\geq1$, then
    $\varphi_X$ is $n$ times continuously differentiable and, for
    $0\leq k\leq n$,

    $$
    \varphi_X^{(k)}(t)=\mathbb{E}\bigl[(iX)^k e^{itX}\bigr],
    \qquad
    \mathbb{E}X^k=i^{-k}\varphi_X^{(k)}(0).
    $$

??? proof "Proof"
    At the $k$-th differentiation, the absolute difference quotient of
    $(iX)^{k-1}e^{itX}$ is bounded by $|X|^k$ because
    $|e^{ihX}-1|\leq |hX|$. Each such bound is integrable. Dominated
    convergence justifies differentiation and the continuity of each
    derivative. Setting $t=0$ recovers the moments.

!!! example "Example (Gaussian characteristic function)"
    <a id="ex-gaussian-characteristic-function"></a>
    If $Z\sim\mathcal{N}(0,1)$, then $\varphi_Z(t)=e^{-t^2/2}$. To see
    this, let $g$ be the standard normal density. Since $g'(x)=-xg(x)$,
    differentiation and integration by parts give

    $$
    \varphi_Z'(t)
    =i\int_{\mathbb{R}}xe^{itx}g(x)\,dx
    =-t\varphi_Z(t).
    $$

    The boundary term vanishes by Gaussian decay, and
    $\varphi_Z(0)=1$ determines the solution. For $\mu+\sigma Z$ the
    characteristic function is $\exp(i\mu t-\sigma^2t^2/2)$.

!!! theorem "Theorem (Uniqueness and Fourier inversion)"
    <a id="thm-characteristic-inversion"></a>
    A characteristic function determines its probability law. If
    $\varphi_X\in L^1(\mathbb{R})$, the law has the continuous density

    $$
    f(x)=\frac{1}{2\pi}\int_{\mathbb{R}}e^{-itx}\varphi_X(t)\,dt.
    $$

??? proof "Proof"
    Let $Z$ be standard normal and independent of $X$. Write
    $g_\varepsilon$ for the density of $\varepsilon Z$, where
    $\varepsilon>0$. The Gaussian transform gives
    $g_\varepsilon(y)=(2\pi)^{-1}\int_{\mathbb{R}}e^{-ity-\varepsilon^2t^2/2}\,dt$.
    The density of $X+\varepsilon Z$ is
    $f_\varepsilon(x)=\mathbb{E}g_\varepsilon(x-X)$. By Fubini,

    $$
    f_\varepsilon(x)
    =\frac{1}{2\pi}\int_{\mathbb{R}}
       e^{-itx}\varphi_X(t)e^{-\varepsilon^2t^2/2}\,dt.
    $$

    Equal characteristic functions therefore give equal laws after
    smoothing. For each bounded continuous $\rho$,
    $\mathbb{E}\rho(X+\varepsilon Z)\to\mathbb{E}\rho(X)$ by dominated
    convergence. Bounded continuous functions determine the law, as one
    can approximate indicators of half-lines from above by such
    functions.

    If $\varphi_X\in L^1$, dominated convergence gives
    $f_\varepsilon(x)\to f(x)$ and continuity of $f$. The densities
    $f_\varepsilon$ are uniformly bounded by
    $(2\pi)^{-1}\|\varphi_X\|_{L^1}$, so for every continuous,
    compactly supported $\rho$,

    $$
    \int_{\mathbb{R}}\rho(x)f(x)\,dx
    =\lim_{\varepsilon\downarrow0}\mathbb{E}\rho(X+\varepsilon Z)
    =\mathbb{E}\rho(X).
    $$

    These test functions also determine the measure. Since $f$ is a
    pointwise limit of nonnegative densities, it is the density of $X$.

## Weak Convergence

!!! theorem "Theorem (Portmanteau and Lévy continuity theorems)"
    <a id="thm-levy-continuity"></a>
    Let $F_n$ and $F$ be the distribution functions of $X_n$ and $X$,
    with characteristic functions $\varphi_n$ and $\varphi$. The following
    conditions are equivalent.

    1. $F_n(x)\to F(x)$ at every continuity point $x$ of $F$, or
       equivalently $X_n\Rightarrow X$.
    2. $\mathbb{E}\rho(X_n)\to\mathbb{E}\rho(X)$ for every bounded
       continuous $\rho:\mathbb{R}\to\mathbb{R}$.
    3. $\varphi_n(t)\to\varphi(t)$ for every $t\in\mathbb{R}$.

    More generally, if $\varphi_n$ converges pointwise to a function
    $\varphi$ continuous at zero, then $\varphi$ is a characteristic
    function and the laws with distribution functions $F_n$ converge
    weakly to the law determined by $\varphi$.

    The equivalence of the first two conditions is the bounded-continuous
    function form of the portmanteau theorem. The second implies the third
    by testing $\cos(tx)$ and $\sin(tx)$. The converse and the existence
    assertion are Lévy's continuity theorem. Continuity at zero is
    necessary for a limiting probability law because every characteristic
    function is continuous.

## Exponential Bounds and Tilting

Write $S_n=\sum_{i=1}^nX_i$ for sums of independent, identically distributed
integrable random variables with mean $a$. Set $M(t)=\mathbb{E}e^{tX_1}$.

!!! proposition "Proposition (Exponential upper-tail bound)"
    <a id="prop-exponential-tail-bound"></a>
    Define the **rate function**

    $$
    I(x)=\sup_{t\in\mathbb{R}}\{tx-\log M(t)\},
    $$

    where a term with $M(t)=\infty$ is $-\infty$. Then $I$ is convex,
    $I\geq0$, and $I(a)=0$. For $x>a$ the supremum may be restricted to
    $t\geq0$, and

    $$
    \mathbb{P}(S_n/n>x)\leq e^{-nI(x)}.
    $$

??? proof "Proof"
    For $t>0$ with $M(t)<\infty$, apply Markov's inequality to $e^{tS_n}$.
    Independence gives

    $$
    \mathbb{P}(S_n/n>x)
    =\mathbb{P}(e^{tS_n}>e^{ntx})
    \leq e^{-ntx}M(t)^n.
    $$

    Including the trivial bound for $t=0$ and taking logarithms gives

    $$
    \frac1n\log\mathbb{P}(S_n/n>x)
    \leq-\sup_{t\geq0}\{tx-\log M(t)\},
    $$

    with $\log 0=-\infty$. The term $t=0$ gives $I\geq0$. Jensen's
    inequality gives $\log M(t)\geq ta$, so $I(a)=0$ and, for
    $x>a$, all terms with $t\leq0$ are at most zero. Convexity follows
    because $I$ is a supremum of affine functions of $x$.

!!! example "Example (Strict tail at a support boundary)"
    A matching logarithmic lower bound requires hypotheses on the event
    and on the support of $X_1$. For Bernoulli variables with parameter
    $p\in(0,1)$, one has $M(t)=1-p+pe^t$, so
    $t-\log M(t)=-\log(p+(1-p)e^{-t})$ and $I(1)=-\log p$.
    Yet $\mathbb{P}(S_n/n>1)=0$, whereas
    $\mathbb{P}(S_n/n\geq1)=p^n$.

!!! definition "Definition (Exponential tilting)"
    <a id="def-exponential-tilting"></a>
    Suppose $X_1$ has density $f$ and $M$ is finite on an open interval
    containing $t_*$. The **exponentially tilted density** at $t_*$ is

    $$
    q_{t_*}(z)=\frac{e^{t_*z}f(z)}{M(t_*)}.
    $$

    Its integral is one by the definition of $M(t_*)$. Its mean is

    $$
    \int_{\mathbb{R}} zq_{t_*}(z)\,dz
    =\frac{M'(t_*)}{M(t_*)}.
    $$

    Finiteness of $M$ on a neighborhood of $t_*$ justifies differentiation
    inside the integral: exponential moments at points on either side
    dominate the integrand with its factor $|z|$. If $t_*$ is an interior
    maximizer of $ty-\log M(t)$, the first-order condition is
    $y-M'(t_*)/M(t_*)=0$. Thus the tilted law has mean $y$. The existence
    of such a maximizer is an additional hypothesis.
