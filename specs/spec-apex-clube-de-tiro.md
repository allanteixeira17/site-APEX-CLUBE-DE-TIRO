# SPEC — Site APEX Clube & Academia de Tiro
**Versão:** 1.0
**Data:** 14/08/2026
**Autor:** Analista de Requisitos Sênior (IA)
**Status:** Rascunho para Validação

---

## 1. Visão Geral
Criação de um site completo para a **APEX Clube & Academia de Tiro**. O objetivo do site é captar novos filiados, vender cursos de tiro, facilitar agendamentos de aulas e posicionar a empresa como autoridade em segurança e instrução tática na sua região. 

## 2. Contexto e Problema
A APEX necessita de uma plataforma online profissional para expor seus diferenciais (estrutura moderna e instrutores credenciados) e facilitar a conversão de leads (venda de planos, agendamentos e assessoria de CR), pois o público busca clareza de informações, confiança e facilidade de contato.

## 3. Objetivos
- OBJ-01: Exibir claramente os planos de filiação e os cursos oferecidos.
- OBJ-02: Disponibilizar formulários para agendamento online e cotação de assessoria documental.
- OBJ-03: Reforçar a autoridade da marca com um design tático, seguro e profissional.
- OBJ-04: Captar leads diretamente para o WhatsApp.

## 4. Atores / Usuários
| Ator | Descrição | Permissões esperadas |
|------|-----------|----------------------|
| Visitante | Usuário anônimo buscando informações sobre o clube, cursos ou filiação. | Navegação geral, envio de formulários, clique no WhatsApp. |
| Lead / Prospecto | Usuário interessado que preenche o formulário de cotação ou clica para o WhatsApp. | Enviar dados de contato. |

## 5. Requisitos Funcionais

### 5.1 Estrutura e Páginas
- **RF-01** [OBRIGATÓRIO]: O sistema deve ter uma página **Home** contendo seções de destaque para os principais serviços.
- **RF-02** [OBRIGATÓRIO]: O sistema deve ter uma página **Sobre Nós** (história e instrutores credenciados).
- **RF-03** [OBRIGATÓRIO]: O sistema deve ter uma página **Planos de Filiação** contendo uma tabela explicativa e comparativa.
- **RF-04** [OBRIGATÓRIO]: O sistema deve ter uma página **Cursos e Treinamentos** (do Básico ao Avançado).
- **RF-05** [OBRIGATÓRIO]: O sistema deve ter uma página **Assessoria CAC / Documentação**.
- **RF-06** [OBRIGATÓRIO]: O sistema deve ter uma página **Galeria da Estrutura** para expor fotos/vídeos.
- **RF-07** [OBRIGATÓRIO]: O sistema deve ter uma página **Contato & Localização**.
- **RF-08** [DESEJÁVEL]: O sistema deve ter uma página/seção para **Blog/Notícias**.

### 5.2 Funcionalidades Específicas
- **RF-09** [OBRIGATÓRIO]: O sistema deve ter um **Botão flutuante do WhatsApp** visível em todas as páginas.
- **RF-10** [OBRIGATÓRIO]: O sistema deve incluir um **Sistema de agendamento online** para aulas experimentais e locação de pista.
- **RF-11** [OBRIGATÓRIO]: O sistema deve conter um **Formulário específico para cotação** de assessoria documental.
- **RF-12** [OBRIGATÓRIO]: O rodapé (e áreas relevantes) deve conter um **Disclaimer Legal** afirmando o cumprimento das normas do EB/PF e exigência de documentação para práticas no local.

## 6. Requisitos Não Funcionais
- **RNF-01** Design: Estilo sóbrio, tático e moderno (fundo escuro, detalhes em dourado/laranja tático e cinza grafite). Inspirações: CTT CBC e Target Club.
- **RNF-02** Identidade Visual: Uso da logomarca oficial (Preto, Cinza Grafite e Laranja/Dourado).
- **RNF-03** Performance e SEO: Otimização para os termos: "Clube de tiro na minha região", "Curso de tiro defensivo", "Como tirar CR de atirador", "Instrutor de armamento e tiro credenciado", "Estande de tiro fechado".
- **RNF-04** Responsividade: O site deve funcionar perfeitamente em dispositivos móveis (mobile first).
- **RNF-05** Privacidade: Adequação aos termos da LGPD no formulário de captura de dados.

## 7. Fluxos Principais (Happy Path)

**Fluxo 1: Conversão para Assessoria de CR**
1. Usuário acessa a página "Assessoria CAC / Documentação".
2. Usuário preenche o formulário específico de solicitação de cotação.
3. Sistema valida os dados e envia para o e-mail (contato@apexclubedetiro.com.br).
4. Sistema exibe mensagem de sucesso.

**Fluxo 2: Contato Rápido via WhatsApp**
1. Usuário acessa qualquer página do site.
2. Usuário clica no botão flutuante do WhatsApp.
3. Usuário é redirecionado para o WhatsApp da empresa (84) 99999-0000.

## 8. Fluxos Alternativos e Exceções
| Situação | Comportamento esperado |
|----------|------------------------|
| Preenchimento incompleto do formulário | Exibir mensagem de erro indicando os campos obrigatórios. |

## 9. Regras de Negócio
- **RN-01**: Política de Cancelamento de Cursos: Reagendamento permitido com até 48h de antecedência; cancelamento antes das 48h dá direito a 80% de reembolso. (Deve constar nos termos / página de cursos).
- **RN-02**: Todas as atividades exigem documento com foto e antecedentes criminais (deve estar destacado no site).

## 10. Integrações e Dependências
| Sistema | Tipo de integração | Dados trocados |
|---------|--------------------|----------------|
| WhatsApp | Link Direto | Redirecionamento de link. |
| Sistema de Agendamento | [REQUER DEFINIÇÃO] | Definição se será plataforma terceira (ex: Calendly, SimplyBook) ou nativo. |
| Hospedagem | Hostinger | Site publicado no domínio apexclubedetiro.com.br |

## 11. Critérios de Aceite
- [x] Todas as páginas solicitadas criadas e acessíveis via menu de navegação.
- [x] Formulário de cotação enviando dados corretamente (Estrutura UI criada).
- [x] Botão do WhatsApp visível em todas as telas e redirecionando corretamente.
- [x] Tabela comparativa de planos renderizada e clara no mobile e desktop.
- [x] Disclaimer legal presente no rodapé do site.

## 12. Fora de Escopo
- Integração de Gateway de Pagamento para compra direta de cursos no site (neste momento inicial, o foco parece ser captura e agendamento/orçamento, a confirmar se haverá e-commerce direto).

## 13. Dúvidas e Pontos em Aberto
| # | Dúvida | Para quem | Status |
|---|--------|-----------|--------|
| 1 | O "sistema de agendamento online" será feito através de um serviço externo (como Calendly) embutido no site ou devemos criar formulários simples de intenção de agendamento? | Cliente | **Resolvido:** Será via Calendly. |
| 2 | Haverá venda direta com cartão de crédito (e-commerce) na página de "Cursos" ou apenas redirecionamento para o WhatsApp para fechar a venda? | Cliente | **Resolvido:** Redirecionamento para WhatsApp. |

## 14. Sugestões de Melhoria (Visão de Produto)
- Inclusão de um FAQ (Perguntas Frequentes) na página de Assessoria Documental, pois a obtenção de CR gera muitas dúvidas básicas.
- Integração de um chatbot de Inteligência Artificial para responder dúvidas iniciais fora do horário comercial antes de encaminhar ao WhatsApp (Pode ser implementado na Fase 6).

## 15. Histórico de Versões
| Versão | Data | Alteração |
|--------|------|-----------|
| 1.0 | 14/08/2026 | Criação inicial |
