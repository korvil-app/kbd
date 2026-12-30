#!/usr/bin/env python3
"""K-B.D compactacao compactar-sem-perda: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-B.D","categoria":"compactacao","funcao":"compactar-sem-perda","resultado":"compactar-sem-perda: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
