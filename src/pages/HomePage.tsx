import { useState, useEffect, useRef, FC } from 'react';
import { Category, Topic } from '../types';
import { fetchPublicCategories, fetchPublicTopics } from '../services/api';

// Home Hub Subcomponents
import { HeroBanner } from '../components/home/HeroBanner';
import { QuickSearch } from '../components/home/QuickSearch';
import { SubjectsGrid } from '../components/home/SubjectsGrid';
import { PopularCategoriesChips } from '../components/home/PopularCategoriesChips';
import { FeaturedTopicsCarousel } from '../components/home/FeaturedTopicsCarousel';
import { VideoLessonsSection } from '../components/home/VideoLessonsSection';
import { InteractiveTestsSection } from '../components/home/InteractiveTestsSection';
import { LatestContentTimeline } from '../components/home/LatestContentTimeline';
import { PlatformStats } from '../components/home/PlatformStats';
import { DailyQuoteCard } from '../components/home/DailyQuoteCard';
import { LearningPathTimeline } from '../components/home/LearningPathTimeline';

export const HomePage: FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Section Refs for smooth scrolling CTA actions
  const subjectsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [cats, tops] = await Promise.all([
          fetchPublicCategories(),
          fetchPublicTopics(selectedCategory),
        ]);
        setCategories(cats);
        setTopics(tops);
      } catch (err) {
        console.error("Error loading home page data:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [selectedCategory]);

  const handleScrollToSubjects = () => {
    subjectsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToVideos = () => {
    videoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filter topics based on search query
  const filteredTopics = topics.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (t.summary && t.summary.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-16 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. Hero Banner */}
      <HeroBanner
        onStartLearning={handleScrollToSubjects}
        onWatchVideos={handleScrollToVideos}
      />

      {/* 2. Quick Search */}
      <QuickSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectTag={(tag) => setSearchQuery(tag)}
      />

      {/* 3. Subjects Grid */}
      <div ref={subjectsRef} className="scroll-mt-24">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-48 bg-slate-200 dark:bg-slate-800/60 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <SubjectsGrid
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}
      </div>

      {/* 4. Popular Categories Chips */}
      <PopularCategoriesChips
        categories={categories.map((c) => c.title)}
        onSelectCategory={(catTitle) => {
          if (!catTitle) {
            setSelectedCategory(undefined);
          } else {
            const found = categories.find((c) => c.title.toLowerCase() === catTitle.toLowerCase());
            if (found) setSelectedCategory(found.id);
          }
        }}
      />

      {/* 5. Featured Topics Carousel (Netflix Style) */}
      <FeaturedTopicsCarousel topics={filteredTopics} />

      {/* 6. Video Lessons Section (YouTube Style) */}
      <div ref={videoRef} className="scroll-mt-24">
        <VideoLessonsSection />
      </div>

      {/* 7. Interactive Tests Section */}
      <InteractiveTestsSection />

      {/* 8. Daily Motivation / Psychology Quote Card */}
      <DailyQuoteCard />

      {/* 9. Latest Content Timeline */}
      <LatestContentTimeline />

      {/* 10. Learning Path Timeline Roadmap */}
      <LearningPathTimeline />

      {/* 11. Platform Statistics */}
      <PlatformStats />
    </div>
  );
};
