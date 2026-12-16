"""Reproduce the course's original figures. Requires matplotlib and NumPy."""
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Circle
OUT=Path(__file__).resolve().parents[1]/'assets/figures'
OUT.mkdir(exist_ok=True,parents=True)
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10,'axes.spines.top':False,'axes.spines.right':False,'axes.labelcolor':'#324b5a','axes.edgecolor':'#a0b1bd','xtick.color':'#58717c','ytick.color':'#58717c','axes.titleweight':'bold','axes.titlecolor':'#183747','grid.color':'#dce7e9','grid.alpha':.85,'figure.facecolor':'white','savefig.facecolor':'white'})
teal='#087f78'; orange='#d18c47'; blue='#345e90'; gray='#8da6b1'
def save(fig,name):
    fig.savefig(OUT/(name+'.png'),dpi=160,bbox_inches='tight',pad_inches=.16)
    plt.close(fig)
# Activation curves, including exact threshold dots
x=np.linspace(-3,3,601)
functions=[('hardlim',lambda p:(p>=0)*1),('hardlims',lambda p:np.where(p>=0,1,-1)),('purelin',lambda p:p),('poslin',lambda p:np.maximum(p,0)),('satlin',lambda p:np.clip(p,0,1)),('satlins',lambda p:np.clip(p,-1,1)),('logsig',lambda p:1/(1+np.exp(-p))),('tansig',np.tanh)]
fig,axs=plt.subplots(2,4,figsize=(11.6,5.1),constrained_layout=True)
for ax,(name,f) in zip(axs.flat,functions):
    if name.startswith('hardlim'):
        neg=-1 if name=='hardlims' else 0
        ax.plot([-3,0],[neg,neg],color=teal,lw=2.4);ax.plot([0,3],[1,1],color=teal,lw=2.4)
        ax.scatter([0],[neg],facecolor='white',edgecolor=teal,zorder=3);ax.scatter([0],[1],color=teal,zorder=3)
    else: ax.plot(x,f(x),color=teal,lw=2.4)
    ax.set_title(name);ax.set_xlabel('net input n');ax.set_ylabel('output a');ax.set_xlim(-3,3);ax.grid();ax.axvline(0,color=gray,lw=.6)
save(fig,'activations')
# Network geometry
fig,ax=plt.subplots(figsize=(8,3.8));ax.set_xlim(-.7,6.7);ax.set_ylim(-.45,3.6);ax.axis('off')
ys=[np.linspace(.65,2.95,3),np.linspace(.35,3.25,4),[1.05,2.55]];xs=[0,3,6]
for layer in range(2):
    for y in ys[layer]:
        for yy in ys[layer+1]:ax.plot([xs[layer],xs[layer+1]],[y,yy],color='#c1d5d9',lw=1,zorder=1)
for l,(xx,yv) in enumerate(zip(xs,ys)):
    for i,y in enumerate(yv):
        ax.add_patch(Circle((xx,y),.25,facecolor=['#e6f4f2','#cae9e2','#dce9f5'][l],edgecolor=[teal,teal,blue][l],lw=1.6,zorder=2)); ax.text(xx,y,['p','h','a'][l]+str(i+1),ha='center',va='center',color='#17374b',fontsize=10,zorder=3)
    ax.text(xx,-.2,['3 inputs','4 hidden units','2 output units'][l],ha='center',weight='bold',color='#183747')
for xx,txt in [(1.5,'W¹  (4 × 3)'),(4.5,'W²  (2 × 4)')]:ax.text(xx,3.45,txt,ha='center',color=blue,weight='bold')
ax.set_aspect('equal');save(fig,'network')
# decision boundary / XOR
fig,axs=plt.subplots(1,2,figsize=(9.5,4.2),constrained_layout=True)
ax=axs[0];a=np.array([[-2,-1],[-1.8,1],[-.7,-1.5]]);b=np.array([[.7,1.5],[1.6,-.6],[2,1.3]])
ax.axvspan(-3,0,color=orange,alpha=.12);ax.axvspan(0,3,color=teal,alpha=.12);ax.scatter(*a.T,s=70,color=orange,label='Class 0',marker='o',edgecolor='white');ax.scatter(*b.T,s=70,color=teal,label='Class 1',marker='D',edgecolor='white');ax.axvline(0,color=blue,lw=2,label='Boundary');ax.annotate('w points positive',(1.4,0),(0.15,.05),arrowprops={'arrowstyle':'->','color':blue},color=blue);ax.set(xlim=(-2.7,2.7),ylim=(-2.2,2.2),xlabel='p₁',ylabel='p₂',title='Linearly separable');ax.legend(loc='lower right',fontsize=8);ax.grid()
ax=axs[1];ax.scatter([0,1],[0,1],s=110,color=orange,marker='o',label='0',edgecolor='white');ax.scatter([0,1],[1,0],s=110,color=teal,marker='D',label='1',edgecolor='white');ax.plot([0,1],[0,1],color=orange,ls='--',alpha=.5);ax.plot([0,1],[1,0],color=teal,ls='--',alpha=.5);ax.set(xlim=(-.35,1.35),ylim=(-.35,1.35),xticks=[0,1],yticks=[0,1],xlabel='p₁',ylabel='p₂',title='XOR: convex hulls intersect');ax.grid();ax.legend();save(fig,'boundary')
fig,ax=plt.subplots(figsize=(8,3.1),constrained_layout=True);states=np.array([[4,2],[3.5,1],[3.25,.125],[3.21875,0],[3.21875,0]]);ax.plot(states[:,0],'-o',color=orange,lw=2.5,label='Orange prototype');ax.plot(states[:,1],'-D',color=teal,lw=2.5,label='Apple prototype');ax.set(xlabel='Iteration k',ylabel='Activity',xticks=range(5),ylim=(-.2,4.5));ax.legend();ax.grid();save(fig,'hamming')
fig,ax=plt.subplots(figsize=(6.8,4.3),constrained_layout=True)
u=np.array([2,1]);v=np.array([1,2]);pr=np.array([1.6,.8]);ax.plot([0,2.9],[0,1.45],ls='--',color=gray,lw=1)
for start,end,col in [(np.zeros(2),u,blue),(np.zeros(2),v,teal),(np.zeros(2),pr,orange),(pr,v,orange)]:
    ax.annotate('',xy=end,xytext=start,arrowprops=dict(arrowstyle='->',color=col,lw=2.4))
ax.text(2.07,1.04,'u = (2,1)',color=blue);ax.text(1.05,2.08,'v = (1,2)',color=teal);ax.text(1.02,.52,'projection',color=orange);ax.text(1.36,1.45,'orthogonal\nresidual',color=orange);ax.set(xlim=(-.25,3),ylim=(-.25,2.55),xlabel='x₁',ylabel='x₂');ax.set_aspect('equal');ax.grid();save(fig,'projection')
fig,ax=plt.subplots(figsize=(7.8,3.2),constrained_layout=True);i=np.arange(2);width=.24
for off,vals,color,label in [(-width,[1,-1],blue,'Target'),(0,[.4,-.4],orange,'Hebb'),(width,[1,-1],teal,'Pseudoinverse')]:ax.bar(i+off,vals,width,color=color,label=label)
ax.set(xticks=i,xticklabels=['Prototype 1','Prototype 2'],ylabel='Recall output',ylim=(-1.3,1.3));ax.axhline(0,color=gray);ax.legend(loc='upper center',ncols=3,fontsize=8);ax.grid(axis='y');save(fig,'hebb')
# quadratic shapes
x=np.linspace(-2,2,180);X,Y=np.meshgrid(x,x)
fig,axs=plt.subplots(1,4,figsize=(11.5,3.4),constrained_layout=True)
for ax,z,title in zip(axs,[X**2+3*Y**2,-X**2-3*Y**2,X**2-Y**2,X**2],['Positive definite','Negative definite','Indefinite','Semidefinite']):
    ax.contourf(X,Y,z,levels=18,cmap='PuBuGn' if title=='Positive definite' else 'RdBu_r');ax.contour(X,Y,z,levels=8,colors='#294b61',linewidths=.55,alpha=.65);ax.scatter(0,0,c='black',s=17);ax.set(title=title,xlabel='x₁',ylabel='x₂',aspect='equal');ax.title.set_fontsize(9)
save(fig,'surfaces')
A=np.diag([1.,10.]);start=np.array([3.,2.]);sd=[start.copy()];newt=[start.copy(),np.zeros(2)];cg=[start.copy()]
for k in range(8):
    g=A@sd[-1]
    if np.linalg.norm(g)<1e-12:break
    sd.append(sd[-1]-(g@g)/(g@A@g)*g)
g=A@start;p=-g;xx=start.copy()
for _ in range(2):
    a=-(g@p)/(p@A@p);xx=xx+a*p;gg=A@xx;cg.append(xx.copy())
    beta=gg@gg/(g@g);p=-gg+beta*p;g=gg
xs,ys=np.meshgrid(np.linspace(-4,4,240),np.linspace(-2.6,2.6,220));F=.5*(xs**2+10*ys**2)
fig,axs=plt.subplots(1,3,figsize=(11,4),constrained_layout=True)
for ax,path,title in zip(axs,[sd,newt,cg],['Steepest descent','Newton','Conjugate gradient']):
    ax.contour(xs,ys,F,levels=[.25,.5,1,2,4,8,16,24,32],colors='#a7bfca',linewidths=.75);p=np.array(path);ax.plot(*p.T,'-o',color=teal,lw=2.2,ms=4);ax.scatter([0],[0],marker='*',c=orange,s=95,zorder=4);ax.scatter([3],[2],c=blue,s=35,zorder=4);ax.set(title=title,xlabel='x₁',ylabel='x₂',xlim=(-4,4),ylim=(-2.6,2.6));ax.set_aspect('equal')
save(fig,'optimizers')
fig,axs=plt.subplots(1,2,figsize=(9.5,4.2),constrained_layout=True)
p=np.linspace(0,4,100);axs[0].plot(p,2*p+2,color=teal,lw=2.3,label='a=2p+2');axs[0].scatter([1,3],[4,8],color=orange,s=100,edgecolor='white',label='Training points',zorder=3);axs[0].set(xlabel='Input p',ylabel='Target / output',title='Input space');axs[0].legend();axs[0].grid()
W,B=np.meshgrid(np.linspace(-1,5,220),np.linspace(-2,6,220));F=((4-W-B)**2+(8-3*W-B)**2)/2;axs[1].contour(W,B,F,[.25,1,2,5,10,20,40],colors=blue,linewidths=.9);axs[1].scatter(2,2,marker='*',color=orange,s=140,label='Optimum (2,2)');axs[1].set(xlabel='Weight w',ylabel='Bias b',title='Parameter space (MSE)');axs[1].legend();save(fig,'adaline')
rng=np.random.default_rng(42);n=720;k=np.arange(n);s=rng.uniform(-.2,.2,n);v=1.2*np.sin(2*np.pi*k/3);m=.12*np.sin(2*np.pi*k/3+np.pi/2);t=s+m;w=np.zeros(2);rec=np.zeros(n);prev=0
for j in range(n):
    z=np.array([v[j],prev]);rec[j]=t[j]-w@z;w+=.025*2*rec[j]*z;prev=v[j]
fig,axs=plt.subplots(3,1,figsize=(9.2,5.3),sharex=True,constrained_layout=True);idx=np.arange(600,680)
for ax,y,title,col in zip(axs,[s,t,rec],['Clean signal s','Primary measurement t=s+m','LMS recovered error e'],[blue,orange,teal]):
    ax.plot(idx,y[idx],color=col,lw=1.4);ax.set_ylabel(title,fontsize=9);ax.grid();ax.set_ylim(-.34,.34)
axs[-1].set_xlabel('Sample index (after adaptation)');save(fig,'noise')
# decorative but conceptually accurate neural computation graphic
fig,ax=plt.subplots(figsize=(6.2,5.1));fig.patch.set_facecolor('#172945');ax.set_facecolor('#172945');ax.set_xlim(-.4,6.8);ax.set_ylim(-.3,5.1);ax.axis('off')
x=np.linspace(-.4,6.8,280);y=np.linspace(-.3,5.1,220);X,Y=np.meshgrid(x,y);ax.contour(X,Y,(X-3.5)**2+1.6*(Y-2.4)**2,levels=np.arange(1,28,2),colors='#406478',linewidths=.7,alpha=.35)
xcol=[.2,2.3,4.4,6.4];layers=[[1.1,2.5,3.9],[.7,1.9,3.1,4.3],[1.25,2.5,3.75],[1.8,3.2]]
for c in range(len(xcol)-1):
    for y in layers[c]:
        for yy in layers[c+1]:
            ax.plot([xcol[c],xcol[c+1]],[y,yy],lw=.95,color='#83c2c2',alpha=.22)
for c,(xx,yv) in enumerate(zip(xcol,layers)):
    for yy in yv:
        ax.add_patch(Circle((xx,yy),.19,color='#7ad4c4',alpha=.08));ax.add_patch(Circle((xx,yy),.115,facecolor='#172945',edgecolor='#a0eade',lw=1.4));ax.scatter(xx,yy,s=17,color='#a0eade')
ax.text(3.0,.07,'n = Wp + b',fontsize=15,color='#9ce3d6',alpha=.65,ha='center')
fig.savefig(OUT/'hero.png',dpi=180,bbox_inches='tight',pad_inches=0,facecolor=fig.get_facecolor());plt.close(fig)
