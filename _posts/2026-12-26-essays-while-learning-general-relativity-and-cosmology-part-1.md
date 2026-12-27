---
title: "Essays while learning : General Relativity and Cosmology part 1"
date: 2026-12-26
category: >-
  Essays while learning, Newtonian Gravity, Gravity, Gravitation, General
  Relativity
summary: >-
  I am currently revisiting and studying for an exam, and so I find it a good
  idea to log my ideas and thoughts as I study, so that I can access them later
  and, most importantly, stay conscious, awake, and deliberate in my learning.
  An essay is not something the Indian education system focuses on, but I think
  it is one of the more important ways in which one can organise their thinking
  and learn. In this article, special relativity is taken to be granted in the
  knowledge of the reader. 
layout: post
---
I very recently realised and noticed that even the formalism in Newtonian mechanics contains a rich mathematical structure, apart from the pragmatic approach one takes to learn it in their schooling. The structures and language of modern differential geometry in Newtonian classical mechanics are definitely interesting and probably essential for a theoretical physicist. But I have personally never had this experience before. This post, however, is not about Newtonian Mechanics but my loggings from a Gravitation: General Relativity and Cosmology perspective. 

I am currently revisiting and studying for an exam, and so I find it a good idea to log my ideas and thoughts as I study, so that I can access them later and, most importantly, stay conscious, awake, and deliberate in my learning. An essay is not something the Indian education system focuses on, but I think it is one of the more important ways in which one can organise their thinking and learn. In this article, special relativity is taken to be granted in the knowledge of the reader. 

# Prehistory

Newtonian Gravity was based on the understanding of attraction between 2 bodies purely due to a property called mass. This attraction was quantified as-

$$
F = \frac{G m_1 m_2}{r^2}
$$

We also understood from Newton's Laws of Motion about position, velocity, and acceleration as a quantification of a body's state based on where it is, how fast it is moving, and how fast it changes the speed at which it is moving. 
With this, we could frame Newtonian Gravity as - 

$$
m \vec{a} = \vec{F}_{\mathrm{grav}}
$$

where

$$
\vec{F}_{\mathrm{grav}} = m \nabla \Phi
$$

$\Phi$ here is defined as the gravitational potential. Potentials are the concepts from fields that assign a scalar to each and every point in space(-time when we talk relativistically, but that notion has not been introduced yet).

Now, $\Phi$ is such that

$$
\Delta \phi = 4 \pi G \rho_m
$$

where $G$ is Newton's constant and $\rho_m$ is the mass density (mass/volume, to be clear).

A person familiar with special relativity would easily be able to tell that this formalism of gravity that Newton produced is absolutely not compatible with the theory of special relativity that was developed by Einstein (and arguably also Mileva Marić). A clear problem that can be seen is that the usual 4-vector formalism of Einstein's Relativity treats the space as well as the time dimensions on equal footing, which Newton's formalism does not. So the obvious candidates of trouble come to light for us as $\vec{a}, \vec{F}, \nabla, \Delta$, as these are clearly 3-dimensional quantities that only talk about the space dimensions. Another troubling quantity that is not so obvious is the mass density $\rho_m$. Since mass density is defined as $\frac{\mathrm{mass}}{\mathrm{volume}}$, and volume is a 3-dimensional quantity alone, it qualifies as a candidate in our list of troublesome quantities.

Now, we understand that in order to have a relativistic theory of gravity, we need at least 4-dimensional quantities. We might imagine the theory to look similar to the theory of electrostatics with $q \to m$, but in fact this is not how it works. Instead of a mass 4-current (corresponding to the charge 4-current), General Relativity in face interprets it very differently -

&lt;diagram here&gt;  
So in General Relativity we replace the mass density with the Energy-Momentum Tensor -  
$4\pi G \rho_m -> 4\pi G T_{\mu \nu}$

Now in this change, we come to the question of then what does $\Delta \Phi -> ?$  in this 4-dimensional formalism?

## Recollecting some Special Relativity

Instead of 3-dimensional co-ordinates of$\vec{x} = [x_1, x_2, x_3]$, we use 4-dimensional co-ordinates to describe trajectories, waves, etc. on $4-D$ spacetime. Trajectories can be described as parametric curves-
$$\sigma -> (t(\sigma), \vec{x}(\sigma))$$

The main postulate of special relativity states that 

> The laws of physics are identical and simplest in all inertial frames.

along with the other postulate 

> Light propagates at a constant speed of $c \\simeq 3 x 10^{8) m/s^2$ in vacuum, which is considered the upper speed limit of information transfer (as light is the medium of this transfer) as well.

The co-ordinates $x^\mu$ in frame R and $x'^\mu$ in frame $R'$ are related by
 
$$
x'^\mu = \Lambda^\mu_\nu x^\nu
$$

where $\Lambda^\mu_\nu$ is the matrix of the Lorentz transformation, and $x'^\mu = \Lambda^\mu_\nu x^\nu$ implies the **Einstein Summation Convention** ($\Sigma_\nu \Lambda^\mu_\nu x^\nu$).  
  
Lorentz transformations are defined by the fact that they leave the Minkowski metric invariant.
    
$$
\eta_{\mu \nu} = \Lambda^\rho_\mu \Lambda^\sigma_\nu \eta_{\rho \sigma}  
$$  

where $$A = \begin{bmatrix}  -1 & 0 & 0 & 0 \\   0 & 1 & 0 & 0 \\  0 & 0 & 1 & 0 \\  0 & 0 & 0 & 1  \end{bmatrix}$$

The Laws of physics are identical in all inertial frames; in order to build such laws, it is convenient to use tensors, i.e., groups of objects that transform linearly under Lorentz transformations.

# Equivalence Principle and Gravity as straight motion through curved Spacetime

The key insight to General Relativity from Special Relativity is the equivalence principle.

> Equivalence Principle is the fact that free-falling observers do not experience any signs of gravity(in their immediate surrounding).

This can be explained by the fact that the inertial mass and gravitational masses are equal. 

$$ 
m \vec{a} = -m\vec{\nabla} \phi
$$

We can see this with an actual situation - 

Consider a uniform gravitational field $\vec{g}$ and a free-falling observer $O'$ of origin position $O$ in Newtonian Dynamics.

<Diagram here>

Let $O'$ observe another moving body $P$.

In the inertial frame,

$$
m_\theta \frac{d^2}{dt^2}\vec{OO'} = m_\theta \vec{g}
$$
$$
m_P \frac{d^2}{dt^2}\vec{OP} = m_P \vec{g} + \vec{F}_{other on P}
$$ 
where $\vec{F}_{other on P}$ means the sum of all the other forces other than the gravitational force $m_P \vec{G}$ on $P$
From the perspective of $O'$, $P$ respects the following equation-

$$
m_P \frac{d^2}{dt^2}\vec{O'P} = m_P\(\frac{d^2}{dt^2}\vec{OP} - \frac{d^2}{dt^2}\vec{OO'}\)
$$
$$
= \vec{F}_{other on P} 
$$

##Signs of gravity can be reconstructed using tidal stretching
You may imagine two apples dropped from a great height above the Earth separated by a certain distance. What do you think might happen as they fall to the ground?
This is called tidal stretching. This happens due to how gravity operates over larger distances. The two apples pulling together or moving towards each other could be explained by an attractive force, or they could be explained by the fact that they are falling in a straight line respectively, but the geometry of the surface(surface would be an abuse of language here) that they fall on is not rectilinear in nature but curved somehow. 

This can inform us of a few things. However, at the moment we will note down the technical version of the equivalence principle that we can see from this and is useful for us - 

> A free-falling observer can use adapted co-ordinates in which the dynamics of point-like bodies that cross their trajectory locally satisfy the laws of special relativity as if there is no gravity.

A most convenient parameter that can be used to label the trajectory of a massive particle using its proper time is defined by - 

$$
c^2d\tau^2 = - \eta_\mu \nu dx^\mu dx^\nu
$$

Similarly, Velocities and Accelerations have their own relativistic analogs:
The 4-velocity $u^\mu = \frac{dx^\mu}{d\tau}$ and the 4-acceleration $a^\mu  = \frac{d^2x^\mu}{d\tau^2}$. 
These are all tensors.
In Minkowski space, free particles satisfy the relation of $\vec{a} = 0$, implying 

$$
\frac{d^2x^\mu}{d\tau^2} = 0
$$

This equation follows from a variational principle of action as

$$
S = -m\int_{worldline} d\sigma \sqrt(-\eta_{\mu \nu} \frac{dx^\mu}{d\sigma} \frac{dx^\nu}{d\sigma}
$$

where $\sigma$ is any parameter along the worldline.

The Euler-Lagrange equations are in the general form - 

$$
S = \int d\sigma \mathcal{L} \(x(\sigma)\)
$$

where $\mathcal{L}$ is the Lagrangian of the system.

$$
\frac{\partial \mathcal{L}}{\partial x^\mu} = \frac{d}{d\tau} - \frac{\partial \mathcal{L}}{\partial \( \frac{dx^\mu}{d\sigma} \)
$$

For our $\mathcal{L}$ = -m\sqrt(-\eta_{\rho\sigma \frac{dx^\rho}{d\sigma} \frac{dx^\sigma}{d\sigma})$

.
.
.
.
.
.
.
.
.
.
