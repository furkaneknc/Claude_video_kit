import wave,numpy as np,sys
w=wave.open(sys.argv[1]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;sr=48000
# bant geçiren (basit): fark + yumuşatma
X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); X[(f<300)|(f>2500)]=0; y=np.fft.irfft(X,len(x))
hop=int(0.01*sr); e=np.sqrt(np.add.reduceat(y**2,np.arange(0,len(y),hop))/hop); e=np.convolve(e,np.ones(4)/4,'same'); edb=20*np.log10(e+1e-9)
pk=[]
for i in range(2,len(edb)-2):
    if edb[i]>edb[i-1] and edb[i]>=edb[i+1] and edb[i]>-40:
        # yerel çukur farkı
        lo=min(edb[max(0,i-8):i].min(), edb[i+1:i+9].min())
        if edb[i]-lo>3.0 and (not pk or i-pk[-1]>=8): pk.append(i)
        elif pk and i-pk[-1]<8 and edb[i]>edb[pk[-1]]: pk[-1]=i
np.save(sys.argv[2],np.array(pk)*0.01)

