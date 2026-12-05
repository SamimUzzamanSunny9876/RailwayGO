
import { ObjectId } from 'mongodb';
import { db } from '../../config/db.ts';

export type PaymentGateway = 'sslcommerz';

export type PaymentOutcome =
  | 'initiated'
  | 'pending'
  | 'success'
  | 'failed'
  | 'cancelled'
  | 'unknown'
  | 'TBD';

export type VerificationMethod =
  | 'ipn'
  | 'server_validation'
  | 'webhook'
  | 'manual_reconcile';

export interface PaymentAmount {
  value: string;
  scale?: number;
}

export interface PaymentVerification {
  verified: boolean;
  verifiedAt: Date | null;
  method: VerificationMethod | null;
  resultCode?: string;
}

export interface IPaymentTransaction {
  _id: string;
  bookingId: ObjectId;
  idempotencyKey: string;
  gateway: PaymentGateway;
  gatewaySessionId: string | null;
  gatewayTransactionRef: string | null;
  amount: PaymentAmount | string | number | null;
  currency: string | null;
  outcome: PaymentOutcome;
  verification?: PaymentVerification;
  rawEventRefs?: ObjectId[];
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export const paymentCollection = db.collection<IPaymentTransaction>('paymentTransactions')