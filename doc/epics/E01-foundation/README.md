# E01 · Инфраструктура проекта

[К плану](../../plan.md)

**Статус** — в работе

## Ожидаемый результат

Из корня npm workspaces запускаются React с FSD, API на Fastify и тесты. API подключается к PostgreSQL. Личная история исключена из Git.

## Навыки

В .agents/skills/ установлены шесть внешних навыков и локальный x-poker-review. Зависимости приложения устанавливаем при реализации соответствующих фич.

- Планирование и реализацию историй описывает AGENTS.md. Для ревью используем x-poker-review. Для TypeScript и Drizzle пока используем правила проекта и автоматические проверки.
- F02–F03 — [feature-sliced-design](https://github.com/feature-sliced/skills/tree/master/feature-sliced-design) для границ слоёв и импортов.
- F04 — [fastify-best-practices](https://github.com/mcollina/skills/tree/main/skills/fastify) для API.
- F03 и F06 — [playwright](https://github.com/openai/skills/tree/main/skills/.curated/playwright) для интерактивной проверки интерфейса. В Windows запускать из корня проекта в Git Bash через `bash .agents/skills/playwright/scripts/playwright_cli.sh` при наличии npx. Навык установлен в проекте, поэтому вместо глобального пути к скрипту используй этот локальный путь.
- F03 — [vercel-react-best-practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) для производительности React. Рекомендации для Next.js к проекту не относятся.
- F05 — [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/blob/main/skills/supabase-postgres-best-practices/SKILL.md) для схем и запросов PostgreSQL. Применяем только к локальной БД.
- F06 — [vitest](https://github.com/antfu/skills/blob/main/skills/vitest/SKILL.md) для тестов, фикстур и покрытия. Перед установкой сверить с выбранной версией Vitest.
- F08 — [gh-fix-ci](https://github.com/openai/skills/blob/main/skills/.curated/gh-fix-ci/SKILL.md) пригодится при сбоях проверок pull request. Первичную настройку CI выполняем без него.

## Фичи

- [E01-F01 · Монорепозиторий](F01-monorepo.md) — выполнена. Чистая установка и сборка трёх рабочих областей проверены.
- [E01-F02 · Качество кода](F02-quality.md) — выполнена. Проверены форматирование, линтинг, типы, границы FSD, подготовленные изменения и локальная защита main.
- [E01-F03 · Клиентское приложение](F03-frontend.md)
- [E01-F04 · Серверное приложение](F04-backend.md)
- [E01-F05 · База данных](F05-database.md)
- [E01-F06 · Тестирование](F06-testing.md)
- [E01-F07 · Локальное окружение](F07-local-environment.md)
- [E01-F08 · Непрерывная интеграция](F08-ci.md)

PostgreSQL запускается через Docker Compose. Локально Husky и lint-staged проверяют файлы перед коммитом. GitHub Actions проверяет весь проект при push и создании или обновлении pull request.
