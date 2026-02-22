# sveltekit-community-admin-workspace

공유 PostgreSQL/Redis를 사용하는 커뮤니티 앱 + 관리자 앱 모노레포입니다.

## 패키지

- `sveltekit-community-app`: 커뮤니티 게시판 앱
- `sveltekit-admin-app`: 관리자 전용 앱
- `packages/shared-core`: 공유 Drizzle 스키마/시드/보안/Redis/이미지 정책

## 빠른 시작

```bash
pnpm install
pnpm db:push
pnpm seed:boards
pnpm seed:admin
pnpm --filter sveltekit-community-app dev
pnpm --filter sveltekit-admin-app dev
```

## 루트 스크립트

- `pnpm check`
- `pnpm test`
- `pnpm db:generate`
- `pnpm db:migrate`
- `pnpm db:push`
- `pnpm seed:boards`
- `pnpm seed:admin`

## 필수 환경변수

각 앱 `.env.example` 참고:

- `DATABASE_URL`
- `REDIS_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `UPLOAD_BASE_DIR`

커뮤니티 앱 추가:

- `RESEND_API_KEY`
- `MAIL_FROM`

관리자 시드 추가:

- `SEED_ADMIN_LOGIN_ID`
- `SEED_ADMIN_PASSWORD`
