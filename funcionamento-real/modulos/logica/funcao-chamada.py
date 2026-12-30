#!/usr/bin/env python3
"""K-B.D logica funcao-chamada: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-B.D","categoria":"logica","funcao":"funcao-chamada","resultado":"funcao-chamada: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
