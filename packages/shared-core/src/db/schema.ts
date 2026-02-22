import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
  varchar,
  bigint
} from 'drizzle-orm/pg-core';

export const memberApprovalStatusEnum = pgEnum('member_approval_status', ['pending', 'approved', 'rejected']);
export const postStatusEnum = pgEnum('post_status', ['draft', 'published', 'member_deleted', 'admin_deleted']);
export const noticeStatusEnum = pgEnum('notice_status', ['draft', 'published', 'deleted']);

export const members = pgTable(
  'members',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    email: varchar('email', { length: 320 }).notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    nickname: varchar('nickname', { length: 40 }).notNull().unique(),
    countryCode: varchar('country_code', { length: 2 }).notNull(),
    languageCode: varchar('language_code', { length: 5 }).notNull(),
    profileImageId: uuid('profile_image_id'),
    approvalStatus: memberApprovalStatusEnum('approval_status').notNull().default('pending'),
    isWithdrawn: boolean('is_withdrawn').notNull().default(false),
    isEmailVerified: boolean('is_email_verified').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [index('members_created_at_idx').on(table.createdAt)]
);

export const admins = pgTable(
  'admins',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    loginId: varchar('login_id', { length: 100 }).notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    nickname: varchar('nickname', { length: 40 }).notNull().unique(),
    countryCode: varchar('country_code', { length: 2 }).notNull(),
    languageCode: varchar('language_code', { length: 5 }).notNull(),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [index('admins_created_at_idx').on(table.createdAt)]
);

export const boards = pgTable('boards', {
  id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
  i18nKey: varchar('i18n_key', { length: 100 }).notNull().unique(),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const posts = pgTable(
  'posts',
  {
    id: varchar('id', { length: 26 }).primaryKey(),
    boardId: integer('board_id')
      .notNull()
      .references(() => boards.id, { onDelete: 'restrict' }),
    authorMemberId: uuid('author_member_id').references(() => members.id, { onDelete: 'set null' }),
    title: varchar('title', { length: 200 }).notNull(),
    bodyMarkdown: text('body_markdown').notNull(),
    status: postStatusEnum('status').notNull().default('draft'),
    likes: integer('likes').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    index('posts_board_status_created_idx').on(table.boardId, table.status, table.createdAt),
    index('posts_author_created_idx').on(table.authorMemberId, table.createdAt)
  ]
);

export const likes = pgTable(
  'likes',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    memberId: uuid('member_id')
      .notNull()
      .references(() => members.id, { onDelete: 'cascade' }),
    postId: varchar('post_id', { length: 26 })
      .notNull()
      .references(() => posts.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [unique('likes_member_post_unique').on(table.memberId, table.postId)]
);

export const notices = pgTable('notices', {
  id: varchar('id', { length: 26 }).primaryKey(),
  status: noticeStatusEnum('status').notNull().default('draft'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
});

export const noticeTranslations = pgTable(
  'notice_translations',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    languageCode: varchar('language_code', { length: 5 }).notNull(),
    noticeId: varchar('notice_id', { length: 26 })
      .notNull()
      .references(() => notices.id, { onDelete: 'cascade' }),
    authorAdminId: uuid('author_admin_id')
      .notNull()
      .references(() => admins.id, { onDelete: 'restrict' }),
    title: varchar('title', { length: 200 }).notNull(),
    bodyMarkdown: text('body_markdown').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    unique('notice_translations_notice_lang_unique').on(table.noticeId, table.languageCode),
    index('notice_translations_notice_idx').on(table.noticeId)
  ]
);

export const images = pgTable(
  'images',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    postId: varchar('post_id', { length: 26 }).references(() => posts.id, { onDelete: 'set null' }),
    noticeId: varchar('notice_id', { length: 26 }).references(() => notices.id, { onDelete: 'set null' }),
    authorMemberId: uuid('author_member_id').references(() => members.id, { onDelete: 'set null' }),
    authorAdminId: uuid('author_admin_id').references(() => admins.id, { onDelete: 'set null' }),
    storagePath: text('storage_path').notNull(),
    mimeType: varchar('mime_type', { length: 100 }).notNull(),
    sizeBytes: bigint('size_bytes', { mode: 'number' }).notNull(),
    width: integer('width').notNull(),
    height: integer('height').notNull(),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    index('images_post_idx').on(table.postId),
    index('images_notice_idx').on(table.noticeId),
    index('images_member_idx').on(table.authorMemberId),
    index('images_admin_idx').on(table.authorAdminId)
  ]
);

export const ipDenylistForCommunity = pgTable('ip_denylist_for_community', {
  id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
  ip: varchar('ip', { length: 64 }).notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const ipAllowlistForAdmin = pgTable('ip_allowlist_for_admin', {
  id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
  ip: varchar('ip', { length: 64 }).notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const sharedSchema = {
  members,
  admins,
  boards,
  posts,
  likes,
  notices,
  noticeTranslations,
  images,
  ipDenylistForCommunity,
  ipAllowlistForAdmin
};
