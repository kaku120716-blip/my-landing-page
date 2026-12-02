# 公開情報

公開確認日：2026-12-02

- Vercel：https://kurashitsugi-koumuten.vercel.app/
- GitHub Pages：https://kaku120716-blip.github.io/my-landing-page/kurashitsugi-koumuten/
- Vercelプロジェクト：kurashitsugi-koumuten
- Vercel初回公開のソース：cf13409c28e519c88eb81b6ebf9ae5e2cc1dd11a
- デプロイ：dpl_6ryh7VxgKEbbj9gB6uL2yhH35RT4（production / READY）

今回はVercelアカウントにGitHub Login Connectionが未設定だったため、node scripts/build-vercel.mjsで生成したdist内の49ファイルをAPIで直接アップロードしました。Vercel認証・パスワード保護は無効で、講師への共有にログインは不要です。

GitHubのmain更新は既存のGitHub Pagesへ自動反映されます。Vercelは今回直接公開したため、GitHub更新だけでは自動反映されません。更新時はdistを再生成して再デプロイするか、Vercel側でGitHubを連携し、README記載のRoot Directoryとvercel.jsonの設定を使用してください。

ヒーローの説明文とスライド操作をCTA後の通常フローへ変更し、固定高と絶対配置による重なりを修正しました。ブラウザー確認ツールが接続タイムアウトのため、変更後の実画面・操作確認は未実施です。
