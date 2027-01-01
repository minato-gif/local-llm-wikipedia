window.MAINTENANCE = {
  "#/guide/models": {
    "title": "主要ローカルLLMモデル",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2027-01-01",
    "last_updated": "2027-01-01",
    "update_count": 5,
    "facts": [
      "Mistral AIがNVIDIAと共同開発したオープンウェイトモデル「Mistral 5」シリーズ（NanoおよびFlash）を発表し、ローカル実行向けのプレビュー提供を開始した。",
      "llama.cpp v1.3.0がリリースされ、Aion Instruct、GLM-5.4、Mistral NemoChonk Nano/Flashなどの新モデルサポート追加に加え、BF16活性化やMoEキャッシュ等の機能が導入された。",
      "Ollama v0.40.23が公開され、NVIDIAの「Nemotron 3.5 Decision 8B」などの新興意思決定モデルがローカル実行に対応した。",
      "Qwen4-35B-A3Bなどの最新モデルをベースとしたGGUFや三値量子化（Ternary）モデル、およびAndroid端末向け軽量モデルパック（Geodeなど）が複数公開された。"
    ],
    "latest_findings": "今回の定期再調査では、ローカルLLMをとりまくランタイムおよび主要モデルのアップデートにおいて実質的な進展が確認されました。まず、Mistral AIがNVIDIAとのパートナーシップにより、効率的なオープンウェイトモデル「Mistral 5」シリーズ（NanoおよびFlash）を発表しました。また、推論ランタイムの面では「llama.cpp v1.3.0」がリリースされ、Aion InstructやGLM-5.4などの新規モデルサポートに加え、BF16活性化やMoEキャッシュが導入されています。さらに、「Ollama v0.40.23」ではNVIDIAのNemotron 3.5 Decision 8Bなどの意思決定モデルがサポートされました。モデル群としては、Qwen4-35B-A3Bをベースにした多様なGGUF量子化版や、Android端末でのオンデバイス実行を想定した三値量子化モデルパック（Geodeシリーズ）の登場など、多様な環境に対応するローカル向けモデルの選択肢が大幅に拡充されています。",
    "research_history": [
      {
        "date": "2026-08-31",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-10-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-11-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-12-02",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2027-01-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      }
    ]
  },
  "#/guide/compare": {
    "title": "主要ローカルLLMモデル比較",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2027-01-01",
    "last_updated": "2027-01-01",
    "update_count": 5,
    "facts": [
      "llama.cpp v1.3.0がリリースされ、Aion InstructやGLM-5.4、Mistral NemoChonk Nano/Flash、MiniCPM-o 5.5などの新モデルサポートが追加されたほか、BF16活性化、ホスト側のMoEキャッシュ、スパースKVオフロード、専用BPEプレトナイザーエンジンが導入された。",
      "Ollama v0.40.23およびv0.40.25がリリースされ、NVIDIAのNemotron 3.5 Decision 8B、CloudflareのClef 2、vLLM Semantic Routerのd3.1-nano、mlxrunnerにおけるNemoChonk（Mistral 5）の追加など、新興意思決定モデルや各種ローカルランタイムの機能が拡充された。",
      "xAIがエンジニアリング向けフロンティアモデル「Grok 5」のベータ版を発表した（API・クラウド環境向けであり、ローカル直接実行には非対応）。",
      "Qwen4-35B-A3BやGLM-5.4、Phi-4-reasoning、Ternary-Bonsai-2（Androidアプリ「Geode」向けの三値量子化版など）といった多様な新モデルのGGUF版や最適化・三値化バリエーションの公開が相次いでいる。"
    ],
    "latest_findings": "今回の再調査期間において、ローカルLLMエコシステムではランタイムや主要モデルの重要なアップデートが多数確認されました。まず、llama.cpp v1.3.0のリリースにより、Aion Instruct、GLM-5.4、MiniCPM-o 5.5などの新モデルサポートが追加されたほか、BF16活性化やMoEキャッシュ、スパースKVオフロードといった高度な機能が導入されました。ローカルランタイムのOllamaでもv0.40.23およびv0.40.25が公開され、Nemotron 3.5 Decision 8BやClef 2などの意思決定モデルへの対応やmlxrunnerの強化が行われています。また、モデル面では、Qwen4-35B-A3B、GLM-5.4、Phi-4-reasoningなどのGGUF版や、Android端末向けの三値量子化モデル（Geode-Ternary-Bonsai-2など）の公開が相次ぎ、オンデバイスや多様なハードウェア環境への最適化が進展しています。",
    "research_history": [
      {
        "date": "2026-08-31",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-10-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-11-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-12-02",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2027-01-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      }
    ]
  },
  "#/guide/hardware": {
    "title": "自分のPCでどのモデルが動く？",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2027-01-01",
    "last_updated": "2027-01-01",
    "update_count": 5,
    "facts": [
      "llama.cppがv1.3.0にメジャーアップデートされ、Aion Instruct、GLM-5.4、Mistral NemoChonk Nano/Flash、MiniCPM-o 5.5などの新モデルサポート追加に加え、BF16活性化、ホスト側のMoEキャッシュ、スパースKVオフロード、専用BPEプレトナイザーエンジンが導入された",
      "KoboldCppがv1.126.x系にアップデートされ、Qwen4-35B-A3B（モデル本体とengramの2パーツ構成）などの新規モデルやInkling 2 Miniの最適化、オートスワップ・Ollama互換性の改善が行われた",
      "Moonshot AIのKimi-K3.1-Proを24GB VRAM環境で動かすためのトランクGGUFモデルや、MicrosoftのPhi-4-reasoning、Gemma 4 E4B IT、KORMo-Web-11B、Aleph-AlphaのKolibri-1.1などのGGUF量子化モデルが相次いで公開された",
      "Ollama v0.40.25がリリースされ、mlxrunnerへのNemoChonk（Mistral 5）の追加やllama.cppのb13494へのバージョン引き上げが行われた"
    ],
    "latest_findings": "今回の再調査では、ローカルランタイムおよび対応モデルの生態系において重要な進展が確認されました。llama.cppはv1.3.0へとアップデートされ、Aion InstructやGLM-5.4などの新規モデルサポートに加え、BF16活性化やMoEキャッシュ、スパースKVオフロード、専用BPEプレトナイザーエンジンが導入されました。また、KoboldCppもv1.126系に更新され、複数ファイルに分かれるQwen4-35B-A3Bなどの最新モデルへの対応や各種最適化が図られています。さらに、Kimi-K3.1-Proの24GB VRAM向けトランクモデルや、Phi-4-reasoning、Gemma 4 E4B IT、Kolibri-1.1などの多様なGGUF量子化モデルが公開され、ローカル環境で実行可能なハードウェア要件の選択肢がさらに広がっています。",
    "research_history": [
      {
        "date": "2026-08-31",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-10-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-11-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-12-02",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2027-01-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      }
    ]
  },
  "#/guide/download": {
    "title": "モデルをダウンロードするとき何を選べばいい？",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2027-01-01",
    "last_updated": "2027-01-01",
    "update_count": 5,
    "facts": [
      "llama.cppがv1.3.0にメジャーバージョンアップし、Aion InstructやGLM-5.4などの新モデルサポート追加に加え、BF16活性化やホスト側MoEキャッシュ、スパースKVオフロード、専用BPEプレトナイザーエンジンが導入された",
      "ローカルランタイム「Ollama v0.40.25」がリリースされ、mlxrunnerへのNemoChonk（Mistral 5）の追加やllama.cppのバージョンアップ（b13494）が行われた",
      "KoboldCppがv1.127/v1.127.1へとアップデートされ、Muse Glimmer 1.5 30BやMistral NemoChonk Nanoなどの新規テキスト生成モデルに加え、`.srt`字幕出力付き音声認識やtiny-voca TTS、Ace Music V1 Flashの音楽生成に対応した",
      "Qwen4-35B-A3Bベースの「T-Qwen4-35B-A3B-GGUF」や、Android端末向け「Geode」アプリでの完全オフライン実行を想定した三値化軽量モデルパック（Geode-Ternary-Bonsai-2-2B / 2-9B等）が複数公開された"
    ],
    "latest_findings": "今回の定期再調査では、ローカル推論ランタイムおよび主要モデルのアップデートが多岐に確認されました。まず、llama.cppがv1.3.0へ移行し、BF16活性化やMoEキャッシュ、スパースKVオフロード、独自プレトナイザーの導入などパフォーマンスと機能が大きく拡張されました。また、Ollama v0.40.25やKoboldCpp v1.127.1といった主要ランタイムも更新され、新世代のテキストモデル（Muse GlimmerやMistral NemoChonk系など）のほか、音声字幕生成や音楽生成機能のサポートが追加されています。モデル面では、Qwen4-35B-A3Bをベースにした多様な高圧縮・三値化GGUF版や、Android等のオンデバイス環境で動作する「Geode」向け軽量三値化パック（Ternary-Bonsai系）の登場が目立っており、用途に応じた選択肢がさらに拡充されています。",
    "research_history": [
      {
        "date": "2026-08-31",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-10-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-11-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-12-02",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2027-01-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      }
    ]
  },
  "#/guide/troubleshoot": {
    "title": "トラブルシューティング",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2027-01-01",
    "last_updated": "2027-01-01",
    "update_count": 5,
    "facts": [
      "llama.cpp v1.3.0がリリースされ、BF16活性化、ホスト側のMoEキャッシュ、スパースKVオフロード、専用のBPEプレトナイザーエンジンが導入された",
      "Ollama v0.40.23〜v0.40.26が順次リリースされ、Nemotron 3.5 Decision 8BやブラウザエージェントMolmoWeb2のローカル実行に対応し、OpenAI互換APIのツール呼び出しの信頼性が改善された",
      "KoboldCpp v1.126〜v1.127.1がリリースされ、Qwen4-35B-A3BやMuse Glimmer 1.5などの新モデル、`.srt`字幕出力、tiny-voca TTS、Ace Music V1 Flashの読み込みに対応した"
    ],
    "latest_findings": "直近の調査期間において、主要なローカルLLMランタイムで重要なアップデートが相次ぎました。llama.cpp v1.3.0ではBF16活性化やMoEキャッシュ、スパースKVオフロード機能が導入され、Unicode対応を含むBPEプレトナイザーエンジンが刷新されました。Ollama（v0.40.23〜v0.40.26）では、Nemotron 3.5 DecisionやブラウザエージェントMolmoWeb2のサポートに加え、ツール呼び出し関連の不具合が修正されました。また、KoboldCpp（v1.126〜v1.127.1）ではQwen4-35B-A3B等の新モデルに加え、TTSや音楽生成モデル、字幕出力機能（.srt）への対応が行われています。",
    "research_history": [
      {
        "date": "2026-08-31",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-10-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-11-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-12-02",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2027-01-01",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      }
    ]
  },
  "#/guide/glossary": {
    "title": "ローカルLLM用語集",
    "first_published": "2026-08-26",
    "cadence_days": 90,
    "last_researched": "2026-12-02",
    "last_updated": "2026-12-02",
    "update_count": 2,
    "facts": [
      "llama.cppがv1.0.0およびv1.1.0にメジャーバージョンアップし、35個の非推奨関数削除やllama_batchの代替への移行などの破壊的変更が行われたほか、Inkling 2ファミリー等の新規モデルやTTS・音声モデルへの対応、OCP FP8 KVキャッシュやMoEエキスパートキャッシュが追加された",
      "KoboldCppがv1.125.1へアップデートされ、Inkling 2 MiniやXing 4.0などの新規テキスト生成モデルに加え、Kokoro等のTTSモデルや音声認識モデル（Qwen3ASR、SenseVoice）の読み込みに対応した",
      "Prism MLが3値量子化（{-1, 0, +1}）を採用した9Bおよび4Bクラスのビジョン言語モデル「Ternary-Bonsai-2」シリーズのGGUF版を公開した",
      "llama-cpp-pythonのVulkan対応版（v0.3.37-vulkan）およびROCm対応版（v0.3.37-rocm72）がそれぞれリリースされ、クロスプラットフォームなハードウェア環境でのローカル推論サポートが強化された"
    ],
    "latest_findings": "今回の調査期間中における最大の変化は、llama.cppのメジャーバージョンアップ（v1.0.0およびv1.1.0）の実施です。これにより非推奨APIの削除やバッチAPIの移行などの破壊的変更が導入された一方、Inkling 2やTTS・音声認識モデルへの対応、OCP FP8 KVキャッシュなどの高度な機能拡張が行われました。これに追従する形でKoboldCppもv1.125.1にアップデートされ、新規モデルや音声処理機能が利用可能となっています。また、ランタイム側ではllama-cpp-pythonのVulkan版やROCm版がリリースされ、ハードウェアのサポートが拡充されました。モデル面では、Prism MLによる3値量子化を採用した「Ternary-Bonsai-2」シリーズ（9B/4B）の公開など、省リソースかつ高速な推論を実現する新たな量子化手法・モデルの展開が進んでいます。",
    "research_history": [
      {
        "date": "2026-08-31",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      },
      {
        "date": "2026-12-02",
        "changed": true,
        "changes": [
          "定期調査による内容更新"
        ]
      }
    ]
  }
};
