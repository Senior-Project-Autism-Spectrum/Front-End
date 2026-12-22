import React, { useState } from 'react';

const INITIAL_VIDEOS = [
  {
    id: 'v1',
    title: 'الألوان والهدوء',
    category: 'مهارات يومية',
    duration: '08:15',
    emoji: '🌈',
    youtubeId: 'q7ddABxYohg',
    watched: false,
  },
  {
    id: 'v2',
    title: 'الأرقام والحيوانات',
    category: 'مهارات يومية',
    duration: '10:40',
    emoji: '🦁',
    youtubeId: 'dB5Bo1BDUys',
    watched: false,
  },
  {
    id: 'v3',
    title: 'أغاني وأشكال بسيطة',
    category: 'أغاني هادية',
    duration: '12:20',
    emoji: '🎵',
    youtubeId: 'y4ngeFqv_pQ',
    watched: false,
  },
  {
    id: 'v4',
    title: 'كلمات وألعاب ممتعة',
    category: 'قصص وحكايات',
    duration: '09:50',
    emoji: '📖',
    youtubeId: 'JiMrH5aGms4',
    watched: false,
  },
];

const CATEGORIES = ['الكل', 'مهارات يومية', 'أغاني هادية', 'قصص وحكايات'];

const extractYoutubeId = (input) => {
  if (!input) return '';
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const match = trimmed.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  );
  return match && match[1] ? match[1] : '';
};

const MyVideos = ({ onBack, onNext, onEarnStars }) => {
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [activeVideo, setActiveVideo] = useState(INITIAL_VIDEOS[0]);
  const [calmMode, setCalmMode] = useState(false);
  const [showParentBox, setShowParentBox] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState('مهارات يومية');
  const [statusMsg, setStatusMsg] = useState('');
  const [awardedVideos, setAwardedVideos] = useState({});

  const filteredVideos =
    selectedCategory === 'الكل'
      ? videos
      : videos.filter((v) => v.category === selectedCategory);

  const handleSelectVideo = (video) => {
    setActiveVideo(video);
    setVideos((prev) =>
      prev.map((item) => (item.id === video.id ? { ...item, watched: true } : item))
    );
    setStatusMsg('');

    if (!awardedVideos[video.id]) {
      setAwardedVideos((prev) => ({
        ...prev,
        [video.id]: true,
      }));
      if (onEarnStars) {
        onEarnStars(10, 'watched-video');
      }
    }
  };

  const handleAddVideo = (e) => {
    e.preventDefault();
    const vidId = extractYoutubeId(newUrl);
    if (!newTitle.trim() || !vidId) {
      setStatusMsg('يرجى إدخال اسم واضح ورابط يوتيوب صحيح.');
      return;
    }

    const created = {
      id: `v_${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      duration: 'مضاف',
      emoji: '🎬',
      youtubeId: vidId,
      watched: false,
    };

    setVideos((prev) => [created, ...prev]);
    setActiveVideo(created);
    setNewTitle('');
    setNewUrl('');
    setShowParentBox(false);
    setStatusMsg('تمت إضافة الفيديو للقائمة الهادئة.');
  };

  return (
    <div dir="rtl" className="mobile-container mv-page">
      <div className="mv-content-wrap">
        {/* الهيدر */}
        <div className="page-header mv-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="mv-top-tag">فيديوهاتي</span>
        </div>

        <div className="mv-hero">
          <h1 className="page-title mv-main-title">فيديوهاتي</h1>
          <p className="page-subtitle mv-subtitle">اختار فيديو بهدوء واستمتع بالمشاهدة</p>
        </div>

        <div className={`mv-studio-layout ${calmMode ? 'is-calm' : ''}`}>
          {/* العمود الرئيسي: المشغل + أدوات التحكم */}
          <div className="mv-player-column">
            {activeVideo && (
              <div className="mv-player-card">
                <div className="mv-video-frame-wrap">
                  <iframe
                    key={activeVideo.id}
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
                    title={activeVideo.title}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="mv-video-iframe"
                  />
                </div>

                <div className="mv-video-meta">
                  <strong className="mv-video-title">
                    {activeVideo.emoji} {activeVideo.title}
                  </strong>
                  <span className="mv-video-submeta">
                    {activeVideo.category} • {activeVideo.duration}
                  </span>
                </div>
              </div>
            )}

            {/* وضع الهدوء + خيار لولي الأمر */}
            <div className="mv-controls-row">
              <button
                type="button"
                className={`back-btn mv-tool-btn ${calmMode ? 'selected' : ''}`}
                onClick={() => {
                  setCalmMode((prev) => !prev);
                  setShowParentBox(false);
                }}
              >
                {calmMode ? 'إظهار القائمة' : 'وضع الهدوء'}
              </button>

              {!calmMode && (
                <button
                  type="button"
                  className={`back-btn mv-tool-btn ${showParentBox ? 'selected' : ''}`}
                  onClick={() => {
                    setShowParentBox((prev) => !prev);
                    setStatusMsg('');
                  }}
                >
                  {showParentBox ? 'إغلاق' : 'إضافة فيديو لولي الأمر'}
                </button>
              )}
            </div>

            {/* فلاتر بسيطة */}
            {!calmMode && (
              <div className="mv-filters-row">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`back-btn mv-filter-btn ${selectedCategory === cat ? 'selected' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {/* نموذج إضافة فيديو */}
            {!calmMode && showParentBox && (
              <form onSubmit={handleAddVideo} className="mv-parent-form">
                <input
                  type="text"
                  placeholder="عنوان الفيديو للطفل"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="mv-form-input"
                />
                <input
                  type="text"
                  placeholder="رابط يوتيوب أو ID"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="mv-form-input"
                />
                <div className="mv-form-bottom">
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="mv-form-select"
                  >
                    <option value="مهارات يومية">مهارات يومية</option>
                    <option value="أغاني هادية">أغاني هادية</option>
                    <option value="قصص وحكايات">قصص وحكايات</option>
                  </select>
                  <button type="submit" className="back-btn mv-save-btn">
                    حفظ
                  </button>
                </div>
              </form>
            )}

            {statusMsg && (
              <div className="feedback-msg feedback-success mv-status-msg">
                {statusMsg}
              </div>
            )}
          </div>

          {/* قائمة الفيديوهات */}
          {!calmMode && (
            <div className="mv-playlist-column">
              <div className="speak-menu-list mv-video-list">
                {filteredVideos.map((video) => {
                  const isCurrent = activeVideo?.id === video.id;
                  return (
                    <button
                      key={video.id}
                      type="button"
                      className={`speak-menu-btn mv-video-item ${isCurrent ? 'selected' : ''}`}
                      onClick={() => handleSelectVideo(video)}
                    >
                      <span className="speak-menu-label mv-video-item-title">
                        <span>
                          {video.title} {video.watched ? '✓' : ''}
                        </span>
                        <span className="mv-video-item-info">
                          {video.category} • {video.duration}
                        </span>
                      </span>
                      <span className="speak-menu-icon">{video.emoji}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* زرار التالي في أسفل الصفحة */}
      <div className="mv-footer-bar">
        <button type="button" className="primary-btn mv-next-btn" onClick={onNext}>
          التالي ←
        </button>
      </div>
    </div>
  );
};

export default MyVideos;