# RBM TAX | Diagnóstico Tributário

Aplicação web estática para diagnóstico preliminar de passivos tributários empresariais (CNPJ acima de R$ 1 milhão), com questionário em 10 etapas, validação de perfil, formulário de registro, simulação animada e resumo final com integração via WhatsApp.

## Estrutura

- `index.html` — Página principal e carregamento das fontes sans-serif (`Plus Jakarta Sans` e `Manrope`)
- `styles.css` — Tema dark & gold com elementos arredondados, responsividade e estilos de impressão (`@media print`)
- `app.js` — Fluxo completo do diagnóstico (tela inicial, 10 perguntas, bloqueio por elegibilidade, cadastro com validação de CNPJ/WhatsApp, animação de cálculo, resultado e modal de privacidade)
- `brand/rbm-tax.svg` — Logotipo vetorial da RBM TAX Consulting

## Execução local

```bash
python -m http.server 4173
```

Acesse `http://localhost:4173/`.
