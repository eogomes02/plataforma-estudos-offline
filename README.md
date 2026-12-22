# Plataforma local de estudos — ITA + Cyber

## Como iniciar

No Windows, dê dois cliques em **`iniciar.bat`**. O app abre no navegador e funciona offline; só os links dos materiais precisam de internet. Não há login, analytics nem chamadas de rede. O progresso fica neste computador, no armazenamento local do navegador.

## O que está incluído

- Cronograma de 92 semanas do ZIP, com cartões semanais nas Fases 1–4. Importe um JSON diário para substituir os cartões das semanas correspondentes.
- Importação de JSON validada e normalização dos nomes de campo; links podem ser corrigidos localmente sem editar o arquivo original.
- Telas Hoje, Timer, Semana e Plano, Fases e critérios, Caderno de erros e Histórico.
- Backup do progresso pelos botões **Exportar backup** e **Importar backup**.

O início do plano pode ser alterado em **Semana e Plano**. Na tela Hoje, **Adiar tudo 1 dia** desloca o cronograma. As fases não avançam automaticamente por calendário.

## Testes do importador e das datas

Com Node.js instalado, abra o PowerShell nesta pasta e execute:

```powershell
node --test core.test.js
```

Os testes verificam a normalização e validação do JSON, links genéricos e cálculo de datas.

