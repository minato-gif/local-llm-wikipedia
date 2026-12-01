window.MAINTENANCE = {
  "#/guide/models": {
    "title": "主要ローカルLLMモデル",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2026-12-02",
    "last_updated": "2026-12-02",
    "update_count": 4,
    "facts": [
      "Mistral AIが画像・動画・多言語テキストを統合する12億パラメータのオープンウェイト埋め込みモデル「Clipstral (Mistral Multimodal Embed)」をApache 2.0ライセンスで公開した。",
      "Prism MLがQwen3.5ベースの3値量子化モデル「Ternary-Bonsai-2-4B / 2-9B-gguf」を公開し、llama.cppなどでのローカル実行に対応した。",
      "Ollama v0.40.15プレリリース等でMiMo V2.6モデルのサポートが追加され、KoboldCpp v1.125.1ではInkling 2 Miniや音声認識・音声合成モデルの読み込みに対応した。",
      "Qwen3.8-27BおよびGemma 4などの新しいGGUF量子化モデルや、三値量子化のカスタムランタイム対応版が複数登場した。"
    ],
    "latest_findings": "今回の再調査では、Mistral AIによるオープンウェイトのマルチモーダル埋め込みモデル「Clipstral（Mistral Multimodal Embed）」の公開や、Prism MLによる3値量子化を採用した「Ternary-Bonsai-2-4B / 2-9B-gguf」の登場といった新しいオープンウェイトモデルの展開が確認されました。また、Qwen3.8-27BやGemma 4などの最新モデルをベースとした各種GGUF量子化モデルが相次いで公開されています。ランタイム面では、Ollama v0.40.15プレリリースがMiMo V2.6モデルに対応したほか、KoboldCpp v1.125.1がInkling 2 Miniや音声認識・合成モデルをサポートするなど、ローカルエコシステムにおける対応モデルとランタイム機能の拡充が大きく進展しています。",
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
      }
    ]
  },
  "#/guide/compare": {
    "title": "主要ローカルLLMモデル比較",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2026-12-02",
    "last_updated": "2026-12-02",
    "update_count": 4,
    "facts": [
      "Mistral AIが画像・動画・多言語テキストを統合する12億パラメータのオープンウェイト埋め込みモデル「Mistral Multimodal Embed（Clipstral）」をApache 2.0ライセンスで公開した。",
      "llama.cppがv1.0.0およびv1.1.0にメジャーアップデートされ、非推奨公開APIの削除、NextN/speculative APIの昇格、Inkling 2やDomyn Edge、Hy4 flashなどの新アーキテクチャや音声・TTSモデル群のサポート、自動パーテンソル量子化などが追加された。",
      "KoboldCpp v1.125.1がリリースされ、Inkling 2 MiniやXing 4.0などの新テキストモデルに加え、KokoroなどのTTSモデル、Qwen3ASR・SenseVoiceによる音声認識機能の読み込みに対応した。",
      "Qwen3.8-27BやQwen3.8-Flash-Next、Ternary-Bonsai-2（9B/27B）、phi-4などの多様な新モデルや、それらのGGUF・最適化版（UnslothレイアウトやROCmFPX、abliterated版など）の公開が相次いでいる。"
    ],
    "latest_findings": "今回の再調査では、ローカルAIエコシステム全体における重要なアップデートが複数確認されました。まず、Mistral AIによるオープンウェイトのマルチモーダル埋め込みモデル「Clipstral」の公開や、llama.cpp（v1.0.0〜v1.1.0）およびKoboldCpp（v1.125.1）の大型アップデートにより、新アーキテクチャや音声・TTSモデル、高度な推論・量子化機能のサポートが大幅に拡充されました。また、Qwen3.8-27B、Qwen3.8-Flash-Next、Ternary-Bonsai-2（9B/27B）、phi-4といった注目モデルの各種GGUF版や最適化バリアントが相次いで公開され、ローカル環境での選択肢と実行効率がさらに向上しています。",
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
      }
    ]
  },
  "#/guide/hardware": {
    "title": "自分のPCでどのモデルが動く？",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2026-12-02",
    "last_updated": "2026-12-02",
    "update_count": 4,
    "facts": [
      "llama.cppがv1.0.0およびv1.1.0にメジャーアップデートされ、非推奨だった旧`llama_batch` APIの削除や`llama_batch_ext`への移行、OCP FP8 KVキャッシュや音声・ビジョン・テキスト関連の新モデル（Inkling 2、Domyn Edge 4B、Hy4 flash、Kokoroなど）のサポート拡充が行われた",
      "Ollama v0.40.16およびv0.40.17プレビュー版が公開され、Apple SiliconにおけるQwen3.8 Flash Nextのメモリ最適化やVulkan統合GPUでのmmap採用、MLXの同時実行サポートが追加された",
      "KoboldCpp v1.125.1がリリースされ、Inkling 2 Miniなどの新規モデルに加え、KokoroなどのTTSモデル、Qwen3ASR、SenseVoiceの読み込みに対応した",
      "Prism MLおよび各開発者から、Qwen3.5ベースの3値量子化モデル「Ternary-Bonsai-2-9B-gguf」「Ternary-Bonsai-2-4B-gguf」「Ternary-Bonsai-1.7B-gguf」や、Qwen3.8-27B / Qwen3.8-Flash-Nextの各種GGUF量子化モデルが多数公開された",
      "llama-cpp-pythonのVulkan対応版（v0.3.37-vulkan）およびROCm対応版（v0.3.37-rocm72）がリリースされた"
    ],
    "latest_findings": "今回の定期再調査では、ローカルLLMランタイムおよび主要モデルのアップデートが多数確認されました。llama.cppはv1.0.0からv1.1.0へと進化し、旧`llama_batch` APIの廃止や`llama_batch_ext`への移行といった破壊的変更を含む大幅な刷新が行われ、Inkling 2やHy4 flashなどの新モデルや豊富な音声・ビジョンモデルがサポートされました。Ollamaもv0.40.16およびv0.40.17でApple SiliconやVulkan環境のメモリ最適化が進んでいます。また、KoboldCpp v1.125.1では音声認識やTTS機能の拡張が図られました。モデル面では、Prism MLによる「Ternary-Bonsai-2」シリーズの拡張（9B/4B/1.7B）や、Qwen3.8-27BおよびQwen3.8-Flash-NextのGGUF量子化版が続々と公開され、多様なハードウェア環境でのローカル実行の選択肢がさらに広がっています。",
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
      }
    ]
  },
  "#/guide/download": {
    "title": "モデルをダウンロードするとき何を選べばいい？",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2026-12-02",
    "last_updated": "2026-12-02",
    "update_count": 4,
    "facts": [
      "Mistral AIより、画像・動画・多言語テキストを単一の共有埋め込み空間に統合する12億パラメータのオープンウェイト埋め込みモデル「Mistral Multimodal Embed（Clipstral）」がApache 2.0ライセンスで公開された",
      "llama.cppがメジャーバージョンアップ（v1.0.0〜v1.1.0）を実施し、非推奨関数の削除、NextN/speculative APIの標準化、ホストメモリを活用するMoEエキスパートキャッシュやOCP FP8 KVキャッシュの導入が行われた",
      "「Qwen3.8-27B」「Xylolabs/phi-4-GGUF」「Xylolabs/gemma-4-31B-it-GGUF」「Ternary-Bonsai-2-9B-gguf」「Inkling 2 Mini」などの主要オープンモデルおよびその派生・量子化GGUF版が多数公開された",
      "KoboldCpp v1.125.1がリリースされ、Inkling 2 Miniや最新テキスト生成モデル、KokoroなどのTTSモデル、Qwen3ASR・SenseVoiceによる音声処理機能の読み込みに対応した"
    ],
    "latest_findings": "今回の定期再調査では、ローカルLLMエコシステムにおける重要なソフトウェアおよびモデルの更新が確認された。まず、llama.cppがv1.0.0からv1.1.0へとメジャーアップデートされ、旧APIの削除やNextN/speculative APIの昇格、OCP FP8 KVキャッシュの導入など、推論インフラの大きな刷新が行われた。また、KoboldCpp v1.125.1においても最新テキストモデルや各種音声・文字起こし（TTS/ASR）モデルへの対応が追加されている。モデル面では、Mistral AIによるマルチモーダル埋め込みモデル「Mistral Multimodal Embed（Clipstral）」の公開に加え、Qwen3.8-27B、phi-4、gemma-4、Ternary-Bonsai-2-9B、Inkling 2 Miniなどの主要モデルをベースとした各種GGUF量子化モデルや派生版が多数リリースされ、ローカル環境での選択肢がさらに拡充された。",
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
      }
    ]
  },
  "#/guide/troubleshoot": {
    "title": "トラブルシューティング",
    "first_published": "2026-08-26",
    "cadence_days": 30,
    "last_researched": "2026-12-02",
    "last_updated": "2026-12-02",
    "update_count": 4,
    "facts": [
      "llama.cpp v1.0.0およびv1.1.0がリリースされ、非推奨だったllama_batch APIのllama_batch_extへの移行や、複数アーキテクチャ・音声モデル（Kokoro、YuE2等）のサポート強化が行われた",
      "Ollama v0.40.15〜v0.40.19が順次リリースされ、llama-serverや内蔵llama.cppの更新、Metal環境でのmlxrunner履歴バッファのコンパクト化などが実施された",
      "KoboldCpp v1.125.1がリリースされ、Inkling 2 Miniなどの新規テキストモデルやKokoro等のTTSモデル、Qwen3ASR・SenseVoiceの読み込みに対応した"
    ],
    "latest_findings": "今回の再調査期間中における主要なローカルLLMランタイムおよびライブラリの更新として、llama.cppがv1.0.0およびv1.1.0へメジャーバージョンアップを果たし、非推奨となったllama_batch APIのllama_batch_extへの切り替えや各種音声・テキストモデルへの対応が進められました。また、Ollamaもv0.40.15からv0.40.19にかけて連続的なアップデートを行い、内蔵するllama-serverやllama.cppの追従、Apple Silicon（Metal）環境におけるmlxrunnerのメモリ効率・履歴バッファのコンパクト化などの最適化が図られています。さらに、KoboldCpp v1.125.1ではInkling 2 Miniや音声認識・合成モデルへの対応が追加され、ローカル環境でのマルチモーダルおよび音声機能の運用性が向上しています。",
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
