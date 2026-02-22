import { z } from 'zod';

export const memberApprovalStatusValues = ['pending', 'approved', 'rejected'] as const;
export const postStatusValues = ['draft', 'published', 'member_deleted', 'admin_deleted'] as const;
export const noticeStatusValues = ['draft', 'published', 'deleted'] as const;

export type MemberApprovalStatus = (typeof memberApprovalStatusValues)[number];
export type PostStatus = (typeof postStatusValues)[number];
export type NoticeStatus = (typeof noticeStatusValues)[number];

export const createMemberInputSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  nickname: z.string().min(2).max(40),
  countryCode: z.string().length(2),
  languageCode: z.enum(['en', 'ko', 'ja']),
  profileImageId: z.uuid().optional()
});

export const updateProfileInputSchema = z.object({
  nickname: z.string().min(2).max(40).optional(),
  countryCode: z.string().length(2).optional(),
  languageCode: z.enum(['en', 'ko', 'ja']).optional(),
  profileImageId: z.uuid().nullable().optional()
});

export const createPostInputSchema = z.object({
  boardId: z.number().int().positive(),
  title: z.string().min(1).max(200),
  bodyMarkdown: z.string().min(1),
  status: z.enum(postStatusValues).default('draft')
});

export type CreateMemberInput = z.infer<typeof createMemberInputSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileInputSchema>;
export type CreatePostInput = z.infer<typeof createPostInputSchema>;

export type IpPolicyDecision = {
  ip: string;
  allowed: boolean;
  reason?: string;
};

export type ImageVariant = 'community-post' | 'admin-notice' | 'member-profile';
