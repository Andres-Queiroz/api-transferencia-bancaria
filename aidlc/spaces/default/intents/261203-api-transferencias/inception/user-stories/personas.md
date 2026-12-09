# Personas — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:40:00Z

## Persona: Desenvolvedor Interno

| Atributo | Descrição |
|---|---|
| **Nome** | Developer Interno |
| **Papel** | Desenvolvedor de sistemas internos que consome a API |
| **Objetivos** | Integuar transferências em sistemas internos, consultar saldos e histórico, automatizar processos financeiros |
| **Necessidades** | API simples, bem documentada, previsível, sem barras de rolagem para entender comportamento |
| **Nível de expertise** | Intermediário a avançado (familiarizado com REST, JWT, JSON) |
| **Frustrações comuns** | Documentação deficiente, erros inesperados, inconsistência em comportamento de endpoints |
| **Paciência com** | Prazos longos para implementação, curva de aprendizado alta, APIs complexas |
| **Paciência com** | APIs que não seguem padrões REST comuns |

### Contexto de Uso

- **Ferramentas:** VS Code, Postman/curl para testes, bibliotecas HTTP do stack tecnológico
- **Ambiente:** Ambiente de desenvolvimento e teste antes de produção
- **Interações:** Assíncronas (API REST), sem interface gráfica
- **Frequência:** Integrações pontuais ou contínuas dependendo do sistema consumidor

### Cenários de Sucesso

1. **Integração rápida:** Developer lê documentação e integra a API em <1 hora
2. **Erros claros:** Developer vê código de erro e mensagem clara para corrigir
3. **Comportamento previsível:** Developer sabe exatamente o que esperar de cada endpoint

### Cenários de Falha

1. **Documentação ausente:** Developer não sabe como tratar erros específicos
2. **Comportamento inconsistente:** Developer vê comportamento diferente entre testes
3. **Erros vagos:** Developer não sabe o que fazer com um erro 500

---

## Persona: Administrador de Sistemas (futuro)

| Atributo | Descrição |
|---|---|
| **Nome** | Admin de Sistemas |
| **Papel** | Responsável por configuração e monitoramento da API |
| **Objetivos** | Configurar rate limiting, monitorar saúde, revisar logs |
| **Necessidades** | Health check endpoint, métricas de uso, logs estruturados |
| **Nível de expertise** | Avançado (familiarizado com SRE, observabilidade) |
| **Frustrações comuns** | Falta de métricas, logs confusos, dificuldade para debugar |

### Contexto de Uso

- **Ferramentas:** Dashboards de métricas, sistemas de logging, ferramentas de monitoring
- **Ambiente:** Produção e ambientes de staging
- **Interações:** Assíncronas (APIs de monitoring), sem interação direta com usuário final

### Cenários de Sucesso

1. **Health check:** Admin vê saúde da API instantaneamente
2. **Logs claros:** Admin identifica problema com poucos logs
3. **Alertas adequados:** Admin é alertado apenas para problemas reais

---

**Version:** 1.0  
**Last Updated:** 2026-12-03