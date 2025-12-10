import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  compiler: {
    // styled-components를 사용 중이라면 이 옵션을 true로 설정
    styledComponents: true,
  },
}

export default nextConfig
