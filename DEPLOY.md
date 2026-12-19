# Деплой: Vercel, GitHub, GitVerse

## 1. Vercel

Конфигурация уже настроена в `vercel.json`. Конфликт зависимостей `esbuild` с `vite@8` исправлен (`"esbuild": "^0.28.0"` в `package.json`).

1. Запушьте изменения в GitHub-репозиторий (`main`).
2. Vercel автоматически запустит `npm install` → `npm run build` и опубликует `dist/`.
3. Требуемая версия Node.js указана в `package.json` (`>=20.19.0`).

## 2. GitHub (GitHub Pages)

Workflow находится в `.github/workflows/deploy.yml`.

1. В репозитории на GitHub откройте **Settings → Pages**.
2. В поле **Source** выберите **GitHub Actions**.
3. При каждом пуше в `main` сайт соберётся с `VITE_BASE_PATH=/<имя-репозитория>/` и автоматически опубликуется (все пути к `/photos/...` корректно резолвятся через `src/lib/asset.ts`).

## 3. GitVerse

Workflow находится в `.gitverse/workflows/deploy.yml`.

1. Создайте репозиторий на GitVerse (или настройте зеркалирование из GitHub).
2. При необходимости задайте переменную репозитория `VITE_BASE_PATH` (например, `/<имя-репозитория>/` для публикации в подпапке; по умолчанию `/`).
3. При пуше в `main` GitVerse выполнит проверку типов (`npm run lint`), сборку (`npm run build`) и сохранит артефакт `dist`.

## Одновременный push в GitHub и GitVerse

```bash
git remote add gitverse https://gitverse.ru/<ваш-логин>/<ваш-репозиторий>.git
git push origin main
git push gitverse main
```
