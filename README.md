# kimhyunjin dev blog

열정X 목표X 시스템O

Jekyll 기반 개인 기술 블로그입니다. `main` 브랜치에 푸시하면 GitHub Pages 가 자동으로 배포합니다.

- 사이트: https://khjzzm.github.io
- 테마: [no-style-please](https://github.com/riggraz/no-style-please) 를 커스텀 확장

## 글 쓰기

`_posts/` 에 `YYYY-MM-DD-slug.md` 파일을 추가합니다.

```yaml
---
layout: post
title: 제목
tags: [spring, kotlin]
---
```

| 종류 | 위치 | front matter |
|------|------|--------------|
| 기술 포스트 | `_posts/` | `tags` |
| 회고 | `_posts/retrospect/` | `category: commit` |
| 에세이 | `_posts/devlog/` | `category: devlog` |
| 일본어 공부 | `_posts/nihongo/` | `category: nihongo` |

회고 사진은 `assets/image/<연도>/MM-N.jpg` (예: `03-2.jpg`) 형식으로 둡니다.
태그 목록과 그 밖의 작성 규칙은 [CLAUDE.md](CLAUDE.md) 를 참고하세요.

## 로컬에서 보기

GitHub Pages 와 같은 gem 구성으로 실행합니다. (Docker 필요)

```bash
docker run --rm -it -v "$(pwd)":/site -p 4000:4000 ruby:3.1 \
  sh -c "gem install github-pages --no-document && cd /tmp && jekyll serve -s /site -d /tmp/_site --host 0.0.0.0 --force_polling"
```

http://localhost:4000 에서 확인합니다. 첫 실행은 gem 설치 때문에 1~2분 걸립니다.
