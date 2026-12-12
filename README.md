# Prato Certo

Contador de calorias, nutrientes e água que pode ser instalado no celular como app (PWA).

- Conta local com questionário guiado e meta diária (equação de Mifflin-St Jeor)
- Alimentos filtrados pelo perfil de saúde (alergias, restrições e dieta)
- Busca com quase 500 alimentos de referência (TACO e USDA), redes de fast food e Open Food Facts
- Leitura da tabela nutricional por foto (OCR com Tesseract.js, no navegador)
- Dados guardados no próprio aparelho, sem servidor

O botão "Continuar com Google" é só ilustrativo. A ferramenta é um apoio e não substitui orientação médica ou nutricional.

## Como rodar

É um site estático, sem etapa de build. Sirva a pasta com qualquer servidor HTTP local e abra `index.html`.
O service worker (instalação e uso sem internet) só funciona em HTTPS ou em `localhost`.

## Estrutura

```
index.html             página única
css/style.css          estilos
js/                    app, cálculo, alimentos, busca, rótulo (OCR) e filtro de saúde
icones/                ícones do app
manifest.webmanifest   dados de instalação
sw.js                  cache para uso sem internet
```
