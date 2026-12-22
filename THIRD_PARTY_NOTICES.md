# Avisos de terceiros

O Vocalis usa programas e modelos de outras pessoas e empresas. Este arquivo diz o que vem no aplicativo, o que ele baixa quando você pede, quem fez e sob qual licença. As licenças abaixo valem no texto original, em inglês. As licenças de todas as bibliotecas de código incluídas estão no arquivo `THIRD_PARTY_LICENSES.txt`, dentro do aplicativo.

## O projeto de origem

O Vocalis é um fork do [Meetily](https://github.com/Zackriya-Solutions/meetily), da Zackriya Solutions, por meio do [Meetily – Actually Free](https://github.com/TylerBuza/Meetily-ActuallyFree). Licença MIT, Copyright (c) 2024 Zackriya Solutions. O texto está em `LICENSE.md` e na seção "Licença MIT" abaixo.

## O que vem no aplicativo

| Componente | Para que serve | Autoria | Licença |
|---|---|---|---|
| [FFmpeg](https://ffmpeg.org) | Ler e gravar áudio | Desenvolvedores do FFmpeg | LGPL 2.1 ou posterior no macOS e no Linux; LGPL 3 ou posterior no Windows |
| [llama.cpp e ggml](https://github.com/ggml-org/llama.cpp) | Resumos no computador | The ggml authors | MIT |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Transcrição com Whisper | The ggml authors | MIT |
| [ONNX Runtime](https://github.com/microsoft/onnxruntime) | Executar os modelos de fala | Microsoft Corporation | MIT |
| [silero-rs](https://github.com/emotechlab/silero-rs) | Detectar quando alguém fala | Emotech Ltd | MIT |
| [Silero VAD](https://github.com/snakers4/silero-vad) (modelo) | Detectar quando alguém fala | Silero Team | MIT |
| [parakeet-rs](https://github.com/altunenes/parakeet-rs) (código adaptado) | Separar os falantes | Enes Altun | MIT |
| [DTLN-aec](https://github.com/breizhn/DTLN-aec) (modelos) | Cancelar eco | Nils L. Westhausen | MIT |
| [Hyprnote / anarlog](https://github.com/fastrepl/anarlog) (código adaptado) | Cancelar eco | Fastrepl, Inc. | MIT |
| [nnnoiseless](https://github.com/jneem/nnnoiseless) e RNNoise | Reduzir ruído | Joe Neeman, Mozilla, Jean-Marc Valin, Xiph.Org Foundation, Mark Borgerding | BSD de 3 cláusulas |
| [pyannote segmentation-3.0](https://huggingface.co/pyannote/segmentation-3.0) (modelo) | Separar os falantes | CNRS, Hervé Bredin e colaboradores do pyannote.audio | MIT |
| [WeSpeaker ResNet34-LM](https://huggingface.co/pyannote/wespeaker-voxceleb-resnet34-LM) (modelo) | Reconhecer vozes | Projeto WeSpeaker, distribuído pelo pyannote | CC BY 4.0 |
| [Transformação de vozes](https://huggingface.co/pyannote/speaker-diarization-community-1) (`xvec_transform.npz`) | Separar os falantes | pyannote | CC BY 4.0 |

No Windows, o ONNX Runtime e o DirectML vêm com os próprios textos de licença, na pasta `binaries/onnxruntime`.

## Modelos baixados quando você escolhe

O Vocalis não distribui estes modelos. Ele os baixa da página indicada para o seu computador.

| Modelo | Autoria | Licença |
|---|---|---|
| [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) e [v2](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2) | NVIDIA; conversão para ONNX por [istupakov](https://huggingface.co/istupakov) | CC BY 4.0 |
| [Nemotron 3 Diarization](https://huggingface.co/nvidia/Nemotron-3-Diarization) | NVIDIA; conversão para ONNX por [altunenes](https://huggingface.co/altunenes/parakeet-rs) | OpenMDW 1.1 (o texto é baixado junto com o modelo) |
| [Whisper](https://github.com/openai/whisper) | OpenAI; conversão para ggml por [ggerganov](https://huggingface.co/ggerganov/whisper.cpp) | MIT |
| [Qwen3.5 2B](https://huggingface.co/Qwen/Qwen3.5-2B) e [4B](https://huggingface.co/Qwen/Qwen3.5-4B) | Equipe Qwen, Alibaba Cloud; conversão para GGUF por [Unsloth](https://huggingface.co/unsloth) | [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| [Gemma 3 1B](https://huggingface.co/google/gemma-3-1b-it) e [4B](https://huggingface.co/google/gemma-3-4b-it) | Google; conversão para GGUF por [bartowski](https://huggingface.co/bartowski) | [Termos de uso do Gemma](https://ai.google.dev/gemma/terms) |

Aviso exigido pelo Google: "Gemma is provided under and subject to the Gemma Terms of Use found at gemma.ai/resources/terms". Quem usa o Gemma também aceita a [política de usos proibidos](https://ai.google.dev/gemma/prohibited_use_policy).

## Modelos sob CC BY 4.0

Parakeet, WeSpeaker e a transformação de vozes seguem a licença [Creative Commons Atribuição 4.0 Internacional](https://creativecommons.org/licenses/by/4.0/legalcode). Os arquivos foram convertidos para outros formatos (ONNX, às vezes com menor precisão numérica) para rodar no computador. NVIDIA, WeSpeaker e pyannote não patrocinam nem endossam o Vocalis. Os modelos são fornecidos como estão, sem garantias.

## FFmpeg

O Vocalis usa o FFmpeg, licenciado sob a LGPL, como um programa separado e sem modificações. A versão exata, o endereço do código-fonte, as opções de compilação e os textos das licenças estão na pasta `resources/ffmpeg` do aplicativo, começando por `SOURCE.txt`. FFmpeg é marca de Fabrice Bellard, criador do projeto.

## Licença MIT

Vale para os componentes marcados como MIT, com estes avisos de direitos autorais:

- Copyright (c) 2024 Zackriya Solutions
- Copyright (c) 2023-2026 The ggml authors
- Copyright (c) Microsoft Corporation
- Copyright 2024 Emotech Ltd
- Copyright (c) 2020-present Silero Team
- Copyright (c) 2025 Enes Altun
- Copyright (c) 2020 Nils L. Westhausen
- Copyright (c) 2023-present Fastrepl, Inc.
- Copyright (c) 2020 CNRS
- Copyright (c) 2022 OpenAI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Licença BSD de 3 cláusulas (nnnoiseless e RNNoise)

Copyright (c) 2020, Joe Neeman
Copyright (c) 2017, Mozilla
Copyright (c) 2007-2017, Jean-Marc Valin
Copyright (c) 2005-2017, Xiph.Org Foundation
Copyright (c) 2003-2004, Mark Borgerding

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

- Redistributions of source code must retain the above copyright
notice, this list of conditions and the following disclaimer.

- Redistributions in binary form must reproduce the above copyright
notice, this list of conditions and the following disclaimer in the
documentation and/or other materials provided with the distribution.

- Neither the name of the Xiph.Org Foundation nor the names of its
contributors may be used to endorse or promote products derived from
this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
``AS IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE FOUNDATION
OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
