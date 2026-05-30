import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Rss } from "lucide-react";

export function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const rssUrl = "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@michaelmahesh";
  const defaultImage = "https://miro.medium.com/v2/resize:fit:720/format:webp/1*Qy7B6XJfXw4Q2JqLxYbWAA.jpeg";

  const getFirstImageFromHTML = (html) => {
    if (!html) return defaultImage;
    const match = html.match(/<img[^>]+src="([^">]+)"/);
    return match ? match[1] : defaultImage;
  };

  const getPlainDescription = (html) => {
    if (!html) return "";
    let cleanText = html.replace(/<\/?[^>]+(>|$)/g, "");
    cleanText = cleanText
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return cleanText.length > 160 
      ? cleanText.substring(0, 160) + "..." 
      : cleanText;
  };

  const getExtendedDescription = (title, html) => {
    // Pre-authored professional 2-line summaries for existing articles
    const summaries = {
      "Word Embeddings and Word2Vec : A Beginner-Friendly Guide to Modern NLP":
        "A beginner-friendly guide to how Natural Language Processing models represent words as numbers using Word2Vec.",
      "R-CNN : The Foundation of Deep Learning-Based Object Detection":
        "An overview of Region-based CNNs, explaining how object detection models locate and classify objects in images.",
      "From Learning AI to Building Wealth: A Biblical Blueprint for Students & Engineers":
        "A unique perspective combining modern AI learning roadmaps with biblical career wealth-building principles.",
      "From Classical to Quantum: A Beginner’s Guide (Simple & Deep Understanding)":
        "A beginner's transition guide explaining classical computing versus quantum mechanics foundations.",
      "Why Docker Matters: Solving the “It Works on My Machine” Problem":
        "An explanation of Docker containers, solving environment dependency issues for consistent app deployment.",
      "Cropping an Image Using OpenCV and NumPy (Python Guide)":
        "A step-by-step python tutorial on how to perform fundamental image cropping operations using OpenCV.",
      "AI Learning Roadmap for 2026: From Foundations to Agentic AI":
        "A structured learning curriculum mapping out essential AI skill sets from foundations to Agentic systems.",
      "QNX Real-Time Systems Lab at Saveetha Engineering College: Industry-Oriented RTOS Training":
        "A report on Saveetha Engineering College's QNX RTOS lab facility and its industry-aligned training programs.",
      "Word Embeddings Explained: How Machines Learn the Meaning of Words":
        "An intuitive explanation of semantic vectors and how algorithms mathematically learn the meanings of words.",
      "Complete Guide to Becoming a Data Analyst & Data Scientist":
        "A detailed guide comparing analyst and scientist roles, workflows, and roadmaps to launch your data career."
    };

    const normalize = (str) => {
      if (!str) return "";
      return str
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&apos;/g, "'")
        .toLowerCase()
        .trim();
    };

    const normalizedTitle = normalize(title);

    // Try to match the title exactly or partially
    const matchedKey = Object.keys(summaries).find(key => {
      const normalizedKey = normalize(key);
      return normalizedTitle.includes(normalizedKey) || normalizedKey.includes(normalizedTitle);
    });
    
    if (matchedKey) {
      return summaries[matchedKey];
    }

    // Dynamic fallback: extract clean complete sentences
    if (!html) return "";
    let cleanText = html.replace(/<\/?[^>]+(>|$)/g, " ");
    cleanText = cleanText
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    // Match full sentences (any text ending in . or ! or ?)
    const sentenceEndRegex = /[^.!?]+[.!?]+/g;
    const sentences = cleanText.match(sentenceEndRegex) || [cleanText];
    
    let result = "";
    for (let sentence of sentences) {
      sentence = sentence.trim();
      if (!sentence) continue;
      
      const candidate = result ? `${result} ${sentence}` : sentence;
      // Budget: fits within ~140 characters to look neat in a 2-line layout
      if (candidate.length <= 140) {
        result = candidate;
      } else {
        // If we don't have any complete sentences yet, truncate the first one at a word boundary
        if (!result) {
          const truncated = sentence.substring(0, 130);
          const lastSpace = truncated.lastIndexOf(" ");
          if (lastSpace > 0) {
            result = truncated.substring(0, lastSpace) + "...";
          } else {
            result = truncated + "...";
          }
        }
        break;
      }
    }

    return result;
  };

  useEffect(() => {
    let isMounted = true;

    const fetchPosts = async () => {
      try {
        const response = await fetch(rssUrl);
        if (!response.ok) {
          throw new Error("Failed to fetch feed");
        }
        const data = await response.json();
        
        if (isMounted) {
          if (data.status === "ok" && data.items) {
            setPosts(data.items);
          } else {
            setError(true);
          }
          setLoading(false);
        }
      } catch (err) {
        console.error("Medium RSS Fetch Error:", err);
        if (isMounted) {
          setError(true);
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="blog" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand">
            Medium Articles
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-black text-brand-dark tracking-tight">
            Latest Blog Posts
          </h2>
          <div className="w-16 h-1 bg-brand mx-auto mt-4 rounded-full" />
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="space-y-8">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse border-b border-slate-200 pb-8 flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-slate-200 rounded-full" />
                    <div className="h-4 bg-slate-200 rounded w-28" />
                  </div>
                  <div className="h-6 bg-slate-200 rounded w-3/4" />
                  <div className="h-4 bg-slate-200 rounded w-full" />
                  <div className="h-4 bg-slate-200 rounded w-5/6" />
                </div>
                <div className="w-full md:w-44 h-28 bg-slate-200 rounded-xl" />
              </div>
            ))}
          </div>
        )}

        {/* Error / Fallback */}
        {error && !loading && (
          <div className="text-center py-12 bg-slate-50 border border-slate-200 rounded-2xl">
            <p className="text-slate-500 font-bold text-sm mb-4">
              Unable to load live blog posts from Medium RSS feed.
            </p>
            <a
              href="https://medium.com/@michaelmahesh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white font-bold text-xs rounded-xl shadow-sm hover:bg-brand-dark transition-colors"
            >
              Visit Medium Profile <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Live Posts List */}
        {!loading && !error && (
          <div className="space-y-12">
            {posts.map((post, idx) => {
              const imageUrl = getFirstImageFromHTML(post.description);
              const shortDescription = getPlainDescription(post.description);
              const extendedSummary = getExtendedDescription(post.title, post.description);
              const publishedDate = new Date(post.pubDate).toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
                year: "numeric"
              });

              return (
                <motion.a
                  key={post.guid || post.link}
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="group relative flex flex-col md:flex-row gap-6 md:gap-8 pb-10 border-b border-slate-200 items-center justify-between hover:border-brand-light transition-all"
                >
                  <div className="flex-1 min-w-0">
                    {/* Author Meta */}
                    <div className="flex items-center gap-2 mb-3.5">
                      <span className="w-7 h-7 bg-emerald-600 text-white rounded-full flex items-center justify-center font-extrabold text-[10px] select-none">
                        M
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        Michael Mahesh K
                      </span>
                      <span className="text-slate-400 font-semibold text-xs">
                        · {publishedDate}
                      </span>
                    </div>

                    {/* Post Title */}
                    <h3 className="text-lg md:text-2xl font-black text-slate-900 group-hover:text-brand transition-colors leading-tight">
                      {post.title}
                    </h3>

                    {/* Post Excerpt */}
                    <p className="mt-2.5 text-slate-500 font-semibold text-xs md:text-sm leading-relaxed line-clamp-2">
                      {shortDescription}
                    </p>

                    {/* Actions Row */}
                    <div className="mt-4 flex items-center justify-between text-slate-400 font-extrabold text-xs">
                      <div className="flex items-center gap-4">
                        <span className="hover:text-slate-600 cursor-default">👏</span>
                        <span className="group-hover:text-brand transition-colors inline-flex items-center gap-1">
                          Read on Medium <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <span className="hover:text-slate-600 cursor-default">♡</span>
                    </div>
                  </div>

                  {/* Thumbnail Image */}
                  <div className="w-full md:w-56 h-36 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <img
                      src={imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 select-none pointer-events-none"
                    />
                  </div>

                  {/* Hover Information Tooltip Card - White Theme Centered Above Card */}
                  <AnimatePresence>
                    {hoveredIndex === idx && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="hidden md:block absolute z-30 bottom-[102%] left-1/2 -translate-x-1/2 w-80 sm:w-[380px] p-5 bg-white/98 backdrop-blur-xl border border-[#dbe7f5] shadow-[0_20px_50px_rgba(25,80,150,0.15)] rounded-2xl text-xs text-[#5f6f85] font-semibold leading-relaxed pointer-events-none"
                      >
                        <div className="font-extrabold text-[#083b75] text-[13px] mb-1.5">
                          About this article
                        </div>
                        <p>{extendedSummary}</p>
                        {/* Downward pointing arrow */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-[#dbe7f5] rotate-45 -translate-y-1.5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.a>
              );
            })}

            {/* View All Button */}
            <div className="text-center pt-4">
              <a
                href="https://medium.com/@michaelmahesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white font-bold text-sm rounded-xl shadow-soft hover:bg-brand-dark hover:-translate-y-0.5 transition-all"
              >
                <Rss className="w-4 h-4" /> View All Posts on Medium
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
