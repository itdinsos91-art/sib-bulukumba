import { db } from '@/lib/db';

export interface AuditLogOptions {
  userId: string;
  action: string;
  entity: string;
  entityId?: string;
  description: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, any>;
}

/**
 * Log an audit action asynchronously
 * This function doesn't await the database write to avoid blocking the main request
 */
export async function logAuditAction(options: AuditLogOptions): Promise<void> {
  try {
    await db.auditLog.create({
      data: {
        userId: options.userId,
        action: options.action,
        entity: options.entity,
        entityId: options.entityId,
        description: options.description,
        ipAddress: options.ipAddress,
        userAgent: options.userAgent,
        metadata: options.metadata ? JSON.stringify(options.metadata) : null,
      },
    });
  } catch (error) {
    console.error('Failed to log audit action:', error);
    // Don't throw error - audit logging failure should not break the main application
  }
}

/**
 * Common audit log actions
 */
export const AuditActions = {
  USER_CREATE: 'CREATE_USER',
  USER_UPDATE: 'UPDATE_USER',
  USER_DELETE: 'DELETE_USER',
  USER_LOGIN: 'LOGIN',
  USER_LOGOUT: 'LOGOUT',

  INNOVATION_CREATE: 'CREATE_INNOVATION',
  INNOVATION_UPDATE: 'UPDATE_INNOVATION',
  INNOVATION_DELETE: 'DELETE_INNOVATION',
  INNOVATION_SUBMIT: 'SUBMIT_INNOVATION',

  EVALUATION_CREATE: 'CREATE_EVALUATION',
  EVALUATION_UPDATE: 'UPDATE_EVALUATION',
  EVALUATION_DELETE: 'DELETE_EVALUATION',
  EVALUATION_SUBMIT: 'SUBMIT_EVALUATION',

  DOCUMENT_UPLOAD: 'UPLOAD_DOCUMENT',
  DOCUMENT_DOWNLOAD: 'DOWNLOAD_DOCUMENT',
  DOCUMENT_DELETE: 'DELETE_DOCUMENT',

  NOTIFICATION_CREATE: 'CREATE_NOTIFICATION',
  NOTIFICATION_READ: 'READ_NOTIFICATION',
  NOTIFICATION_DELETE: 'DELETE_NOTIFICATION',

  MESSAGE_SEND: 'SEND_MESSAGE',
  MESSAGE_READ: 'READ_MESSAGE',

  SETTINGS_UPDATE: 'UPDATE_SETTINGS',
  SYSTEM_CONFIG_UPDATE: 'UPDATE_SYSTEM_CONFIG',
} as const;

/**
 * Common audit log entities
 */
export const AuditEntities = {
  USER: 'User',
  INNOVATION: 'Innovation',
  EVALUATION: 'Evaluation',
  DOCUMENT: 'Document',
  NOTIFICATION: 'Notification',
  MESSAGE: 'Message',
  SETTINGS: 'Settings',
  SYSTEM: 'System',
} as const;
