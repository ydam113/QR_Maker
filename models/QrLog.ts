// models/QrLog.ts
import mongoose, { Schema, model, models, Document, Model } from 'mongoose'

// 타입스크립트 인터페이스 정의 (선택사항이지만 추천)
export interface IQrLog {
  productName: string
  barcode: string
  entryDate: string
  expireDate: string
  quantity: number
  scannedAt?: Date
}

const QrLogSchema = new Schema({
  productName: { type: String, required: true },
  barcode: { type: String, required: true },
  entryDate: { type: String, required: true },
  expireDate: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  scannedAt: { type: Date, default: Date.now },
})

const QrLog = models.QrLog || model('QrLog', QrLogSchema)

export default QrLog
