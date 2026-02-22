declare global {
  namespace App {
    interface Locals {
      admin?: {
        id: string;
        loginId: string;
        nickname: string;
        isActive: boolean;
      };
      user?: unknown;
      session?: unknown;
      clientIp?: string;
    }
  }
}

export {};
