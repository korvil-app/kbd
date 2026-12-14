// Visão do K-B.D: quem comanda câmeras e visual é o K-O.R; aqui só chama
// Uso neste foco: ler tabelas e documentos pela câmera
async function abrirCamera(video){
  const stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
  video.srcObject = stream; return stream;
}
