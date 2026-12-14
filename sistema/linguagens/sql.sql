-- K-B.D em SQL — memória e registros do foco: lógica, dados e banco de dados
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-B.D',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-B.D');
SELECT * FROM registros WHERE ia = 'K-B.D';
