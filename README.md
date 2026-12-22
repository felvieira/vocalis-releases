# Vocalis

Instaladores e atualizações do Vocalis, app para gravar, transcrever e resumir reuniões no próprio computador.

Ainda não há versão publicada. Quando houver, o instalador estará em [Releases](https://github.com/felvieira/vocalis-releases/releases).

## Requisitos

Mac com Apple Silicon (M1 ou mais novo) e macOS 14.2 ou mais recente.

## Como instalar

O Vocalis não é verificado pela Apple. Por isso, o macOS bloqueia a primeira abertura.

1. Baixe o arquivo `.dmg`, abra e arraste o Vocalis para **Aplicativos**.
2. Abra o Vocalis. O macOS mostra um aviso de bloqueio. Feche o aviso, sem mover o app para o Lixo.
3. Abra **Ajustes do Sistema → Privacidade e Segurança** e desça até a parte de segurança.
4. Ao lado do aviso sobre o Vocalis, clique em **Abrir Mesmo Assim** e confirme com sua senha.
5. Quando o app pedir, autorize o microfone e o áudio do computador.

Em um Mac gerenciado por empresa, o administrador pode impedir essa liberação.

Depois de uma atualização, o macOS pode pedir de novo as permissões de microfone e áudio.

Baixe o Vocalis só desta página. Para conferir o arquivo, compare o resultado de `shasum -a 256` com o `SHA256SUMS.txt` da mesma versão.

O código-fonte não fica neste repositório. Veja a [licença](LICENSE.md) e os [avisos de terceiros](THIRD_PARTY_NOTICES.md).
