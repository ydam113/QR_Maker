'use client'

import { useState } from 'react'
import QRCode from 'qrcode'

export default function GenerateQRPage() {
  const [productName, setName] = useState('')
  const [barcode, setBarcode] = useState('')
  const [entryDate, setEntryDate] = useState('')
  const [expireDate, setExpireDate] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [qrImage, setQrImage] = useState<string>('')

  const generateQR = async () => {
    // QR에 넣을 데이터
    const data = {
      productName,
      barcode,
      price: Number(price),
      entryDate,
      expireDate,
      quantity: Number(quantity),
    }

    // JSON 문자열로 변환
    const jsonData = JSON.stringify(data)

    try {
      const url = await QRCode.toDataURL(jsonData)
      setQrImage(url)
    } catch (err) {
      console.error('QR 생성 실패:', err)
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 'bold' }}>QR 생성 (입고용)</h1>

      {/* 입력창 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          marginTop: 16,
        }}
      >
        <input
          placeholder="제품명 (예: 코카콜라)"
          value={productName}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 8 }}
        />
        {/* [추가] 바코드 입력 필드 */}
        <input
          placeholder="바코드 (예: 8801234567890)"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          style={{ padding: 8, backgroundColor: '#f0f9ff' }} // 강조 표시
        />
        <input
          placeholder="입고날짜 (예: 2024-05-20)"
          value={entryDate}
          onChange={(e) => setEntryDate(e.target.value)}
          style={{ padding: 8 }}
        />
        <input
          placeholder="유통기한 (예: 2025-05-20)"
          value={expireDate}
          onChange={(e) => setExpireDate(e.target.value)}
          style={{ padding: 8 }}
        />
        <input
          placeholder="가격 (예: 1000)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ padding: 8 }}
        />
        <input
          placeholder="수량 (예: 10)"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={{ padding: 8 }}
        />
      </div>

      {/* 버튼 */}
      <button
        onClick={generateQR}
        style={{
          marginTop: 20,
          padding: '8px 16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
        }}
      >
        QR 만들기
      </button>

      {/* 생성된 QR 표시 */}
      {qrImage && (
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <h3 style={{ marginBottom: 10 }}>생성된 QR 코드</h3>
          <img
            src={qrImage}
            alt="Generated QR"
            width={200}
            style={{ border: '1px solid #ddd' }}
          />
          <br />
          <a
            href={qrImage}
            download={`${productName}_QR.png`}
            style={{
              marginTop: 12,
              display: 'inline-block',
              textDecoration: 'none',
              color: '#0070f3',
            }}
          >
            이미지 다운로드
          </a>
        </div>
      )}
    </div>
  )
}
