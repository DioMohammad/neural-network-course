"""Neural Networks CH0–CH8: executable NumPy examples.

Run: python course_labs.py
All inputs are synthetic educational examples. No network access required.
"""
import numpy as np


def neuron_forward():
    p = np.array([2., -1.])
    W = np.array([[1., 1.], [-1., 2.]])
    a = np.maximum(0, W @ p + [0., 3.])
    result = np.array([3., -2.]) @ a + .5
    assert np.isclose(result, 3.5)
    print("Forward pass:", result)


def hamming():
    P = np.array([[1., -1., -1.], [1., 1., -1.]])
    p = np.array([-1., -1., -1.])
    state = P @ p + 3
    W = np.array([[1., -.25], [-.25, 1.]])
    for _ in range(100):
        nxt = np.maximum(0, W @ state)
        if np.allclose(nxt, state):
            break
        state = nxt
    assert np.allclose(state, [3.21875, 0])
    print("Hamming:", state)


def hopfield():
    W = np.diag([1, 1.2, 1])
    b = np.array([.5, 0, -.5])
    state = np.array([-1., -.6, 0.])
    for _ in range(10):
        state = np.clip(W @ state + b, -1, 1)
    assert np.allclose(state, [1,-1,-1])
    print("Hopfield:", state)


def train_perceptron(P, t, epochs=100):
    w, b = np.zeros(P.shape[1]), 0.
    for epoch in range(epochs):
        mistakes = 0
        for p, target in zip(P, t):
            error = target - int(w @ p + b >= 0)
            w += error * p
            b += error
            mistakes += int(error != 0)
        if not mistakes:
            return w, b, True, epoch+1
    return w, b, False, epochs


def perceptron():
    P = np.array([[0,0],[0,1],[1,0],[1,1]])
    for name,t in [('AND', np.array([0,0,0,1])),('XOR', np.array([0,1,1,0]))]:
        w,b,done,k = train_perceptron(P,t)
        assert done == (name=='AND')
        if done:
            assert np.array_equal((P@w+b>=0).astype(int),t)
        print(name, w,b,"converged:",done,"epochs:",k)


def algebra():
    A = np.array([[3.,1.],[1.,3.]])
    lam,Q = np.linalg.eigh(A)
    assert np.allclose(lam,[2,4])
    assert np.allclose(A,Q@np.diag(lam)@Q.T)
    print("Eigenvalues:",lam)


def hebb():
    P = np.array([[1.,.6],[0.,.8]])
    T = np.array([[1.,-1.]])
    Wh = T @ P.T
    Wp = T @ np.linalg.pinv(P)
    assert np.allclose(Wh@P, [[.4,-.4]])
    assert np.allclose(Wp@P,T)
    print("Hebb:",Wh@P,"pseudoinverse:",Wp@P)


def optimization():
    A,d = np.diag([2.,4.]),np.array([-2.,-4.])
    x = np.zeros(2)
    for _ in range(100):
        x -= .1*(A@x+d)
    newton = -np.linalg.solve(A,d)
    assert np.allclose(x,newton,atol=1e-8)
    x = np.zeros(2)
    g = A@x+d
    p = -g
    for _ in range(2):
        alpha = -(g@p)/(p@A@p)
        x += alpha*p
        gg = A@x+d
        if np.linalg.norm(gg)<1e-12:
            break
        p = -gg+(gg@gg)/(g@g)*p
        g = gg
    assert np.allclose(x,newton)
    print("Quadratic minimizer:",newton,"CG:",x)


def adaline():
    P,T = np.array([1.,3.]),np.array([4.,8.])
    Z = np.column_stack((P,np.ones_like(P)))
    R,h = Z.T@Z/len(T),Z.T@T/len(T)
    xstar = np.linalg.solve(R,h)
    x = np.zeros(2)
    for _ in range(300):
        for z,t in zip(Z,T):
            x += .1*(t-x@z)*z
    mse = np.mean((T-Z@x)**2)
    assert np.allclose(xstar,[2,2])
    assert mse<1e-6
    print("ADALINE (direct, LMS):",xstar,x,"MSE:",mse)


def noise_cancellation():
    rng = np.random.default_rng(42)
    k = np.arange(6000)
    s = rng.uniform(-.2,.2,len(k))
    v = 1.2*np.sin(2*np.pi*k/3)
    m = .12*np.cos(2*np.pi*k/3)
    primary = s+m
    w = np.zeros(2)
    recovered = np.zeros(len(k))
    previous=0.
    for j in range(len(k)):
        z=np.array([v[j],previous])
        recovered[j]=primary[j]-w@z
        w += .01*2*recovered[j]*z
        previous=v[j]
    original_power=np.mean(m[-1000:]**2)
    residual_power=np.mean((recovered[-1000:]-s[-1000:])**2)
    assert residual_power<original_power
    print("Cancellation: residual noise power",residual_power,"vs. original",original_power)


if __name__ == "__main__":
    for lab in (neuron_forward,hamming,hopfield,perceptron,algebra,hebb,optimization,adaline,noise_cancellation):
        lab()
    print("All executable examples passed.")
