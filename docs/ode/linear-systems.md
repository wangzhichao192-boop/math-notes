# Linear Systems

For a linear system, uniqueness identifies the homogeneous solution space with a finite-dimensional vector space. Fundamental matrices describe all homogeneous solutions and give an integral formula for a nonhomogeneous system. For constant coefficients, the matrix exponential makes these formulas explicit through eigenvectors and generalized eigenspaces.

## The Solution Space

!!! definition "Definition (Homogeneous and nonhomogeneous systems)"
    <a id="def-linear-system"></a>
    Let $I$ be an interval, $A:I\to\mathbb R^{n\times n}$ and $g:I\to\mathbb R^n$ continuous. The equation

    $$
    Y'=A(x)Y+g(x)
    $$

    is a **linear system**. It is **homogeneous** when $g\equiv0$. For $n=1$, this includes $y'+p(x)y=q(x)$, which is homogeneous when $q=0$.

!!! theorem "Theorem (Existence and uniqueness for linear systems)"
    <a id="thm-linear-system-existence"></a>
    For every $x_0\in I$ and $Y_0\in\mathbb R^n$, the IVP $Y'=A(x)Y+g(x)$, $Y(x_0)=Y_0$, has a unique solution throughout $I$.

??? proof "Proof"
    On each compact subinterval, $\|A(x)Y-A(x)Z\|\le\|A(x)\|\|Y-Z\|$, so Picard's theorem gives local uniqueness. The integral equation and Gronwall bound the solution on every compact interval between $x_0$ and an interior endpoint: for $x\ge x_0$,

    $$
    \|Y(x)\|\le\left(\|Y_0\|+\int_{x_0}^x\|g(s)\|\,ds\right)
    \exp\left(\int_{x_0}^x\|A(s)\|\,ds\right).
    $$

    Reversing time gives the corresponding left-hand bound. The bounded solution has bounded derivative on such compact intervals and thus a finite endpoint limit; local existence there continues it. No finite interior endpoint can be maximal.

!!! theorem "Theorem (Dimension of the homogeneous solution space)"
    <a id="thm-solution-space-dimension"></a>
    The solutions of $Y'=A(x)Y$ on $I$ form an $n$-dimensional real vector space. For fixed $x_0\in I$, evaluation $Y\mapsto Y(x_0)$ is a linear isomorphism onto $\mathbb R^n$.

??? proof "Proof"
    **Vector space.** The zero function is a solution, and $(aY+bZ)'=A(aY+bZ)$ for solutions $Y,Z$ and constants $a,b$.

    **Spanning.** Let $\phi_i$ be the solution with $\phi_i(x_0)=e_i$, the $i$th standard basis vector, for $1\le i\le n$. For any solution $\phi$, write $\phi(x_0)=\sum_i c_i e_i$. Then $\phi-\sum_i c_i\phi_i$ solves the homogeneous equation and vanishes at $x_0$. Uniqueness makes it identically zero, so the $\phi_i$ span.

    **Independence.** If $\sum_i c_i\phi_i\equiv0$, evaluation at $x_0$ gives $\sum_i c_i e_i=0$, hence every $c_i=0$. Thus the $\phi_i$ are a basis, and evaluation is an isomorphism.

## The Wronskian

How can one recognize whether $n$ given solutions are linearly independent? For solutions of one homogeneous linear system, it suffices to test their values at a single point.

!!! definition "Definition (Wronskian)"
    <a id="def-wronskian"></a>
    For differentiable vector-valued functions $Y_1,\ldots,Y_n:I\to\mathbb R^n$, form the matrix $\mathcal Y=(Y_1\ \cdots\ Y_n)$ with these vectors as columns. Their **Wronskian** is

    $$
    W(x)=\det\mathcal Y(x)=
    \det\begin{pmatrix}
    y_{11}(x)&\cdots&y_{1n}(x)\\
    \vdots&&\vdots\\
    y_{n1}(x)&\cdots&y_{nn}(x)
    \end{pmatrix},
    $$

    where $y_{ij}$ is the $i$th component of $Y_j$. The definition does not require independence.

!!! theorem "Theorem (Liouville's formula)"
    <a id="thm-liouville"></a>
    If $Y_1,\ldots,Y_n$ solve $Y'=A(x)Y$, then

    $$
    W(x)=W(x_0)\exp\left(\int_{x_0}^x\operatorname{tr}A(t)\,dt\right),
    \qquad \operatorname{tr}A=\sum_{i=1}^n a_{ii}.
    $$

??? proof "Proof"
    It suffices to show $W'=(\operatorname{tr}A)W$. Denote the rows of $\mathcal Y$ by $R_1,\ldots,R_n$. Differentiating the determinant one row at a time gives

    $$
    W'=\sum_{i=1}^n\det(R_1,\ldots,R_i',\ldots,R_n).
    $$

    Since every column solves the system, $y_{ij}'=\sum_{m=1}^n a_{im}y_{mj}$, hence $R_i'=\sum_m a_{im}R_m$. Multilinearity now yields

    $$
    \begin{aligned}
    W'&=\sum_{i=1}^n\sum_{m=1}^n a_{im}
    \det(R_1,\ldots,\underbrace{R_m}_{i\text{th row}},\ldots,R_n)\\
    &=\sum_{i=1}^n a_{ii}\det(R_1,\ldots,R_n)
    =(\operatorname{tr}A)W.
    \end{aligned}
    $$

    Indeed, when $m\ne i$, the determinant has two equal rows and vanishes. Solving this scalar linear equation proves the formula, including the case $W(x_0)=0$; division by $W$ is unnecessary.

!!! corollary "Corollary (Independence at one point)"
    <a id="cor-wronskian-independence"></a>
    For $n$ solutions of the same homogeneous system, linear independence as functions is equivalent to $W(x_0)\ne0$ at one point, and also to $W(x)\ne0$ at every point of $I$.

??? proof "Proof"
    If $W(x_0)\ne0$, evaluating a constant linear relation at $x_0$ makes all coefficients zero. If $W(x_0)=0$, choose constants $c_j$, not all zero, with $\sum_j c_jY_j(x_0)=0$. The corresponding solution $\sum_j c_jY_j$ is identically zero by uniqueness. Liouville's formula shows that the Wronskian is either everywhere zero or nowhere zero.

## Fundamental Matrices

A basis of homogeneous solutions can be recorded as an invertible matrix-valued function. Multiplication on the right by a constant matrix changes the basis; multiplication on the left generally changes the differential equation.

!!! definition "Definition (Fundamental matrix)"
    <a id="def-fundamental-matrix"></a>
    A **fundamental matrix** for $Y'=A(x)Y$ is a matrix $\Phi=(Y_1\ \cdots\ Y_n)$ whose columns form a basis of the homogeneous solution space. Equivalently,

    $$
    \Phi'=A\Phi,\qquad \det\Phi(x)\ne0\quad(x\in I).
    $$

    By the [Wronskian criterion](#cor-wronskian-independence), invertibility at one point suffices.

!!! proposition "Proposition (Homogeneous general solution)"
    <a id="prop-fundamental-general-solution"></a>
    If $\Phi$ is a fundamental matrix, every homogeneous solution has the unique form

    $$
    Y(x)=\Phi(x)c,\qquad c\in\mathbb R^n.
    $$

    In particular, the solution with $Y(x_0)=Y_0$ is $Y(x)=\Phi(x)\Phi(x_0)^{-1}Y_0$.

??? proof "Proof"
    This is the expansion in the basis formed by the columns of $\Phi$. Equivalently, choose $c=\Phi(x_0)^{-1}Y_0$ and apply uniqueness to $Y$ and $\Phi c$.

!!! proposition "Proposition (Change of fundamental matrix)"
    <a id="prop-change-fundamental-matrix"></a>
    If $B$ is a constant invertible matrix, then $\Phi B$ is a fundamental matrix. Conversely, every fundamental matrix $\Psi$ is of this form for a unique constant invertible $B$.

??? proof "Proof"
    Since $B$ is constant, $(\Phi B)'=A\Phi B$, and $\det(\Phi B)=\det\Phi\det B\ne0$. Conversely, expand each column of $\Psi$ in the basis of columns of $\Phi$ and place its constant coefficients in a matrix $B$. Then $\Psi=\Phi B$, and invertibility of both fundamental matrices implies that $B$ is invertible. Its value is $\Phi(x_0)^{-1}\Psi(x_0)$.

!!! proposition "Proposition (Nonhomogeneous solution space)"
    <a id="prop-affine-solution-space"></a>
    Let $Y_*$ be one particular solution of $Y'=A(x)Y+g(x)$ and $\Phi$ a fundamental matrix of the associated homogeneous system. The general solution is

    $$
    Y(x)=Y_*(x)+\Phi(x)c,\qquad c\in\mathbb R^n.
    $$

??? proof "Proof"
    If $Y$ is any other solution, then $(Y-Y_*)'=A(Y-Y_*)$, so $Y-Y_*=\Phi c$. Conversely, adding any homogeneous solution to $Y_*$ gives a solution of the nonhomogeneous equation. Thus the solution set is an affine translate of the homogeneous solution space.

## Variation of Constants

For the scalar equation $y'+p(x)y=q(x)$, put $P(x)=\int_{x_0}^x p(s)\,ds$. The integrating-factor formula is

$$
y(x)=e^{-P(x)}\left(c+\int_{x_0}^x e^{P(s)}q(s)\,ds\right).
$$

The factor $e^{-P(x)}$ solves the homogeneous equation. A fundamental matrix plays the same role for a system.

!!! theorem "Theorem (Variation of constants)"
    <a id="thm-variation-of-constants"></a>
    Let $A,g$ be continuous on $I$, and let $\Phi$ be a fundamental matrix for $Y'=A(x)Y$. Then

    $$
    Y_*(x)=\Phi(x)\int_{x_0}^x\Phi(s)^{-1}g(s)\,ds
    $$

    is the particular solution with $Y_*(x_0)=0$. The general solution is

    $$
    Y(x)=\Phi(x)\left(c+\int_{x_0}^x\Phi(s)^{-1}g(s)\,ds\right).
    $$

    For the initial condition $Y(x_0)=Y_0$, take $c=\Phi(x_0)^{-1}Y_0$.

??? proof "Proof"
    Allow the constant vector in the homogeneous formula to vary: write $Y(x)=\Phi(x)c(x)$. Differentiating and substituting in the equation gives

    $$
    \Phi'(x)c(x)+\Phi(x)c'(x)
    =A(x)\Phi(x)c(x)+g(x).
    $$

    Since $\Phi'=A\Phi$, the homogeneous terms cancel. Hence

    $$
    \Phi(x)c'(x)=g(x),\qquad
    c'(x)=\Phi(x)^{-1}g(x).
    $$

    Integrating gives $c(x)=c(x_0)+\int_{x_0}^x\Phi(s)^{-1}g(s)\,ds$. Substitution proves the formula, and choosing $c(x_0)=0$ gives the asserted particular solution.

!!! remark "Remark (Computing the formula)"
    Variation of constants reduces a nonhomogeneous problem to a fundamental matrix, its inverse, and an integral. The formula is exact, but finding these quantities explicitly may still be difficult.

## The Matrix Exponential

For a constant matrix $A$, the scalar formula $e^{ax}$ suggests a fundamental matrix $e^{Ax}$. Its power series must first be shown to converge and to permit differentiation.

!!! definition "Definition (Entrywise matrix norm)"
    <a id="def-entrywise-matrix-norm"></a>
    For $A=(a_{ij})\in M_n(\mathbb K)$, where $\mathbb K=\mathbb R$ or $\mathbb C$, set

    $$
    \|A\|=\sum_{i,j=1}^n|a_{ij}|.
    $$

    It satisfies $\|A\|\ge0$, with equality exactly when $A=0$, as well as $\|\alpha A\|=|\alpha|\|A\|$ and $\|A+B\|\le\|A\|+\|B\|$. Thus it is a norm. In particular, absolute homogeneity requires $|\alpha|$, including for negative or complex scalars.

!!! lemma "Lemma (Submultiplicativity)"
    <a id="lem-matrix-norm-product"></a>
    For $A,B\in M_n(\mathbb K)$, one has $\|AB\|\le\|A\|\|B\|$.

??? proof "Proof"
    Writing $C=AB$, the triangle inequality gives

    $$
    \|C\|=\sum_{i,j}\left|\sum_k a_{ik}b_{kj}\right|
    \le\sum_{i,j,k}|a_{ik}|\,|b_{kj}|.
    $$

    On the other hand,

    $$
    \|A\|\|B\|=\sum_{i,k,\ell,j}|a_{ik}|\,|b_{\ell j}|
    \ge\sum_{i,j,k}|a_{ik}|\,|b_{kj}|,
    $$

    since all summands are nonnegative and the latter sum selects the terms with $\ell=k$.

!!! definition "Definition (Matrix exponential)"
    <a id="def-matrix-exponential"></a>
    For a constant matrix $A\in M_n(\mathbb K)$, define

    $$
    e^{Ax}=\sum_{k=0}^{\infty}\frac{A^kx^k}{k!},\qquad A^0=I_n.
    $$

!!! lemma "Lemma (Convergence and differentiation)"
    <a id="lem-matrix-exponential-convergence"></a>
    The exponential series and its differentiated series converge uniformly on every bounded real interval. Consequently $e^{Ax}$ is continuously differentiable and

    $$
    \frac{d}{dx}e^{Ax}=Ae^{Ax}=e^{Ax}A,\qquad e^{A0}=I_n.
    $$

??? proof "Proof"
    Fix $R>0$. For $q\ge p\ge1$ and $|x|\le R$, submultiplicativity gives the uniform Cauchy estimate

    $$
    \left\|\sum_{k=p}^q\frac{A^kx^k}{k!}\right\|
    \le\sum_{k=p}^q\frac{\|A\|^kR^k}{k!}.
    $$

    The scalar exponential series converges, so the right side tends to zero as $p\to\infty$. Since the finite-dimensional matrix space is complete, the matrix series converges uniformly. The $k=0$ term is treated separately; for this norm $\|I_n\|=n$.

    To justify differentiation, rather than relying on uniform convergence of the original series alone, observe that the derivative terms are bounded by

    $$
    \left\|\frac{A^kx^{k-1}}{(k-1)!}\right\|
    \le\frac{\|A\|^kR^{k-1}}{(k-1)!}\quad(k\ge1),
    \qquad
    \sum_{k=1}^{\infty}\frac{\|A\|^kR^{k-1}}{(k-1)!}
    =\|A\|e^{\|A\|R}.
    $$

    The differentiated series therefore also converges uniformly. Termwise differentiation yields

    $$
    \begin{aligned}
    (e^{Ax})'
    &=\sum_{k=1}^{\infty}\frac{A^kx^{k-1}}{(k-1)!}
    =A\sum_{k=1}^{\infty}\frac{A^{k-1}x^{k-1}}{(k-1)!}
    =Ae^{Ax}.
    \end{aligned}
    $$

    Each power of $A$ commutes with $A$, giving the right-multiplication formula. Evaluation at zero leaves only the identity term.

!!! proposition "Proposition (Exponential identities)"
    <a id="prop-matrix-exponential-identities"></a>
    For constant matrices $A,B$ of the same size and an invertible matrix $P$:

    + If $AB=BA$, then $e^{A+B}=e^Ae^B=e^Be^A$.
    + The matrix $e^A$ is invertible and $(e^A)^{-1}=e^{-A}$.
    + Similarity commutes with exponentiation: $e^{PAP^{-1}}=Pe^AP^{-1}$.

??? proof "Proof"
    When $A$ and $B$ commute, the binomial formula applies to $(A+B)^k$. Absolute convergence permits the Cauchy product and regrouping:

    $$
    e^Ae^B=\sum_{k=0}^{\infty}\sum_{j=0}^k
    \frac{A^jB^{k-j}}{j!(k-j)!}
    =\sum_{k=0}^{\infty}\frac{(A+B)^k}{k!}=e^{A+B}.
    $$

    Interchanging $A$ and $B$ gives the other order. Taking $B=-A$ gives $e^Ae^{-A}=e^0=I_n$. Finally, $(PAP^{-1})^k=PA^kP^{-1}$ for all $k\ge0$, so substitution in the convergent series proves the similarity identity.

!!! proposition "Proposition (Exponential fundamental matrix)"
    <a id="prop-exponential-fundamental-matrix"></a>
    For constant $A$, the matrix $e^{Ax}$ is a fundamental matrix for $Y'=AY$. The solution of $Y'=AY+g(x)$ with $Y(x_0)=Y_0$ is

    $$
    Y(x)=e^{A(x-x_0)}Y_0+\int_{x_0}^x e^{A(x-s)}g(s)\,ds.
    $$

    Equivalently, its general solution is $Y(x)=e^{Ax}c+\int_{x_0}^x e^{A(x-s)}g(s)\,ds$.

??? proof "Proof"
    Differentiation gives $(e^{Ax})'=Ae^{Ax}$, and its inverse is $e^{-Ax}$. Apply [variation of constants](#thm-variation-of-constants), using $e^{Ax}e^{-As}=e^{A(x-s)}$; these two exponents commute because both are scalar multiples of $A$.

## Constant-Coefficient Systems

The exponential series gives a solution formula, but explicit computation requires the algebraic structure of $A$. Diagonal matrices and nilpotent matrices provide the basic cases. Jordan form combines them, while generalized eigenspaces give a direct construction of solutions without first computing a Jordan basis. Work over $\mathbb C$ when needed, and recover real solutions in conjugate pairs.

### Eigenvectors and Jordan Form

!!! example "Example (Diagonal matrix)"
    <a id="ex-diagonal-exponential"></a>
    If $A=\operatorname{diag}(a_1,\ldots,a_n)$, then each power is diagonal, and

    $$
    e^{Ax}=\sum_{k=0}^{\infty}
    \frac{\operatorname{diag}((a_1x)^k,\ldots,(a_nx)^k)}{k!}
    =\operatorname{diag}(e^{a_1x},\ldots,e^{a_nx}).
    $$

!!! example "Example (A Jordan block)"
    <a id="ex-jordan-block-exponential"></a>
    Let

    $$
    A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}=I_3+N,
    \qquad N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}.
    $$

    Here $N^3=0$ and $I_3N=NI_3$, so

    $$
    e^{Ax}=e^x\left(I_3+xN+\frac{x^2}{2}N^2\right)
    =e^x\begin{pmatrix}1&x&x^2/2\\0&1&x\\0&0&1\end{pmatrix}.
    $$

    The matrix $N$ is **nilpotent**; $A$ is **unipotent**, meaning that $A-I_3$ is nilpotent. The relation $(A-I_3)^3=0$ does not make $A$ nilpotent.

!!! proposition "Proposition (Jordan form and exponentiation)"
    <a id="prop-jordan-exponential"></a>
    Suppose $P^{-1}AP=J$ is a Jordan form over $\mathbb C$. Then

    $$
    e^{Ax}=Pe^{Jx}P^{-1},\qquad \Phi(x)=Pe^{Jx}
    $$

    is a fundamental matrix for $Y'=AY$. For a Jordan block $J_m(\lambda)=\lambda I_m+N_m$, where $N_m$ has ones immediately above the diagonal,

    $$
    e^{J_m(\lambda)x}=e^{\lambda x}
    \sum_{k=0}^{m-1}\frac{x^kN_m^k}{k!}.
    $$

??? proof "Proof"
    The similarity identity gives the formula for $e^{Ax}$. Since $e^{Ax}P=Pe^{Jx}$ and $P$ is a constant invertible matrix, the [change-of-basis proposition](#prop-change-fundamental-matrix) makes $Pe^{Jx}$ a fundamental matrix as well. On each Jordan block, $N_m^m=0$ and $\lambda I_m$ commutes with $N_m$, so the exponential splits and its nilpotent factor terminates. Apply this computation to each diagonal block of $J$.

!!! remark "Remark (The commutativity condition)"
    An arbitrary upper triangular matrix can be written as a diagonal matrix plus a strictly upper triangular, hence nilpotent, matrix. These two parts need not commute, so this decomposition alone does not justify splitting the exponential. In Jordan form the diagonal and nilpotent parts do commute. The columns of $P$ are eigenvectors and generalized eigenvectors arranged in Jordan chains.

!!! corollary "Corollary (An eigenvector basis)"
    <a id="cor-eigenvector-solutions"></a>
    If $A$ has a basis of eigenvectors $\xi_1,\ldots,\xi_n$ with corresponding eigenvalues $\lambda_1,\ldots,\lambda_n$, then

    $$
    \Phi(x)=\bigl(e^{\lambda_1x}\xi_1\ \cdots\ e^{\lambda_nx}\xi_n\bigr)
    $$

    is a fundamental matrix. In this case $P=(\xi_1\ \cdots\ \xi_n)$ and $J=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$.

??? proof "Proof"
    Each column satisfies $(e^{\lambda_i x}\xi_i)'=\lambda_i e^{\lambda_i x}\xi_i=Ae^{\lambda_i x}\xi_i$. At $x=0$ the column matrix is $P$, which is invertible.

!!! proposition "Proposition (Real solutions from a conjugate pair)"
    <a id="prop-real-complex-solutions"></a>
    Let $A$ be real and $A\xi=\lambda\xi$ with $\lambda=\alpha+i\beta$, $\beta\ne0$, and $\xi=u+iv\ne0$. The conjugate pair of complex solutions can be replaced by the two real solutions

    $$
    \begin{aligned}
    U(x)&=\operatorname{Re}(e^{\lambda x}\xi)
    =e^{\alpha x}(u\cos\beta x-v\sin\beta x),\\
    V(x)&=\operatorname{Im}(e^{\lambda x}\xi)
    =e^{\alpha x}(u\sin\beta x+v\cos\beta x).
    \end{aligned}
    $$

    These are linearly independent over $\mathbb R$.

??? proof "Proof"
    Conjugating $A\xi=\lambda\xi$ gives $A\overline\xi=\overline\lambda\,\overline\xi$. Since $A$ is real, the real and imaginary parts of any complex solution satisfy the real system. Eigenvectors for the distinct eigenvalues $\lambda$ and $\overline\lambda$ are independent over $\mathbb C$. The transformation from $e^{\lambda x}\xi,e^{\overline\lambda x}\overline\xi$ to $U,V$ is invertible over $\mathbb C$, so no nonzero real constant relation between $U$ and $V$ is possible.

!!! example "Example (Complex eigenvalues of a real matrix)"
    <a id="ex-real-complex-eigenvalues"></a>
    For

    $$
    A=\begin{pmatrix}5&-1\\1&5\end{pmatrix},\qquad
    \det(\lambda I_2-A)=(\lambda-5)^2+1,
    $$

    the eigenvalues are $5+i$ and $5-i$. An eigenvector for $5+i$ is $(1,-i)^T$. Taking real and imaginary parts yields the fundamental matrix

    $$
    \Phi(x)=e^{5x}\begin{pmatrix}\cos x&\sin x\\\sin x&-\cos x\end{pmatrix}.
    $$

    Its determinant is $-e^{10x}$, so its columns are independent everywhere. This example shows why real matrices may require complex eigenvectors during computation.

### Generalized Eigenspaces

Repeated eigenvalues need not cause a problem when there are enough eigenvectors. When an eigenvector basis is unavailable, polynomial factors in $x$ supply the additional solutions.

!!! lemma "Lemma (Exponential-polynomial solutions)"
    <a id="lem-exponential-polynomial"></a>
    Fix $\lambda\in\mathbb C$ and an integer $m\ge1$. The function

    $$
    Y(x)=e^{\lambda x}\left(\xi_0+x\xi_1+\cdots+
    \frac{x^{m-1}}{(m-1)!}\xi_{m-1}\right)
    $$

    solves $Y'=AY$ if and only if

    $$
    (A-\lambda I_n)\xi_k=\xi_{k+1}\quad(0\le k<m-1),
    \qquad (A-\lambda I_n)\xi_{m-1}=0.
    $$

    Equivalently, $\xi_k=(A-\lambda I_n)^k\xi_0$ and $(A-\lambda I_n)^m\xi_0=0$. Some or all of $\xi_1,\ldots,\xi_{m-1}$ may vanish.

??? proof "Proof"
    Put $p(x)=\sum_{k=0}^{m-1}x^k\xi_k/k!$. Differentiation gives

    $$
    Y'=e^{\lambda x}(\lambda p+p'),\qquad
    p'(x)=\sum_{k=0}^{m-2}\frac{x^k}{k!}\xi_{k+1}.
    $$

    After cancelling $e^{\lambda x}$ in $Y'=AY$, one obtains

    $$
    (A-\lambda I_n)\sum_{k=0}^{m-1}\frac{x^k}{k!}\xi_k
    =\sum_{k=0}^{m-2}\frac{x^k}{k!}\xi_{k+1}.
    $$

    Comparing coefficients gives the displayed recurrence, including the final zero condition from the highest power. Iteration gives the formulas in terms of $\xi_0$. Conversely, those formulas make every coefficient agree, so they suffice for a solution as well.

!!! lemma "Lemma (Generalized eigenspace decomposition)"
    <a id="lem-generalized-eigenspace-decomposition"></a>
    Let $\lambda_1,\ldots,\lambda_s$ be the distinct eigenvalues of $A\in M_n(\mathbb C)$, with algebraic multiplicities $n_1,\ldots,n_s$. Define

    $$
    V_j=\ker(A-\lambda_j I_n)^{n_j}.
    $$

    Each $V_j$ is invariant under $A$, has dimension $n_j$, and

    $$
    \mathbb C^n=V_1\oplus\cdots\oplus V_s.
    $$

??? proof "Proof"
    In a Jordan basis, the blocks with eigenvalue $\lambda_j$ have total size $n_j$. On these blocks, $(A-\lambda_j I_n)^{n_j}$ is zero. On every block for a different eigenvalue $\lambda_\ell$, the matrix $A-\lambda_j I_n$ is upper triangular with nonzero diagonal $\lambda_\ell-\lambda_j$, hence invertible. Thus $V_j$ consists exactly of the coordinates in the blocks for $\lambda_j$. These coordinate spaces are invariant, have the stated dimensions, and form a direct sum. Transporting them back by the change of basis proves the result.

!!! theorem "Theorem (A fundamental matrix from generalized eigenspaces)"
    <a id="thm-generalized-eigenspace-solutions"></a>
    For each $j$, choose any basis $\xi_{1,0}^{(j)},\ldots,\xi_{n_j,0}^{(j)}$ of $V_j$, and set

    $$
    \xi_{r,k}^{(j)}=(A-\lambda_j I_n)^k\xi_{r,0}^{(j)},\qquad
    p_r^{(j)}(x)=\sum_{k=0}^{n_j-1}\frac{x^k}{k!}\xi_{r,k}^{(j)}.
    $$

    The $n$ columns $e^{\lambda_jx}p_r^{(j)}(x)$, for $1\le j\le s$ and $1\le r\le n_j$, form a fundamental matrix. Thus a basis of each kernel $V_j$ suffices; its chosen vectors need not already form Jordan chains.

??? proof "Proof"
    Since $(A-\lambda_j I_n)^{n_j}\xi_{r,0}^{(j)}=0$, the [exponential-polynomial lemma](#lem-exponential-polynomial) makes each column a solution. At zero, these columns are precisely the chosen bases of the $V_j$. Their union is a basis of $\mathbb C^n$ by the direct-sum decomposition, so the column matrix is invertible at zero and hence everywhere.

!!! remark "Remark (Returning to real solutions)"
    For real $A$, nonreal generalized eigenspaces occur in conjugate pairs. Choose conjugate bases in each pair and replace each conjugate pair of exponential-polynomial solutions by its real and imaginary parts. As with an eigenvector pair, this is an invertible constant change of columns and gives a real fundamental matrix, together with real bases for the real eigenvalues.

!!! example "Example (A repeated eigenvalue with a two-dimensional eigenspace)"
    <a id="ex-generalized-eigenspace-computation"></a>
    Consider

    $$
    A=\begin{pmatrix}
    1&2/3&-2/3\\
    0&2/3&1/3\\
    0&-1/3&4/3
    \end{pmatrix},\qquad
    N=A-I_3=\begin{pmatrix}
    0&2/3&-2/3\\
    0&-1/3&1/3\\
    0&-1/3&1/3
    \end{pmatrix}.
    $$

    The characteristic polynomial is $\det(\lambda I_3-A)=(\lambda-1)^3$, and $N^2=0$. Hence $\lambda_1=1$ has algebraic multiplicity three and $V_1=\ker N^3=\mathbb R^3$. Since $N$ has rank one, the ordinary eigenspace $\ker N$ has dimension two.

    Choose the standard basis as the three initial vectors $\xi_{1,0}=e_1$, $\xi_{2,0}=e_2$, $\xi_{3,0}=e_3$. Their successive images are

    $$
    \begin{aligned}
    \xi_{1,1}&=Ne_1=(0,0,0)^T,&\xi_{1,2}&=N^2e_1=0,\\
    \xi_{2,1}&=Ne_2=(2/3,-1/3,-1/3)^T,&\xi_{2,2}&=N^2e_2=0,\\
    \xi_{3,1}&=Ne_3=(-2/3,1/3,1/3)^T,&\xi_{3,2}&=N^2e_3=0.
    \end{aligned}
    $$

    The three independent solutions constructed from these vectors are

    $$
    \begin{aligned}
    Y_1(x)&=e^x e_1,\\
    Y_2(x)&=e^x\left(e_2+x(2/3,-1/3,-1/3)^T\right),\\
    Y_3(x)&=e^x\left(e_3+x(-2/3,1/3,1/3)^T\right).
    \end{aligned}
    $$

    Thus

    $$
    \Phi(x)=e^x(I_3+xN)
    =e^x\begin{pmatrix}
    1&2x/3&-2x/3\\
    0&1-x/3&x/3\\
    0&-x/3&1+x/3
    \end{pmatrix},\qquad Y(x)=\Phi(x)c.
    $$

    Here $\Phi(0)=I_3$ and $\det\Phi(x)=e^{3x}$. All quadratic coefficients vanish even though the algebraic multiplicity is three; the largest necessary polynomial degree is determined by the nilpotent part, which has square zero in this example.
