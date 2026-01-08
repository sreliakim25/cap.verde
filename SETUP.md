# Configuração do Ambiente de Desenvolvimento (Mac)

Para rodar servidores locais (`localhost`) e ferramentas modernas como `npm`, você precisa instalar algumas ferramentas básicas.

## 1. Ferramentas de Linha de Comando (Xcode Command Line Tools)
Muitos comandos (como `git` e `python3`) dependem disso.
Se você viu uma janela pedindo para instalar ferramentas, clique em **Instalar**.

Se não apareceu ou deu erro, tente rodar este comando no Terminal:
```bash
xcode-select --install
```

## 2. Instalando Node.js (para usar `npm`)
A maneira mais fácil é baixar o instalador oficial:
1. Acesse: [nodejs.org](https://nodejs.org/)
2. Baixe a versão **LTS** (Recomendada).
3. Instale o pacote `.pkg`.

Depois de instalar, feche e abra o terminal novamente.
Teste se funcionou rodando:
```bash
node -v
npm -v
```

## 3. Instalando VS Code (Recomendado)
Para editar código e rodar servidores facilmente:
1. Baixe em: [code.visualstudio.com](https://code.visualstudio.com/)
2. Instale a extensão **Live Server**.
