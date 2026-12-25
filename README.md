# Vocalis

Instaladores e atualizações do Vocalis, app para gravar, transcrever e resumir reuniões no próprio computador.

## Downloads

- **Mac** (versão estável): [releases/latest](https://github.com/felvieira/vocalis-releases/releases/latest)
- **Windows x64** (pré-lançamento): [instalador .exe](https://github.com/felvieira/vocalis-releases/releases/download/v0.3.1-preview.1/Vocalis_0.3.1_x64-setup.exe)
- **Linux x64** (pré-lançamento): [AppImage](https://github.com/felvieira/vocalis-releases/releases/download/v0.3.1-preview.1/Vocalis_0.3.1_amd64.AppImage) ou [.deb](https://github.com/felvieira/vocalis-releases/releases/download/v0.3.1-preview.1/Vocalis_0.3.1_amd64.deb)

As versões de Windows e Linux ainda não foram validadas em uso real. Não dependa delas em reuniões importantes.

## Requisitos

Mac com Apple Silicon (M1 ou mais novo) e macOS 14.2 ou mais recente; Windows x64; ou Linux x64 (pacotes gerados com Ubuntu 22.04).

## Como instalar no Mac

O Vocalis não é verificado pela Apple. Por isso, o macOS bloqueia a primeira abertura.

1. Baixe o arquivo `.dmg`, abra e arraste o Vocalis para **Aplicativos**.
2. Abra o Vocalis. O macOS mostra um aviso de bloqueio. Feche o aviso, sem mover o app para o Lixo.
3. Abra **Ajustes do Sistema → Privacidade e Segurança** e desça até a parte de segurança.
4. Ao lado do aviso sobre o Vocalis, clique em **Abrir Mesmo Assim** e confirme com sua senha.
5. Quando o app pedir, autorize o microfone e o áudio do computador.

Em um Mac gerenciado por empresa, o administrador pode impedir essa liberação.

Depois de uma atualização, o macOS pode pedir de novo as permissões de microfone e áudio.

## Como instalar no Windows

Execute o `.exe`. O instalador não tem assinatura de editor; o Windows pode mostrar o aviso de editor desconhecido. Clique em **Mais informações → Executar assim mesmo**.

## Como instalar no Linux

- AppImage: `chmod +x Vocalis_0.3.1_amd64.AppImage` e execute o arquivo.
- Debian/Ubuntu: `sudo apt install ./Vocalis_0.3.1_amd64.deb`.

## Conferência

Baixe o Vocalis só desta página. Para conferir o arquivo, compare o SHA-256 do arquivo (`shasum -a 256` no Mac, `sha256sum` no Linux, `Get-FileHash` no Windows) com o `SHA256SUMS.txt` da mesma versão.

O código-fonte não fica neste repositório. Veja a [licença](LICENSE.md) e os [avisos de terceiros](THIRD_PARTY_NOTICES.md).
