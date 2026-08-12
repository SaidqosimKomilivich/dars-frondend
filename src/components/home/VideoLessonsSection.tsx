import React, { useState } from 'react';
import { Play, Clock, Eye, Video, CheckCircle2 } from 'lucide-react';

export interface VideoLesson {
  id: string;
  title: string;
  category: string;
  duration: string;
  views: number;
  author: string;
  youtubeId?: string;
  bgGradient: string;
}

interface VideoLessonsSectionProps {
  videos?: VideoLesson[];
}

export const VideoLessonsSection: React.FC<VideoLessonsSectionProps> = ({ videos }) => {
  const [activeVideo, setActiveVideo] = useState<VideoLesson | null>(null);

  const defaultVideos: VideoLesson[] = [
    {
      id: 'v1',
      title: "Stressni 5 Daqiqada Yengish Texnikasi (Nafas mashqlari)",
      category: "Amaliy Psixologiya",
      duration: "08:45",
      views: 5420,
      author: "Psixolog M. Axmedova",
      bgGradient: "from-purple-900 via-indigo-900 to-slate-900",
    },
    {
      id: 'v2',
      title: "Bolalarda Emotsional Barqarorlikni Shakllantirish",
      category: "Pedagogika",
      duration: "14:20",
      views: 3890,
      author: "Prof. S. Karimov",
      bgGradient: "from-teal-900 via-slate-900 to-emerald-950",
    },
    {
      id: 'v3',
      title: "Nizoli Muloqotda O'zini Tutish Qoidalari",
      category: "Muloqot San'ati",
      duration: "11:15",
      views: 6100,
      author: "Trener D. Rustamov",
      bgGradient: "from-blue-900 via-slate-900 to-indigo-950",
    },
  ];

  const list = (videos && videos.length > 0) ? videos : defaultVideos;

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Video Darslar va Ma'ruzalar
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Vizual tushuntirishlar va ekspertlar bilan amaliy video muloqotlar
            </p>
          </div>
        </div>
      </div>

      {/* Grid: 3 Cols Desktop, 1 Col Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {list.map((video) => (
          <div
            key={video.id}
            onClick={() => setActiveVideo(video)}
            className="group relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            {/* Thumbnail Box */}
            <div className={`relative h-48 bg-gradient-to-tr ${video.bgGradient || 'from-indigo-950 via-slate-900 to-emerald-950'} p-4 flex flex-col justify-between overflow-hidden`}>
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />

              {/* Category Pill */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-white bg-black/40 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-lg">
                  {video.category}
                </span>

                <span className="text-xs font-mono text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-300" />
                  {video.duration}
                </span>
              </div>

              {/* Play Button Overlay */}
              <div className="relative z-10 my-auto mx-auto">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-red-600 transition-all shadow-lg">
                  <Play className="w-6 h-6 fill-white translate-x-0.5" />
                </div>
              </div>

              {/* Views */}
              <div className="relative z-10 flex items-center gap-1 text-xs text-slate-300">
                <Eye className="w-3.5 h-3.5" />
                <span>{video.views} marta ko'rilgan</span>
              </div>
            </div>

            {/* Video Meta Info */}
            <div className="p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-red-500 transition-colors line-clamp-2">
                {video.title}
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{video.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal Placeholder */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-2xl w-full space-y-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">{activeVideo.title}</h3>
              <button
                onClick={() => setActiveVideo(null)}
                className="text-slate-400 hover:text-white text-sm font-semibold cursor-pointer"
              >
                Yopish ✕
              </button>
            </div>

            <div className="aspect-video rounded-2xl bg-black flex items-center justify-center text-slate-500 border border-slate-800">
              <div className="text-center space-y-2">
                {activeVideo.youtubeId ? (
                  <iframe
                    title={activeVideo.title}
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                    className="w-full h-full rounded-2xl"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <Play className="w-12 h-12 text-red-500 mx-auto" />
                    <p className="text-sm font-medium">Video namoyish rejimi (Player)</p>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Muallif: {activeVideo.author}</span>
              <span>Davomiylik: {activeVideo.duration}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
