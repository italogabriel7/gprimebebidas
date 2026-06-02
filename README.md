# G Prime Bebidas 🍺

Site oficial do **G Prime Bebidas** — depósito de bebidas premium localizado em Teresina - PI.

## 🔗 Acesso

- **Site:** [italogabriel7.github.io/gprimebebidas](https://italogabriel7.github.io/gprimebebidas)
- **WhatsApp:** [(86) 99928-3614](https://wa.me/558699283614)
- **Instagram:** [@gprimebebidas](https://www.instagram.com/gprimebebidas)
- **Endereço:** Av. Dois, 3736 - Parque Sul, Teresina - PI

## 📋 Sobre o projeto

Site estático desenvolvido em HTML, CSS e JavaScript puro, sem dependências de frameworks. Apresenta o cardápio completo com preços, categorias de produtos e integração direta com WhatsApp para pedidos.

## ✨ Funcionalidades

- Cardápio interativo com abas por categoria (Cervejas, Refri & Energético, Destilados, Copões, Snacks e Outros)
- Subcategorias nas cervejas: 1 Litro, 600ml, Long Neck e Lata
- Botão "Pedir" em cada produto que abre o WhatsApp com a mensagem já preenchida
- Formulário de contato integrado ao WhatsApp
- Mapa do Google Maps com localização da loja
- Design responsivo para mobile e desktop
- Botão flutuante do WhatsApp
- Animações de scroll e partículas de fundo

## 🗂️ Estrutura

```
gprime/
├── index.html   # Estrutura da página
├── style.css    # Estilos e layout
└── script.js    # Interações, cardápio e integração WhatsApp
```

## 🛠️ Tecnologias

- HTML5 / CSS3 / JavaScript (ES6+)
- [Font Awesome 6.5](https://fontawesome.com/) — ícones
- [Google Fonts](https://fonts.google.com/) — Cinzel, Lato, Playfair Display
- Google Maps Embed API

## 📦 Como atualizar preços

Os produtos e preços ficam no arquivo `script.js`, no objeto `produtos`. Basta editar o valor do campo `preco` do produto desejado e fazer um novo commit.

```js
{ nome: 'Heineken 600', preco: '11,75', destaque: true },
```
