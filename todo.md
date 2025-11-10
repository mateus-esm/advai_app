# AdvAI Portal - Project TODO

## Estrutura e Configuração
- [x] Inicializar projeto com webdev_init_project (web-db-user)
- [x] Configurar identidade visual Solo Ventures (cores, tipografia)
- [x] Atualizar APP_LOGO e APP_TITLE em const.ts
- [x] Configurar tema e CSS global

## Autenticação e Login
- [x] Implementar página de login com logo Solo Ventures
- [x] Integrar autenticação Manus OAuth
- [x] Redirecionar para /chat após login bem-sucedido
- [x] Adicionar logout functionality

## Página de Chat
- [x] Criar rota /chat
- [x] Incorporar iframe do GPT Maker (https://www.monitora.chat/shared/SKSA4Y)
- [x] Adicionar cabeçalho com "AdvAI — Assistente Jurídico do Dr. Walter Inglez"
- [x] Adicionar subtexto "Powered by Solo Ventures ⚡"
- [x] Implementar botão de suporte flutuante no canto inferior direito
- [x] Integrar modal/nova aba com formulário Jestor de suporte

## Página de CRM
- [x] Criar rota /crm
- [x] Incorporar iframe do CRM Jestor (https://share.jestor.fun/mateussmaia/a07ec35c07d0ad4260f281d28b5de0be)
- [x] Adicionar cabeçalho "CRM Solo Ventures"
- [x] Adicionar botão de retorno para /chat

## Navegação e Layout
- [x] Criar menu lateral ou header com links para /chat e /crm
- [x] Implementar navegação responsiva
- [x] Adicionar logo Solo Ventures em todas as páginas

## Identidade Visual e Responsividade
- [x] Aplicar cores Solo Ventures (#FF7A00, #101010, #F2F2F2)
- [x] Usar tipografia Sans-serif moderna (Montserrat, Inter, ou Space Grotesk)
- [x] Implementar design responsivo para desktop e mobile
- [x] Adicionar rodapé com "© 2025 Solo Ventures — Powering Intelligent Operations ⚡"

## Testes e Validação
- [ ] Testar fluxo de autenticação
- [ ] Testar navegação entre páginas
- [ ] Testar responsividade em diferentes dispositivos
- [ ] Validar incorporação de iframes (GPT Maker e Jestor)
- [ ] Testar botão de suporte flutuante

## Deployment
- [ ] Criar checkpoint do projeto corrigido
- [ ] Preparar para publicação


## Correções e Bugs
- [x] Corrigir página branca em branco (problema de renderização)
- [x] Verificar importações de componentes Dialog
- [x] Validar roteamento e redirecionamento

## Reestruturação do Portal
- [x] Criar página inicial com 3 botões (Chat, CRM, Suporte)
- [x] Implementar redirecionamento para chat (https://www.monitora.chat/shared/SKSA4Y)
- [x] Criar página de CRM com iframe Jestor
- [x] Criar página de Suporte com iframe Jestor
- [x] Adicionar footer Solo Ventures em todas as páginas
- [x] Adicionar botão WhatsApp com mensagem pré-definida
- [x] Ajustar layout e responsividade das páginas


## Melhorias dos Embeds
- [x] Aumentar tamanho do iframe CRM para ocupar mais espaço
- [x] Remover barras de rolagem desnecessárias do CRM
- [x] Aumentar tamanho do iframe Suporte para ocupar mais espaço
- [x] Remover barras de rolagem desnecessárias do Suporte
- [x] Testar responsividade dos embeds
