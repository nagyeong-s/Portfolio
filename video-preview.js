// 영상 썸네일: 마우스를 올리면 미리보기(약 3초)가 한 번 재생되고 멈춤.
// 마우스를 떼면 처음 썸네일(poster)로 돌아감. 클릭하면 상세페이지로 이동.
document.querySelectorAll('.video-thumb').forEach(function (thumb) {
    const video = thumb.querySelector('video');
    if (!video) return;

    thumb.addEventListener('mouseenter', function () {
        video.currentTime = 0;
        const playing = video.play();
        if (playing && playing.catch) playing.catch(function () {});
    });

    thumb.addEventListener('mouseleave', function () {
        video.pause();
        video.load(); // poster 이미지로 되돌리기
    });
});
