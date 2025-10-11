---
title: "NFC(NDEFReader) 웹에서 사용하기"
subtitle: "Tag-Back 분실물 찾기 플랫폼 구현"
author: "@Kor-XCoder"
# description: ""
date: 2025-10-10
tags: ["Vue.js","Go", "Web", "Dev-Log"]
coverImage: "https://github.com/Kor-XCoder/clog-image/blob/main/tag-back/image.png?raw=true"
---

[결과물 레포지토리 링크](https://github.com/Kor-XCoder/tag-back)  
[결과물 링크](https://tag.coder.ac)

지인의 개인적 부탁으로 NFC 모듈을 이용한 분실물 찾기 서비스를 개발하게 되었다.

# 개발 과정
- 총 소요 기간: 2일

## 1. 개발 환경
프론트엔드로는 가장 익숙한 Vue.js를 선택.  
백엔드는 현재 배우고 있고, 문법이 깔끔한 Go의 [Fiber](https://gofiber.io/) v3과 [Ent. ORM](https://entgo.io/)을 사용하였다.  
큰 프로젝트가 아니었기에, 프론트와 백 레포지토리를 나누지 않고 하나의 레포지토리로 관리하였다.


## 2. 프론트엔드 개발
프론트엔드는 별도의 로그인이 필요하지 않고, NFC 태그를 등록하는 UI와 NFC 태그를 인식했을 때의 UI만 구현하면 되어 Figma 없이 바로 작업했다.  
- NFC 태그 인식 UI (/tag/:uuid)
![분실물 태그 인식 UI](https://github.com/Kor-XCoder/clog-image/blob/main/tag-back/image.png?raw=true)
- NFC 태그 등록 UI (/register/:uuid)
![분실물 태그 등록 UI](https://github.com/Kor-XCoder/clog-image/blob/main/tag-back/image-1.png?raw=true)

## 3. 백엔드 개발
작은 프로젝트라 백엔드 코드가 정리되지 않은 면이 있고, 보안도 상당히 취약하다. (/register에 대한 검증이 없음.)  
최소 기능 제품이라고 생각하면 될 것 같다.

DB는 PostgreSQL을 사용했다. 

백엔드는 /register, /info, /verify로 총 3개의 엔드포인트로 구성했다.  
- /register: DB에 등록되어 있는 태그에 정보(사용자의 연락처, 분실 메시지) 저장
- /info: DB에 등록되어 있는 태그의 정보를 가져옴
- /verify: 태그가 현재 어떤 상태인지(DB에 없는지, DB에 있지만 사용자 정보가 등록되지 않았는지, DB에 있고 사용자 정보가 등록되어 있는지) 반환

지금 보니 /verify는 필요 없을 것 같다. 다음부터는 모든 엔드포인트를 구상하고 코드로 들어가야겠다.

## 4. 테스트
쿠팡에서 NFC 스티커 10장을 사 테스트했다. (중국 등에서 직구하면 더 싸다.)  
NFC 스티커 안에는 평문 URL을 넣어 일반 스마트폰에서 갖다 대기만 하면 바로 브라우저가 열리면서 인식되도록 하였다.
iOS의 경우 Chrome 등의 웹 브라우저에서 NFC 모듈을 지원하지 않기에 이 방법이 더 나은 것 같다.
![iOS에서 NFC 스티커 인식](https://github.com/Kor-XCoder/clog-image/blob/main/tag-back/image-2.png?raw=true)

# 개발 후기
긴 추석 연휴에 간단히 하기 좋은 개발이었다. 특히, 처음 NFC 태그를 이용해 개발해봤는데, 상당히 재밌는 경험이었다.  
또, 다음부터는 백엔드 개발 전 어느 정도의 구조를 짜고 개발에 들어가야겠다.

