'use client'

import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'

export default function ScanQRPage() {
  const [result, setResult] = useState<any>(null)
  const scannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!scannerRef.current) return

    const scanner = new Html5Qrcode('qr-reader')

    scanner.start(
      { facingMode: 'environment' }, // 후면 카메라
      { fps: 10, qrbox: 250 }, // 스캔 박스 크기
      (decodedText) => {
        try {
          const data = JSON.parse(decodedText)
          setResult(data)
        } catch {
          console.log('QR 데이터 파싱 실패')
        }
      },
      (err) => {
        // 스캔 실패 로그 (무시 가능)
      }
    )

    // 페이지 나가면 카메라 자동 OFF
    return () => {
      scanner.stop().catch(() => {})
    }
  }, [])

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 24, fontWeight: 'bold' }}>QR 스캔</h1>

      {/* 카메라 출력 위치 */}
      <div
        id="qr-reader"
        ref={scannerRef}
        style={{ width: 300, height: 300 }}
      ></div>

      {/* 스캔 결과 출력 */}
      {result && (
        <div style={{ marginTop: 20, fontSize: 18 }}>
          <p>이름: {result.name}</p>
          <p>유통기한: {result.expiry}</p>
          <p>입고날짜: {result.stockDate}</p>
          <p>수량: {result.quantity}</p>
        </div>
      )}
    </div>
  )
}
