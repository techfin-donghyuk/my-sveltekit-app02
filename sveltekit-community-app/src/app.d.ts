declare global {
  namespace App {
    interface Locals {
      member?: {
        id: string;
        email: string;
        nickname: string;
        approvalStatus: 'pending' | 'approved' | 'rejected';
        isWithdrawn: boolean;
      };
      user?: unknown;
      session?: unknown;
      clientIp?: string;
    }
  }
}

export {};
