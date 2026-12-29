# CLAUDE.md

이 파일은 Claude Code가 프로젝트를 이해하는 데 사용하는 컨텍스트 문서입니다.

## 프로젝트 개요

Jekyll 기반 개인 기술 블로그 (GitHub Pages)

- **URL**: https://khjzzm.github.io/
- **테마**: [no-style-please](https://github.com/riggraz/no-style-please) - 미니멀리스트 테마 (커스텀 확장)
- **언어**: 한국어
- **폰트**: Pretendard (CDN)

## 기술 스택

- Jekyll 3.9.x
- Ruby (Gemfile 기반)
- GitHub Pages 호스팅
- SCSS (압축 모드)
- Liquid 템플릿

## 디렉토리 구조

```
├── _posts/          # 블로그 포스트 (Markdown)
│   ├── retrospect/       # category: commit (회고)
│   ├── devlog/           # category: devlog
│   └── nihongo/          # category: nihongo
├── _layouts/        # 페이지 레이아웃 템플릿
│   ├── default.html
│   ├── home.html         # 홈 (메뉴 섹션 + 태그 클라우드 + 링크)
│   ├── post.html         # 포스트 (TOC, 진행률 바, 관련 글, 댓글, 이전/다음)
│   ├── page.html
│   ├── archive.html      # 전체/카테고리별 목록 (which_category)
│   └── tags.html         # 태그별 포스트 목록
├── _includes/       # 재사용 컴포넌트
│   ├── head.html         # <head> 태그, 폰트/CSS 로드 (SEO 메타는 jekyll-seo-tag)
│   ├── post_list.html    # 포스트 목록 컴포넌트
│   ├── menu_item.html    # 홈 메뉴 섹션 렌더링 (_data/menu.yml)
│   ├── toc.html          # 목차 (Table of Contents)
│   ├── related-posts.html # 관련 글 추천
│   ├── reading-time.html # 예상 읽기 시간
│   ├── breadcrumbs.html  # 브레드크럼
│   ├── tag_cloud.html    # 홈 태그 클라우드
│   ├── comments.html     # giscus 댓글
│   └── back_link.html    # "이전" 링크
├── _sass/           # SASS 스타일시트
│   └── no-style-please.scss  # 기본 테마 변수 및 스타일
├── _data/           # 데이터 파일
│   └── menu.yml          # 홈 화면 섹션 구성
├── assets/
│   ├── css/main.scss     # 메인 스타일시트 (커스텀 확장)
│   └── js/
│       ├── code-copy.js  # 코드 복사 버튼
│       └── search.js     # 검색 기능
├── search.json      # 검색 인덱스 (포스트 본문 전체)
├── archive.md, *-archive.md  # 전체/카테고리별 아카이브 페이지
├── _config.yml      # Jekyll 설정
└── Gemfile          # Ruby 의존성
```

## 포스트 작성 규칙

### Front Matter 형식
```yaml
---
layout: post
title: 제목
tags: [tag1, tag2]
---
```

### 카테고리 (선택적)
| 카테고리 | 홈 섹션 | 폴더 |
|----------|---------|------|
| `commit` | 커밋된 시간들 (회고) | `_posts/retrospect/` |
| `devlog` | 컴파일되지 않는 이야기 | `_posts/devlog/` |
| `nihongo` | 일본어 공부 기록 | `_posts/nihongo/` |

카테고리 포스트는 위 폴더에 두고 front matter에도 `category`를 명시합니다. (`commit`만 폴더명이 `retrospect`로 다름)
카테고리 없는 일반 기술 포스트는 `_posts/` 바로 아래에 두고 `tags` 를 반드시 붙입니다. (카테고리 포스트는 태그 생략 가능)

### 회고 포스트 (`commit` 카테고리)
매년 두 개를 씁니다.

| 파일 | 제목 | 내용 |
|------|------|------|
| `YYYY-12-31-retrospect.md` | 사진으로 보는 YYYY년 | 월별 `## N월` 아래 `assets/image/YYYY/MM-N.jpg` 나열 |
| `(YYYY+1)-01-01-a-look-back-at-YYYY.md` | 없음 (파일명에서 "A Look Back At YYYY" 자동 생성) | `assets/image/wakatime/YYYY.png` 한 장 |

### 태그 체계 (정형화됨)
아래 목록에 있는 태그만 사용합니다. 모두 소문자 kebab-case.

**기본 태그** — 포스트마다 최소 1개

| 태그 | 용도 |
|------|------|
| `java` | Java 언어, JVM |
| `kotlin` | Kotlin 언어, 코루틴 |
| `spring` | Spring 프레임워크 (Spring Boot 포함) |
| `jpa` | JPA/ORM |
| `design-pattern` | 디자인패턴 |
| `database` | DB 일반, 트랜잭션 |
| `javascript` | JS/프론트엔드 |
| `performance` | 성능 최적화 |
| `aws` | AWS 서비스 |
| `architecture` | 설계/클린코드/API 설계 |
| `testing` | 테스트 |
| `git` | 버전관리 |
| `devops` | 인프라, CI/CD |
| `algorithm` | 알고리즘 문제 풀이 |
| `tools` | 에디터, 키보드, 협업 도구 등 개발 환경 |
| `essay` | 비기술 글, 컨퍼런스 후기 |

**세부 태그** — 해당 기술이 글의 주제일 때만 추가

| 태그 | 용도 |
|------|------|
| `spring-batch` | Spring Batch |
| `webflux` | Spring WebFlux, 리액티브 |
| `security` | 인증/인가, Spring Security |
| `oauth2`, `jwt` | OAuth2 / JWT |
| `mybatis`, `jooq` | 데이터 접근 기술 |
| `postgresql`, `redis` | 특정 저장소 |
| `docker`, `kubernetes`, `jenkins`, `gradle` | 빌드/배포 도구 |
| `msa` | 마이크로서비스 |
| `concurrency` | 동시성, 스레드 |
| `refactoring` | 리팩토링 기록 |
| `review` | 코드/장애 리뷰 |

1회용 태그는 만들지 않습니다. 위 목록에 없으면 가장 가까운 기본 태그를 쓰고, 같은 주제의 글이 2개 이상 쌓일 때 목록에 추가합니다.

## 로컬 개발

### Docker로 실행 (권장)
GitHub Pages 와 같은 gem 구성(`github-pages`)으로 실행합니다.
```bash
docker run --rm -it -v "$(pwd)":/site -p 4000:4000 ruby:3.1   sh -c "gem install github-pages --no-document && cd /tmp && jekyll serve -s /site -d /tmp/_site --host 0.0.0.0 --force_polling"
```
- 첫 실행은 gem 설치로 1~2분 소요
- `cd /tmp` 는 프로젝트의 Gemfile(gemspec, Jekyll 3.9 고정)을 Bundler 가 읽지 않게 하기 위함
- `bretfisher/jekyll-serve` 이미지는 Ruby 4.0 이라 Jekyll 3.9 와 맞지 않아 실패함 (사용 금지)

### Ruby로 실행
```bash
bundle install
bundle exec jekyll serve
```

접속: http://localhost:4000

## 블로그 기능

### 포스트 기능
- **목차 (TOC)**: h2, h3 헤딩 자동 추출, 기본 접힘 상태 (`_includes/toc.html`)
- **읽기 진행률 바**: 스크롤 위치 기반 상단 프로그레스 바
- **관련 글 추천**: 공통 태그가 많은 순 → 최신 순으로 최대 4개 (`_includes/related-posts.html`)
- **읽기 시간**: 공백 제외 글자 수 ÷ 500자/분, 올림 (`_includes/reading-time.html`)
- **댓글**: giscus (GitHub Discussions `Comments` 카테고리, `_includes/comments.html`)
- **브레드크럼**: 홈 > 포스트 > 제목 (`_includes/breadcrumbs.html`)
- **코드 복사 버튼**: 코드 블록 호버 시 복사 버튼 표시

### 검색 기능
- `/search/` (`search.html`): 전체 포스트 검색
- `search.json`: 빌드 시 생성되는 인덱스 (포스트 본문 전체 포함)
- `assets/js/search.js`: 클라이언트 사이드 검색, 결과에는 첫 매치 주변 발췌문 표시
- 제목(10점), 태그(5점), 본문(1점) 가중치

### 네비게이션
- 사이트 헤더 우측 검색 아이콘
- 포스트 하단 이전/다음 글 네비게이션
- 태그 페이지 (`/tags.html`)
- 아카이브: `/archive.html`, `/commit-archive.html`, `/devlog-archive.html`, `/nihongo-archive.html`

### SEO / 설정
- description, Open Graph, Twitter 카드, canonical 은 `jekyll-seo-tag` 가 출력 (`head.html` 에 직접 쓰지 않음)
- `_config.yml`: `url` 은 끝 슬래시 없이, `baseurl` 은 빈 문자열. 내부 링크는 `relative_url` 필터 사용
- `future: true`: 미래 날짜 포스트도 빌드/노출됨

## 스타일 가이드

### CSS 변수 (no-style-please.scss)
```scss
--fg: black;        // 텍스트 색상 (다크모드: #e0e0e0)
--bg: white;        // 배경색 (다크모드: #1a1a1a)
--link: #007acc;    // 링크 색상 (다크모드: #6db3f2)
--border: black;    // 테두리 색상 (다크모드: #555)
```

### 주요 스타일 클래스 (main.scss)
- `.post-content`: 본문 스타일 (font-size: 1.0625rem, line-height: 1.7)
- `.post-list`, `.post-item`: 포스트 목록 (컴팩트, 구분선)
- `.toc`: 목차 박스
- `.related-posts`: 관련 글 섹션
- `pre.highlight`: 코드 블록 (VS Code Dark+ 계열, 구문 강조 색은 `main.scss` 끝의 `.highlight` 규칙). 줄바꿈 없이 가로 스크롤
- `code`: 인라인 코드 (핑크색 하이라이트)

### 레이아웃 폭
- `default.html` 이 래퍼에 `w w-<layout>` 클래스를 붙임 (`w-home`, `w-post`, `w-tags` 등)
- 홈(`w-home`): 최대 1100px, 글 목록 + 태그 사이드바 2단
- 글·목록·검색 페이지: 최대 760px (한 줄 한글 40자 안팎)
- 구분선과 표 테두리는 `--line`, 표 머리글 배경은 `--surface` 변수 사용 (순검정 선 금지)
- 본문 제목 크기: 글 제목 2rem, h2 1.5rem, h3 1.25rem

### 반응형 브레이크포인트
- Ultra-wide: 1400px+
- Large Desktop: 1200px - 1399px
- Desktop: 1025px - 1199px
- Tablet: 768px - 1024px
- Mobile Large: 480px - 767px
- Mobile Small: 479px 이하

## 포스트 작성 시 주의사항

### 마크다운 테이블
테이블 구분선 너비를 콘텐츠에 맞게 조정:
```markdown
| 컬럼1 | 컬럼2 | 컬럼3 |
|-------|-------|-------|
| 내용  | 내용  | 내용  |
```
- 제목 위에 빈 줄 추가 필요
- 긴 콘텐츠가 있는 컬럼은 구분선(---)을 더 길게

### 헤딩 구조 (TOC용)
- h2: 주요 섹션
- h3: 하위 섹션
- h2/h3가 2개 미만이면 TOC 숨김

## 주의사항

- 새 태그 추가 시 위 태그 체계를 따를 것
- 포스트 파일명: `YYYY-MM-DD-slug.md` 형식
- 이미지는 `assets/` 디렉토리에 저장
- 회고 사진은 `assets/image/<연도>/MM-N.jpg` (월 2자리, 순번 1부터, 소문자 확장자)
- 사진은 올리기 전에 긴 변 1600px 이하로 줄일 것 (원본 그대로 올리면 장당 수 MB)
  `ffmpeg -i in.jpg -vf "scale='if(gte(iw,ih),1600,-2)':'if(gte(iw,ih),-2,1600)'" -q:v 3 -map_metadata -1 out.jpg`
- 본문 `<img>` 에는 `post.html` 이 `loading="lazy"` 를 자동으로 붙임
- 다크 모드 지원: `prefers-color-scheme: dark` 및 `body[a="dark"]`
