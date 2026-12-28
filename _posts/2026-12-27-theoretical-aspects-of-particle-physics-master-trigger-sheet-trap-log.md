---
title: Theoretical Aspects of Particle Physics — Master Trigger Sheet & Trap Log
date: 2026-12-27
category: Particle Physics, Group Theory
summary: >-
  A structured exam trigger sheet, convention index, and trap log for M2
  theoretical particle physics, covering matrix groups, Lie algebras, and SU(2)
  derivations.
layout: post
---
# Theoretical Aspects of Particle Physics — Master Trigger Sheet & Trap Log
**Course:** M2 PSA, Université de Strasbourg (French M2 style)  
**Allowed material:** Official printed Formula Sheet (Sheets 1–10), unannotated.

---

## 0. Exam Ritual & Anti-Freeze Protocol

### 0.1 Decode the verb first
| Wording | First move / structure |
|---|---|
| *Show / Prove that…* | Start from LHS definition, reach RHS using stated axioms/conventions |
| *Verify axioms / subgroup?* | Explicitly check Identity, Closure, Inverse (associativity inherited) |
| *Prove isomorphism \(\phi:G\to H\)* | (1) Well-definedness, (2) Homomorphism, (3) Injectivity, (4) Surjectivity |
| *Lie algebra / infinitesimal* | Expand \(U(t)=I+tX+O(t^2)\), impose defining group condition at \(O(t)\) |
| *Deduce…* | Reuse previous sub-question result verbatim |
| *Dimension / number of parameters* | Count real parameters, subtract independent real constraints |
| *Order of group* | If finite: cardinality. If Lie group: infinite; also state dimension |

### 0.2 French/translation traps
- **“Application” / “Transform”** = map / function / linear operator.
- **“Order”** in Lie context = cardinality (always infinite for Lie groups); *dimension* = number of parameters.
- **“Strictly positive determinant”** for unitary \(U\): complex numbers are unordered, so it means real \(>0\) \(\implies \det U=1\).
- **“Sub-group”** = subgroup.
- **“Null determinant”** = zero determinant.

### 0.3 Convention check before final answer
- Metric mostly-minus \(\eta=\mathrm{diag}(1,-1,-1,-1)\).
- Heaviside–Lorentz natural units \(\hbar=c=\varepsilon_0=\mu_0=1\).
- Hermitian generators \(T_a\), \(g=\exp(i\sum\theta^a T_a)\), \([T_a,T_b]=i f_{ab}^c T_c\).
- Covariant derivative \(D_\mu=\partial_\mu-ieA_\mu\phi\) (check sign in Sheet 6).
- Inner product \(x\cdot y=x^\dagger y\): conjugate-linear in first slot.

### 0.4 If frozen (>2 min)
Write on answer paper: metric, definition of object, target equation, one conservation/trace identity. Start algebra; momentum beats staring.

---

## 1. Prof’s Global Conventions (Formula Sheets 1–4 seen)

### Sheet 1: Constants, units, SM parameters
- **Heaviside–Lorentz units:** \(\hbar=c=\varepsilon_0=\mu_0=1\).
  - \([m]=[p]=[E]\), \([L]=[T]=[E]^{-1}\), \([e]=[q]=[E]^0\), \([A^\mu]=[E]\), \([F^{\mu\nu}]=[E]^2\).
  - \(\hbar c\simeq 0.197327\text{ GeV fm}\).
  - \(1\text{ GeV}^{-1}\simeq 1.97327\times10^{-16}\text{ m}\), \(1\text{ GeV}^{-1}\simeq 6.58212\times10^{-25}\text{ s}\).
  - \(1\text{ GeV}^{-2}\simeq 0.389379\text{ mb}\).
  - \(\alpha_{\rm QED}=e^2/(4\pi)\simeq 1/137.036\) at low energy; \(\alpha_{\rm QED}(m_Z)\simeq 1/127.95\).
  - \(e(0)\simeq 0.3028\), \(e(m_Z)\simeq 0.3134\).
  - \(\alpha_s(m_Z)\simeq 0.118\), \(g(m_Z)\simeq 0.652\), \(g'(m_Z)\simeq 0.357\).
- **Electroweak & Higgs:**
  - \(e=g\sin\theta_W=g'\cos\theta_W\); \(\sin^2\theta_W(m_Z)\simeq 0.2312\), \(\theta_W(m_Z)\simeq 0.502\text{ rad}\).
  - \(v\simeq 246.22\text{ GeV}\), \(m_H=\sqrt2\mu=\sqrt{2\lambda}\,v\), \(\lambda\simeq 0.129\), \(\mu\simeq 88.5\text{ GeV}\).
- **Masses:** \(m_e=5.10999\times10^{-4}\text{ GeV}\), \(m_\mu=0.105658\), \(m_\tau=1.7769\), \(m_W\simeq80.4\), \(m_Z\simeq91.19\), \(m_H\simeq125.2\text{ GeV}\).
- **Traps:** Missing \(\hbar c\) in conversions; confusing \(e\) with \(\alpha\); using Gaussian \(e^2\) without \(4\pi\).

### Sheet 2: Minkowski space
- \(\eta_{\mu\nu}=\eta^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1)\), \(a\cdot b=a^0b^0-\vec a\cdot\vec b\), \(p^2=m^2\).
- Basis \(e_\mu\cdot e_\nu=\eta_{\mu\nu}\).
- Rotation: \(\Lambda_R=\mathrm{diag}(1,R)\), \(R(\vec n,\theta)=\cos\theta\,\mathbb 1+(1-\cos\theta)\vec n\vec n^T+\sin\theta[\vec n]_\times\).
- Boost of frame moving with \(\vec\beta\): off-diagonals \(-\gamma\vec\beta^T\), \(-\gamma\vec\beta\); spatial block \(\mathbb 1+\frac{\gamma-1}{\beta^2}\vec\beta\vec\beta^T\).
- Rapidity: \(\beta=\tanh\chi\), \(\gamma=\cosh\chi\), \(\gamma\beta=\sinh\chi\).
- **Traps:** Boost sign: to rest-frame use \(\vec\beta\to-\vec\beta\); transverse momentum invariant.

### Sheet 3: Dirac algebra
- \(\{\gamma^\mu,\gamma^\nu\}=2\eta^{\mu\nu}\mathbb 1_4\), \(\{\gamma^\mu,\gamma^5\}=0\).
- \(\gamma^5=i\gamma^0\gamma^1\gamma^2\gamma^3=-i\gamma_0\gamma_1\gamma_2\gamma_3\).
- \((\gamma^0)^2=1\), \((\gamma^i)^2=-1\), \((\gamma^5)^2=1\); inverses: \(\gamma^0\), \(-\gamma^i\), \(\gamma^5\).
- \((\gamma^\mu)^\dagger=\gamma^0\gamma^\mu\gamma^0\) (spatial gammas anti-Hermitian).
- Dirac rep and Weyl rep given; prof’s Weyl \(\gamma^5=\mathrm{diag}(-\mathbb 1_2,\mathbb 1_2)\).
- **Traps:** Odd gamma traces vanish; \(\not a\not b=2a\cdot b-\not b\not a\); \(\not a^2=a^2\).

### Sheet 4: Group theory
- Real Lie group = group + finite-dim real smooth manifold, multiplication and inverse smooth.
- Real Lie algebra = real vector space + Lie bracket (bilinear, antisymmetric, Jacobi).

### Math Focus 1 (`01_matrix_set.pdf`): Parameter counts
| Group | Real parameters | Determinant property |
|---|---|---|
| \(GL(n,\mathbb C)\) | \(2n^2\) | \(\det\neq0\) |
| \(SL(n,\mathbb C)\) | \(2(n^2-1)\) | \(\det=1\) (2 real constraints) |
| \(U(n)\) | \(n^2\) | \(|\det U|=1\), \(\det U=e^{i\theta}\) |
| \(SU(n)\) | \(n^2-1\) | \(\det=1\) (1 real constraint) |
| \(O(n)\) | \(\frac{n(n-1)}{2}\) | \(\det=\pm1\) |
| \(SO(n)\) | \(\frac{n(n-1)}{2}\) | \(\det=+1\) (discrete selection) |
| \(O(p,q)\) | \(\frac{n(n-1)}{2}\) (\(n=p+q\)) | \(\det=\pm1\) |
| \(SO(p,q)\) | \(\frac{n(n-1)}{2}\) | \(\det=+1\) |

- **PROF ERRATA:** `01_matrix_set.pdf` lists \(\dim SO(n)=\frac{n(n-1)}{2}-1\) and same for \(SO(p,q)\). Correct is \(\frac{n(n-1)}{2}\): \(\det=\pm1\) is discrete, removing no continuous parameter.
- **Key contrast:** \(SU(n)\) loses 1 real dim vs \(U(n)\) because \(\det U=e^{i\theta}\) is continuous; \(SO(n)\) loses 0 vs \(O(n)\).

### Math Focus 2 (`02_abstract_group.pdf`) & `LieGroup.pdf`
- **Group axioms:** associativity, identity, inverse.
- **Uniqueness:** identity unique; inverse unique; \((gh)^{-1}=h^{-1}g^{-1}\).
- **Abelian:** \(gh=hg\ \forall g,h\).
- **Order \(|G|\):** finite cardinality if finite; infinite for infinite groups. Lie group order always infinite.
- **Dimension \(\dim G\):** # continuous real parameters = dim manifold = dim tangent space \(\mathfrak g=T_e(G)\) = # generators.
- **Subgroup:** \(H<G\) if nonempty, closed under product and inverse. Practical test: \(e_G\in H\) and \(xy^{-1}\in H\ \forall x,y\in H\).
- **Trivial subgroups:** \(\{e\}\), \(G\). Proper = non-trivial.
- **Normal subgroup:** \(N\triangleleft G\iff gN=Ng\ \forall g\); abelian subgroup always normal.
- **Direct product \(G\times H\):** componentwise; \(|G\times H|=|G||H|\); abelian iff both.
- **Semidirect product \(G=N\rtimes H\):** \(G=NH\), \(N\cap H=\{e\}\), \(N\triangleleft G\). If both normal \(\Rightarrow\) direct product.
- **Lie algebra:** bilinear, \([x,x]=0\), Jacobi \(\Rightarrow\) antisymmetric \([x,y]=-[y,x]\); matrix case: commutator.
- **Generators:** \(u=\sum c_aT_a\) unique; for real Lie algebra \(c_a\in\mathbb R\).
- **Math convention:** \([T_a,T_b]=f_{ab}^cT_c\). **Physicist:** \([T_a,T_b]=if_{ab}^cT_c\), \(g=\exp(i\sum\theta^aT_a)\).
- **Structure constants:** antisymmetric \(f_{ab}^c=-f_{ba}^c\); Jacobi relation \(f_{ad}^ef_{bc}^d+f_{bd}^ef_{ca}^d+f_{cd}^ef_{ab}^d=0\).
- **PROF ERRATA:** `LieGroup.pdf` printed antisymmetry as \(f_{ab}^c=-f_{bc}^c\); correct is \(f_{ab}^c=-f_{ba}^c\). Also writes \(c_i\in\mathbb C\) in generator decomposition; for real Lie algebra use \(\mathbb R\).
- **Exponential map:** \(G\) compact connected \(\implies \forall g\in G,\exists X\in\mathfrak g:g=\exp X\). Matrix groups: matrix exponential \(\exp M=\sum M^n/n!\).
- **BCH:** if \([A,B]=0\), \(e^Ae^B=e^{A+B}\); otherwise commutator terms appear.

---

## 2. Chapter 2 — Group Structure of Gauge Symmetries

### 2.1–2.4 Setup
- SM gauge group before SSB: \(SU(3)_C\times SU(2)_L\times U(1)_Y\); after SSB: \(SU(3)_C\times U(1)_{\rm em}\).
- Matrix groups definitions (from Math Focus 1):
  - \(U(n)=\{U\in GL(n,\mathbb C):U^\dagger U=I\}\), \(SU(n)=\{U\in U(n):\det U=1\}\).
  - \(O(n)=\{O\in GL(n,\mathbb R):O^TO=I\}\), \(SO(n)=\{O\in O(n):\det O=1\}\).
  - \(O(p,q)=\{O:O^T\mathbb 1_{p,q}O=\mathbb 1_{p,q}\}\).

### Exercise 2.1 — Linear isometries of \(\mathbb C^n\)
- **Trigger:** Linear map \(T:\mathbb C^n\to\mathbb C^n\) preserving Hermitian inner product.
- **Move:** \(T(x)=Ux\); impose \((Ux)^\dagger(Uy)=x^\dagger y\ \forall x,y\). Test on \(e_i,e_j\) \(\implies U^\dagger U=I\).
- **Traps:** \((Ux)^\dagger=x^\dagger U^\dagger\) (order!), complex dagger not transpose, finite dimension ensures \(U^{-1}=U^\dagger\).

### Exercise 2.2 — Study of \(U(n)\), \(SU(n)\)
- **Group axioms:**
  - Closure: \((UV)^\dagger(UV)=V^\dagger U^\dagger UV=I\); \(\det(UV)=\det U\det V=1\).
  - Associativity inherited.
  - Identity: \(I^\dagger I=I\), \(\det I=1\).
  - Inverse: \(U^{-1}=U^\dagger\); \(\det(U^{-1})=1/\det U=1\).
- **Abelian?** Only \(n=1\): \(U(1)\) abelian; \(SU(1)=\{1\}\) trivial. For \(n\ge2\), non-abelian (counterexample with noncommuting matrices).
- **Order?** \(|U(n)|=|SU(n)|=\infty\). **Dimension:** \(\dim U(n)=n^2\), \(\dim SU(n)=n^2-1\).
- **Traps:** Don’t say \(SU(2)\) abelian; answer both order (infinite) and dimension if ambiguous.

### Exercise 2.3 — \(U(1)\cong SO(2)\)
1. \(U(1)=\{[e^{i\theta}],\theta\in[0,2\pi]\}\).
2. \(SO(2)=\left\{\begin{pmatrix}\cos\alpha&\sin\alpha\\-\sin\alpha&\cos\alpha\end{pmatrix},\alpha\in[0,2\pi]\right\}\) — **prof’s sign convention** (top-right \(+\sin\), bottom-left \(-\sin\)).
3. \(\phi(M(\theta))=R(\theta)\).
   - Well-defined: \(\theta\to\theta+2\pi k\) gives same \(R\).
   - Homomorphism: \(\phi(M(\theta)M(\varphi))=\phi(M(\theta+\varphi))=R(\theta+\varphi)=R(\theta)R(\varphi)\).
   - Injectivity: \(R(\theta)=R(\varphi)\Rightarrow\cos,\sin\) equal \(\Rightarrow\theta\equiv\varphi\pmod{2\pi}\).
   - Surjectivity: every \(R(\alpha)\) is image of \(M(\alpha)\).
- **Traps:** Prof’s rotation matrix sign differs from usual; period is \(2\pi\) not \(\pi\); \(U(1)\cong\mathbb R/2\pi\mathbb Z\), not \(\mathbb R\).

### Exercise 2.4 — Subgroups of \(U(n)\)?
- \(U\in U(n)\Rightarrow|\det U|=1\Rightarrow\det U=e^{i\theta}\).
- (1) \(\det U>0\) (real positive) \(\Rightarrow\det U=1\Rightarrow SU(n)\). **Yes, subgroup.**
- (2) \(\det U=-1\). **No:** \(I\notin H\); also \((-1)(-1)=1\notin H\).
- (3) \(\det U=0\). **No:** empty set since unitary matrices invertible.
- (4) \(\det U=\kappa>0\). Only \(\kappa=1\) gives subgroup \(SU(n)\); otherwise empty. **Subgroup iff \(\kappa=1\).**
- **Traps:** Complex numbers unordered; empty set never subgroup; \(H_\kappa\) closure needs \(\kappa^2=\kappa\).

### Exercise 2.5 — Dimensions of matrix groups
- General \(n\times n\) complex matrix: \(2n^2\) real parameters.
- \(GL(n,\mathbb C)\): \(2n^2\).
- \(SL(n,\mathbb C)\): \(\det M=1\) is one complex equation = 2 real constraints \(\implies 2(n^2-1)\).
- \(U(n)\): \(U^\dagger U=I\); \(H=U^\dagger U\) Hermitian has \(n^2\) real entries, so \(n^2\) real constraints \(\implies 2n^2-n^2=n^2\).
- \(SU(n)\): \(|\det U|=1\) already from unitarity; \(\det U=1\) fixes one real phase \(\implies n^2-1\).
- **Traps:** Do not use the \(SO(n)\) \(-1\) typo; distinguish discrete vs continuous determinant constraints.

### Section 2.4 — Lie groups & Lie algebras
- \(\mathfrak g=T_e(G)\), \(\dim G=\dim\mathfrak g=\) # generators.
- Matrix Lie group: bracket = commutator; exponential = matrix exponential.
- Compact connected \(G\): every element is \(\exp(X)\).
- BCH: noncommuting exponentials generate commutator terms.
- Physicist convention: \(g(\theta)=\exp(i\sum_{a=1}^d\theta^aT_a)\), \([T_a,T_b]=if_{ab}^cT_c\).

### Exercise 2.6 — Lie algebra \(\mathfrak u(1)\)
1. \(U(t)=1+tX+O(t^2)\), \(U^\dagger U=1\Rightarrow X^\dagger=-X\). For \(1\times1\), \(X=i\lambda\), \(\lambda\in\mathbb R\). Hermitian generator \(H=-iX=\lambda\in\mathbb R\). Prof: \(\mathfrak u(1)\cong\mathbb R\), Hermitian \(1\times1\) matrices.
2. Math books use tangent space \(X=i\mathbb R\). Relation \(X=iH\). Not needed later.
3. Any \(c\in\mathbb R\setminus\{0\}\) spans 1D real algebra; choose \(T=1\).
4. \(U=\exp(i\alpha)\), \(\alpha\in\mathbb R\). Consistency: multiplication \(\leftrightarrow\) addition; \(e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}\); identity \(\alpha=0\); inverse \(\alpha\to-\alpha\); infinitesimal \(e^{i\alpha}=1+i\alpha+O(\alpha^2)\).
- **Traps:** \(U(1)\cong\mathbb R/2\pi\mathbb Z\) globally; do not call \(i\mathbb R\) Hermitian; do not drop \(i\) in exponential.

### Exercise 2.7 — Lie algebra \(\mathfrak{su}(2)\)
1. \(U(t)=I+tX+O(t^2)\in SU(2)\):
   - Unitarity \(\Rightarrow X^\dagger=-X\) (anti-Hermitian).
   - \(\det U=1\Rightarrow\det(I+tX)=1+t\,\mathrm{Tr}X+O(t^2)=1\Rightarrow\mathrm{Tr}X=0\).
2. General \(2\times2\) anti-Hermitian traceless:
   \[
   M=\begin{pmatrix}ia&b-ic\\b+ic&-ia\end{pmatrix},\ a,b,c\in\mathbb R.
   \]
3. Basis: \(i\sigma_1,i\sigma_2,i\sigma_3\) span this space (match entries).
4. \(\mathrm{Tr}(\sigma_i\sigma_j)=2\delta_{ij}\), \(\mathrm{Tr}(T_iT_j)=\frac12\delta_{ij}\) with \(T_i=\sigma_i/2\).
5. \([T_i,T_j]=i\epsilon_{ij}^kT_k\Rightarrow f_{ij}^k=\epsilon_{ij}^k\). **Normalization dependence:** \(T'_i=cT_i\Rightarrow f'^k_{ij}=c f^k_{ij}\); yes, they depend.
6. \(U=\exp(i\vec\theta\cdot\vec T)=\exp(i\sum\theta_jT_j)\).
- **Traps:** \(\det U=1\Rightarrow\mathrm{Tr}X=0\) (first order); factor 2 disappears from \(\sigma\) to \(T\); real Lie algebra scalars \(\mathbb R\).

### Exercise 2.8 — Pauli matrix properties
- \(\sigma_1=\begin{pmatrix}0&1 \\ 1&0\end{pmatrix}\), \(\sigma_2=\begin{pmatrix}0&-i \\ i&0\end{pmatrix}\), \(\sigma_3=\begin{pmatrix}1&0 \\ 0&-1\end{pmatrix}\).
- \(\sigma_i^2=I\), \(\sigma_i^\dagger=\sigma_i\), \(\mathrm{Tr}\sigma_i=0\), \(\det\sigma_i=-1\).
- \([\sigma_i,\sigma_j]=2i\epsilon_{ij}^k\sigma_k\); \(\{\sigma_i,\sigma_j\}=2\delta_{ij}I\).
- **Traps:** Sign in \(\det\sigma_2\); factor 2 in commutator; don’t confuse \(\sigma_i\) with \(4\times4\) gamma matrices.

### Exercise 2.9 — Elements of \(SU(2)\)
- \(U=\exp(i\vec\theta\cdot\vec T)=\exp(i\frac{\vec\theta\cdot\vec\sigma}{2})=\cos\frac{|\vec\theta|}{2}I+i\sin\frac{|\vec\theta|}{2}\frac{\vec\theta\cdot\vec\sigma}{|\vec\theta|}\).
1. Special cases \(\theta_2=\theta_3=0\), etc.:
   \[
   \exp(i\theta_jT_j)=\cos\frac{\theta_j}{2}I+i\sin\frac{\theta_j}{2}\sigma_j.
   \]
   Check \(U^\dagger U=I\), \(\det U=1\).
   For \(j=2\): \(\begin{pmatrix}\cos(\theta_2/2)&\sin(\theta_2/2)\\-\sin(\theta_2/2)&\cos(\theta_2/2)\end{pmatrix}\), matching prof’s \(SO(2)\) sign.
2. Non-factorization: BCH; noncommutativity \([T_1,T_2]=iT_3\neq0\). Explicit counterexample with generic \(\theta_j\) (e.g., \(\pi/2\)) showing matrices differ.
3. Euler 323:
   \[
   U=e^{i\alpha T_3}e^{i\beta T_2}e^{i\gamma T_3}
   =\begin{pmatrix}
   e^{i(\alpha+\gamma)/2}\cos\frac\beta2 & e^{i(\alpha-\gamma)/2}\sin\frac\beta2\\
   -e^{-i(\alpha-\gamma)/2}\sin\frac\beta2 & e^{-i(\alpha+\gamma)/2}\cos\frac\beta2
   \end{pmatrix}.
   \]
   Compare with general \(U=\cos\frac\theta2 I+i\sin\frac\theta2(\hat\theta\cdot\vec\sigma)\) to extract \(\alpha,\beta,\gamma\) in terms of \(\theta_j\).
- **Traps:** Half-angles; Euler non-unique at \(\sin(\beta/2)=0\) (only \(\alpha\pm\gamma\) determined); \(SU(2)\) periodic in \(\theta\) with \(4\pi\) vs \(SO(3)\) \(2\pi\).

### Chapter 2 Traps Summary
- \(SO(2)\) sign: top-right \(+\sin\), bottom-left \(-\sin\).
- \(\mathfrak u(1)\): Hermitian \(\mathbb R\) (phys) vs \(i\mathbb R\) (math).
- Unitary \(\det>0\) means \(\det=1\).
- Order infinite; dimension finite.
- \(SU(n)\) loses 1 real dim vs \(U(n)\); \(SO(n)\) loses 0 vs \(O(n)\).
- Structure constants scale with generator normalization.
- \(SU(2)\) half-angles and \(4\pi\) periodicity.

---

- **Second-order trap in Lie algebra derivation:**
  Do NOT set $\(X^\dagger X=0\)$ at $\(O(t^2)\)$.
  - General curve $\(U=I+tX+\frac{t^2}{2}Z+\dots\)$:
    $\(O(t): X^\dagger=-X\)$; $\(O(t^2): Z^\dagger+Z+2X^\dagger X=0\)$.
  - Exponential curve \(U=e^{tX}\): BCH gives
    $\(e^{tX^\dagger}e^{tX}=\exp(t(X^\dagger+X)+\frac{t^2}{2}[X^\dagger,X]+\dots)\)$;
    the commutator vanishes automatically since $\(X^\dagger=-X\Rightarrow[X^\dagger,X]=0\)$.
  - Combining $\(e^{tX^\dagger}e^{tX}=e^{t(X^\dagger+X)}\)$ naively implicitly assumes $\([X^\dagger,X]=0\)$; true here but not an input.
  - $\(X^\dagger X=-X^2\)$ is Hermitian once $\(X^\dagger=-X\)$.
  - For $\(SU(2)\)$, $\(O(t^2)\)$ determinant gives $\(\mathrm{Tr}Z=\mathrm{Tr}(X^2)\)$, automatic for $\(Z=X^2\)$.


## 3. Pending Sections to Append

- [ ] **Formula Sheet 5:** Groups in particle physics (SM gauge reps, Casimirs, Gell-Mann matrices, \(SU(3)_C\times SU(2)_L\times U(1)_Y\)).
- [ ] **Formula Sheet 6:** Classical field theory (Euler–Lagrange, Noether, SSB, Higgs mechanism, \(D_\mu\) sign).
- [ ] **Formula Sheet 7:** Canonical quantization (mode expansions, commutation/anticommutation, propagators).
- [ ] **Formula Sheet 8:** Cross-sections & decay widths (phase space, \(|\overline{\mathcal M}|^2\), trace theorems, \(\Gamma\), \(\sigma\)).
- [ ] **Formula Sheet 9:** Levi-Civita symbols (\(\epsilon\) signs, contractions).
- [ ] **Formula Sheet 10:** Fourier transforms in Minkowski space (\((2\pi)^4\) conventions, \(i\epsilon\)).
- [ ] **Remaining Chapter PDFs and exercise logs** as we solve them.