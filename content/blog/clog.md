---
title: "클로그 개발 과정"
subtitle: "개인 블로그 구축 과정 소개"
author: "@Kor-XCoder"
# description: ""
date: 2025-10-10
tags: ["Nuxt.js", "Web", "Dev-Log"]
---

[결과물 레포지토리 링크](https://github.com/Kor-XCoder/clog)  
[결과물 링크](https://coder.ac) (현재 페이지)

개발하는 프로젝트들을 단순히 개발만 하고 깃허브에 놔두기엔 조금 아쉽다는 생각이 들었다.  
그래서, 개인 블로그를 만들었다.  

# 개발 과정
## 1. 언어 및 프레임워크 선택
처음에는 가장 익숙한 Vue.js와 백엔드 서버를 따로 구축하려 했지만, 블로그의 특성 상 CSR(Client Side Rendering)을 할 필요 없이 정적으로 미리 렌더링해놓은 페이지를 주는 것이 성능과 속도 면에서 나을 것이라 판단해 SSG(Static Side Generation)으로 결정했다.  
따라서, Vue.js를 기반으로 SSR과 CSR을 지원하는 [Nuxt](https://nuxt.com/)를 사용했다.
<img src="https://i.namu.wiki/i/w1PlX-rf6SBiS7LcTAKmHHMJW6hd-V3zzvKZQjkboDYOsqk-Isgkw2mPKhVbthAzWk97r3tElyDKsl8OYX4Rn3sx1pko_6f6AQDt51-LosiD3Ir2vyoEVB2T_m0ODKzF0_Emrk44bnIq14GqO5RQwA.svg" width="50%" height="50%"/>

## 2. 블로그 구조
일반 텍스트만 써놓은 블로그는 가독성 측면에서도 좋지 않고, 그렇다고 블로그 글을 쓸 때 마다 HTML 코드를 짜자니 부담스러웠다. 그래서 app/content 밑에 여러 태그와 이미지 등의 문법을 제공하는 마크다운 파일을 생성하고, 블로그 글이 업데이트 될 때 마다 Cloudflare Pages로 nuxt generate하여 마크다운을 정적 html 파일로 변환하기로 했다.  




