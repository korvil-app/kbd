#!/usr/bin/env python3
"""K-B.D dados importar: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-B.D","categoria":"dados","funcao":"importar","resultado":"importar: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
