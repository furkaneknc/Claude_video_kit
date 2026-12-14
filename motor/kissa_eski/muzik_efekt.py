# ÖRNEK: "Bulabilir misin?" bulmaca formatının müzik + efekt sesi (anlatıcı yok). Çıktı: mix.wav (DUR = video süresi).
# 104 BPM lo-fi akor + vuruş + arpej; olay sesleri olay saniyelerine (zamanlar bulmaca.html içindeki T_* sabitleriyle aynı).
import numpy as np, wave
SR=48000; DUR=18.5; N=int(SR*DUR); t=np.arange(N)/SR
rng=np.random.default_rng(7)
L=np.zeros(N); R=np.zeros(N)
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); j=min(N,i+len(sig))
    if i>=N: return
    L[i:j]+=sig[:j-i]*g*(1-pan); R[i:j]+=sig[:j-i]*g*(1+pan)
def env_ad(n,a,d): tt=np.arange(n)/SR; return np.minimum(1,tt/a)*np.exp(-tt/d)
def tone(f,dur,a=0.005,d=0.3,harm=((1,1),(2,.3),(3,.15))):
    n=int(dur*SR); tt=np.arange(n)/SR; return sum(w*np.sin(2*np.pi*f*k*tt) for k,w in harm)*env_ad(n,a,d)
def noise(dur,d=0.05,lp=1):
    n=int(dur*SR); x=rng.standard_normal(n)
    if lp>1: x=np.convolve(x,np.ones(lp)/lp,'same')
    return x*env_ad(n,0.001,d)
def thock(): n=int(0.4*SR); tt=np.arange(n)/SR; f=180*np.exp(-tt*25)+70; nz=np.zeros(n); x=noise(0.1,0.01,3); nz[:len(x)]=x; return np.sin(2*np.pi*np.cumsum(f)/SR)*env_ad(n,0.001,0.09)+nz*0.5
def tick(hi=False):
    a=tone(2200 if hi else 1600,0.12,0.001,0.025,((1,1),(2.7,.4))); b=noise(0.05,0.008,2)*0.4; a[:len(b)]+=b; return a
def whoosh(dur=0.6): n=int(dur*SR); x=np.convolve(rng.standard_normal(n),np.ones(12)/12,'same'); return x*np.sin(np.pi*np.arange(n)/n)**2*2
def sparkle(dur=1.2):
    out=np.zeros(int(dur*SR))
    for k in range(18):
        f=2000+rng.random()*4000; s=tone(f,0.25,0.001,0.06,((1,1),)); i=int(rng.random()*(len(out)-len(s))); out[i:i+len(s)]+=s*0.3
    return out
# --- müzik: 104 BPM lo-fi ---
bpm=104; beat=60/bpm
chords=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]  # Am F C G
m2f=lambda m:440*2**((m-69)/12)
music=np.zeros(N)
def mput(x,i):
    if i>=N: return
    j=min(N,i+len(x)); music[i:j]+=x[:j-i]
bar=beat*4
for b in range(int(DUR/bar)+1):
    ch=chords[b%4]; st=b*bar
    for m in ch:
        n=int(bar*SR); tt=np.arange(n)/SR; f=m2f(m)
        pad=(np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*2.001*tt))*np.minimum(1,tt/0.3)*np.exp(-tt/3)*0.08
        mput(pad,int(st*SR))
    for k in range(4):
        bt=st+k*beat
        mput(thock()*0.6*(1 if k%2==0 else 0.5),int(bt*SR))
        hh=noise(0.05,0.01)*0.12
        for off in (0.5,):
            mput(hh,int((bt+off*beat)*SR))
    # arp
    for k in range(8):
        m=ch[k%3]+12+(12 if k%4==3 else 0); s=tone(m2f(m),0.4,0.003,0.15)*0.05
        mput(s,int((st+k*beat/2)*SR))
menv=np.interp(t,[0,0.3,7.3,7.5,8.9,9.4,17.5,18.5],[0,1,1,0.45,0.45,1,1,0])
L+=music*menv; R+=np.roll(music,400)*menv
# --- efektler ---
pent=[72,74,76,79,81,84]
for i in range(64):
    at=0.15+i*0.012+0.3; add(tone(m2f(pent[i%6]+(12 if i%5==0 else 0)),0.2,0.001,0.05)*0.06,at,1,(i%8-3.5)/8)
add(whoosh(0.5),1.15,0.35)
for k in range(5): add(tick(k==4),2.2+k,0.5)
add(tone(m2f(84),0.8,0.002,0.25)*0.35+tone(m2f(88),0.8,0.002,0.25)*0.25,7.4,1)
add(whoosh(0.7),8.05,0.4)
add(thock()*1.2,8.75,1)
for k,m in enumerate([72,76,79,84,88]): add(tone(m2f(m),0.6,0.002,0.2)*0.3,8.95+k*0.09,1,(k-2)/4)
add(noise(0.8,0.25,4)*0.9,9.4,1); add(thock()*1.5,9.4,1); add(sparkle(1.5),9.45,1)
add(tone(m2f(96),0.5,0.002,0.12)*0.25,9.7,1)
for k in range(10): add(tick()*0.25,9.9+k*0.08,1)
for k,d in enumerate([0.15,0.45,0.75]): add(tone(m2f(64 if k<2 else 76),0.3,0.002,0.1)*(0.25 if k<2 else 0.4),11.8+d+0.1,1)
add(sparkle(1.0),12.6,0.8)
add(whoosh(0.6),15.1,0.3); add(tone(m2f(79),1.2,0.003,0.5)*0.3+tone(m2f(83),1.2,0.003,0.5)*0.2+tone(m2f(86),1.2,0.003,0.5)*0.2,15.6,1)
st=np.stack([L,R],1); st/=np.max(np.abs(st))/0.92; st=np.tanh(st*1.2)/np.tanh(1.2)
st*=np.clip((DUR-t)/0.5,0,1)[:,None]
with wave.open('mix.wav','wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32000).astype(np.int16).tobytes())
print('ok')
