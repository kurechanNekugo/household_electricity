# AGENTS.md

## Purpose

このプロジェクトは、家の電気代・電力量を可視化する Expo/React Native アプリ。

## Rules

- 回答は日本語
- まず現状把握し、必要なら計画を出してから編集
- 変更は最小差分
- 既存の責務分割を維持する
- UI状態不整合を修正した場合は、可能なら再発防止テストを追加する
- テストは既存の Jest / react-test-renderer 構成を優先する
- 修正後は `npm test -- --runInBand` と `npx tsc --noEmit` を実行する
- 実機確認が必要な点は、手動確認項目として明示する

## Commands

- test: npm test -- --runInBand
- typecheck: npx tsc --noEmit
