/**
 * 실내건축학과 포트폴리오 작품 데이터 배열
 * 01. P-PROJECT (images/3.jpg ~ images/21.jpg)
 * 02. PORTER DIAGNOSIS ROOM (images/Q1.jpg ~ images/Q30.jpg)
 */
(function () {
  function buildNumberedGallery(prefix, start, end, ext, labelPrefix) {
    var items = [];
    for (var i = start; i <= end; i++) {
      var numStr = String(i).padStart(2, '0');
      items.push({
        src: 'images/' + prefix + i + '.' + ext,
        caption: labelPrefix + ' ' + numStr
      });
    }
    return items;
  }

  window.PROJECTS_DATA = [
    {
      id: 'p-project',
      number: '01',
      year: '2026',
      titleKo: '두번째 삶, — 2026 P실무 프로젝트',
      titleEn: 'P-PROJECT',
      category: 'SPATIAL',
      categoryKo: '공간',
      featured: true,
      designer: '2조 (윤승진 어르신 프로젝트)',
      location: '2026 P실무 프로젝트 대상지',
      area: '주거 공간 개선 프로젝트',
      materials: '우드 톤 마감, 패브릭, 간접 조명',
      summary: '‘두번째 삶,’을 주제로 어르신의 일상과 정서적 여유를 담아낸 2026 P실무 프로젝트 공간 설계입니다.',
      description:
        '2026 P실무 프로젝트(2조 · 윤승진 어르신)로 진행된 실내건축 공간 작업입니다. 최소한의 실용성만 남아 있던 기존 주거 공간을 면밀히 관찰하고, 하루의 끝에 편히 기댈 수 있는 여유와 따뜻한 생활 동선을 제안했습니다.',
      thumbnail: 'images/2026 P실무 프로젝트.jpg',
      gallery: buildNumberedGallery('', 3, 21, 'jpg', 'P-PROJECT · SLIDE')
    },
    {
      id: 'porter-diagnosis-room',
      number: '02',
      year: '2026',
      titleKo: '포터진단실',
      titleEn: 'PORTER DIAGNOSIS ROOM',
      category: 'SPATIAL',
      categoryKo: '공간',
      featured: true,
      designer: 'MONOMA in PORTER',
      location: '포터 진단실 프로젝트 대상지',
      area: '상업 · 체험 공간 설계',
      materials: '천연 목재, 석재 월, 한지/패브릭 스크린',
      summary: '‘MONOMA in PORTER’ 콘셉트를 바탕으로 재료의 물성과 공간의 리듬을 풀어낸 포터진단실 프로젝트입니다.',
      description:
        '포터진단실(MONOMA in PORTER) 실내건축 프로젝트입니다. 석재와 목재 파빌리온 구조, 반투명 스크린을 통해 빛과 동선이 자연스럽게 중첩되도록 계획했으며, 방문객이 머무르며 공간을 입체적으로 경험할 수 있도록 구성했습니다.',
      thumbnail: 'images/포터 진단실 대표 이미지.png',
      gallery: buildNumberedGallery('Q', 1, 30, 'jpg', 'PORTER DIAGNOSIS ROOM · SLIDE')
    }
  ];
})();
