document.addEventListener('DOMContentLoaded', () => {
  const scrollContainer = document.getElementById('scroll-container');
  const introSlide = document.getElementById('intro-slide');
  const topCard = document.getElementById('top-card');
  const videos = document.querySelectorAll('video');

  // On phones, show a larger equipment reference below each procedure.
  document.querySelectorAll('.step-card').forEach(card => {
    const reference = document.createElement('figure');
    reference.className = 'equipment-reference';
    const caption = document.createElement('figcaption');
    caption.textContent = '器具一覧';
    const image = document.createElement('img');
    image.src = document.querySelector('.equipment-img-top').getAttribute('src');
    image.alt = '器具一覧：①台座、②カバー、③ホルダー、④大クリップ、⑤小クリップ、⑥ステンレス電極、⑦ガラス電極';
    reference.append(caption, image);
    card.append(reference);
  });

  // Keep the procedure below the warning card when its text wraps on narrow screens.
  const topCardResizeObserver = new ResizeObserver(() => {
    document.documentElement.style.setProperty('--top-card-height', `${topCard.offsetHeight}px`);
  });
  topCardResizeObserver.observe(topCard);

  let isIntroVisible = true;

  const updateTopCardVisibility = () => {
    if (!isIntroVisible) {
      topCard.classList.add('visible');
    } else {
      topCard.classList.remove('visible');
    }
  };

  // Intersection Observer for visibility
  const observerOptions = {
    root: scrollContainer,
    rootMargin: '0px',
    threshold: 0.1
  };

  const introObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isIntroVisible = entry.isIntersecting;
      updateTopCardVisibility();
    });
  }, observerOptions);

  if (introSlide) {
    introObserver.observe(introSlide);
  }

  // Intersection Observer for video autoplay & pause
  const videoObserverOptions = {
    root: scrollContainer,
    rootMargin: '0px',
    threshold: 0.6 // ビデオコンテナ（スライド）が60%以上見えたら再生
  };

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target.querySelector('video');
      if (!video) return;

      if (entry.isIntersecting) {
        // 見えたら最初から再生開始
        video.currentTime = 0;
        video.play().catch(e => console.log('Autoplay prevented by browser:', e));
      } else {
        // 見えなくなったら一時停止
        video.pause();
      }
    });
  }, videoObserverOptions);

  // すべてのステップスライドを監視し、動画のループ遅延処理を追加
  document.querySelectorAll('.step-slide').forEach(slide => {
    videoObserver.observe(slide);
    const video = slide.querySelector('video');
    if (video) {
      // HTMLにloopがついているのでJS側で外す（endedイベントを発火させるため）
      // ※HTML上にloopを残しておかないとiOS Safariが再生ボタンを出すので、
      //   JSで動的に外す方式にする
      video.removeAttribute('loop');

      // 動画が終わったら2秒待ってから再生
      video.addEventListener('ended', () => {
        setTimeout(() => {
          video.currentTime = 0;
          video.play().catch(e => console.log('Autoplay prevented by browser:', e));
        }, 2000); // 2秒遅延
      });
    }
  });

  // PCのマウスホイールで横スクロールできるようにする
  scrollContainer.addEventListener('wheel', (evt) => {
    // 縦スクロールイベントを横スクロールに変換
    if (evt.deltaY !== 0) {
      evt.preventDefault();
      scrollContainer.scrollBy({
        left: evt.deltaY > 0 ? window.innerWidth : -window.innerWidth,
        behavior: 'smooth'
      });
    }
  });
});
